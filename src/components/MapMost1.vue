<script setup>
import { ref, onMounted } from 'vue';
const emit = defineEmits(['map-ready']);
let map = null;

// 响应式数据
const currentPage = ref(1); // 假设当前页码为1，可以根据实际情况修改
const currentImage = ref('/public/textures/dw.png'); // 可以根据实际情况修改

// 点击查看地图按钮时触发的方法
const toggleImage = () => {
  console.log('点击了查看地图按钮');
  
  // 平滑放大地图并切换中心点
  if (map) {
    try {
      // 使用easeTo方法进行平滑过渡
      if (map.easeTo) {
        map.easeTo({
          center: [119.5512, 32.8478], // 目标中心点
          zoom: 18, // 放大到的固定缩放级别
          pitch: 40,
          duration: 1000 // 动画持续时间（毫秒）
        });
      } 
      // 兼容flyTo方法
      else if (map.flyTo) {
        map.flyTo({
          center: [119.5512, 32.8478],
          zoom: 18,
          pitch: 40,
          duration: 1000
        });
      }
      console.log('地图已平滑放大并切换中心点');
    } catch (error) {
      console.error('地图缩放失败:', error);
    }
  } else {
    console.warn('地图尚未初始化');
  }
};

onMounted(() => {
  const style = {
    version: 8,
    sources: {
      tdt: {
        type: "raster",
        tiles: [
          "https://t3.tianditu.gov.cn/DataServer?T=img_w&X={x}&Y={y}&L={z}&tk=7baeffb96bf61861b302d0f963cfda66",
        ],
        maxzoom: 18,
      },
    },
    layers: [
      {
        id: "tdt",
        type: "raster",
        source: "tdt",
      },
    ],
  };

  try {
    // 初始化地图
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
        defaultLights: true,
        exposure: 0.5
      }
    });

    // 图层事件监听
    map.on('layer.load', (e) => console.log('图层加载完成:', e.layer.id));
    map.on('layer.error', (e) => console.error('图层加载错误:', e));

    // 地图加载完成后添加图层
    map.on('load', function () {
      try {
        // 添加模型数据源和图层
        map.addSource('model', {
          type: 'geojson',
          data: '/public/textures/nong.geojson'
        });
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
        const models_obj = [
          "/src/assets/demo/Fin_CT_1.FBX",
          "/src/assets/demo/Fin_HC_1.FBX",
          "/src/assets/demo/Fin_JCY_1.FBX",
          "/src/assets/demo/Fin_Lu_1.FBX",
          "/src/assets/demo/Fin_NG_1.FBX",
          "/src/assets/demo/Fin_NT_1.FBX",
          "/src/assets/demo/Fin_TK_1.FBX",
          "/src/assets/demo/Fin_TK_2.FBX",
          "/src/assets/demo/Fin_TK_3.FBX",
          "/src/assets/demo/Fin_TRJCY_1.FBX"
        ].map(item => ({ type: 'fbx', url: item }));

        map.addLayer({
          id: 'model_id',
          type: 'model',
          models: models_obj,
          center: [119.55382, 32.84981]
        });
        console.log('模型图层已添加');

        // 添加图片标记层
        map.loadImage('/public/textures/dw.png', (err, img) => {
          if (err) {
            console.error('图片加载失败:', err);
            return;
          }
          map.addImage('dw-marker', img);
          
          const markerData = {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.5512, 32.8478] // 替换为实际坐标
                },
                properties: { icon: 'dw-marker' }
              },
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.55295, 32.84930] // 替换为实际坐标
                },
                properties: { icon: 'dw-marker' }
              },
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.54695, 32.84830] // 替换为实际坐标
                },
                properties: { icon: 'dw-marker' }
              }
            ]
          };

          map.addSource('dw-markers', { type: 'geojson', data: markerData });
          map.addLayer({
            id: 'dw-markers-layer',
            type: 'symbol',
            source: 'dw-markers',
            layout: {
              'icon-image': ['get', 'icon'],
              'icon-size': [
                'interpolate', ['linear'], ['zoom'],
                15, 0.6,
                20, 1.2,
                22, 1.5
              ],
              'icon-allow-overlap': true
            }
          });

          emit('map-ready'); // 图片加载完成后触发事件
        });

      } catch (error) {
        console.error('添加图层时出错:', error);
      }
    });

  } catch (error) {
    console.error('地图初始化失败:', error);
  }
});
defineExpose({
  toggleImage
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