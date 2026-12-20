(function () {
  'use strict';
  /* Bài 11.4 — Khung cổng tự do chuyển vị ngang: ẩn θB, θC, Δ và phương trình lực cắt tầng. */
  GeoWidget.register('ch11_khung_co_lech', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    GeoWidget.SD.portal(ui, el, { sway: true, def: Object.assign({ H: 20, P: 0 }, cfg) });
  });
})();
