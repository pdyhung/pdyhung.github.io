/* ch06_xoay_mat_dung.js — Dựng đứng group mặt đứng (Rotate), đặt đúng hướng, dời cho khớp cửa sổ và cốt. */
(function () {
  'use strict';
  var WIN = [1.2, 3.0, 5.6, 8.6], WW = 1.0, L = 10, D = 6;
  GeoWidget.register('ch06_xoay_mat_dung', function (ui, el) {
    var st = { up: 0, yaw: 0, dx: 1500, dz: -800 };
    var S = GeoWidget.scene3d(ui, { cam: [3.5, 4.2, 9.5], aria: 'Mặt bằng và mặt đứng xoay dựng lên' }), g = null;
    function calc() {
      var xs = WIN.map(function (x) { return st.yaw === 180 ? L - x : x; }).map(function (x) { return x + st.dx / 1000; });
      var ok = st.up === 90 ? xs.filter(function (x) { return WIN.some(function (w) { return Math.abs(w - x) < 0.051; }) && Math.abs(st.dz) <= 50; }).length : 0;
      return { xs: xs, ok: ok };
    }
    function draw() {
      var c = calc();
      if (S) {
        if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
        var ox = -L / 2, oy = -D / 2;
        /* mặt bằng: tường quanh nhà, mép trước chừa 4 lỗ cửa sổ */
        SK.face(S, g, [[ox, oy, 0], [ox + L, oy, 0], [ox + L, oy + D, 0], [ox, oy + D, 0]], { color: 0xe9ecef });
        SK.box(S, g, [ox, oy + D - 0.2, 0], [ox + L, oy + D, 0.3], { color: SK.COL.wall });
        SK.box(S, g, [ox, oy, 0], [ox + 0.2, oy + D, 0.3], { color: SK.COL.wall });
        SK.box(S, g, [ox + L - 0.2, oy, 0], [ox + L, oy + D, 0.3], { color: SK.COL.wall });
        var a = 0;
        WIN.concat([L]).forEach(function (w, i) {
          var end = i < WIN.length ? w - WW / 2 : L;
          SK.box(S, g, [ox + a, oy, 0], [ox + end, oy + 0.2, 0.3], { color: SK.COL.wall }); a = w + WW / 2;
          if (i < WIN.length) SK.box(S, g, [ox + w - WW / 2, oy + 0.07, 0], [ox + w + WW / 2, oy + 0.13, 0.05], { color: SK.COL.glass });
        });
        /* mặt đứng: nằm phẳng (up = 0) hoặc đứng (90°), bản lề là chân mặt đứng */
        var t = st.up * Math.PI / 180, hy = oy - 0.02, dx = st.dx / 1000, dz = st.dz / 1000;
        function P(x, h) { var xx = st.yaw === 180 ? L - x : x; return [ox + xx + dx, hy - h * Math.cos(t), h * Math.sin(t) + dz]; }
        function rect(x0, h0, x1, h1, color) { var p = [P(x0, h0), P(x1, h0), P(x1, h1), P(x0, h1)]; SK.poly(S, g, p, { close: true, color: color }); }
        rect(0, 0, L, 3.35, 0x1f5fe0);
        SK.face(S, g, [P(0, 0), P(L, 0), P(L, 3.35), P(0, 3.35)], { color: 0x74a9ff, opacity: 0.22, edges: false });
        WIN.forEach(function (w) { rect(w - WW / 2, 0.95, w + WW / 2, 2.4, 0xd9480f); });
        rect(0.02, 0.02, 0.5, 0.5, 0x2f9e44);
        SK.dim(S, g, [ox, oy + D, 0], [ox + L, oy + D, 0], '10 000', [0, 0.6, 0]);
        g.add(S.label('mặt bằng', SK.P(0, 0.6, 0.35), 0.34));
        g.add(S.label('góc đánh dấu', SK.P.apply(null, P(0.25, 0.8)), 0.3));
      }
      out('ang', st.up + '°');
      out('ok', c.ok + ' / 4');
      out('msg', st.up < 90 ? 'Còn nằm: xoay 90° quanh chân mặt đứng' : st.yaw === 180 ? 'Ngược hướng: cửa bị lật trái phải' : Math.abs(st.dz) > 50 ? 'Lệch cốt ' + st.dz + ' mm' : c.ok === 4 ? 'Khớp mặt bằng' : 'Lệch ngang ' + st.dx + ' mm');
    }
    ui.slider({ label: 'Góc Rotate dựng đứng', min: 0, max: 90, step: 15, value: st.up, scale: 1, decimals: 0, unit: '°', onInput: function (v) { st.up = v; draw(); } });
    ui.select({ label: 'Hướng mặt đứng', value: '0', options: [['0', 'Đúng hướng'], ['180', 'Bị quay ngược 180°']], onChange: function (v) { st.yaw = +v; draw(); } });
    var gp = ui.group('Move (mm)');
    ui.number({ label: 'Lệch ngang (trục đỏ)', value: st.dx, min: -3000, max: 3000, step: 100, onChange: function (v) { st.dx = v; draw(); } }, gp);
    ui.number({ label: 'Lệch cốt (trục xanh dương)', value: st.dz, min: -2000, max: 2000, step: 100, onChange: function (v) { st.dz = v; draw(); } }, gp);
    var out = ui.readout([['ang', 'Đã xoay'], ['ok', 'Cửa sổ khớp mặt bằng'], ['msg', 'Nhận xét']]);
    if (S) S.setView(5.2, -0.9, { reset: true, targetY: 0.7 });
    draw();
    el.__debug = function () { return st; };
  });
})();
