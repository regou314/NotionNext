/* 云朵酒店网页版 · 交互逻辑（由小程序页面 JS 转换） */
(function () {
  'use strict';

  var data = window.ROOM_DATA;
  var FAVORITE_KEY = 'selectroom_favorites';
  var HOTEL = {
    name: '云朵酒店',
    address: '越南胡志明市安富坊（Phường An Phú），Viet Sing 居民区，第5街区，NA5路，DC58地块，02-052号',
    city: '胡志明市',
    country: 'VIETNAM',
    area: '安富坊',
    roomCount: '4 种房型'
  };

  var state = {
    activeCategory: 'all',
    currentRoom: null,
    galleryIndex: 0,
    homeScroll: 0
  };

  var $ = function (id) { return document.getElementById(id); };
  var views = { home: $('view-home'), detail: $('view-detail') };
  var toastTimer = null;
  var galleryTouchX = null;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function showToast(message, duration) {
    var toast = $('toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, duration || 1200);
  }

  function showModal(title, content) {
    $('modalTitle').textContent = title;
    $('modalContent').textContent = content;
    $('modalMask').hidden = false;
  }

  function hideModal() { $('modalMask').hidden = true; }

  function readFavorites() {
    try { return JSON.parse(localStorage.getItem(FAVORITE_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function writeFavorites(favorites) {
    try { localStorage.setItem(FAVORITE_KEY, JSON.stringify(favorites)); }
    catch (e) { /* 隐私模式下忽略 */ }
  }

  /* ---------------- 路由 ---------------- */
  function navigate(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function parseRoute() {
    var hash = decodeURIComponent(location.hash.replace(/^#/, ''));
    var match = hash.match(/^\/room\/(.+)$/);
    return match ? { name: 'detail', id: match[1] } : { name: 'home' };
  }

  function render() {
    var route = parseRoute();
    if (route.name === 'detail') {
      if (state.currentRoute !== 'detail') state.homeScroll = window.scrollY;
      renderDetail(route.id);
      views.home.hidden = true;
      views.detail.hidden = false;
      state.currentRoute = 'detail';
      window.scrollTo(0, 0);
    } else {
      renderHome();
      document.title = '云朵酒店 · 房型一览';
      views.detail.hidden = true;
      views.home.hidden = false;
      state.currentRoute = 'home';
      window.scrollTo(0, state.homeScroll);
    }
    hideModal();
  }

  /* ---------------- 首页 ---------------- */
  function decorateRoom(room) {
    return {
      id: room.id,
      name: room.name,
      badge: room.badge,
      image: room.image,
      priceText: room.priceText,
      roomInfoText: room.area + '㎡ · ' + room.bed + ' · ' + room.capacity,
      facilityPreview: room.facilities.slice(0, 4).join(' · '),
      tagList: room.tags.slice(0, 3),
      originalPriceText: room.originalPriceText ? '₫' + room.originalPriceText : ''
    };
  }

  function renderCategories() {
    $('categoryList').innerHTML = data.categories.map(function (cat) {
      return '<button type="button" class="category-chip' +
        (cat.key === state.activeCategory ? ' active' : '') +
        '" data-key="' + escapeHtml(cat.key) + '">' + escapeHtml(cat.label) + '</button>';
    }).join('');
  }

  function renderHome() {
    // 静态酒店信息
    document.querySelector('.hero-title').textContent = HOTEL.name;
    var addressText = document.querySelector('.hotel-address-text');
    if (addressText) addressText.textContent = HOTEL.address;
    document.querySelector('.hero-brand').textContent = 'CLOUD HOTEL · ' + HOTEL.city.toUpperCase();
    document.querySelector('.rating-score').textContent = HOTEL.city;
    document.querySelector('.rating-text').textContent = HOTEL.country;
    var metaItems = document.querySelectorAll('.hero-meta-item');
    metaItems[0].textContent = HOTEL.area;
    metaItems[1].textContent = HOTEL.roomCount;

    renderCategories();

    var filtered = data.rooms.filter(function (room) {
      return state.activeCategory === 'all' || room.category === state.activeCategory;
    });

    $('emptyCard').hidden = filtered.length !== 0;

    $('roomList').innerHTML = filtered.map(function (raw) {
      var room = decorateRoom(raw);
      var tags = room.tagList.map(function (tag) {
        return '<span class="tag">' + escapeHtml(tag) + '</span>';
      }).join('');
      return '' +
        '<article class="room-card" data-id="' + escapeHtml(room.id) + '" tabindex="0" role="link">' +
          '<img class="room-image" src="' + escapeHtml(room.image) + '" alt="' + escapeHtml(room.name) + '" loading="lazy">' +
          '<div class="room-body">' +
            '<div class="room-heading">' +
              '<span class="room-name">' + escapeHtml(room.name) + '</span>' +
              '<span class="room-badge">' + escapeHtml(room.badge) + '</span>' +
            '</div>' +
            '<span class="room-info">' + escapeHtml(room.roomInfoText) + '</span>' +
            '<div class="tag-row">' + tags + '</div>' +
            '<span class="facility-preview">' + escapeHtml(room.facilityPreview) + '</span>' +
            '<div class="price-row">' +
              '<div class="price-wrap">' +
                '<span class="currency">₫</span>' +
                '<span class="price">' + escapeHtml(room.priceText) + '</span>' +
                '<span class="price-unit">/晚</span>' +
                (room.originalPriceText ? '<span class="original-price">' + escapeHtml(room.originalPriceText) + '</span>' : '') +
              '</div>' +
              '<div class="detail-link"><span>查看详情</span><span class="arrow">›</span></div>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function applyFilter() { renderHome(); }

  /* ---------------- 详情页 ---------------- */
  function renderDetail(id) {
    var room = data.getRoomById(id);
    if (!room) {
      showToast('房型不存在', 800);
      setTimeout(function () { navigate('#/'); }, 800);
      return;
    }
    state.currentRoom = room;
    document.title = room.name + ' · 云朵酒店';

    $('detailPrice').textContent = room.priceText;
    $('barPrice').textContent = room.priceText;
    $('detailOrigin').hidden = !room.originalPriceText;
    if (room.originalPriceText) $('detailOrigin').textContent = '₫' + room.originalPriceText;

    $('detailName').textContent = room.name;
    $('detailBadge').textContent = room.badge;
    $('detailDescription').textContent = room.description;
    $('detailBreakfast').textContent = room.breakfast;
    $('detailCancel').textContent = room.cancel;
    $('detailTags').innerHTML = room.tags.map(function (tag) {
      return '<span class="tag">' + escapeHtml(tag) + '</span>';
    }).join('');

    var info = [
      ['面积', room.area + '㎡'],
      ['床型', room.bed],
      ['入住人数', room.capacity],
      ['房型', room.categoryLabel]
    ];
    $('detailInfo').innerHTML = info.map(function (item) {
      return '<div class="info-item"><span class="info-label">' + escapeHtml(item[0]) +
        '</span><span class="info-value">' + escapeHtml(item[1]) + '</span></div>';
    }).join('');

    $('detailFacilities').innerHTML = room.facilities.map(function (item) {
      return '<div class="facility-item"><span class="facility-check">✓</span>' +
        '<span class="facility-text">' + escapeHtml(item) + '</span></div>';
    }).join('');

    // 相册
    $('galleryTrack').innerHTML = room.gallery.map(function (item) {
      return '<div class="gallery-slide">' +
        '<img class="gallery-image" src="' + escapeHtml(item.url) + '" alt="' + escapeHtml(item.label) + '">' +
        '<span class="gallery-label">' + escapeHtml(item.label) + '</span>' +
        '</div>';
    }).join('');
    state.galleryIndex = 0;
    updateGallery();

    var favorites = readFavorites();
    updateFavorite(!!favorites[room.id]);
  }

  function updateGallery() {
    var room = state.currentRoom;
    if (!room) return;
    var index = (state.galleryIndex + room.gallery.length) % room.gallery.length;
    state.galleryIndex = index;
    $('galleryTrack').style.transform = 'translateX(-' + (index * 100) + '%)';
    $('galleryDots').innerHTML = room.gallery.map(function (_, i) {
      return '<button type="button" class="gallery-dot' + (i === index ? ' active' : '') +
        '" data-index="' + i + '" aria-label="第 ' + (i + 1) + ' 张"></button>';
    }).join('');
  }

  function updateFavorite(isFavorite) {
    $('favoriteBtn').classList.toggle('active', isFavorite);
    $('favoriteIcon').textContent = isFavorite ? '♥' : '♡';
  }

  function toggleFavorite() {
    var room = state.currentRoom;
    if (!room) return;
    var favorites = readFavorites();
    var next = !$('favoriteBtn').classList.contains('active');
    if (next) favorites[room.id] = true;
    else delete favorites[room.id];
    writeFavorites(favorites);
    updateFavorite(next);
    showToast(next ? '已收藏' : '已取消收藏');
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindEvents() {
    window.addEventListener('hashchange', render);

    $('emptyReset').addEventListener('click', function () {
      state.activeCategory = 'all';
      renderCategories();
      applyFilter();
    });

    $('categoryList').addEventListener('click', function (e) {
      var chip = e.target.closest('.category-chip');
      if (!chip || chip.dataset.key === state.activeCategory) return;
      state.activeCategory = chip.dataset.key;
      renderCategories();
      applyFilter();
    });

    $('roomList').addEventListener('click', function (e) {
      var card = e.target.closest('.room-card');
      if (card) navigate('#/room/' + encodeURIComponent(card.dataset.id));
    });
    $('roomList').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.room-card');
      if (card) { e.preventDefault(); navigate('#/room/' + encodeURIComponent(card.dataset.id)); }
    });

    $('backBtn').addEventListener('click', function () { navigate('#/'); });
    $('favoriteBtn').addEventListener('click', toggleFavorite);
    $('bookBtn').addEventListener('click', function () {
      showModal('演示网页版', '预订功能尚未接入。这里可以对接客服、订单系统或跳转预订页面。');
    });
    $('contactLink').addEventListener('click', function () {
      showModal('微信联系', '请在页面下方「微信联系」卡片长按二维码识别，添加云朵酒店微信。');
    });

    $('modalConfirm').addEventListener('click', hideModal);
    $('modalMask').addEventListener('click', function (e) {
      if (e.target === $('modalMask')) hideModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hideModal();
    });

    // 相册：点圆点 + 触摸滑动 + 方向键
    $('galleryDots').addEventListener('click', function (e) {
      var dot = e.target.closest('.gallery-dot');
      if (!dot) return;
      state.galleryIndex = Number(dot.dataset.index);
      updateGallery();
    });
    var gallery = $('gallery');
    gallery.addEventListener('touchstart', function (e) {
      galleryTouchX = e.changedTouches[0].clientX;
    }, { passive: true });
    gallery.addEventListener('touchend', function (e) {
      if (galleryTouchX === null) return;
      var delta = e.changedTouches[0].clientX - galleryTouchX;
      if (Math.abs(delta) > 40) {
        state.galleryIndex += delta < 0 ? 1 : -1;
        updateGallery();
      }
      galleryTouchX = null;
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (views.detail.hidden) return;
      if (e.key === 'ArrowRight') { state.galleryIndex += 1; updateGallery(); }
      if (e.key === 'ArrowLeft') { state.galleryIndex -= 1; updateGallery(); }
    });
  }

  function start() {
    bindEvents();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
