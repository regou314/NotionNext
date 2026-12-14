/* 房型数据 —— 由小程序 utils/rooms.js 转换而来 */
window.ROOM_DATA = (function () {
  var rooms = [
    {
      id: 'window-single',
      name: '带窗单人房',
      category: 'single',
      categoryLabel: '单人房',
      badge: '自然采光',
      image: 'assets/rooms/single-window-room.png',
      gallery: [
        { url: 'assets/rooms/single-window-room.png', label: '卧室与窗户' },
        { url: 'assets/rooms/city-view.png', label: '窗外视野' },
        { url: 'assets/rooms/bathroom.png', label: '卫浴' }
      ],
      price: 600000,
      priceText: '600,000',
      originalPrice: 0,
      originalPriceText: '',
      area: 22,
      bed: '1.2m 单人床',
      capacity: '1 人',
      breakfast: '可到前台咨询',
      cancel: '预订前请与酒店确认',
      tags: ['大窗户', '单人入住', '免费 Wi-Fi'],
      facilities: ['大尺寸窗户', '单人床', '空调', '独立卫浴', '免费 Wi-Fi', '书桌'],
      description: '配备明亮窗户的单人房，适合喜欢自然采光的独自出行旅客。具体配置以酒店现场为准。'
    },
    {
      id: 'balcony-single',
      name: '带阳台单人房',
      category: 'single',
      categoryLabel: '单人房',
      badge: '独立阳台',
      image: 'assets/rooms/balcony-single-room.png',
      gallery: [
        { url: 'assets/rooms/balcony-single-room.png', label: '卧室与阳台' },
        { url: 'assets/rooms/city-view.png', label: '阳台视野' },
        { url: 'assets/rooms/bathroom.png', label: '卫浴' }
      ],
      price: 700000,
      priceText: '700,000',
      originalPrice: 0,
      originalPriceText: '',
      area: 24,
      bed: '1.2m 单人床',
      capacity: '1 人',
      breakfast: '可到前台咨询',
      cancel: '预订前请与酒店确认',
      tags: ['独立阳台', '单人入住', '免费 Wi-Fi'],
      facilities: ['独立阳台', '单人床', '空调', '独立卫浴', '免费 Wi-Fi', '书桌'],
      description: '房间连接独立阳台，采光与通风更舒适，适合独自出行或商务停留。具体配置以酒店现场为准。'
    },
    {
      id: 'window-double',
      name: '带窗户双人房',
      category: 'double',
      categoryLabel: '双人房',
      badge: '自然采光',
      image: 'assets/rooms/deluxe-king.png',
      gallery: [
        { url: 'assets/rooms/deluxe-king.png', label: '卧室与窗户' },
        { url: 'assets/rooms/city-view.png', label: '窗外视野' },
        { url: 'assets/rooms/bathroom.png', label: '卫浴' }
      ],
      price: 800000,
      priceText: '800,000',
      originalPrice: 0,
      originalPriceText: '',
      area: 28,
      bed: '1.6m 双人床',
      capacity: '2 人',
      breakfast: '可到前台咨询',
      cancel: '预订前请与酒店确认',
      tags: ['窗户', '双人入住', '免费 Wi-Fi'],
      facilities: ['窗户', '双人床', '空调', '独立卫浴', '免费 Wi-Fi', '液晶电视'],
      description: '带窗户的双人房，空间明亮通透，适合两位旅客同行入住。具体配置以酒店现场为准。'
    },
    {
      id: 'balcony-double',
      name: '带阳台双人房',
      category: 'double',
      categoryLabel: '双人房',
      badge: '独立阳台',
      image: 'assets/rooms/balcony-room.png',
      gallery: [
        { url: 'assets/rooms/balcony-room.png', label: '卧室与阳台' },
        { url: 'assets/rooms/city-view.png', label: '阳台视野' },
        { url: 'assets/rooms/bathroom.png', label: '卫浴' }
      ],
      price: 900000,
      priceText: '900,000',
      originalPrice: 0,
      originalPriceText: '',
      area: 30,
      bed: '1.6m 双人床',
      capacity: '2 人',
      breakfast: '可到前台咨询',
      cancel: '预订前请与酒店确认',
      tags: ['独立阳台', '双人入住', '免费 Wi-Fi'],
      facilities: ['独立阳台', '空调', '独立卫浴', '免费 Wi-Fi', '液晶电视', '迷你冰箱'],
      description: '房间连接独立阳台，白天可自然采光，适合两位旅客入住。具体配置以酒店现场为准。'
    }
  ];

  var categories = [
    { key: 'all', label: '全部房型' },
    { key: 'double', label: '双人房' },
    { key: 'single', label: '单人房' }
  ];

  function getRoomById(id) {
    for (var i = 0; i < rooms.length; i += 1) {
      if (rooms[i].id === id) return rooms[i];
    }
    return null;
  }

  return { rooms: rooms, categories: categories, getRoomById: getRoomById };
})();
