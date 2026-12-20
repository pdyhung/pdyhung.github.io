(function () {
  'use strict';
  /* Bài 11.3 — Khung cổng có giằng ngang tại C (không chuyển vị ngang): hai ẩn θB, θC. */
  GeoWidget.register('ch11_khung_khong_lech', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    GeoWidget.SD.portal(ui, el, { sway: false, def: cfg });
  });
})();
