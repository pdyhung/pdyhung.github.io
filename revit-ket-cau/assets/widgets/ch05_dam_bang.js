/* ch05_dam_bang.js — Bài 4: dầm móng băng tiết diện chữ T ngược (bản đế + sườn). Cần: widgets: ['rvt3d','ch05_lib','ch05_dam_bang'] */
(function () {
  'use strict';
  var f = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch05_dam_bang', function (ui, el) {
    var st = { L: 11400, B: 1000, h1: 300, b: 300, h2: 500 };
    var g = ui.group('Tham số family (mm)');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; build(false); } }, g); }
    num('L — chiều dài (mm)', 'L', 1000, 30000, 100); num('B — bề rộng bản đế (mm)', 'B', 400, 3000, 50); num('h1 — dày bản đế (mm)', 'h1', 150, 800, 10);
    num('b — bề rộng sườn (mm)', 'b', 150, 800, 10); num('h2 — cao sườn trên bản (mm)', 'h2', 100, 1500, 10);
    var out = ui.readout([['p', 'Kiểm tra'], ['A1', 'Bản đế B·h1'], ['A2', 'Sườn b·h2'], ['A', 'Tiết diện A'], ['h', 'Tổng chiều cao h1 + h2'], ['v', 'Thể tích V = A·L'], ['vm', 'Bê tông trên 1 m dài']]);
    var S = GeoWidget.scene3d(ui, { cam: [4, 3, 5.4], aria: 'Dầm móng băng tiết diện chữ T ngược' }), world = null;
    function build(reset) {
      var b = Math.min(st.b, st.B), a1 = st.B * st.h1 / 1e6, a2 = b * st.h2 / 1e6, A = a1 + a2;
      out('p', st.b > st.B ? 'Sườn rộng hơn bản đế: đã giới hạn b ≤ B' : 'Đạt: b ≤ B');
      out('A1', f(a1, 3) + ' m²'); out('A2', f(a2, 3) + ' m²'); out('A', f(A, 3) + ' m²'); out('h', (st.h1 + st.h2) + ' mm');
      out('v', f(A * st.L / 1000, 3) + ' m³'); out('vm', f(A, 3) + ' m³/m');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var m = 1e-3, Lm = Math.min(st.L * m, 6), B = st.B * m, h1 = st.h1 * m, h2 = st.h2 * m, bw = b * m, H = h1 + h2, span = Math.max(Lm, B, H);
      world.position.set(0, -H / 2, 0);
      S.setView(Math.max(1, span * 0.75), -H / 2, { reset: reset, targetY: 0, noGrid: true });
      RVT.box(S, world, [-Lm / 2, -B / 2, 0], [Lm / 2, B / 2, h1], RVT.COL.found, 1);
      RVT.box(S, world, [-Lm / 2, -bw / 2, h1], [Lm / 2, bw / 2, H], RVT.COL.beam, 1);
      var sz = 0.06 * span;
      world.add(S.label('B = ' + st.B, RVT.P(Lm / 2 + 0.05 * span, -B / 2 - 0.1 * span, 0), sz));
      world.add(S.label('b = ' + st.b, RVT.P(Lm / 2 + 0.05 * span, 0, H + 0.08 * span), sz));
      world.add(S.label('L = ' + st.L + (st.L * m > 6 ? ' (vẽ rút gọn 6 m)' : ''), RVT.P(0, -B / 2 - 0.12 * span, 0), sz));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
