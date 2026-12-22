/* ch02_dung_lai.js — Dựng lại ngôi nhà bốn tầng cạnh khối mẫu, không dùng thước đo: từng bước. */
(function () {
  'use strict';
GeoWidget.register('ch02_dung_lai', function (ui, el) {
    var f = SK.f, st = { s: 1 };
    var T = 3.3, W = 4, D = 3;
    var STEPS = ['1. Vẽ đại một hình chữ nhật cạnh nhà mẫu', '2. M + Ctrl bắt 2 điểm trên mẫu: lấy rộng và sâu', '3. P bắt điểm cao tầng trên mẫu (tầng 1)', '4. P + Ctrl cộng khối: tầng 2, 3, 4', '5. M + Ctrl chép vị trí cửa, cửa sổ', '6. P bắt 2 điểm đẩy cửa và chỗ lõm; E xóa nét thừa'];
    var S = GeoWidget.scene3d(ui, { cam: [1.4, 2.4, 5.6], aria: 'Nhà mẫu bên trái, bản dựng lại bên phải' }), g = null;
    var sl = ui.slider({ label: 'Bước', min: 1, max: 6, step: 1, value: st.s, onInput: function (v) { st.s = v; draw(false); } });
    var row = ui.row('');
    ui.button(row, '◀ Trước', function () { st.s = Math.max(1, st.s - 1); sl.set(st.s); draw(false); }, 'btn secondary');
    ui.button(row, 'Sau ▶', function () { st.s = Math.min(6, st.s + 1); sl.set(st.s); draw(false); }, 'btn');
    var out = ui.readout([['b', 'Đang làm'], ['sz', 'Bản dựng']]);
    function rect(x0, x1, z0, z1) { return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]; }
    function house(G, x0, s) {
      var w = s >= 2 ? W : 2.6, d = s >= 2 ? D : 2;
      if (s < 3) { SK.face(S, G, [[x0, 0, 0], [x0 + w, 0, 0], [x0 + w, d, 0], [x0, d, 0]], { color: s === 2 ? 0xdbe6ff : SK.COL.back }); return; }
      var n = s >= 4 ? 4 : 1;
      for (var i = 0; i < n; i++) {
        var z = i * T;
        var holes = [];
        if (s >= 6) {
          if (i === 0) holes.push(rect(x0 + 2.4, x0 + 3.4, 0.01, 2.2));
          if (i >= 2) holes.push(rect(x0 + 0.5, x0 + 1.5, z + 1, z + 2.3), rect(x0 + 2.4, x0 + 3.5, z + 1, z + 2.3));
        }
        if (s >= 6 && i === 1) { SK.box(S, G, [x0, 0.8, z], [x0 + w, d, z + T]); continue; }
        if (s >= 6) { SK.push(S, G, rect(x0, x0 + w, z, z + T), 0.35, { wall: true, y: 0, holes: holes }); SK.box(S, G, [x0, 0.35, z], [x0 + w, d, z + T], { color: i ? 0xbfd8e8 : 0xc9a37a }); }
        else SK.box(S, G, [x0, 0, z], [x0 + w, d, z + T]);
        if (s === 5) {
          if (i === 0) SK.poly(S, G, [[x0 + 2.4, -0.01, 0], [x0 + 2.4, -0.01, 2.2], [x0 + 3.4, -0.01, 2.2], [x0 + 3.4, -0.01, 0]], { color: SK.COL.select });
          if (i >= 2) [[0.5, 1.5], [2.4, 3.5]].forEach(function (q) { SK.poly(S, G, rect(x0 + q[0], x0 + q[1], z + 1, z + 2.3).map(function (p) { return [p[0], -0.01, p[1]]; }), { close: true, color: SK.COL.select }); });
        }
      }
    }
    function draw(reset) {
      out('b', STEPS[st.s - 1]);
      out('sz', st.s === 1 ? 'kích thước bất kỳ' : st.s === 2 ? '4000 × 3000, đúng mẫu' : st.s === 3 ? 'cao 3300 (1 tầng)' : 'cao 13 200 (4 tầng)' + (st.s === 6 ? ', trùng khớp mẫu' : ''));
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(12, -6.6, { reset: reset, targetY: -0.6 });
      var G = new THREE.Group(); G.position.set(-5.25, -6.6, 1.5); g.add(G);
      house(G, 0, 6); house(G, 6.5, st.s);
      G.add(S.label('mẫu', SK.P(2, -0.3, -0.7), 0.2)); G.add(S.label('bản dựng', SK.P(8.5, -0.3, -0.7), 0.2));
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
