<script setup>
import MapMost from './MapMost.vue' 
import MapMost3 from './MapMost3.vue'

import { onMounted, onUnmounted, ref, computed, watch } from 'vue'

const mapMost3Ref = ref(null);

const activeBtn = ref('btn1');
const handleBtnClick = (btnId) => {
  activeBtn.value = btnId;
}
const activeBtn1 = ref('btn1');
const handleBtnClick1 = (btnId) => {
  activeBtn1.value = btnId;
}
// 新增：材料选择事件处理
const handleMaterialSelect = (materialType) => {
  if (!mapMost3Ref.value) return;
  
  // 根据选择的材料类型加载对应的FBX模型
  let modelUrl = '';
  switch(materialType) {
    case 'btn5':
      modelUrl = '/src/assets/demo/Fin_TK_1.FBX'; // 土坎模型
      break;
    case 'btn6':
      modelUrl = '/src/assets/demo/Fin_TK_2.FBX'; // 干砌石坎模型
      break;
    case 'btn7':
      modelUrl = '/src/assets/demo/Fin_TK_3.FBX'; // 浆砌石坎模型
      break;
    default:
      return;
  }
  
  // 调用MapMost3组件更新田坎模型
  mapMost3Ref.value.updateTiankanModel(modelUrl);
}

const showInfoPanel = ref(true);
const legendItems = ref([
  { label: '水闸', checked: false },
  { label: '排湿站', checked: false },
  { label: '泵站', checked: false },
  { label: '沟渠', checked: false },
  { label: '农桥', checked: false },
  { label: '其他', checked: false },
]);
//增加计算属性
const legendStates = computed(() => {
  return legendItems.value.reduce((obj, item) => {
    obj[item.label] = item.checked; 
    return obj;
  }, {});
});
const legendItems1 = ref([
  { label: '田坎', checked: false },
  { label: '农沟', checked: false },
  { label: '池塘', checked: false },
  { label: '机耕路', checked: false },
  { label: '汇车口', checked: false },
]);
const showKuang = computed(() => {
  const tiankanItem = legendItems1.value.find(item => item.label === '田坎');
  return tiankanItem ? tiankanItem.checked : false;
});
const modelViewSettings = {
  '田坎': { zoom: 16.5, pitch: 20 },    // 田坎模型视角
  '农沟': { zoom: 16.2, pitch: 15 },    // 农沟模型视角
  '池塘': { zoom: 17.0, pitch: 25 }     // 池塘模型视角
};
watch(
  () => legendItems1.value,
  (newVal) => {
    if (mapMost3Ref.value) {
      // 打印勾选状态，调试是否正确捕获
      const checkedItems = newVal.filter(item => item.checked).map(item => item.label);
      console.log("当前勾选项:", checkedItems);
      
      // 调用地图组件更新方法
      mapMost3Ref.value.updateModelsVisibility(checkedItems);
       const lastCheckedItem = checkedItems[checkedItems.length - 1];
      if (lastCheckedItem && modelViewSettings[lastCheckedItem]) {
        const { zoom, pitch } = modelViewSettings[lastCheckedItem];
        mapMost3Ref.value.setMapView(zoom, pitch);
      }
    }
  },
  { deep: true }
);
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
</script>

<template>
    <div class="container">   
        <!-- 左侧信息栏 -->
        <div class="left">
        <div class="btn">
          <button class="btn1" :class="{active:activeBtn==='btn1'}"
        @click="handleBtnClick('btn1')">
            <span class="icon1"></span>
            <span class="text">项目地图</span>
          </button>
          <button class="btn2" :class="{active:activeBtn==='btn2'}"
        @click="handleBtnClick('btn2')">
            <span class="icon2"></span>
            <span class="text">规划设计</span>
          </button>
        </div>       
        </div>
        <div class="right">
         <div v-if="activeBtn==='btn1'">
          <div class="mid">
            <MapMost :legend-states="legendStates"/>
            <!--导航框-->
         <div class="zhizhen-container" :class="{'expanded':showRIGHT}">
          <img src="/public/textures/zhizhen.png" class="zhizhen"/>
        </div>
            <div class="tushi1">
          <span class="tu">图例</span>
          <ul class="legend-list">
          <li v-for="item in legendItems" :key="item.label">
          <input 
          type="checkbox" 
          :id="item.label" 
          v-model="item.checked" 
          class="custom-checkbox"
        >
        <label :for="item.label">{{ item.label }}</label>
         </li>
        </ul>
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
        <div class="tupian" v-if="showRIGHT"></div>
          </div>
        
          </div>
       <div v-if="activeBtn==='btn2'">
         <div class="mid">
            <MapMost3 ref="mapMost3Ref"/>
            <div class="kuang" v-show="showKuang">
              <span class="cailiao">&nbsp&nbsp&nbsp材料比选</span>
              <!-- 修改：添加材料选择事件 -->
              <button class="btn5" :class="{active:activeBtn1==='btn5'}" 
                @click="handleBtnClick1('btn5'); handleMaterialSelect('btn5')">
                <img src="/public/textures/tu.png" class="kuang1"/>
                <span class="title1">土坎</span>
                <span class="wenben1">成本低，易冲刷</span>
              </button>
               <button class="btn6" :class="{active:activeBtn1==='btn6'}" 
                @click="handleBtnClick1('btn6'); handleMaterialSelect('btn6')">
                <img src="/public/textures/gan.png"  class="kuang2"/>
                <span class="title2">干砌石坎</span>
                <span class="wenben2">透水性强，施工简便</span>
              </button>
               <button class="btn7" :class="{active:activeBtn1==='btn7'}" 
                @click="handleBtnClick1('btn7'); handleMaterialSelect('btn7')">
                <img src="/public/textures/jiang.png" class="kuang3"/>
                <span class="title3">浆砌石坎</span>
                <span class="wenben3">耐久好，成本高</span>
              </button>
               <button class="btn8" :class="{active:activeBtn1==='btn8'}" @click="handleBtnClick1('btn8')">
                <img src="/public/textures/zhuan.png" class="kuang4"/>
                <span class="title4">砖砌石坎</span>
                <span class="wenben4">特殊地形/景观需求</span>
              </button>

            </div>
            <div class="tushi2">
          <span class="tu">模型图层</span>
          <ul class="legend-list">
          <li v-for="item in legendItems1" :key="item.label">
          <input 
          type="checkbox" 
          :id="item.label" 
          v-model="item.checked" 
          class="custom-checkbox"
        >
        <label :for="item.label">{{ item.label }}</label>
         </li>
        </ul>
        </div>
          </div>
      </div>
      </div>
        
    </div>
    
