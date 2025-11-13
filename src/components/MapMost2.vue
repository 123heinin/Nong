<script setup>
import { onMounted } from 'vue';
const emit = defineEmits(['map-ready']);
let map = null;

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
        envMap: '/public/textures/farmland_overcast_1k.hdr',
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

        const models_obj = [
          "/src/assets/demo/Fin_CT_1.FBX",
          "/src/assets/demo/Fin_HC_1.FBX",
          "/src/assets/demo/Fin_JCY_1(1).FBX",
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

        // 添加图片标记层（修复异步回调闭合）
        map.loadImage('/public/textures/qihou.png', (err, img) => {
          if (err) {
            console.error('图片加载失败:', err);
            return;
          }
          map.addImage('qh-marker', img);
          
          const markerData = {
            type: 'FeatureCollection',
            features: [
              {
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [119.5512, 32.8478] // 替换为实际坐标
              },
              properties: { icon: 'qh-marker' }
            },
              {
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [119.55295,32.84930] 
              },
              properties: { icon: 'qh-marker' }
            }
          ,{
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [119.54695,32.84830] 
              },
              properties: { icon: 'qh-marker' }
            },
          {
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [119.54595,32.84730] 
              },
              properties: { icon: 'qh-marker' }
            }]
          };

          map.addSource('qh-markers', { type: 'geojson', data: markerData });
          map.addLayer({
            id: 'qh-markers-layer',
            type: 'symbol',
            source: 'qh-markers',
            layout: {
              'icon-image': ['get', 'icon'],
              'icon-size': [
                "interpolate",
                ["linear"],
                ["zoom"],
                15, 0.5,             
                20, 1.2,            
                22, 4    
              ],
              'icon-allow-overlap': true
            }
          });

          emit('map-ready'); // 图片加载完成后触发事件
        }); // 确保异步回调正确闭合

      } catch (error) {
        console.error('添加图层时出错:', error);
      }
    }); // 确保 map.on('load') 回调闭合

  } catch (error) {
    console.error('地图初始化失败:', error);
  }
}); // 确保 onMounted 回调闭合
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