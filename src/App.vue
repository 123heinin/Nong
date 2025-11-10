<script setup>
import MapMost from './components/MapMost.vue' 
import { setupButtonInteractions } from '../src/code/demo.js'


import { onMounted,onUnmounted,ref } from 'vue'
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

const isBtn5Active = ref(false)
const isBtn6Active = ref(false)
const isBtn7Active = ref(false)
const handleBtnClick = (btnNumber) => {
  if (btnNumber === 5) {
    isBtn5Active.value = !isBtn5Active.value
    isBtn6Active.value = false
    isBtn7Active.value = false
  } else if (btnNumber === 6) {
    isBtn6Active.value = !isBtn6Active.value
    isBtn5Active.value = false
    isBtn7Active.value = false
  } else if (btnNumber === 7) {
    isBtn7Active.value = !isBtn7Active.value
    isBtn5Active.value = false
    isBtn6Active.value = false
  }
}
onMounted(() => {
  setupButtonInteractions()
})
// 定义响应式变量存储时间和日期
const currentTime = ref('');
const currentDate = ref('');
let timer = null;
// 格式化时间函数
const formatTime = () => {
  const now = new Date();
  // 格式化时间：小时(两位)：分钟(两位)
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  currentTime.value = `${hours}:${minutes}:${seconds}`;
  
  // 格式化日期：年/月/日
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  currentDate.value = `${year}/${month}/${day}`;
};

onMounted(() => {
  // 初始化时间显示
  formatTime();
  // 设置定时器，每分钟更新一次
  timer = setInterval(formatTime, 1000);
});

onUnmounted(() => {
  // 组件卸载时清除定时器
  if (timer) {
    clearInterval(timer);
  }
});
</script>

<template>
    <div class="container">   
      <!-- 导航栏 -->
      <div class="head">
        
        <div class="nav">
          <button class="btn5" :class="{'active': isBtn5Active}"
          @click="handleBtnClick(5)">
            <span class="text_">一张图</span>
          </button>
          <button class="btn6" :class="{'active': isBtn6Active}"
          @click="handleBtnClick(6)">
            <span class="text_">业务管理</span>
          </button>
          <button class="btn7" :class="{'active': isBtn7Active}"
          @click="handleBtnClick(7)">
            <span class="text_">系统管理</span>
          </button>
          <div class="dateTime">
            <div class="time">{{currentTime}}</div>
            <div class="date">{{currentDate}}</div>
          </div>
          
        </div>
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
        <!-- <div class="tushi">
          <div class="biaoti"></div>
          <div class="neirong"></div>
        </div> -->
         <!-- 初始化地图 -->
      <div class="map-container">
         <MapMost/>
      </div>
        <!-- 导航栏-->
         <div class="zhizhen-container" :class="{'expanded':showRIGHT}">
          <img src="/textures/zhizhen.png" class="zhizhen"/>
        </div>
        <!-- 右侧信息栏 -->
         <img v-if="showBtn3" src="/textures/bg1.png"
              alt="回收信息栏"
              class="btn3" 
              @click="toRight"></img>
          <img v-else src="/textures/bg2.png"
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
.dateTime{
  position:absolute;
  right:0%;
  top:20%;
  transform: translate(-30%);
  text-align: right;
  color: #fff;
  
}
.time{
font-size: 16px;
}
.date{
font-size: 14px;
}
.head .nav{
  height: 100%;
  width: 100%;
  background: url('/textures/nav.png') no-repeat;
  background-size: cover;
}
.btn5,.btn6,.btn7{
  height:100%;
  width: 10%;
  margin-top: 5px;
  background: transparent;
  border: none;
}
.btn5.active,.btn6.active,.btn7.active{
  background-image: url(/textures/bg3.png);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}
.text_{
  font-size: 24px;
  color: #fff;
  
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
  background-image: url(/textures/bg.png);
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
  background-image: url(/textures/xm1.png);

}
.btn1.active .icon1{
  background-image: url(/textures/xm2.png);
}
.icon2{
  background-image: url(/textures/gh1.png);
}
.btn2.active .icon2{
  background-image: url(/textures/gh2.png);
}
.tushi{
  margin: 200px 150px 2px 13%;
  width:20px;
  height:100px;
  background-color: #fff;
  z-index: 20;
}
.map-container{
  height: 100%;
  width: 100%;
  position: absolute;
  z-index: 1;
}
.zhizhen-container{
  position: fixed;
  top: 70px;
  right: 4px;
  transition: all 0.3s ease;
  z-index: 30;
}
.zhizhen-container.expanded{
  right: 280px;
  top:70px;
}
.zhizhen{
  height: 120px;
  width: 60px;
}
.right{
  height: 93%;
  width: 16.3%;
  background: url(/textures/form.png) no-repeat;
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