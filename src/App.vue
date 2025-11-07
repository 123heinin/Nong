<script setup>
import MapMost from './components/MapMost.vue' 
import { setupButtonInteractions } from '../src/code/demo.js'

import { onMounted,ref } from 'vue'
const showRIGHT = ref(true)
const showBtn3 = ref(true)

const toRight=()=>{
  showRIGHT.value=false
  showBtn3.value=false
}
const toLeft=()=>{
  showRIGHT.value=true
  showBtn3.value=true
}
onMounted(() => {
  setupButtonInteractions()
})
</script>

<template>
    <div class="container">   
      <!-- 导航栏 -->
      <div class="head">
        
        <div class="nav">
          <button>一张图</button>
          <button>业务管理</button>
          <button>系统管理</button></div>
      </div>
      <div class="contend">
        <!-- 左侧信息栏 -->
        <div class="left">
        <div class="btn">
          <button class="btn1">
            <span class="icon1"></span>
            <span class="text">项目地图</span>
          </button>
          <button class="btn2">
            <span class="icon2"></span>
            <span class="text">规划设计</span>
          </button>
        </div>       
        </div>
         <!-- 初始化地图 -->
      <div class="map-container">
         <MapMost/>
      </div>
        <!-- 右侧信息栏 -->
         <img v-if="showBtn3" src="/public/textures/bg1.png"
              alt="回收信息栏"
              class="btn3" 
              @click="toRight"></img>
          <img v-else src="/public/textures/bg2.png"
              alt="展开信息栏"
              class="btn4" 
              @click="toLeft"></img>
        <div class="right" v-if="showRIGHT"></div>
      </div>
    </div>
    
</template>

<style scoped >
.container {
  width: 100%;
  height: 100%;
}
.head{
  height: 7%;
  width: 100%;
  position: relative;
  z-index: 10;
}
.head .nav{
  height: 100%;
  width: 100%;
  background: url('/public/textures/nav.png') no-repeat;
  background-size: cover;
}
.left{
  height: 93%;
  width: 13%;
  position: absolute;
  background-color: #fff;
  z-index: 10;
}

.btn{
    margin-top: 20px;
}
.btn1,.btn2{
  height: 10%;
  width: 100%;
  padding: 10px 16px 10px 30px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  outline: none; /* 移除默认的焦点轮廓 */
}
.btn1:focus, .btn2:focus {
  background-image: url(/public/textures/bg.png);
  background-size: cover;
  background-repeat: no-repeat;
}

.icon1 ,.icon2{
  display: inline-block;
  width: 20px;
  height: 20px;
  background-size: cover;
  margin-right: 10px;
}

.text{
  color: rgb(102, 102, 102);
  font-size:18px;
}
.active .text{
  color: rgb(0,0,0);
}
.icon1{
  background-image: url(/public/textures/xm1.png);

}
.btn1.active .icon1{
  background-image: url(/public/textures/xm2.png);
}
.icon2{
  background-image: url(/public/textures/gh1.png);
}
.btn2.active .icon2{
  background-image: url(/public/textures/gh2.png);
}
.map-container{
  height: 100%;
  width: 100%;
  position: absolute;
  z-index: 1;
}
.right{
  height: 93%;
  width: 16.3%;
  background: url(/public/textures/form.png) no-repeat;
  background-size: cover;
  z-index: 10;
  position: absolute;
  right:0px;
}
.btn3{
  position: absolute;
  top:46%;
  right:15.3%; 
  z-index: 20;
}
.btn4{
  position: absolute;
  top:46%;
  right:0%;
  z-index: 20;
}
</style>