/* ch08__lib.js — tiện ích dùng chung cho các widget Chương 8 (nén lệch tâm xiên): dựng tiết diện, vật liệu, lưới Mx–My,
   giao tia mômen với đường đồng mức, khả năng một phương theo độ lệch tâm, lực dọc chính xác theo hai độ lệch tâm (Bresler). */
(function () {
  'use strict';
  var L = window.CotLib;
  var C8 = {};
  C8.sec = function (s) { return s.type === 'circle' ? L.circle(s) : L.rect(s); };
  C8.mat = function (st) { return st.code === 'aci' ? L.aciMat(st.fc, st.fy, { tie: st.tie }) : L.tcvnMat(st.B, st.thep); };
  C8.nice = function (span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; };
  /* lưới và trục Mx (ngang) – My (đứng) */
  C8.axes = function (Mh, C, bb, F) {
    var x0 = bb[0], x1 = bb[2], y0 = bb[3], y1 = bb[1], st = C8.nice(Math.min(x1 - x0, y1 - y0)), k;
    for (k = Math.ceil(x0 / st) * st; k <= x1; k += st) { Mh.line([k, y0], [k, y1], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([k, 0], F(k, 0), { size: 11, color: C.muted, ay: 'top' }); }
    for (k = Math.ceil(y0 / st) * st; k <= y1; k += st) { Mh.line([x0, k], [x1, k], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
    Mh.line([x0, 0], [x1, 0], { color: C.muted, width: 1.5 }); Mh.line([0, y0], [0, y1], { color: C.muted, width: 1.5 });
    Mh.text([x1, 0], 'Mx (kN·m) ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
    Mh.text([0, y1 - (y1 - y0) * 0.01], '  My (kN·m)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
  };
  /* giao tia t·(ux,uy), t > 0 với đường đồng mức khép kín ct → t (độ dài theo tia) hoặc null */
  C8.ray = function (ct, ux, uy) {
    var best = null;
    for (var i = 0; i < ct.length; i++) {
      var P = ct[i], Q = ct[(i + 1) % ct.length], ex = Q.Mx - P.Mx, ey = Q.My - P.My, den = ux * ey - uy * ex;
      if (Math.abs(den) < 1e-12) continue;
      var t = (P.Mx * ey - P.My * ex) / den, s = (P.Mx * uy - P.My * ux) / den;
      if (t > 0 && s >= -1e-9 && s <= 1 + 1e-9 && (best === null || t < best)) best = t;
    }
    return best;
  };
  /* Lực dọc danh nghĩa (hoặc tính toán với TCVN) khi chỉ có một độ lệch tâm e (mm) theo hướng th (90: e_y, uốn quanh x; 0: e_x) */
  C8.PnUni = function (sec, mat, e, th) {
    var depth = Math.max(sec.b, sec.h), lo = depth * 1e-3, hi = depth * 50, s;
    var f = function (c) { s = L.state(sec, mat, th, c); return s.N <= 0 ? Infinity : s.M / s.N * 1000 - e; };
    if (e <= 0) return { N: L.N0(sec, mat), c: hi };
    for (var i = 0; i < 70; i++) { var c = 0.5 * (lo + hi); if (f(c) > 0) lo = c; else hi = c; }
    s = L.state(sec, mat, th, 0.5 * (lo + hi)); return s;
  };
  /* Lực dọc chính xác (tương thích biến dạng) khi đồng thời có e_x, e_y: Mx = N·e_y, My = N·e_x. Chia đôi theo N, mỗi lần dựng đường đồng mức thô. */
  C8.PnExact = function (sec, mat, ex, ey, o) {
    o = o || {}; var nTh = o.nTh || 36, it = o.it || 22;
    var Ntop = L.N0(sec, mat) * 0.999, lo = 0, hi = Ntop, e = Math.hypot(ex, ey);
    if (e < 1e-9) return Ntop;
    var ux = ey / e, uy = ex / e;
    for (var i = 0; i < it; i++) {
      var N = 0.5 * (lo + hi), ct = L.contour(sec, mat, N, { nTh: nTh }), t = C8.ray(ct, ux, uy);
      if (t !== null && N * e / 1000 <= t) lo = N; else hi = N;
    }
    return 0.5 * (lo + hi);
  };
  window.Ch08 = C8;
})();
