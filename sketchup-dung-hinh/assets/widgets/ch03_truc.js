/* ch03_truc.js — Trục địa phương quyết định hướng khung bao: xoay vật, đổi trục (3D). */
(function () {
  'use strict';
  GeoWidget.register('ch03_truc', function (ui, el) {
    var f = SK.f;
    var st = { a: 1200, b: 600, h: 800, ang: 30, ax: false };
    var S = GeoWidget.scene3d(ui, { cam: [1.6, 4.2, 3.2], aria: 'Khối hộp xoay, trục địa phương màu đỏ xanh lá xanh dương và khung bao' }), g = null;
    function calc() {
      var t = st.ang * Math.PI / 180, rel = st.ax ? 0 : t, c = Math.abs(Math.cos(rel)), s = Math.abs(Math.sin(rel));
      return { bx: st.a * c + st.b * s, by: st.a * s + st.b * c, bz: st.h };
    }
    function draw(reset) {
      var r = calc(), t = st.ang * Math.PI / 180;
      var v = st.a * st.b * st.h, vb = r.bx * r.by * r.bz;
      out('bb', f(r.bx, 0) + ' × ' + f(r.by, 0) + ' × ' + f(r.bz, 0) + ' mm');
      out('fit', f(v / vb * 100, 1) + ' % khung bao là vật' + (vb - v < 1 ? ' (ôm khít)' : ' (lệch)'));
      out('ax', st.ax ? 'Trục đỏ song song cạnh dài của khối' : 'Trục vẫn theo trục chung của mô hình');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(1.7, -0.5, { reset: reset });
      var G = new THREE.Group(); G.position.y = -0.4; g.add(G);
      var a = st.a / 1000, b = st.b / 1000, h = st.h / 1000, cs = Math.cos(t), sn = Math.sin(t);
      function rot(x, y, z) { return [x * cs - y * sn, x * sn + y * cs, z]; }
      var pts = [[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]].map(function (p) { var q = rot(p[0], p[1], 0); return [q[0], q[1]]; });
      SK.push(S, G, pts, h, { color: 0xf1efe9 });
      var bx = r.bx / 2000, by = r.by / 2000;
      if (st.ax) { var B = new THREE.Group(); B.rotation.y = t; SK.bbox(S, B, [-bx, -by, 0], [bx, by, h]); G.add(B); }
      else SK.bbox(S, G, [-bx, -by, 0], [bx, by, h]);
      var origin = st.ax ? rot(-a / 2, -b / 2, 0) : [-bx, -by, 0];
      var dirs = st.ax ? [rot(1, 0, 0), rot(0, 1, 0), [0, 0, 1]] : [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
      var len = [(st.ax ? a : 2 * bx) + 0.4, (st.ax ? b : 2 * by) + 0.4, h + 0.4];
      [SK.COL.red, SK.COL.green, SK.COL.blue].forEach(function (col, i) { var d = dirs[i], L = len[i]; SK.poly(S, G, [origin, [origin[0] + d[0] * L, origin[1] + d[1] * L, origin[2] + d[2] * L]], { color: col }); });
    }
    function num(label, key, min, max) { ui.number({ label: label, value: st[key], min: min, max: max, step: 100, onChange: function (v) { st[key] = v; draw(false); } }, box); }
    var box = ui.group('Khối (mm)');
    num('Dài', 'a', 200, 1600); num('Rộng', 'b', 200, 1200); num('Cao', 'h', 200, 1200);
    ui.slider({ label: 'Góc xoay khối so với trục đỏ (°)', min: 0, max: 90, step: 1, value: st.ang, onInput: function (v) { st.ang = v; draw(false); } });
    ui.checkbox('Đặt lại trục component theo khối (Change Axes)', st.ax, function (v) { st.ax = v; draw(false); });
    var out = ui.readout([['bb', 'Khung bao (dài × rộng × cao)'], ['fit', 'Độ khít'], ['ax', 'Trục địa phương']]);
    draw(true);
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
