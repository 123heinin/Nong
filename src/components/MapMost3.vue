<script setup>
import { onMounted, ref } from 'vue';
const emit = defineEmits(['map-ready']);
let map = null;
const modelsRef = ref([]);
// 存储已添加的模型图层ID（用于动态移除）
const modelLayerIds = ref([]);

onMounted(() => {
  const style = {
    version: 8,
    sources: {
      tdt: {
        type: "raster",
        tiles: ["https://t3.tianditu.gov.cn/DataServer?T=img_w&X={x}&Y={y}&L={z}&tk=7baeffb96bf61861b302d0f963cfda66"],
        maxzoom: 18,
      },
    },
    layers: [{ id: "tdt", type: "raster", source: "tdt" }],
  };

  try {
    map = new mapmost.Map({
      container: 'map',
      style: style,
      center: [119.55095, 32.84750],
      zoom: 15.8,
      pitch: 0,
      bearing: -3,
      maxzoom: 22,
      userId: '318620cd8026601049c7531012f305ad3397823d34f785cf74b141b77a138c7a',
      env3D: {
        // envMap: '/public/textures/farmland_overcast_1k.hdr',
        defaultLights: true,
        exposure: 0.5
      }
    });

    map.on('load', function () {
      try {
         map.addLayer({
      id: 'sky',
      type: 'mapmost_sky',
      enableCloud: true,
      paint: {
        'sky-url': '/public/textures/sky.png',
        'sky-angle': 0,
        'sky-exposure': 1,
        'sky-opacity': [
          'interpolate',
          ['linear'],
          ['zoom'],
          0,
          0,
          5,
          0.3,
          8,
          1,
        ],
        'sky-type': 'atmosphere',
        'sky-atmosphere-sun': [227.02725700614292, 110.95561210040023],
        'sky-atmosphere-sun-intensity': 5,
      },
    });
        //  const TILESET_URL = "http://192.168.100.199:8000/tileset.json";
        //     map.addLayer(
        //         {
        //             id: 'tile-3d-layer',
        //             type: "3DTiles",
        //             data: TILESET_URL,
        //         }
        //     );
        // 1. 定义所有模型（默认模型 + 其他模型）
        const models_obj = [
          { id: "default_model", url: "/src/assets/demo/Fin_NT_1.FBX", type: "默认", visible: true },
          { id: "nonggou_model", url: "/src/assets/demo/Fin_NG_1.FBX", type: "农沟", visible: false },
          { id: "tiankan_model", url: "/src/assets/demo/Fin_TK_3.FBX", type: "田坎", visible: false }, // 田坎模型定义
          { id: "pond_model", url: "/src/assets/demo/Fin_CT_1.FBX", type: "池塘", visible: false },
          { id: "car_model", url: "/src/assets/demo/Fin_HC_1.FBX", type: "汇车口", visible: false },
          { id: "road_model", url: "/src/assets/demo/Fin_Lu_1.FBX", type: "机耕路", visible: false }
        ];
        modelsRef.value = models_obj;

        // 2. 初始添加默认模型（农田模型）
        addModelLayer(models_obj[0]);
        modelLayerIds.value = [`model_${models_obj[0].id}`];
         // 添加模型点击事件监听器，实现平滑缩放
        setupModelClickEvents();
        emit('map-ready');
      } catch (error) {
        console.error('地图加载失败:', error);
      }
    });
  } catch (error) {
    console.error('地图初始化失败:', error);
  }
});
const setupModelClickEvents = () => {
  if (!map) return;
  
  // 监听地图点击事件
  map.on('click', function(e) {
    // 检测点击的是否为模型
    const features = map.queryRenderedFeatures(e.point, {
      layers: modelLayerIds.value // 仅检查模型图层
    });
    
    if (features && features.length > 0) {
      // 获取模型的中心坐标
      const centerCoords = [119.55382, 32.84981]; // 模型中心点坐标
      const targetZoom = 18; // 目标缩放级别
      
      // 使用easeTo方法实现平滑缩放和过渡
      map.easeTo({
        center: centerCoords,
        zoom: targetZoom,
        duration: 1000, // 动画持续时间（毫秒）
        easing: (t) => t * (2 - t), // 缓动函数，使动画更自然
        essential: true
      });
      
      console.log('模型被点击，平滑缩放至目标位置');
    }
  });
  map.on('mousemove', function(e) {
    const features = map.queryRenderedFeatures(e.point, {
      layers: modelLayerIds.value
    });
    
    // 当鼠标悬停在模型上时，更改光标样式
    map.getCanvas().style.cursor = features.length ? 'pointer' : '';
  });
};
// 添加模型图层
const addModelLayer = (model) => {
  if (!map) return;

  // 模型图层ID（确保唯一）
  const layerId = `model_${model.id}`;
  
  // 添加模型图层（与MapMost2第71-76行配置一致）
  map.addLayer({
    id: layerId,
    type: 'model',
    models: [{ 
      type: 'fbx',
      url: model.url
    }],
    center: [119.55382, 32.84981] // 与MapMost2第75行坐标一致
  });
  
  console.log(`模型图层 ${layerId} 已添加`);
};

