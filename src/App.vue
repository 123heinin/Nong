<script setup>
import MapMost from './components/MapMost.vue' 
</script>

<template>
    <div class="container">
      <!-- 初始化地图 -->
      <div class="map-container">
         <MapMost/>
      </div>
      <!-- 导航栏 -->
      <div class="head">
        <div class="nav"></div>
      </div>
      <div class="contend">
        <!-- 左侧信息栏 -->
        <div class="left"></div>
        <!-- 地图容器 -->
        
        <!-- 右侧信息栏 -->
        <div class="right"></div>
      </div>
    </div>
    
</template>

<style scoped >
.container {
  width: 100%;
  height: 100%;
}
.head{
  height: 10%;
  width: 100%;
}
.head .nav{
  height: 10%;
  width: 100%;
  background: url('/public/textures/nav.png') no-repeat;
  background-size: cover;
}

</style>