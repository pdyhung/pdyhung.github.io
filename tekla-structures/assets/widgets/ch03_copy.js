/* ch03_copy.js — Copy special: Linear (dX, dY, dZ, số bản), Rotate quanh trục đứng (góc, số bản), Mirror qua mặt phẳng x = c hoặc y = c. Vật mẫu: dầm H250 dài 3 m ở cao độ +3.00. Dùng tk3d. */
(function () {
  'use strict';
  var PB = 'H-250X125X6X9', L0 = 3000, Z0 = 3000;
  function copies(s) {
    var a0 = [0, 0], b0 = [L0, 0], res = [];
    if (s.mode === 'lin') {
      for (var i = 1; i <= s.n; i++) res.push({ a: [a0[0] + i * s.dx, a0[1] + i * s.dy], b: [b0[0] + i * s.dx, b0[1] + i * s.dy], z: Z0 + i * s.dz });
    } else if (s.mode === 'rot') {
      for (var k = 1; k <= s.n; k++) {
        var t = k * s.ang * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t);
        var rot = function (p) { var x = p[0] - s.px, y = p[1] - s.py; return [s.px + x * c - y * sn, s.py + x * sn + y * c]; };
        res.push({ a: rot(a0), b: rot(b0), z: Z0 });
      }
    } else {
      var m = function (p) { return s.axis === 'x' ? [2 * s.c - p[0], p[1]] : [p[0], 2 * s.c - p[1]]; };
      res.push({ a: m(a0), b: m(b0), z: Z0 });
    }
    return res;
  }
  window.CH03_COPY = copies;
  GeoWidget.register('ch03_copy', function (ui, el) {
    var TK = window.TK, f = TK.f;
    var st = { mode: el.getAttribute('data-mode') || 'lin', dx: 0, dy: 3000, dz: 0, n: 2, px: 0, py: 0, ang: 90, axis: 'x', c: -1500 };
    var kg = TK.prof(PB).kg;
    var gs = {};
    ui.select({ label: 'Lệnh Copy special', value: st.mode, options: [['lin', 'Linear (phím B)'], ['rot', 'Rotate (quanh trục đứng)'], ['mir', 'Mirror (phím tự đặt, bảng khóa: I)']], onChange: function (v) { st.mode = v; show(); draw(true); } });
    gs.lin = ui.group('Linear: khoảng cách giữa các bản (mm)');
    ui.number({ label: 'dX', value: st.dx, min: -20000, max: 20000, step: 100, onChange: function (v) { st.dx = v; draw(true); } }, gs.lin);
    ui.number({ label: 'dY', value: st.dy, min: -20000, max: 20000, step: 100, onChange: function (v) { st.dy = v; draw(true); } }, gs.lin);
    ui.number({ label: 'dZ', value: st.dz, min: -20000, max: 20000, step: 100, onChange: function (v) { st.dz = v; draw(true); } }, gs.lin);
    ui.number({ label: 'Số bản sao n', value: st.n, min: 1, max: 10, step: 1, onChange: function (v) { st.n = Math.round(v); draw(true); } }, gs.lin);
    gs.rot = ui.group('Rotate: trục đứng qua (X; Y) (mm)');
    ui.number({ label: 'Tâm xoay X', value: st.px, min: -20000, max: 20000, step: 100, onChange: function (v) { st.px = v; draw(true); } }, gs.rot);
    ui.number({ label: 'Tâm xoay Y', value: st.py, min: -20000, max: 20000, step: 100, onChange: function (v) { st.py = v; draw(true); } }, gs.rot);
    ui.number({ label: 'Góc mỗi bản (độ)', value: st.ang, min: -360, max: 360, step: 5, onChange: function (v) { st.ang = v; draw(true); } }, gs.rot);
    ui.number({ label: 'Số bản sao n', value: st.n, min: 1, max: 12, step: 1, onChange: function (v) { st.n = Math.round(v); draw(true); } }, gs.rot);
    gs.mir = ui.group('Mirror: mặt phẳng đối xứng');
    var sa = ui.select({ label: 'Mặt phẳng', value: st.axis, options: [['x', 'x = c (vuông góc trục X)'], ['y', 'y = c (vuông góc trục Y)']], onChange: function (v) { st.axis = v; draw(true); } });
    gs.mir.appendChild(sa.parentNode);
    ui.number({ label: 'Vị trí c (mm)', value: st.c, min: -20000, max: 20000, step: 100, onChange: function (v) { st.c = v; draw(true); } }, gs.mir);
    function show() { Object.keys(gs).forEach(function (k) { gs[k].style.display = (k === st.mode) ? '' : 'none'; }); }
    var out = ui.readout([['n', 'Số bản sao / tổng số dầm'], ['p1', 'Bản sao cuối: đầu A'], ['p2', 'Bản sao cuối: đầu B'], ['dist', 'Khoảng cách A gốc → A bản cuối'], ['dir', 'Hướng dầm bản cuối'], ['kg', 'Khối lượng thêm (các bản sao)']]);
    var S = GeoWidget.scene3d(ui, { cam: [5.2, 4.2, 6.4], aria: 'Dầm gốc và các bản sao ba chiều' });
    var grp = null;
    function draw(reset) {
      var cp = copies(st), last = cp[cp.length - 1], A = last.a, B = last.b;
      out('n', cp.length + ' bản sao / ' + (cp.length + 1) + ' dầm');
      out('p1', '(' + f(A[0], 1) + '; ' + f(A[1], 1) + '; ' + f(last.z, 0) + ')');
      out('p2', '(' + f(B[0], 1) + '; ' + f(B[1], 1) + '; ' + f(last.z, 0) + ')');
      out('dist', f(Math.hypot(A[0], A[1], last.z - Z0) / 1000, 3) + ' m');
      var ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
      out('dir', f(ang, 1) + '° so với trục X');
      out('kg', f(cp.length * L0 / 1000 * kg, 2) + ' kg');
      if (!S) return;
      var all = [{ a: [0, 0], b: [L0, 0], z: Z0 }].concat(cp), xs = [], ys = [], zs = [];
      all.forEach(function (c) { xs.push(c.a[0], c.b[0]); ys.push(c.a[1], c.b[1]); zs.push(c.z); });
      var x0 = Math.min.apply(null, xs) / 1000, x1 = Math.max.apply(null, xs) / 1000, y0 = Math.min.apply(null, ys) / 1000, y1 = Math.max.apply(null, ys) / 1000, z1 = Math.max.apply(null, zs) / 1000, zmin = Math.min(0, Math.min.apply(null, zs) / 1000);
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (zmin + z1) / 2;
      var ext = Math.max(x1 - x0, y1 - y0, z1 - zmin, 3) * 0.75;
      S.setView(ext + 0.5, -(z1 - zmin) / 2 - 0.4, { reset: !grp || reset === 'view' });
      if (grp) S.dispose(grp);
      grp = new THREE.Group(); S.scene.add(grp); grp.position.fromArray(TK.P(-cx, -cy, -cz));
      all.forEach(function (c, i) {
        TK.member(S, grp, [c.a[0] / 1000, c.a[1] / 1000, c.z / 1000], [c.b[0] / 1000, c.b[1] / 1000, c.z / 1000], PB, { depth: 'top', color: i === 0 ? TK.COL.pick : TK.COL.beam });
        grp.add(S.label(i === 0 ? 'gốc' : '#' + i, TK.P((c.a[0] + c.b[0]) / 2000, (c.a[1] + c.b[1]) / 2000, c.z / 1000 + 0.3), 0.11));
      });
      if (st.mode === 'rot') grp.add(S.line(TK.P(st.px / 1000, st.py / 1000, 0), TK.P(st.px / 1000, st.py / 1000, z1 + 0.5), { color: 0xe03131, dashed: true }));
      if (st.mode === 'mir') {
        var c = st.c / 1000;
        var pa = st.axis === 'x' ? [c, y0 - 1, 0] : [x0 - 1, c, 0], pb = st.axis === 'x' ? [c, y1 + 1, 0] : [x1 + 1, c, 0];
        grp.add(S.line(TK.P(pa[0], pa[1], 0.01), TK.P(pb[0], pb[1], 0.01), { color: 0xe03131, dashed: true }));
        grp.add(S.line(TK.P(pa[0], pa[1], z1 + 0.4), TK.P(pb[0], pb[1], z1 + 0.4), { color: 0xe03131, dashed: true }));
      }
    }
    show(); draw('view');
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { return { st: st, cp: copies(st) }; };
  });
})();
