
export function setupButtonInteractions() {
  const btn1 = document.querySelector('.btn1');
  const btn2 = document.querySelector('.btn2');
  //默认btn1是active状态
  btn1.classList.add('active');

  btn1.addEventListener('click', () => {
    btn1.classList.add('active');
    btn2.classList.remove('active');
    initMapOnLoad();
  });
   btn2.addEventListener('click', () => {
    btn2.classList.add('active');
    btn1.classList.remove('active');
  });

  function initMapOnLoad() {
    try {
      const mapElement = document.getElementById('map');
      if (mapElement && mapElement.__vueParentComponent) {
        const mapComponent = mapElement.__vueParentComponent;
        if (mapComponent && mapComponent.exposed) {
          // 直接调用照片加载方法（与btn1点击逻辑一致）
          mapComponent.exposed.removePhotosFromMap?.();
          mapComponent.exposed.addPhotosToPoints?.();
          mapComponent.exposed.resetMapView?.();
        }
      }
    } catch (error) {
      console.error('页面初始化加载照片出错:', error);
    }
  }
   initMapOnLoad();
  
}