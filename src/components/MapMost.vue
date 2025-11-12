<script setup>
import { onMounted } from 'vue';
let map = null;
const emit = defineEmits(['map-ready']);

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
      center: [119.55382, 32.84981],
      zoom: 14.8,
      pitch: 0,
      bearing: -3,
      maxzoom: 22,
      userId: '318620cd8026601049c7531012f305ad3397823d34f785cf74b141b77a138c7a', // 授权码
      env3D: {
        envMap: '/public/textures/farmland_overcast_1k.hdr',
        defaultLights: true,
        exposure: 0.5
      }
    });
    const THREE = mapmost.THREE;

    // 添加图层加载完成事件监听
    map.on('layer.load', function(e) {
      console.log('图层加载完成:', e.layer.id);
    });
    
    // 添加图层错误事件监听
    map.on('layer.error', function(e) {
      console.error('图层加载错误:', e);
    });

    // 地图加载完成后添加模型图层
    map.on('load', function () { // 【1】map.on('load') 回调开始
      try {
        // 添加GeoJSON数据源
        map.addSource('model', {
          type: 'geojson',
          data: '/public/textures/nong.geojson'
        });
         map.addLayer({
            id: 'model-fill',
            type: 'fill',
            source: 'model',
           paint: {
            'fill-color': '#FFA500',
            'fill-opacity': 0.5,
          }
        })
        

        // 图片标记层配置
        const images = [
          { id: 'photo1', url: '/textures/1.png' },
          { id: 'photo2', url: '/textures/2.png' },
          { id: 'photo3', url: '/textures/3.png' },
          { id: 'photo4', url: '/textures/4.png' },
          { id: 'photo5', url: '/textures/5.png' },
          { id: 'photo6', url: '/textures/6.png' },
          { id: 'photo7', url: '/textures/4.png' },
          { id: 'photo8', url: '/textures/3.png' },
          { id: 'photo9', url: '/textures/1.png' }
        ];

        // 批量加载图片
        const loadImagePromises = images.map(img => {
          return new Promise((resolve, reject) => {
            map.loadImage(img.url, (err, image) => {
              if (err) {
                console.error(`加载图片 ${img.id} 失败:`, err);
                reject(err);
                return;
              }
              map.addImage(img.id, image);
              resolve();
            });
          });
        });

        // 图片加载完成后添加标记
        Promise.all(loadImagePromises).then(() => {
          const markerData = {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.54930,32.84950] },
                properties: { imageId: 'photo1' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.55195, 32.84690] },
                properties: { imageId: 'photo2' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.5538, 32.8492] },
                properties: { imageId: 'photo3' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.55233, 32.84850] },
                properties: { imageId: 'photo4' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.55295, 32.84799] },
                properties: { imageId: 'photo5' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [ 119.55245, 32.84750] },
                properties: { imageId: 'photo6' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.55095, 32.84750] },
                properties: { imageId: 'photo7' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.54995, 32.84830] },
                properties: { imageId: 'photo8' }
              },
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [119.55475,32.84690] },
                properties: { imageId: 'photo9' }
              }
            ]
          };

          map.addSource('multi-photos', { type: 'geojson', data: markerData });
          map.addLayer({
            id: 'multi-photos-layer',
            type: 'symbol',
            source: 'multi-photos',
            layout: {
              'icon-image': ['get', 'imageId'],
              'icon-size': [
                'interpolate', ['linear'], ['zoom'],
                15, 0.5,
                20, 1.2,
                22, 3
              ],
              'icon-allow-overlap': true,
              'icon-ignore-placement': true
            }
          });

          console.log('多图片标记层加载完成');
          emit('map-ready');
        }).catch(err => {
          console.error('图片加载失败:', err);
          emit('map-ready');
        });

      } catch (error) {
        console.error('在地图加载完成后添加图层时出错:', error);
      }
    }); 

  } catch (error) {
    console.error('地图初始化或图层添加失败:', error); // 原错误指向的 187 行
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