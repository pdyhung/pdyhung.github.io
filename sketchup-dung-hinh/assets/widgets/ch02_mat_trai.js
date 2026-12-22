/* ch02_mat_trai.js — Mặt bậu cửa bị lật: nhấp đúp chạy ngược chiều; Reverse Faces sửa. */
(function () {
  'use strict';
GeoWidget.register('ch02_mat_trai', function (ui, el) {
    var f = SK.f, st = { d: 100, run: false, flip: [false, false, true, false] };
    var S = GeoWidget.scene3d(ui, { cam: [1.4, 3.2, 4.8], aria: 'Bốn bậu cửa, một mặt bị lật' }), g = null;
    var G0 = ui.group('Nâng bậu cửa');
    ui.number({ label: 'Khoảng đẩy (mm)', value: st.d, min: 50, max: 400, step: 10, onChange: function (v) { st.d = v; draw(false); } }, G0);
    var row = ui.row('Thao tác');
    ui.button(row, 'Đẩy bậu 1 rồi nhấp đúp các bậu', function () { st.run = true; draw(false); }, 'btn');
    ui.button(row, 'Làm lại', function () { st.run = false; draw(false); }, 'btn secondary');
    var G1 = ui.group('Mặt bị lật (mặt trái quay ra)');
    var boxes = [0, 1, 2, 3].map(function (i) { return ui.checkbox('Bậu ' + (i + 1), st.flip[i], function (v) { st.flip[i] = v; draw(false); }, G1); });
    var row2 = document.createElement('div'); G1.appendChild(row2);
    ui.button(row2, 'Reverse Faces tất cả', function () { st.flip = [false, false, false, false]; boxes.forEach(function (c) { c.checked = false; }); draw(false); }, 'chip');
    var out = ui.readout([['h', 'Cao bậu 1 – 4'], ['kq', 'Nhận xét']]);
    function draw(reset) {
      var H0 = 900, hs = st.flip.map(function (fl, i) { return !st.run ? H0 : H0 + (i > 0 && fl !== st.flip[0] ? -st.d : st.d); });
      out('h', hs.map(function (h) { return f(h, 0); }).join(' · ') + ' mm');
      var bad = hs.filter(function (h) { return st.run && h < H0; }).length;
      out('kq', !st.run ? 'Màu xanh xám là mặt trái. Bấm đẩy để xem hậu quả.' : bad ? bad + ' bậu chạy XUỐNG: mặt bị lật ngược so với bậu đầu' : 'Cả bốn bậu nâng đều');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(4.6, -1.1, { reset: reset });
      var G = new THREE.Group(); G.position.set(-3, -1.1, 0.2); g.add(G);
      var x = 0;
      for (var i = 0; i < 4; i++) {
        var w = 0.9, h = hs[i] / 1000;
        SK.box(S, G, [x, 0, 0], [x + 0.6, 0.4, 2.2], { color: SK.COL.wall }); x += 0.6;
        SK.box(S, G, [x, 0, 0], [x + w, 0.4, h - 0.003], { color: 0xe3e1da });
        SK.face(S, G, [[x, 0, h], [x + w, 0, h], [x + w, 0.4, h], [x, 0.4, h]], { color: st.flip[i] ? 0x6f7f9f : 0xffffff });
        if (st.run && h < H0 / 1000) SK.poly(S, G, [[x, -0.02, H0 / 1000], [x + w, -0.02, H0 / 1000]], { color: SK.COL.red, dashed: true });
        G.add(S.label(String(i + 1), SK.P(x + w / 2, -0.1, h + 0.35), 0.21));
        x += w;
      }
      SK.box(S, G, [x, 0, 0], [x + 0.6, 0.4, 2.2], { color: SK.COL.wall });
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
