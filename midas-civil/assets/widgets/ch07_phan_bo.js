/* ch07_phan_bo.js — Hệ số phân bố ngang: quy tắc đòn bẩy và công thức AASHTO LRFD cho dầm trong (Bài 3, Chương 7).
   CH7.df(o) với o = {nb, S (m), c (m: đá vỉa nằm ngoài trục dầm biên một đoạn c, c < 0 nếu nằm trong), L (m), ts (mm), kgr = Kg/(L·ts³)} */
(function () {
  'use strict';
  var CH7 = window.CH7 = window.CH7 || {};
  CH7.df = function (o) {
    var S = o.S, Smm = S * 1000, L = o.L, r = {};
    var w1 = -o.c + 0.6, lane1 = [w1, w1 + 1.8], lane2 = [w1 + 3.0, w1 + 4.8];
    function lever(ws, mm) { var s = 0; ws.forEach(function (w) { if (w < S) s += 0.5 * (S - w) / S; }); return mm * s; }
    r.wheels1 = lane1; r.wheels2 = lane2;
    r.lev1 = lever(lane1, 1.2);
    r.lev2 = lever(lane1.concat(lane2), 1.0);
    r.gi1 = 0.06 + Math.pow(Smm / 4300, 0.4) * Math.pow(S / L, 0.3) * Math.pow(o.kgr, 0.1);
    r.gi2 = 0.075 + Math.pow(Smm / 2900, 0.6) * Math.pow(S / L, 0.2) * Math.pow(o.kgr, 0.1);
    r.gint = Math.max(r.gi1, r.gi2);
    r.de = o.c * 1000;
    r.e = 0.77 + Math.min(Math.max(r.de, -300), 1700) / 2800;
    r.gext2 = r.e * r.gi2;
    r.gext = Math.max(r.lev1, r.gext2);
    r.ok = Smm >= 1100 && Smm <= 4900 && L >= 6 && L <= 73 && o.ts >= 110 && o.ts <= 300 && o.nb >= 4;
    return r;
  };
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch07_phan_bo', function (ui, el) {
    var st = { nb: 5, S: 2.4, c: -0.8, L: 32.4, ts: 200, kgr: 1 };
    var g = ui.group('Mặt cắt ngang và nhịp');
    function num(label, key, mn, mx, step) {
      ui.number({ label: label, value: st[key], min: mn, max: mx, step: step, onChange: function (v) { st[key] = key === 'nb' ? Math.max(2, Math.round(v)) : v; draw(); } }, g);
    }
    num('Số dầm chủ', 'nb', 2, 9, 1);
    num('Khoảng cách dầm S (m)', 'S', 1.1, 4.9, 0.05);
    num('Đá vỉa nằm ngoài trục dầm biên c (m, âm nếu nằm trong)', 'c', -3, 2, 0.05);
    num('Nhịp L (m)', 'L', 6, 73, 0.1);
    num('Chiều dày bản ts (mm)', 'ts', 110, 300, 5);
    num('Tỉ số Kg/(L·ts³)', 'kgr', 0.5, 2, 0.05);
    var out = ui.readout([['lev1', 'Dầm biên, đòn bẩy, 1 làn (m = 1,2)'], ['lev2', 'Dầm biên, đòn bẩy, 2 làn (m = 1,0)'], ['gi1', 'Dầm trong, 1 làn'], ['gi2', 'Dầm trong, 2 làn trở lên'], ['gint', 'Dầm trong: lấy lớn nhất'], ['e', 'Hệ số hiệu chỉnh dầm biên e'], ['gext', 'Dầm biên: lấy lớn nhất'], ['chk', 'Phạm vi áp dụng công thức']]);
    var K = MK.svg(ui, 600, 300, draw);
    function draw() {
      var C = K.C(); K.clear();
      var r = CH7.df(st), S = st.S, tot = (st.nb - 1) * S, ext = Math.max(0, -st.c) + 0.4;
      var xl = Math.min(-0.6 - Math.max(st.c, 0), -0.8), xr = tot - xl, sc = 540 / (xr - xl);
      function X(x) { return 30 + (x - xl) * sc; }
      var yd = 130;
      K.poly([[X(xl), yd], [X(xr), yd], [X(xr), yd + 12], [X(xl), yd + 12]], { fill: C.concrete, stroke: C.border });
      var i;
      for (i = 0; i < st.nb; i++) {
        K.poly([[X(i * S) - 9, yd + 12], [X(i * S) + 9, yd + 12], [X(i * S) + 9, yd + 66], [X(i * S) - 9, yd + 66]], { fill: C.steel, stroke: C.border });
        K.text(X(i * S), yd + 92, 'D' + (i + 1), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      }
      var kl = -st.c, kr = tot + st.c;
      [kl, kr].forEach(function (k) { K.line(X(k), yd - 30, X(k), yd, { stroke: C.muted, 'stroke-width': 4 }); });
      K.text(X(kl), yd - 36, 'đá vỉa', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var all = r.wheels1.concat(r.wheels2);
      all.forEach(function (w, j) {
        if (X(w) > X(xr) - 4) return;
        K.arrow(X(w), yd - 58, X(w), yd - 4, j < 2 ? C.red : C.orange, 3);
      });
      K.text(X(r.wheels1[0]) , yd - 66, 'làn 1', { 'text-anchor': 'middle', 'font-size': 18, fill: C.red });
      K.text(X(r.wheels2[0]), yd - 66, 'làn 2', { 'text-anchor': 'middle', 'font-size': 18, fill: C.orange });
      K.circle(X(S), yd + 6, 8, { fill: C.bg, stroke: C.purple, 'stroke-width': 3 });
      K.text(X(S), yd + 118, 'khớp giả định tại D2', { 'text-anchor': 'middle', 'font-size': 18, fill: C.purple });
      K.dim(X(0), X(S), yd + 150, 'S = ' + MK.f(S, 2) + ' m', C.muted);
      out('lev1', MK.f(r.lev1, 3)); out('lev2', MK.f(r.lev2, 3));
      out('gi1', MK.f(r.gi1, 3)); out('gi2', MK.f(r.gi2, 3)); out('gint', MK.f(r.gint, 3));
      out('e', MK.f(r.e, 3)); out('gext', MK.f(r.gext, 3));
      out('chk', r.ok ? 'trong phạm vi' : 'ngoài phạm vi (S, L, ts hoặc số dầm)');
      st.res = r;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
