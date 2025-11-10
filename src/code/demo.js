
export function setupButtonInteractions() {
  const btn1 = document.querySelector('.btn1');
  const btn2 = document.querySelector('.btn2');
  //默认btn1是active状态
  btn1.classList.add('active');

  btn1.addEventListener('click', () => {
    btn1.classList.add('active');
    btn2.classList.remove('active');
     try {
      // 获取地图容器并调用暴露的重置函数
      const mapElement = document.getElementById('map');
      if (mapElement && mapElement.__vueParentComponent) {
        const mapComponent = mapElement.__vueParentComponent;
        if (mapComponent && mapComponent.exposed && mapComponent.exposed.resetMapView) {
          // 调用重置函数而不是直接操作地图实例
          mapComponent.exposed.resetMapView();
        }
      }
    } catch (error) {
      console.error('重置地图视图时出错:', error);
    }
  });
  
  btn2.addEventListener('click', () => {
    btn2.classList.add('active');
    btn1.classList.remove('active');
  });
}