<script setup>

import { ref,onMounted } from 'vue';

import MapMost1 from './MapMost1.vue';

const activeBtn = ref('btn1');
const handleBtnClick = (btnId) => {
  activeBtn.value = btnId;
}
const showInfoPanel = ref(true);

// 修正事件处理函数
const toggleInfoPanel = () => {
  showInfoPanel.value = !showInfoPanel.value;  // 切换信息栏的显示状态
};

const currentPage = ref(1);
const currentImage = ref('/textures/mr.png');
const mapMost1Ref = ref(null);
const toggleImage = () => {
  currentImage.value = currentImage.value === '/textures/mr.png' ? '/textures/xz.png' : '/textures/mr.png';
   if (mapMost1Ref.value && typeof mapMost1Ref.value.toggleImage === 'function') {
    mapMost1Ref.value.toggleImage();
  } else {
    console.warn('地图组件未加载或toggleImage方法不可用');
  }
}
 </script>
<template>
  <!-- 系统管理页面占位内容 -->
  <div class="container">
    <div class="left">
      <div class="btn">
        <button class="btn1" :class="{active:activeBtn==='btn1'}"
        @click="handleBtnClick('btn1')">
            <span class="icon1"></span>
            <span class="text">项目管理</span>
          </button>
          <button class="btn2" :class="{active:activeBtn==='btn2'}"
        @click="handleBtnClick('btn2')">
            <span class="icon2"></span>
            <span class="text">监理日记</span>
          </button>
           <button class="btn3" :class="{active:activeBtn==='btn3'}"
        @click="handleBtnClick('btn3')">
            <span class="icon3"></span>
            <span class="text">巡查管护</span>
          </button>
          <button class="btn4" :class="{active:activeBtn==='btn4'}"
        @click="handleBtnClick('btn4')">
            <span class="icon4"></span>
            <span class="text">施工日记</span>
          </button>
      </div>
          
    </div>
    <div class="right">
      <div v-if="activeBtn==='btn1'">
        <img src="/public/textures/anTu.png" alt="一张图" class="beijing">
      </div>
      <div v-else-if="activeBtn==='btn2'">
        <MapMost1 ref="mapMost1Ref"/>

          <img v-if="showInfoPanel" src="/public/textures/bg1.png"
              alt="回收信息栏"
              class="btn5" 
              @click="toggleInfoPanel"></img>
          <img v-else src="/public/textures/bg2.png"
              alt="展开信息栏"
              class="btn6" 
              @click="toggleInfoPanel"></img>

        <div class="riji" v-if="showInfoPanel">
          <div class="pagination">
      <button 
        @click="currentPage--" 
        :disabled="currentPage === 1"  
        class="prev-next"
      >上一页</button>
        <button 
        v-for="page in [1,2,3,4,5]" 
        :key="page" 
        @click="currentPage = page" 
        :class="{ active: currentPage === page }"
        id="btn11"
      >
        {{ page }}
      </button>
      <button 
        @click="currentPage++" 
        :disabled="currentPage === 5"  
        class="prev-next"
      >下一页</button>
       <button 
        @click="currentPage = 5" 
        class="tail"
      >
        尾页
      </button>

    </div>
    <div class="attachments">
      <img v-if="currentPage === 1" src="/textures/page1.png" alt="page1">
      <img v-if="currentPage === 2" src="/textures/page2.png" alt="page2">
          </div>
       <button class="chakan" v-if="currentPage===1||currentPage===2" 
       @click="toggleImage">
       <span class="span">查看地图</span>
        <img :src="currentImage" alt="mr">  
        </button>
        </div>
      </div>
      <div v-else-if="activeBtn==='btn3'">
        
      </div>
      <div v-else-if="activeBtn==='btn4'">
        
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
.beijing{
  margin-top: 2%;
  max-width: 100%;
  max-height: 100%;
  margin-left: auto;
  margin-right: auto;
  object-fit: contain;
}
.btn5{
  position: absolute;
  top:39%;
  right:22%; 
  z-index: 20;
}
.btn6{
  position: absolute;
  top:39%;
  right:2.2%;
  z-index: 20;
}
.riji{
  height: 100%;
  width: 23%;
  background-color: #fff;
  background-size: cover;
  z-index: 10;
  position: absolute;
  right:0px;
}

/* 分页栏样式 */
.pagination {
  position: relative;
  top:93%;
  right: 4.5%;
  height: 20px;
  width:auto;
  z-index: 1; /* 层级最低，在图片和按钮下方 */
  & > *:not(:last-child) {
    margin-right: 3px; 
  }
}

.pagination button {
  padding: 3px 8px;
  width:auto;
  height: 100%;
  box-sizing: border-box;
  line-height: 1.2;
  border: 1px solid #ccc;
  background: #fff;
  cursor: pointer;
  z-index: 20;
  position: relative;
}
.pagination #btn11{
  font-size: 12px;
  width: 20px;
  height: 20px;
}
.pagination button.active {
  background: #0384fd;
  color: white;
  border-color: #0384fd;
}

.pagination button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.chakan{
  width: 273px;
  height: auto;
  position: absolute;
  top:73%;
  right: 21.5%;
  border-radius: 10px;
  border: none;
  z-index: 30;
}
.chakan img{
  width: 100%;
  height: 100%;
}
.chakan span{
  position: absolute;
  color:white;
  transform: translate(100%, 0%);
  font-size: 16pt;
  z-index: 40;
}
.attachments {
height: 100%;
  width: 23%;
z-index: 2;
}

</style>