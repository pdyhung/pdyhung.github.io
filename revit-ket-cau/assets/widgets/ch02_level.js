/* ch02_level.js — Bài 1: Cao độ (Level), Base/Top Offset của cột. 3D, dùng rvt3d. */
(function () {
  'use strict';
  GeoWidget.register('ch02_level', function (ui, el) {
    var st = { n: 3, h1: 3600, h2: 3300, bo: 0, to: -50, base: 0 };
    var f = function (x, d) { return RVT.f(x, d); };
    var gr = ui.group('Cao độ và cột (nhập số)');
    ui.number({ label: 'Số tầng', value: st.n, min: 1, max: 8, step: 1, onChange: function (v) { st.n = Math.round(v); build(true); } }, gr);
    ui.number({ label: 'Cao tầng 1, h1 (mm)', value: st.h1, min: 2400, max: 6000, step: 50, onChange: function (v) { st.h1 = v; build(false); } }, gr);
    ui.number({ label: 'Cao các tầng trên, h2 (mm)', value: st.h2, min: 2400, max: 6000, step: 50, onChange: function (v) { st.h2 = v; build(false); } }, gr);
    ui.number({ label: 'Cao độ Tầng 1 so với mốc dự án (m)', value: st.base, min: -20, max: 50, step: 0.1, onChange: function (v) { st.base = v; build(false); } }, gr);
    ui.number({ label: 'Base Offset cột T1 (mm)', value: st.bo, min: -1000, max: 1000, step: 10, onChange: function (v) { st.bo = v; build(false); } }, gr);
    ui.number({ label: 'Top Offset cột T1 (mm)', value: st.to, min: -1000, max: 1000, step: 10, onChange: function (v) { st.to = v; build(false); } }, gr);
    var out = ui.readout([['lv', 'Cao độ các Level (so với Tầng 1)'], ['abs', 'Cao độ tuyệt đối (so với mốc)'], ['H', 'Tổng chiều cao đến mái'], ['len', 'Chiều dài cột tầng 1'], ['v', 'Thể tích cột 220×220 tầng 1'], ['zt', 'Cao độ chân – đỉnh cột (so với Tầng 1)']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 1.0, 5.2], aria: 'Các Level và cột tầng 1 với Base Offset, Top Offset' }), world = null;
    function sgn(z) { return Math.abs(z) < 5e-4 ? '±0,000' : (z > 0 ? '+' : '−') + f(Math.abs(z), 3).replace(/^(\d+)$/, '$1'); }
    function fz(z) { var a = Math.abs(z); var s = a.toFixed(3).replace('.', ','); return a < 5e-4 ? '±0,000' : (z > 0 ? '+' : '−') + s; }
    function levels() {
      var z = [0], i; for (i = 1; i <= st.n; i++) z.push((st.h1 + (i - 1) * st.h2) / 1000); return z;
    }
    function build(reset) {
      var z = levels(), n = st.n, H = z[n];
      var names = z.map(function (v, i) { return i < n ? 'Tầng ' + (i + 1) : 'Mái'; });
      out('lv', z.map(function (v, i) { return names[i] + ' ' + fz(v); }).join(' · '));
      out('abs', z.map(function (v, i) { return names[i] + ' ' + fz(v + st.base).replace(/^±/, ''); }).join(' · '));
      out('H', f(H, 3) + ' m');
      var len = (st.h1 + st.to - st.bo) / 1000;
      out('len', f(len, 3) + ' m  (= h1 + Top − Base = ' + st.h1 + ' + (' + st.to + ') − (' + st.bo + ') mm)');
      out('v', f(0.22 * 0.22 * len, 4) + ' m³');
      out('zt', fz(st.bo / 1000) + ' → ' + fz(z[1] + st.to / 1000));
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      S.setView(Math.max(3, H * 0.62 + 1.6), -0.3, { reset: reset, targetY: H / 2, noGrid: true });
      var bb = [-2, -2, 2, 2];
      z.forEach(function (v, i) { RVT.level(S, world, v, names[i] + ' ' + fz(v), bb); });
      var c = 0.14;
      RVT.box(S, world, [-c, -c, st.bo / 1000], [c, c, z[1] + st.to / 1000], RVT.COL.column, 1);
      for (var i = 1; i < z.length - 1; i++) RVT.box(S, world, [-c, -c, z[i]], [c, c, z[i + 1]], RVT.COL.column, 0.25, { edges: false });
      world.add(S.label('h1 = ' + f(st.h1 / 1000, 2) + ' m', RVT.P(0.5, -0.5, z[1] / 2), 0.2));
      if (n > 1) world.add(S.label('h2 = ' + f(st.h2 / 1000, 2) + ' m', RVT.P(0.5, -0.5, z[1] + (z[2] - z[1]) / 2), 0.2));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
