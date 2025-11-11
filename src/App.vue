<script setup>
import { onMounted,onUnmounted,ref } from 'vue'
import anTu from './components/anTu.vue';
import Business from './components/Business.vue';
import System from './components/System.vue';
const currentPage = ref(5);


const isBtn5Active = ref(true)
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
            <span class="text_">设备管理</span>
          </button>
          <div class="dateTime">
            <div class="time">{{currentTime}}</div>
            <div class="date">{{currentDate}}</div>
          </div>   
        </div>
      </div>
      <div class="contend">
        <anTu v-if="isBtn5Active"/>
        <Business v-if="isBtn6Active"/>
        <System v-if="isBtn7Active"/>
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
</style>