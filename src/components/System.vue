<script setup>

import { ref,onMounted } from 'vue';
import MapMost2 from './MapMost2.vue' 
import MapMost4 from './MapMost4.vue' 
const activeBtn = ref('btn1');
const handleBtnClick = (btnId) => {
  activeBtn.value = btnId;
}
const showInfoPanel = ref(true);

// 修正事件处理函数
const toggleInfoPanel = () => {
  
  showInfoPanel.value = !showInfoPanel.value;  // 切换信息栏的显示状态
};
 </script>
<template>
  <!-- 系统管理页面占位内容 -->
  <div class="container">
    <div class="left">
      <div class="btn">
        <button class="btn1" :class="{active:activeBtn==='btn1'}"
        @click="handleBtnClick('btn1')">
            <span class="icon1"></span>
            <span class="text">气候监测</span>
          </button>
          <button class="btn2" :class="{active:activeBtn==='btn2'}"
        @click="handleBtnClick('btn2')">
            <span class="icon2"></span>
            <span class="text">土壤监测</span>
          </button>
           <button class="btn3" :class="{active:activeBtn==='btn3'}"
        @click="handleBtnClick('btn3')">
            <span class="icon3"></span>
            <span class="text">作物本体监测</span>
          </button>
          <button class="btn4" :class="{active:activeBtn==='btn4'}"
        @click="handleBtnClick('btn4')">
            <span class="icon4"></span>
            <span class="text">数字化管理与决策</span>
          </button>
      </div>
          
    </div>
    <div class="right">
      <div v-if="activeBtn==='btn1'">
        <MapMost2/>

      </div>
      <div v-if="activeBtn==='btn2'">
        <MapMost4/>
        
        
      </div>
      
    </div>
  </div>
</template>



<style scoped>
.container {
  width: 100%;
  height: 100%;
}

.left{
  height: 93%;
  width: 13%;
  position: absolute;
  background-color: #fff;
}
.btn{
    margin-top: 20px;
}
.btn1,.btn2,.btn3,.btn4{
  height: 10%;
  width: 100%;
  padding: 10px 16px 10px 30px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  outline: none; 
}
.btn1.active, .btn2.active,.btn3.active,.btn4.active {
  background-image: url(/textures/bg.png);
  background-size: cover;
  background-repeat: no-repeat;
}

.icon1 ,.icon2,.icon3,.icon4{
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
  background-image: url(/textures/31.png);

}
.btn1.active .icon1{
  background-image: url(/textures/32.png);
}
.icon2{
  background-image: url(/textures/11.png);
  background-size: cover;
}
.btn2.active .icon2{
  background-image: url(/textures/12.png);
}
.icon3{
  background-image: url(/textures/41.png);
  background-size: cover;
}
.btn3.active .icon3{
  background-image: url(/textures/42.png);
}
.icon4{
  background-image: url(/textures/21.png);
  background-size: cover;
}
.btn4.active .icon4{
  background-image: url(/textures/22.png);
}
.right{
  position: absolute;
  width: 89%;
  top: 7%;
  height: 93%;
  left: 13%;
  background-color:rgb(239,243,246) ;
} 

</style>