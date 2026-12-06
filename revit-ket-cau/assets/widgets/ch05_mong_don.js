/* ch05_mong_don.js — Bài 3: Family móng đơn có tham số B, L, H1, H2, cổ móng (bc, lc, Hc). Cần: widgets: ['rvt3d','ch05_lib','ch05_mong_don'] */
(function () {
  'use strict';
  var f = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch05_mong_don', function (ui, el) {
    var st = { B: 1600, L: 2000, H1: 400, H2: 300, bc: 400, lc: 500, Hc: 600, zt: -600 };
    var g = ui.group('Tham số Type của family (mm)');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; build(false); } }, g); }
    num('B — bề rộng đế (mm)', 'B', 600, 4000, 50); num('L — chiều dài đế (mm)', 'L', 600, 5000, 50);
    num('H1 — chiều cao đế (mm)', 'H1', 200, 1200, 50); num('H2 — chiều cao phần vát (mm)', 'H2', 0, 1200, 50);
    num('bc — cổ móng theo B (mm)', 'bc', 200, 1500, 10); num('lc — cổ móng theo L (mm)', 'lc', 200, 1500, 10);
    num('Hc — chiều cao cổ móng (mm)', 'Hc', 100, 2000, 50);
    var g2 = ui.group('Tham số Instance');
    ui.number({ label: 'Cao độ đỉnh cổ móng (mm)', value: st.zt, min: -4000, max: 0, step: 50, onChange: function (v) { st.zt = v; build(false); } }, g2);
    var out = ui.readout([['p', 'Kiểm tra ràng buộc'], ['v1', 'V đế = B·L·H1'], ['v2', 'V phần vát (lăng trụ cụt)'], ['v3', 'V cổ = bc·lc·Hc'], ['v', 'Tổng thể tích 1 móng'], ['H', 'Tổng chiều cao H'], ['zb', 'Cao độ đáy móng'], ['ab', 'Diện tích đáy (tiếp xúc đất)']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.6, 2.8, 4.4], aria: 'Móng đơn gồm đế, phần vát và cổ móng' }), world = null;
    function build(reset) {
      var B = st.B, L = st.L, bc = Math.min(st.bc, B), lc = Math.min(st.lc, L);
      var v1 = B * L * st.H1 / 1e9, v2 = CH05.prismatoid(B, L, bc, lc, st.H2), v3 = bc * lc * st.Hc / 1e9;
      var H = st.H1 + st.H2 + st.Hc;
      out('p', (st.bc > B || st.lc > L) ? 'Cổ móng lớn hơn đế: đã giới hạn bc ≤ B, lc ≤ L' : 'Đạt: bc ≤ B và lc ≤ L');
      out('v1', f(v1, 3) + ' m³'); out('v2', f(v2, 3) + ' m³'); out('v3', f(v3, 3) + ' m³'); out('v', f(v1 + v2 + v3, 3) + ' m³');
      out('H', H + ' mm'); out('zb', (st.zt - H) + ' mm (' + f((st.zt - H) / 1000, 2) + ' m)'); out('ab', f(B * L / 1e6, 2) + ' m²');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var m = 1e-3, b = B * m, l = L * m, h1 = st.H1 * m, h2 = st.H2 * m, hc = st.Hc * m, tot = H * m;
      var span = Math.max(b, l, tot);
      world.position.set(0, -tot / 2, 0);
      S.setView(Math.max(1, span * 1.0), -tot / 2, { reset: reset, targetY: 0, noGrid: true });
      RVT.box(S, world, [-b / 2, -l / 2, 0], [b / 2, l / 2, h1], RVT.COL.found, 1);
      if (h2 > 0) CH05.loft(S, world, [CH05.rect(0, 0, b, l, h1), CH05.rect(0, 0, bc * m, lc * m, h1 + h2)], RVT.COL.found, 1);
      RVT.box(S, world, [-bc * m / 2, -lc * m / 2, h1 + h2], [bc * m / 2, lc * m / 2, tot], RVT.COL.column, 1);
      var z = 0.06 * span, sz = 0.07 * span;
      world.add(S.label('B = ' + B, RVT.P(0, -l / 2 - 0.1 * span, 0), sz));
      world.add(S.label('L = ' + L, RVT.P(b / 2 + 0.12 * span, 0, 0), sz));
      world.add(S.label('H1 = ' + st.H1, RVT.P(-b / 2 - 0.12 * span, -l / 2, h1 / 2), sz));
      world.add(S.label('Cổ ' + bc + '×' + lc, RVT.P(0, 0, tot + z), sz));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
