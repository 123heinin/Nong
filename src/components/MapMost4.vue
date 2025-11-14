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
        // envMap: '/public/textures/farmland_overcast_1k.hdr',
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
        //  const TILESET_URL = "http://192.168.100.199:8000/tileset.json";
        //     map.addLayer(
        //         {
        //             id: 'tile-3d-layer',
        //             type: "3DTiles",
        //             data: TILESET_URL,
        //         }
        //     );
        const models_obj = [
          "/src/assets/demo/Fin_CT_1.FBX",
          "/src/assets/demo/Fin_HC_1.FBX",
          // "/src/assets/demo/Fin_JCY_1(1).FBX",
          //  "/src/assets/demo/Fin_JCY_2(1).FBX",
          "/src/assets/demo/Fin_Lu_1.FBX",
          "/src/assets/demo/Fin_NG_1.FBX",
          "/src/assets/demo/Fin_NT_1.FBX",
          "/src/assets/demo/Fin_TK_1.FBX",
          "/src/assets/demo/Fin_TK_2.FBX",
          "/src/assets/demo/Fin_TK_3.FBX",
         "/src/assets/demo/Fin_TRJCY_1.FBX",
          "/src/assets/demo/Fin_TRJCY_2.FBX"
        ].map(item => ({ type: 'fbx', url: item }));

        map.addLayer({
          id: 'model_id',
          type: 'model',
          models: models_obj,
          center: [119.55382, 32.84981]
        });
        console.log('模型图层已添加');

        // 添加图片标记层
        map.loadImage('/public/textures/turang.png', (err, img) => {
          if (err) {
            console.error('图片加载失败:', err);
            return;
          }
          map.addImage('tr-marker', img);
          
          const markerData = {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.5512, 32.8478], // 替换为实际坐标
                  pitch: 30,
                },
                properties: { icon: 'tr-marker' }
              },
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.55295, 32.84930], // 替换为实际坐标
                  pitch: 30,
                },
                properties: { icon: 'tr-marker' }
              },
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.5493, 32.84830] 
                },
                properties: { icon: 'tr-marker' }
              },
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.55420, 32.84860] 
                },
                properties: { icon: 'tr-marker' }
              },
              {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [119.55420, 32.84860] 
                },
                properties: { icon: 'tr-marker' }
              }
            ]
          };

          map.addSource('tr-markers', { type: 'geojson', data: markerData });
          map.addLayer({
            id: 'tr-markers-layer',
            type: 'symbol',
            source: 'tr-markers',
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
          
          // 为图标添加点击事件，实现地图缩放和中心点变化
          map.on('click', 'tr-markers-layer', (e) => {
            if (e.features && e.features.length > 0) {
              // 获取点击的图标坐标
              const coordinates = e.features[0].geometry.coordinates;
              
              console.log('点击了图标，坐标:', coordinates);
              
              // 缩放到固定值并改变中心点
              if (map.easeTo) {
                map.easeTo({
                  center: coordinates,
                  zoom: 19, // 固定的缩放值
                  pitch: 47,
                  duration: 1000 // 动画持续时间（毫秒）
                });
              } else if (map.flyTo) {
                // 兼容可能的API差异
                map.flyTo({
                  center: coordinates,
                  zoom: 19, // 固定的缩放值
                  pitch: 47,
                  duration: 1000
                });
              }
              
              console.log('地图缩放到固定值并更改中心点完成');
            }
          });
          
          // 添加鼠标悬停效果
          map.on('mouseenter', 'tr-markers-layer', () => {
            if (map.getCanvas) {
              map.getCanvas().style.cursor = 'pointer';
            }
          });

          // 恢复默认鼠标样式
          map.on('mouseleave', 'tr-markers-layer', () => {
            if (map.getCanvas) {
              map.getCanvas().style.cursor = '';
            }
          });
          
          // 确保事件传播正常
          map.on('click', (e) => {
            // 如果点击的不是图标区域，不做特殊处理
            const features = map.queryRenderedFeatures(e.point, {
              layers: ['tr-markers-layer']
            });
            if (features.length === 0) {
              console.log('点击了地图空白区域');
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