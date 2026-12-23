/* ch13_cap_ba.js — Không gian riêng của ma trận 3×3 (đường thẳng, mặt phẳng) và ảnh Ax. */
(function () {
  'use strict';
  var PRE = { a: [[2, 1, 1], [1, 2, 1], [1, 1, 2]], d: [[2, 0, 0], [0, 1, 0], [0, 0, -1]], rot: [[0, -1, 0], [1, 0, 0], [0, 0, 1]], shear: [[2, 1, 0], [0, 2, 0], [0, 0, -1]] };
  var COL = [0x1f6feb, 0xe8590c, 0x9a7b00];
  var CN = ['xanh dương', 'cam', 'vàng sẫm'];
  GeoWidget.register('ch13_cap_ba', function (ui, el) {
    var C3 = CH13, st = { A: PRE.a, x: [2, 0, 0] }, g = null, nx;
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); draw(); } });
    var row = ui.row('Ví dụ:');
    [['a', 'Đối xứng'], ['d', 'Đường chéo'], ['rot', 'Quay quanh Oz'], ['shear', 'Thiếu vectơ riêng']].forEach(function (o) {
      ui.button(row, o[1], function () { st.A = PRE[o[0]]; mi.set(st.A); draw(); }, 'chip');
    });
    var gx = ui.group('Vectơ v (nhập ba thành phần)');
    nx = [0, 1, 2].map(function (i) { return ui.number({ label: 'v' + (i + 1), value: st.x[i], min: -5, max: 5, step: 0.5, onChange: function (v) { st.x[i] = v; draw(); } }, gx); });
    function setX(v) { st.x = v.slice(); [0, 1, 2].forEach(function (i) { var inp = nx[i] && (nx[i].input || nx[i]); if (inp && 'value' in inp) inp.value = st.x[i]; }); draw(); }
    var k = 0;
    var row2 = ui.row();
    ui.button(row2, 'Đặt v là vectơ riêng ▶', function () {
      var list = []; C3.eig(st.A).forEach(function (e) { e.basis.forEach(function (v) { var m = Math.max.apply(null, v.map(Math.abs)); list.push(m > 2 ? v.map(function (t) { return Math.round(t * 200 / m) / 100; }) : v); }); });
      if (list.length) setX(list[k++ % list.length]);
    }, 'btn secondary');
    ui.button(row2, '↺ Đặt lại', function () { st.A = PRE.a; mi.set(st.A); k = 0; setX([2, 0, 0]); if (S) S.setView(5, -4, { reset: true, cell: 1 }); }, 'btn secondary');
    var out = ui.readout([['l', 'Trị riêng'], ['e', 'Không gian riêng'], ['ax', 'Av'], ['k', 'v có là vectơ riêng?']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Không gian riêng của ma trận cấp ba', cam: [-3.8, 2.6, 4.6] });
    var P = LA.panel(ui);
    function polyTex(c) {
      var s = '\\lambda^3';
      [['\\lambda^2', c[1]], ['\\lambda', c[2]], ['', c[3]]].forEach(function (t) {
        if (Math.abs(t[1]) < 1e-9) return; var a = Math.abs(t[1]);
        s += (t[1] < 0 ? ' - ' : ' + ') + (t[0] && Math.abs(a - 1) < 1e-9 ? '' : C3.tex(a)) + t[0];
      });
      return s;
    }
    function draw() {
      var E = C3.eig(st.A), x = st.x, w = C3.mv(st.A, x);
      out('l', E.map(function (e) { return C3.f(e.l) + (e.m > 1 ? ' (bội ' + e.m + ')' : ''); }).join('; '));
      out('e', E.map(function (e, i) { return 'E(' + C3.f(e.l) + '): ' + ['', 'đường thẳng', 'mặt phẳng', 'cả không gian'][e.basis.length] + (e.basis.length < 3 ? ' màu ' + CN[i] : ''); }).join(' | '));
      out('ax', C3.tup(w));
      var n = Math.hypot(x[0], x[1], x[2]), m = Math.hypot(w[0], w[1], w[2]);
      var cr = Math.hypot(x[1] * w[2] - x[2] * w[1], x[2] * w[0] - x[0] * w[2], x[0] * w[1] - x[1] * w[0]);
      out('k', n < 1e-9 ? 'v = 0 không tính' : cr / (n * (m || 1)) < 0.006 ? 'có, λ ≈ ' + C3.f((x[0] * w[0] + x[1] * w[1] + x[2] * w[2]) / (n * n)) : 'không');
      P('$$p(\\lambda) = ' + polyTex(C3.charPoly(st.A)) + '$$' + E.map(function (e) { return '$$E_{' + C3.tex(e.l) + '} = \\operatorname{span}\\left(' + e.basis.map(C3.colTex).join(', ') + '\\right)$$'; }).join(''));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4, g);
      E.forEach(function (e, i) {
        if (e.basis.length === 2) LA.plane3(S, [0, 0, 0], e.basis[0], e.basis[1], 3, COL[i], 0.25, g);
        else if (e.basis.length === 1) {
          var v = e.basis[0], L = 4.6 / Math.hypot(v[0], v[1], v[2]), a = v.map(function (t) { return t * L; }), b = v.map(function (t) { return -t * L; });
          g.add(S.line(LA.p3(a), LA.p3(b), { color: COL[i] }));
          g.add(S.dot(LA.p3(a), COL[i], 0.09));
          g.add(S.label('E(' + C3.f(e.l) + ')', LA.p3([a[0], a[1], a[2] + 0.45]), 0.24));
        }
      });
      var cl = function (v) { var mx = Math.max.apply(null, v.map(Math.abs)); return mx > 9 ? v.map(function (t) { return t * 9 / mx; }) : v; };
      LA.arrow3(S, [0, 0, 0], x, 0x8250df, g, 0.055);
      LA.arrow3(S, [0, 0, 0], cl(w), 0x2e9e5b, g, 0.032);
      if (n > 1e-9) g.add(S.label('v', LA.p3([x[0], x[1], x[2] - 0.45]), 0.24));
      if (m > 1e-9) { var q = cl(w); g.add(S.label('Av', LA.p3([q[0], q[1], q[2] + 0.45]), 0.24)); }
    }
    if (S) { S.setView(5, -4, { reset: true, cell: 1 }); S.onTheme(draw); }
    draw();
    el.__debug = function () { return st; };
  });
})();
