<script setup>
import { onMounted } from 'vue';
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
    

     let map = new mapmost.Map({
        container: 'map', 
        style: style,
        center: [119.55095, 32.8480],
        zoom: 16.3,
        pitch:30,
        bearing:-2,
        userId: '318620cd8026601049c7531012f305ad3397823d34f785cf74b141b77a138c7a', // 授权码
        env3D: {
            envMap: '/public/textures/farmland_overcast_1k.hdr',
            defaultLights: true,
            exposure:0.5
        }
    });
    const THREE = mapmost.THREE;
    map.on('load', function () {

        map.addSource('model', {
            type: 'geojson',
            data: '/public/textures/nong.geojson'
        });
            let models_obj = ["assets/demo/Fin_CT_1.FBX",
                          "assets/demo/Fin_HC_1.FBX",
                          "assets/demo/Fin_JCY_1.FBX",
                          "assets/demo/Fin_Lu_1.FBX",
                          "assets/demo/Fin_NG_1.FBX",
                          "assets/demo/Fin_NT_1.FBX",
                          "assets/demo/Fin_TK_1.FBX",
                          "assets/demo/Fin_TK_2.FBX",
                          "assets/demo/Fin_TK_3.FBX",
                          "assets/demo/Fin_TRJCY_1.FBX"
                        ].map(item => ({
            type: 'fbx', url: item}));
        let options = {
            id: 'model_id',
            type: 'model',
            models: models_obj,
            center: [119.55382, 32.84981]
          }
          map.addLayer(options);
    })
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