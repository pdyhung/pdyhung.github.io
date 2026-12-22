/* ch07_kieu.js — Kiểu hiển thị: Shaded / Wireframe / Monochrome, X-ray, Back Edges, và mặt bị lật. */
(function () {
  'use strict';
  GeoWidget.register('ch07_kieu', function (ui, el) {
    var st = { face: 'shaded', xray: false, back: false, flip: 'one', inner: true };
    var S = GeoWidget.scene3d(ui, { cam: [4.6, 3.6, 6], aria: 'Căn phòng hở mái, bên trong có một khối hộp' }), g = null;
    var x = 1.8, y = 1.3, h = 1.6;
    var F = [
      { n: 'sàn', p: [[-x, -y, 0], [x, -y, 0], [x, y, 0], [-x, y, 0]] },
      { n: 'tường sau', p: [[x, y, 0], [-x, y, 0], [-x, y, h], [x, y, h]] },
      { n: 'tường trái', p: [[-x, y, 0], [-x, -y, 0], [-x, -y, h], [-x, y, h]] },
      { n: 'tường trước', p: [[-x, -y, 0], [x, -y, 0], [x, -y, h], [-x, -y, h]] },
      { n: 'tường phải', p: [[x, -y, 0], [x, y, 0], [x, y, h], [x, -y, h]] }
    ];
    function nFlip() { return st.flip === 'none' ? 0 : st.flip === 'one' ? 1 : 2; }
    function draw() {
      var seen = st.face === 'mono' ? nFlip() : 0;
      out('flip', String(nFlip()));
      out('seen', st.face === 'wire' ? 'không thấy mặt nào' : st.face === 'mono' ? String(seen) + ' (tô xanh xám)' : '0 (vật liệu che mất)');
      out('box', st.face === 'wire' || st.xray || st.back ? (st.face === 'wire' || st.xray ? 'thấy khối phía trong' : 'thấy cạnh khuất (nét đứt)') : 'tường trước che một phần');
      out('key', (st.face === 'wire' ? 'Alt+Z' : st.face === 'mono' ? 'Alt+C' : 'Alt+V') + (st.xray ? ' + Alt+X' : '') + (st.back ? ' + Alt+B (K)' : ''));
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var flipped = {}; if (nFlip() >= 1) flipped['tường sau'] = true; if (nFlip() >= 2) flipped['sàn'] = true;
      function face(p, color) {
        var m = SK.face(S, g, p, { color: color, opacity: st.xray ? 0.4 : 1 });
        if (st.face === 'wire') m.material.visible = false;
        if (st.back) for (var i = 0; i < p.length; i++) {
          var l = SK.poly(S, g, [p[i], p[(i + 1) % p.length]], { dashed: true });
          l.material.depthTest = false; l.renderOrder = 9;
        }
      }
      F.forEach(function (f, i) {
        var col = st.face === 'mono' ? (flipped[f.n] ? SK.COL.back : 0xffffff) : (i ? 0xd9895b : 0xc9a06a);
        face(f.p, col);
      });
      var a = -0.2, b = 0.2, c = 1.1, d = 0.95, t = 0.6;
      var cc = st.face === 'mono' ? 0xffffff : 0x5b7db1;
      [[[a, b, t], [c, b, t], [c, d, t], [a, d, t]], [[a, b, 0], [c, b, 0], [c, b, t], [a, b, t]], [[c, b, 0], [c, d, 0], [c, d, t], [c, b, t]],
        [[c, d, 0], [a, d, 0], [a, d, t], [c, d, t]], [[a, d, 0], [a, b, 0], [a, b, t], [a, d, t]]].forEach(function (p) { face(p, cc); });
    }
    if (S) S.setView(2.5, -0.6, { reset: true, targetY: 0.55 });
    ui.select({ label: 'Kiểu mặt (chỉ một kiểu)', value: st.face, options: [['shaded', 'Shaded With Textures (Alt+V)'], ['wire', 'Wireframe (Alt+Z)'], ['mono', 'Monochrome (Alt+C)']], onChange: function (v) { st.face = v; draw(); } });
    ui.checkbox('X-ray (Alt+X)', st.xray, function (v) { st.xray = v; draw(); });
    ui.checkbox('Back Edges (Alt+B)', st.back, function (v) { st.back = v; draw(); });
    ui.select({ label: 'Lỗi: số mặt bị lật trái', value: st.flip, options: [['none', 'Không mặt nào'], ['one', 'Tường sau'], ['two', 'Tường sau và sàn']], onChange: function (v) { st.flip = v; draw(); } });
    var out = ui.readout([['key', 'Phím của khóa'], ['flip', 'Mặt trái có thật'], ['seen', 'Mặt trái nhận ra được'], ['box', 'Vật phía sau']]);
    draw(); el.__debug = function () { return st; };
  });
})();