</template>

<style scoped >
/* 样式部分保持不变 */
.container {
  width: 100%;
  height: 100%;
}
button{
  width:100%;
  height:20%;
  background-color: transparent;
  border: none;
}
.kuang1,.kuang2,.kuang3,.kuang4{
  float: left;
  margin-left: 7%;
  margin-right: -5%;
  overflow: hidden;
  width: 25%;
  height: 75%;
  left: 2%;
}
.title1,.title2,.title3,.title4{
  display:block;
  width: 62%;
  float: left;
  text-align: left;
  margin-left: 8%;
  font-size: 16px;
  font-weight: bold;
  color: rgb(0, 0, 0);
}
.wenben1,.wenben2,.wenben3,.wenben4{
  float: left;
  margin-left: 8%;
  display: block;
  font-size: 12px;
  color: rgb(102, 102, 102);
}
.cailiao{
  text-align: left;
  border-radius: 4px 4px 0 0;
  display: inline-block;
  height: 10%;
  width: 100%;
  color: #fff;
  background-color: #1770f5 ;
  padding-top: 9px;
}
.kuang{
  background-color:#fff ;
  position:absolute;
  top: 43%;
  left: 1%;
  border-radius: 4px;
  width: 12%;
  height: 31%;
  z-index: 10;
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
.btn1.active, .btn2.active {
  background-image: url(/public/textures/bg.png);
  background-size: cover;
  background-repeat: no-repeat;
}
.btn5.active,.btn6.active,.btn7.active,.btn8.active{
  background-image: url(/public/textures/click.png);
  background-size: cover;
  background-position: center;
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
  background-size: cover;
}
.btn2.active .icon2{
  background-image: url(/public/textures/gh2.png);
}
.right{
  position: absolute;
  width: 89%;
  top: 7%;
  height: 93%;
  left: 13%;
}
.tushi1{
  position: absolute;
  top:75%;
  left:1%;
  width:120px;
  height:220px;
  background-color:#fff;
  z-index: 10;
  border-radius: 4px;
}
.tu{
  display: inline-block;
  background-color: #afc2df;
  top:74%;
  left:13.8%;
  height: 30px;
  width: 105px;
  padding-left: 15px;
  text-align: left;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
}
.tushi2{
  position: absolute;
  top:77%;
  left:1%;
  width:120px;
  height:198px;
  background-color:#fff;
  z-index: 10;
  border-radius: 4px;
}
.legend-list {
  list-style: none;
  padding: 10px 0px 0px 15px;
  margin: 0px 0px 0px 15px;
}

.legend-list li {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  cursor: pointer;
}

/* 隐藏原生复选框 */
.custom-checkbox {
  appearance: none;
  -webkit-appearance: none;
  width: 15px;
  height: 15px;
  border: 2.4px solid #1770f5; /* 蓝色边框，可自定义 */
  margin-right: 8px;
  margin-left: 3px;
  outline: none;
  position: relative;
}

/* 勾选状态样式 */
.custom-checkbox:checked {
  background-color: #1770f5;
}

/* 对勾 */
.custom-checkbox:checked::after {
  content: "✓";
  color: #fff;
  font-size: 13px;
  position: absolute;
  bottom: -2px;
  left: 1.4px;
}
.legend-list label {
  font-size: 14px;
  cursor: pointer;
}
.map-container{
  height: 100%;
  width: 100%;
  position: absolute;
  z-index: 1;
}
.zhizhen-container{
  position: fixed;
  top: 7%;
  right: 0.2%;
  transition: all 0.3s ease;
  z-index: 30;
}
.zhizhen-container.expanded{
  right: 16%;
  top:7%;
}
.zhizhen{
  height: 120px;
  width: 60px;
}
.tupian{
  height:100%;
  bottom:0%;
  width: 18.3%;
  background: url(/textures/form.png) no-repeat;
  background-size: cover;
  z-index: 10;
  position: absolute;
  right:39px;
}
.btn3{
  position: absolute;
  top:46%;
  right:19.68%; 
  z-index: 20;
}
.btn4{
  position: absolute;
  top:46%;
  right:2%;
  z-index: 20;
}
</style>