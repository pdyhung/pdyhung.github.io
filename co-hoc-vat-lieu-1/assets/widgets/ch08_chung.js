/* ch08_chung.js — Hàm dùng chung Chương 8 (window.CH08; Node: require).
   CH08.giai(ds, tai): hệ thanh cùng gắn vào một vật cứng. ds = [{k (N/mm), x (hệ số chuyển vị), d0 (độ giãn tự do, mm), Ny (lực chảy, N)}]
     độ giãn thanh i: δi = x_i·q; lực Ni = k(δi − d0), kẹp trong ±Ny; cân bằng Σ x_i Ni = tai.  → {q, N, d, chay: [bool], sap: bool} */
(function (root) {
  'use strict';
  var H = {};
  H.luc = function (t, q) { var N = t.k * (q * t.x - (t.d0 || 0)), y = t.Ny == null ? Infinity : t.Ny; return Math.max(-y, Math.min(y, N)); };
  H.giai = function (ds, tai) {
    function f(q) { return ds.reduce(function (s, t) { return s + t.x * H.luc(t, q); }, 0) - tai; }
    var a = -1, b = 1, i, m, sap = false;
    for (i = 0; i < 60 && f(a) > 0; i++) a *= 2;
    for (i = 0; i < 60 && f(b) < 0; i++) b *= 2;
    if (f(b) < -1e-6 * (Math.abs(tai) + 1) || f(a) > 1e-6 * (Math.abs(tai) + 1)) sap = true;
    for (i = 0; i < 200; i++) { m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; }
    var q = (a + b) / 2;
    if (sap) q = NaN;
    return { q: q, sap: sap, N: ds.map(function (t) { return sap ? (tai > 0 ? 1 : -1) * t.Ny : H.luc(t, q); }), d: ds.map(function (t) { return q * t.x; }),
      chay: ds.map(function (t) { return sap || (t.Ny != null && Math.abs(t.k * (q * t.x - (t.d0 || 0))) >= t.Ny * (1 - 1e-7)); }) };
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = H; else {
    root.CH08 = H;
    if (root.GeoWidget) root.GeoWidget.register('ch08_chung', function () {});
  }
})(typeof window !== 'undefined' ? window : this);
