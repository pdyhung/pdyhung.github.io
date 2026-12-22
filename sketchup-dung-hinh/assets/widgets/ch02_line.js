/* ch02_line.js — Line: chỉ đường khép kín, đồng phẳng mới tạo mặt. */
(function () {
  'use strict';
GeoWidget.register('ch02_line', function (ui, el) {
    var f = SK.f, st = { a: 3000, b: 2000, c: 3000, d: 2000, z: 0 };
    var S = GeoWidget.scene3d(ui, { cam: [1.2, 3.2, 4.6], aria: 'Bốn đoạn thẳng vẽ bằng Line, có mặt khi khép kín' }), g = null;
    var G0 = ui.group('Bốn đoạn Line (mm)');
    function num(l, k, min, max) { return ui.number({ label: l, value: st[k], min: min, max: max, step: 100, onChange: function (v) { st[k] = v; draw(false); } }, G0); }
    num('Đoạn 1 (trục đỏ)', 'a', 500, 5000); num('Đoạn 2 (trục xanh lá)', 'b', 500, 4000); num('Đoạn 3 (ngược đỏ)', 'c', 500, 5000);
    var inD = num('Đoạn 4 (ngược xanh lá)', 'd', 100, 4000);
    var G1 = ui.group('Lỗi hay gặp');
    var zi = ui.number({ label: 'Đỉnh 3 nhô cao (mm)', value: st.z, min: 0, max: 1500, step: 10, onChange: function (v) { st.z = v; draw(false); } }, G1);
    var row = ui.row('Thử nhanh');
    ui.button(row, 'Khép đúng', function () { st.c = st.a; st.d = st.b; st.z = 0; sync(); draw(false); }, 'chip');
    ui.button(row, 'Hở 100 mm', function () { st.c = st.a; st.d = st.b - 100; st.z = 0; sync(); draw(false); }, 'chip');
    ui.button(row, 'Vênh 500 mm', function () { st.c = st.a; st.d = st.b; st.z = 500; sync(); draw(false); }, 'chip');
    function sync() { var n = G0.querySelectorAll('input'); n[2].value = st.c; inD.value = st.d; zi.value = st.z; }
    var out = ui.readout([['gap', 'Khoảng hở'], ['face', 'Mặt'], ['area', 'Diện tích']]);
    function draw(reset) {
      var a = st.a / 1000, b = st.b / 1000, c = st.c / 1000, d = st.d / 1000, z = st.z / 1000;
      var p = [[0, 0, 0], [a, 0, 0], [a, b, z], [a - c, b, 0], [a - c, b - d, 0]];
      var gap = Math.hypot(p[4][0], p[4][1]), closed = gap < 1e-6, flat = z < 1e-6;
      out('gap', closed ? '0 mm (khép kín)' : f(gap * 1000, 0) + ' mm');
      out('face', closed && flat ? 'Có mặt' : !closed ? 'Chưa có mặt: còn hở' : 'Không thành một mặt: bốn đỉnh không đồng phẳng');
      out('area', closed && flat ? f(SK.area(p.slice(0, 4)), 2) + ' m²' : '—');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(2.5, -0.02, { reset: reset });
      var G = new THREE.Group(); G.position.set(-a / 2, 0, b / 2); g.add(G);
      if (closed && flat) SK.face(S, G, p.slice(0, 4), { edges: false, color: 0xdfe6f0 });
      var col = [SK.COL.red, SK.COL.green, SK.COL.red, SK.COL.green];
      for (var i = 0; i < 4; i++) SK.poly(S, G, [p[i], p[i + 1]].map(function (q) { return [q[0], q[1], q[2] + 0.004]; }), { color: col[i] });
      p.forEach(function (q, i) { G.add(S.dot(SK.P(q[0], q[1], q[2]), i === 4 && !closed ? 0xd92d20 : 0x2f9e44, 0.025)); });
      if (!closed) SK.poly(S, G, [p[4], p[0]], { color: SK.COL.pick, dashed: true });
      ['1', '2', '3', '4'].forEach(function (t, i) { G.add(S.label(t, SK.P((p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2, 0.15 + (p[i][2] + p[i + 1][2]) / 2), 0.17)); });
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
