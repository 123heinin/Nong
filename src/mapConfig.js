// 定义完整的地图样式配置
export const mapStyle = {
  version: 8, // 必需的版本号
  sources: {
    // 定义您的数据源
    farmland: {
      type: 'geojson',
      data: '/public/nong.geojson' // 农田数据文件路径，文件应放在public目录下
    },
    // 可选：添加底图数据源
    baseMap: {
      type: 'raster',
      tiles: [''], // 替换为实际的瓦片服务器URL
      tileSize: 256
    }
  },
  layers: [
    // 可选：添加底图图层
    {
      id: 'baseMap-layer',
      type: 'raster',
      source: 'baseMap'
    },
    // 添加农田图层
    {
      id: 'farmland-layer',
      type: 'fill',
      source: 'farmland',
      paint: {
        'fill-color': '#793030ff',
        'fill-opacity': 0.8
      }
    }
  ]
};

// 导出地图初始化配置
export const mapOptions = {
  center: [116.397228, 39.909604], // 默认中心点坐标
  zoom: 10, // 默认缩放级别
  minZoom: 5,
  maxZoom: 18
};