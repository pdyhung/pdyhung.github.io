/* ch05_cot_doi_tiet.js — Bài 5: cột đổi tiết diện (đoạn dưới b1×h1, đoạn chuyển, đoạn trên b2×h2). Cần: widgets: ['rvt3d','ch05_lib','ch05_cot_doi_tiet'] */
(function () {
  'use strict';
  var f = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch05_cot_doi_tiet', function (ui, el) {
    var st = { mode: el.getAttribute('data-mode') || 'step', b1: 300, h1: 400, b2: 220, h2: 300, H1: 2400, Ht: 400, H2: 1200, Hs: 3600 };
    RVT.selectIn(ui, { label: 'Cách đổi tiết diện', value: st.mode, options: [['step', 'Đổi đột ngột (2 Extrusion)'], ['taper', 'Thu dần (Blend ở giữa)']], onChange: function (v) { st.mode = v; build(false); } });
    var g = ui.group('Tham số family (mm)');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; build(false); } }, g); }
    num('b1 — đoạn dưới, rộng (mm)', 'b1', 150, 800, 10); num('h1 — đoạn dưới, dài (mm)', 'h1', 150, 800, 10);
    num('b2 — đoạn trên, rộng (mm)', 'b2', 150, 800, 10); num('h2 — đoạn trên, dài (mm)', 'h2', 150, 800, 10);
    num('H1 — cao đoạn dưới (mm)', 'H1', 300, 4000, 50); num('Ht — cao đoạn chuyển (mm)', 'Ht', 100, 1500, 50); num('H2 — cao đoạn trên (mm)', 'H2', 300, 4000, 50);
    num('Hs — chiều cao tầng cần khớp (mm)', 'Hs', 2000, 6000, 50);
    var out = ui.readout([['v1', 'V đoạn dưới'], ['vt', 'V đoạn chuyển'], ['v2', 'V đoạn trên'], ['v', 'Tổng thể tích'], ['H', 'Tổng chiều cao'], ['ck', 'So với chiều cao tầng']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 1.6, 4], aria: 'Cột đổi tiết diện theo chiều cao' }), world = null;
    function build(reset) {
      var Ht = st.mode === 'taper' ? st.Ht : 0, H = st.H1 + Ht + st.H2;
      var v1 = st.b1 * st.h1 * st.H1 / 1e9, vt = Ht ? CH05.prismatoid(st.b1, st.h1, st.b2, st.h2, Ht) : 0, v2 = st.b2 * st.h2 * st.H2 / 1e9;
      out('v1', f(v1, 3) + ' m³'); out('vt', Ht ? f(vt, 3) + ' m³' : '(không có)'); out('v2', f(v2, 3) + ' m³'); out('v', f(v1 + vt + v2, 3) + ' m³');
      out('H', H + ' mm'); out('ck', H === st.Hs ? 'Khớp chiều cao tầng' : (H < st.Hs ? 'Thiếu ' + (st.Hs - H) + ' mm' : 'Thừa ' + (H - st.Hs) + ' mm'));
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var m = 1e-3, h = H * m; world.position.set(0, -h / 2, 0);
      S.setView(Math.max(1.4, h * 0.65), -h / 2, { reset: reset, targetY: 0, noGrid: true });
      var z1 = st.H1 * m, z2 = (st.H1 + Ht) * m;
      RVT.box(S, world, [-st.b1 * m / 2, -st.h1 * m / 2, 0], [st.b1 * m / 2, st.h1 * m / 2, z1], RVT.COL.column, 1);
      if (Ht) CH05.loft(S, world, [CH05.rect(0, 0, st.b1 * m, st.h1 * m, z1), CH05.rect(0, 0, st.b2 * m, st.h2 * m, z2)], RVT.COL.column, 1);
      RVT.box(S, world, [-st.b2 * m / 2, -st.h2 * m / 2, z2], [st.b2 * m / 2, st.h2 * m / 2, h], RVT.COL.column, 1);
      var sz = 0.07 * h;
      world.add(S.label(st.b1 + '×' + st.h1, RVT.P(0.45 * h, 0, z1 / 2), sz));
      world.add(S.label(st.b2 + '×' + st.h2, RVT.P(0.45 * h, 0, (z2 + h) / 2), sz));
      world.add(S.label('H = ' + H, RVT.P(-0.45 * h, 0, h / 2), sz));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