// 移除模型图层
const removeModelLayer = (layerId) => {
  if (map && map.getLayer(layerId)) {
    map.removeLayer(layerId);
    console.log(`模型图层 ${layerId} 已移除`);
  }
};

defineExpose({
  updateModelsVisibility(checkedTypes) {
    if (!map) return;
    
    console.log('更新模型可见性，选中类型:', checkedTypes);
    
    // 1. 筛选需要显示的模型（默认模型 + 勾选的模型）
    const modelsToShow = [
      ...modelsRef.value.filter(m => m.id === "default_model"), // 始终保留农田模型
      ...modelsRef.value.filter(m => m.id !== "default_model" && checkedTypes.includes(m.type))
    ];
    const modelsToShowIds = modelsToShow.map(m => m.id);

    // 2. 移除不需要显示的模型
    const layersToRemove = [];
    modelLayerIds.value.forEach(layerId => {
      const modelId = layerId.replace('model_', '');
      if (!modelsToShowIds.includes(modelId)) {
        removeModelLayer(layerId);
        layersToRemove.push(layerId);
      }
    });
    modelLayerIds.value = modelLayerIds.value.filter(layerId => !layersToRemove.includes(layerId));

    // 3. 添加需要显示但尚未添加的模型
    modelsToShow.forEach(model => {
      const layerId = `model_${model.id}`;
      if (!modelLayerIds.value.includes(layerId)) {
        addModelLayer(model);
        modelLayerIds.value.push(layerId);
      }
    });
  },
  // 新增：田坎材料切换核心方法
  updateTiankanModel(newUrl) {
    if (!map) return;
    
    // 1. 查找田坎模型
    const tiankanModel = modelsRef.value.find(m => m.type === "田坎");
    if (!tiankanModel) {
      console.error("未找到田坎模型");
      return;
    }
    
    // 2. 更新模型URL
    tiankanModel.url = newUrl;
    
    // 3. 移除旧田坎图层
    const oldLayerId = `model_${tiankanModel.id}`;
    if (modelLayerIds.value.includes(oldLayerId)) {
      removeModelLayer(oldLayerId);
      modelLayerIds.value = modelLayerIds.value.filter(id => id !== oldLayerId);
    }
    
    // 4. 添加新田坎图层（使用更新后的URL）
    addModelLayer(tiankanModel);
    modelLayerIds.value.push(oldLayerId);
    
    console.log(`田坎模型已更新为: ${newUrl}`);
  },
    setMapView(zoomLevel, pitchAngle) {
    if (!map) return;
     map.easeTo({
      zoom: zoomLevel,
      pitch: pitchAngle,
      duration: 1000,
      easing: (t) => t * (2 - t)
    });
    console.log(`地图视角已更新：缩放=${zoomLevel}, 倾斜=${pitchAngle}°`);
  }

});
</script>

<template>
  <div class="map-container" id="map"></div>
</template>

<style scoped>
body {
  margin: 0;
  padding: 0;
}

#map {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100%;
}
</style>