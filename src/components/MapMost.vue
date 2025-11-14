<script setup>
import { onMounted, watch, ref } from 'vue'; // 补充导入 ref 函数

const props = defineProps({
  legendStates: {
    type: Object,
    default: () => ({})
  }
});
let map = null;
const mapLoaded = ref(false);
const LAYER_CONFIG = {
  '水闸': { id: 'water-gate-layer', imageId: 'photo1', coordinates: [119.55905, 32.84950] },
  '排湿站': { id: 'drainage-layer', imageId: 'photo2', coordinates: [119.55195, 32.84690] },
  '泵站': { id: 'pump-layer', imageId: 'photo3', coordinates: [119.5458, 32.8532] },
  '沟渠': { id: 'ditch-layer', imageId: 'photo4', coordinates: [119.5550, 32.8480] },
  '农桥': { id: 'farm-bridge-layer', imageId: 'photo5', coordinates: [119.5520, 32.8490] },
  '其他': { id: 'other-layer', imageId: 'photo6', coordinates: [119.5500, 32.8470] }
};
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
    map = new mapmost.Map({
      container: 'map', 
      style: style,
      center: [119.55382, 32.84981],
      zoom: 14.8,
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
    const THREE = mapmost.THREE;
    map.on('load',function(){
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
    //      const TILESET_URL = "http://192.168.100.199:8000/tileset.json";
    //         map.addLayer(
    //             {
    //                 id: 'tile-3d-layer',
    //                 type: "3DTiles",
    //                 data: TILESET_URL,
    //             }
    //         );
    })

    map.on('layer.load', function(e) {
      console.log('图层加载完成:', e.layer.id);
    });
    
    map.on('layer.error', function(e) {
      console.error('图层加载错误:', e);
    });

    map.on('load', () => {
      try {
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
        

        const images = [
          { id: 'photo1', url: '/textures/1.png' },
          { id: 'photo2', url: '/textures/2.png' },
          { id: 'photo3', url: '/textures/3.png' },
          { id: 'photo4', url: '/textures/4.png' },
          { id: 'photo5', url: '/textures/5.png' },
          { id: 'photo6', url: '/textures/6.png' }
        ];

        const loadPromises = images.map(img => {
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

        Promise.all(loadPromises).then(() => {
  
        Object.values(LAYER_CONFIG).forEach(config => {
        map.addSource(config.id + '-source', {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: [{
              type: 'Feature',
              geometry: { type: 'Point', coordinates: config.coordinates },
              properties: { imageId: config.imageId }
            }]
          }
        });
          map.addLayer({
            id: config.id,
            type: 'symbol',
            source: config.id + '-source',
            layout: {
              'icon-image': ['get', 'imageId'],
              'icon-size': [
                'interpolate', ['linear'], ['zoom'],
                15, 0.9,
                20, 1.2,
                22, 10
              ],
              'icon-allow-overlap': true,
              'icon-ignore-placement': true,
              'visibility': 'none'
            }
          }); 
        });
      
      updateLayersVisibility(props.legendStates);
        });
      } catch (error) {  // 添加 catch 块捕获异常
        console.error('地图加载过程中发生错误:', error);
      }
    }); 
}); 
const updateLayersVisibility = (states) => {
  if (!map) return;
  Object.entries(states).forEach(([label, isChecked]) => {
    const config = LAYER_CONFIG[label];
    if (config && map.getLayer(config.id)) {
      map.setLayoutProperty(config.id, 'visibility', isChecked ? 'visible' : 'none');
    }
  });
};
watch(
  () => props.legendStates,
  (newStates) => {
    updateLayersVisibility(newStates);
  },
  { deep: true }
);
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