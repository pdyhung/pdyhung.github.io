/* ch01_luoi_bat_diem.js — Dimensions, Grid: bước bắt điểm = Spacing / Number of intervals */
(function () {
  'use strict';
  GeoWidget.register('ch01_luoi_bat_diem', function (ui, el) {
    var st = { W: 100, H: 40, sp: 5, n: 10, x: 34.3, z: 13.26 }, g = ui.group('Kích thước và lưới'), p = ui.group('Điểm muốn vẽ');
    [['W', 'Bề rộng mô hình (m)', 10, 300, 1], ['H', 'Chiều cao mô hình (m)', 5, 100, 1], ['sp', 'Spacing (m)', 0.5, 20, 0.5], ['n', 'Number of intervals', 1, 20, 1]].forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = a[0] === 'n' ? Math.max(1, Math.round(v)) : v; draw(); } }, g); });
    [['x', 'x (m)', 0, 300], ['z', 'Độ sâu (m)', 0, 100]].forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: 0.01, onChange: function (v) { st[a[0]] = v; draw(); } }, p); });
    var out = ui.readout([['b', 'Bước bắt điểm'], ['s', 'Điểm bắt được (x; y)'], ['e', 'Sai lệch'], ['o', 'Trong mô hình?']]);
    var K = MK.svg(ui, 600, 380, draw);
    function draw() {
      var C = K.C(); K.clear();
      var s = Math.min(530 / st.W, 290 / st.H), x0 = 55, y0 = 36, X = function (x) { return x0 + x * s; }, Y = function (z) { return y0 + z * s; }, i;
      var b = st.sp / st.n, sx = Math.round(st.x / b) * b, sz = Math.round(st.z / b) * b, inn = st.x <= st.W && st.z <= st.H;
      K.el('rect', { x: x0, y: y0, width: st.W * s, height: st.H * s, fill: C.panel, stroke: C.text, 'stroke-width': 2 });
      var stp = Math.max(1, Math.ceil(9 / (st.sp * s)));
      for (i = 0; i * st.sp <= st.W + 1e-9; i += stp) K.line(X(i * st.sp), y0, X(i * st.sp), Y(st.H), { stroke: C.border });
      for (i = 0; i * st.sp <= st.H + 1e-9; i += stp) K.line(x0, Y(i * st.sp), X(st.W), Y(i * st.sp), { stroke: C.border });
      K.text(x0, y0 - 10, 'y = 0 (mặt đất)', { 'font-size': 18, fill: C.muted }); K.text(X(st.W), Y(st.H) + 24, 'x = ' + MK.f(st.W, 0) + ' m; đáy y = −' + MK.f(st.H, 0) + ' m', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      if (inn) {
        /* khung phóng đại 4×4 bước quanh điểm */
        K.circle(X(st.x), Y(st.z), 6, { fill: C.red }); K.circle(X(sx), Y(sz), 9, { fill: 'none', stroke: C.green, 'stroke-width': 3 });
        K.text(X(st.x) + (X(st.x) > 380 ? -14 : 14), Y(st.z) - 12, 'điểm gõ', { 'font-size': 18, fill: C.red, 'text-anchor': X(st.x) > 380 ? 'end' : 'start' });
      }
      out('b', MK.f(b, 3) + ' m'); out('s', inn ? '(' + MK.f(sx, 2) + '; ' + MK.f(-sz, 2) + ')' : '—'); out('e', inn ? MK.f(Math.hypot(sx - st.x, sz - st.z) * 100, 1) + ' cm' : '—'); out('o', inn ? 'Có' : 'Không: tăng kích thước');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
