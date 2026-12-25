/* ch06_chung.js — Phần dùng chung cho chương 6 (trình duyệt: window.CH06; Node: require). */
(function (root) {
  'use strict';
  var W = {};
  /* Saint-Venant: thanh dẹt bề rộng b, lực tập trung giữa đầu thanh. x = khoảng cách/b.
     Trị max, min (chia cho σtb) tại x = 1/4, 1/2, 1 theo lý thuyết đàn hồi; giữa các điểm nội suy. */
  var X = [0.25, 0.5, 1], HI = [2.575, 1.387, 1.027], LO = [0.198, 0.668, 0.973];
  function noi(v, x) {
    var i = x < 0.5 ? 0 : 1, k = (x - X[i]) / (X[i + 1] - X[i]), a = Math.abs(v[i] - 1), b = Math.abs(v[i + 1] - 1);
    return 1 + (v[0] > 1 ? 1 : -1) * a * Math.pow(b / a, k);
  }
  function tbMu(p) { var s = 0, n = 400; for (var i = 0; i < n; i++) s += Math.pow(Math.cos(Math.PI * ((i + 0.5) / n - 0.5)), 2 * p); return s / n; }
  W.sv = function (x) {
    var hi = noi(HI, x), lo = noi(LO, x), m = (1 - lo) / (hi - lo), a = 0.2, b = 8, i, p;
    for (i = 0; i < 40; i++) { p = (a + b) / 2; if (tbMu(p) > m) a = p; else b = p; }
    return { hi: hi, lo: lo, p: p, f: function (u) { return lo + (hi - lo) * Math.pow(Math.abs(Math.cos(Math.PI * u)), 2 * p); } };  // u = y/b trong [−0,5; 0,5]
  };
  function VLr() { return root && root.VL ? root.VL : require('./vl.js'); }
  /* Phân bố σ/σtb trên tiết diện qua tâm lỗ (dạng theo lời giải Kirsch, chỉnh cho trung bình = 1, đỉnh = K); r từ d/2 đến w/2 */
  W.lo = function (d, w) {
    var a = d / 2, K = VLr().Klo(d, w), f = function (r) { var q = a * a / (r * r); return (q + 3 * q * q) / 4; }, s = 0, n = 200, i;
    for (i = 0; i < n; i++) s += f(a + (w / 2 - a) * (i + 0.5) / n);
    s /= n; var m = (1 - K * s) / (1 - s);
    return { K: K, f: function (r) { return m + (K - m) * f(r); } };
  };
  /* Đường dòng lực quanh lỗ bán kính a: đường có tung độ ở xa = c (c ≠ 0), x trong [−L; L] */
  W.dong = function (a, c, L) {
    var p = [], n = 160, i;
    for (i = 1; i < n; i++) {
      var t = Math.PI * (1 - i / n), s = Math.sin(t), q = Math.abs(c) / s, r = (q + Math.sqrt(q * q + 4 * a * a)) / 2, x = r * Math.cos(t);
      if (Math.abs(x) < L) p.push([x, (c > 0 ? 1 : -1) * r * s]);
    }
    if (p.length) { p.unshift([-L, p[0][1]]); p.push([L, p[p.length - 1][1]]); }
    return p;
  };
  /* Mép trên của tấm có vai (đơn vị thật): từ x = −L (bề rộng D) sang x = L (bề rộng d), lượn bán kính rr */
  W.vai = function (D, d, rr, L) {
    var h = (D - d) / 2, a0 = 180, p = [], i;
    if (rr > h) a0 = 180 + Math.asin((rr - h) / rr) * 180 / Math.PI;
    var c = -rr * Math.cos(a0 * Math.PI / 180);
    p.push([-L, D / 2], [0, D / 2]);
    for (i = 0; i <= 24; i++) { var t = (a0 + (270 - a0) * i / 24) * Math.PI / 180; p.push([c + rr * Math.cos(t), d / 2 + rr + rr * Math.sin(t)]); }
    p.push([L, d / 2]);
    return p;
  };
  W.chuan = function (a) { while (a > 90) a -= 180; while (a <= -90) a += 180; return a; };
  W.kep = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  /* Điểm kéo: get() → [x,y]; set(x,y) */
  W.keo = function (board, color, get, set) {
    var p = board.create('point', get(), { size: 6, color: color, name: '', showInfobox: false });
    p.on('drag', function () { set(p.X(), p.Y()); p.moveTo(get()); });
    return { dong: function () { p.moveTo(get()); } };
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = W; else root.CH06 = W;
})(typeof window !== 'undefined' ? window : this);
