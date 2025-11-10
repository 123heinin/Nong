<script setup>
import { onMounted } from 'vue';
let map = null;
const emit = defineEmits(['map-ready']);
function resetMapView(){
  if(map){
    map.setZoom(15.8);
     map.setCenter([119.55095, 32.84750]);
    map.setBearing(-3);
    map.setPitch(0);
  }
} 
function removePhotosFromMap(){
  if(map){
    if(map.getLayer('photo-markers')) map.removeLayer('photo-markers');
    if(map.getSource('photo-points')) map.removeSource('photo-points');
  }
}
function addPhotosToPoints(){
  if(!map) return ;
  const points = [
    { lng: 119.54905, lat: 32.84950, photo: '/textures/1.png' }, // 点1-照片1
    { lng: 119.54930, lat: 32.84730, photo: '/textures/2.png' }, // 点2-照片2
    { lng: 119.55295, lat: 32.84850, photo: '/textures/3.png' }, // 点3-照片3
    { lng: 119.55295, lat: 32.84799, photo: '/textures/4.png' }, // 点4-照片4
    { lng: 119.54955, lat: 32.84930, photo: '/textures/5.png' }, // 点5-照片5
    { lng: 119.55195, lat: 32.84690, photo: '/textures/6.png' }, // 点6-照片6
    { lng: 119.55233, lat: 32.84850, photo: '/textures/1.png' }, // 点7-照片1（复用）
    { lng: 119.55105, lat: 32.84799, photo: '/textures/2.png' }, // 点8-照片2（复用）
    { lng: 119.54995, lat: 32.84830, photo: '/textures/3.png' }, // 点9-照片3（复用）
    { lng: 119.55245, lat: 32.84750, photo: '/textures/4.png' }, // 点10-照片4（复用）
    { lng: 119.55315, lat: 32.84690, photo: '/textures/5.png' }  // 点11-照片5（复用）
  ];
  // 清除已存在的照片图层（避免重复添加）
  if(map.getLayer('photo-markers')) map.removeLayer('photo-markers');
  if(map.getSource('photo-points')) map.removeSource('photo-points');
 
// 合并所有点为单个数据源（包含所有坐标和照片 ID）
const allFeatures = points.map((point, index) => ({
  type: 'Feature',
  geometry: { type: 'Point', coordinates: [point.lng, point.lat] },
  properties: { imageId: `photo-marker-${index}` } // 存储每个点的照片 ID
}));

// 添加包含所有点的数据源（仅添加一次）
map.addSource('photo-points', {
  type: 'geojson',
  data: { type: 'FeatureCollection', features: allFeatures }
});
  // 加载照片并添加到地图
  points.forEach((point, index) => {
    const imageId = `photo-marker-${index}`;
    
    // 加载照片资源
    map.loadImage(point.photo, (error, image) => {
      if(error){
        console.error(`加载照片${index+1}失败:`, error);
        return;
      }
       if(!map.hasImage(imageId)) map.addImage(imageId, image);
      });
      });
    
// 添加单个图层显示所有照片标记
map.addLayer({
  id: 'photo-markers',
  type: 'symbol',
  source: 'photo-points', // 关联包含所有点的数据源
  minzoom: 0, // 最小显示缩放级别（0-22，确保缩小后可见）
  maxzoom: 22, // 最大显示缩放级别（确保放大后可见）
  layout: {
    'icon-image': ['get', 'imageId'], // 从 feature.properties 获取照片 ID
    'icon-size':[
        'interpolate', // 插值函数：实现平滑过渡
        ['linear'],    // 线性插值（均匀变化）
        ['zoom'],      // 基于当前地图缩放级别
        15, 0.5,       // 缩放级别15时，大小0.3
        20, 0.8,       // 缩放级别20时，大小0.8
        22, 1.2        // 缩放级别22时，大小1.2（最大缩放）
      ],
    'icon-allow-overlap': true, // 允许照片重叠
    'icon-ignore-placement': true // 忽略其他要素的布局冲突
  }
}); 
}
defineExpose({
  addPhotosToPoints,
  resetMapView,
  removePhotosFromMap
})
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
      maxzoom:22,
      userId: '318620cd8026601049c7531012f305ad3397823d34f785cf74b141b77a138c7a', // 授权码
      env3D: {
        envMap: '/public/textures/farmland_overcast_1k.hdr',
        defaultLights: true,
        exposure: 0.5
      }
    });

    // 添加图层加载完成事件监听
    map.on('layer.load', function(e) {
      console.log('图层加载完成:', e.layer.id);
    });
    
    // 添加图层错误事件监听
    map.on('layer.error', function(e) {
      console.error('图层加载错误:', e);
    });

    // 地图加载完成后添加模型图层
    map.on('load', function () {
      try {
        // 添加GeoJSON数据源
        map.addSource('model', {
          type: 'geojson',
          data: '/public/textures/nong.geojson'
        });

        // 统一模型文件路径（使用相对路径）
        let models_obj = [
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

        // 定义模型图层选项
        let options = {
          id: 'model_id',
          type: 'model',
          models: models_obj,
          center: [119.55382, 32.84981]
        };

        // 添加模型图层
        map.addLayer(options);
        console.log('模型图层已添加');
        emit('map-ready');
      } catch (error) {
        console.error('在地图加载完成后添加图层时出错:', error);
      }
    });
  } catch (error) {
    console.error('地图初始化或图层添加失败:', error);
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