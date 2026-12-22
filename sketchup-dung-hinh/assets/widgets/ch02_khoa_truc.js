/* ch02_khoa_truc.js — Di chuyển có và không khóa trục: Shift, mũi tên. */
(function () {
  'use strict';
GeoWidget.register('ch02_khoa_truc', function (ui, el) {
    var f = SK.f, st = { lock: 'none', x: 3000, y: 2000, z: 1500 };
    var S = GeoWidget.scene3d(ui, { cam: [2.2, 3, 5], aria: 'Khối di chuyển theo điểm đích, có khóa trục' }), g = null;
    ui.select({ label: 'Khóa hướng', value: st.lock, options: [['none', 'Không khóa (đường đen)'], ['x', 'Mũi tên → : trục đỏ'], ['y', 'Mũi tên ← : trục xanh lá'], ['z', 'Mũi tên ↑ : trục xanh dương']], onChange: function (v) { st.lock = v; draw(false); } });
    var G0 = ui.group('Điểm bạn rê tới, tính từ góc A (mm)');
    function num(l, k, max) { ui.number({ label: l, value: st[k], min: 0, max: max, step: 100, onChange: function (v) { st[k] = v; draw(false); } }, G0); }
    num('Theo trục đỏ', 'x', 4000); num('Theo trục xanh lá', 'y', 3000); num('Theo trục xanh dương', 'z', 2500);
    var out = ui.readout([['move', 'Khối đi được'], ['len', 'Ô Distance'], ['line', 'Đường cơ sở']]);
    function draw(reset) {
      var B = [st.x / 1000, st.y / 1000, st.z / 1000];
      var E = st.lock === 'none' ? B : [st.lock === 'x' ? B[0] : 0, st.lock === 'y' ? B[1] : 0, st.lock === 'z' ? B[2] : 0];
      var onAxis = st.lock !== 'none' ? st.lock : (E.filter(function (v) { return v > 0; }).length === 1 ? (E[0] ? 'x' : E[1] ? 'y' : 'z') : '');
      var len = Math.hypot(E[0], E[1], E[2]);
      out('move', 'đỏ ' + f(E[0] * 1000, 0) + ', lá ' + f(E[1] * 1000, 0) + ', dương ' + f(E[2] * 1000, 0) + ' mm');
      out('len', f(len * 1000, 0) + ' mm');
      out('line', onAxis === 'x' ? 'đỏ (theo trục)' : onAxis === 'y' ? 'xanh lá (theo trục)' : onAxis === 'z' ? 'xanh dương (theo trục)' : 'đen: đi tự do, khó kiểm soát');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(3.4, -1, { reset: reset });
      var G = new THREE.Group(); G.position.set(-2, -1, 1.3); g.add(G);
      SK.axes(S, G, 3.2);
      SK.box(S, G, [-0.8, 0, 0], [0, 0.6, 0.6], { color: 0xe9ecef });
      SK.box(S, G, [E[0] - 0.8, E[1], E[2]], [E[0], E[1] + 0.6, E[2] + 0.6], { color: 0xbcd0ff, select: true });
      var col = onAxis === 'x' ? SK.COL.red : onAxis === 'y' ? SK.COL.green : onAxis === 'z' ? SK.COL.blue : 0x111111;
      var up = function (p) { return [p[0], p[1], p[2] + 0.01]; };
      SK.poly(S, G, [up([0, 0, 0]), up(E)], { color: col });
      SK.poly(S, G, [E, B], { color: SK.COL.pick, dashed: true });
      G.add(S.dot(SK.P(0, 0, 0), 0x2f9e44, 0.03)); G.add(S.dot(SK.P(E[0], E[1], E[2]), 0x2f9e44, 0.03)); G.add(S.dot(SK.P(B[0], B[1], B[2]), 0xf08c00, 0.035));
      G.add(S.label('A', SK.P(0.1, -0.25, -0.1), 0.22)); G.add(S.label('điểm rê tới', SK.P(B[0], B[1], B[2] + 1), 0.19));
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
