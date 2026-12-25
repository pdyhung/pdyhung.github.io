/* ch07_chung.js — Hình dạng dùng chung Chương 7 (cảm biến điện trở, phần tử lò xo…). window.CH07; Node: require. */
(function (root) {
  'use strict';
  var D = Math.PI / 180, H = {};
  function quay(c, ang) { var C = Math.cos(ang * D), S = Math.sin(ang * D); return function (x, y) { return [c[0] + x * C - y * S, c[1] + x * S + y * C]; }; }
  /* Cảm biến: c = tâm, ang = phương đo (độ), L = dài lưới, W = rộng lưới. → {de: [đế], luoi: [lưới + hai chân hàn]} */
  H.cam = function (c, ang, L, W) {
    var P = quay(c, ang), a = L / 2, b = W / 2, l = [], i, n = 6, y;
    for (i = 0; i <= n - 1; i++) { y = -b + W * i / (n - 1); if (i % 2) l.push(P(a, y), P(-a, y)); else l.push(P(-a, y), P(a, y)); }
    var chan = [[P(-a, -b), P(-a - 0.22 * L, -b)], [P(-a, b), P(-a - 0.22 * L, b)]];
    return { de: [[P(-a - 0.3 * L, -b - 0.18 * W), P(a + 0.12 * L, -b - 0.18 * W), P(a + 0.12 * L, b + 0.18 * W), P(-a - 0.3 * L, b + 0.18 * W), P(-a - 0.3 * L, -b - 0.18 * W)]], luoi: [l].concat(chan) };
  };
  /* board2d cắt bớt khung khi bảng hẹp (cao tối thiểu 320 px): nới bbox cho đúng tỉ lệ thật của bảng */
  H.fit = function (ui, b, ratio, maxH) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(maxH || 520, Math.round(w * ratio))), asp = w / h, bw = b[2] - b[0], bh = b[1] - b[3], d;
    if (bw / bh > asp) { d = (bw / asp - bh) / 2; return [b[0], b[1] + d, b[2], b[3] - d]; }
    d = (bh * asp - bw) / 2; return [b[0] - d, b[1], b[2] + d, b[3]];
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = H; else {
    root.CH07 = H;
    if (root.GeoWidget) root.GeoWidget.register('ch07_chung', function () {});
  }
})(typeof window !== 'undefined' ? window : this);
