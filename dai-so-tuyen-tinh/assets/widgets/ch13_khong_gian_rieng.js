/* ch13_khong_gian_rieng.js — Lưới biến đổi theo A; các đường (không gian riêng) không bị lệch hướng. */
(function () {
  'use strict';
  var PRE = { a: [[3, 1], [0, 2]], shear: [[1, 1], [0, 1]], k: [[2, 0], [0, 2]], rot: [[0, -1], [1, 0]], zero: [[1, 1], [1, 1]] };
  GeoWidget.register('ch13_khong_gian_rieng', function (ui, el) {
    var C3 = CH13, st = { A: PRE.a, x: [2, 1], t: 1 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); redo(); } });
    var row = ui.row('Ví dụ:');
    [['a', 'Hai đường'], ['shear', 'Trượt'], ['k', '2I'], ['zero', 'λ = 0'], ['rot', 'Quay']].forEach(function (o) {
      ui.button(row, o[1], function () { st.A = PRE[o[0]]; mi.set(st.A); redo(); }, 'chip');
    });
    var gx = ui.group('Vectơ x (hoặc kéo điểm x)');
    var nx = [0, 1].map(function (i) { return ui.number({ label: 'x' + (i + 1), value: st.x[i], min: -6, max: 6, step: 0.5, onChange: function (v) { st.x[i] = v; update(); if (B) B.board.update(); } }, gx); });
    var tl = ui.slider({ label: 't: chưa biến đổi (0) đến đã nhân A (1)', min: 0, max: 1, step: 0.05, value: st.t, decimals: 2, onInput: function (v) { st.t = v; if (B) B.board.update(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.A = PRE.a; st.x = [2, 1]; st.t = 1; mi.set(st.A); setX(); tl.set(1); if (B) B.resetView(); redo(); }, 'btn secondary');
    var out = ui.readout([['l', 'Trị riêng'], ['e', 'Không gian riêng'], ['x', 'x'], ['ax', 'Ax'], ['k', 'x có là vectơ riêng?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: false, aria: 'Lưới biến đổi và các không gian riêng' });
    var P = LA.panel(ui);
    function setX() { [0, 1].forEach(function (i) { var inp = nx[i] && (nx[i].input || nx[i]); if (inp && 'value' in inp) inp.value = st.x[i]; }); }
    function M() { var t = st.t, A = st.A; return [[1 - t + t * A[0][0], t * A[0][1]], [t * A[1][0], 1 - t + t * A[1][1]]]; }
    function update() {
      var E = C3.eig(st.A), x = st.x, w = C3.mv(st.A, x);
      out('l', E.length ? E.map(function (e) { return C3.f(e.l) + (e.m > 1 ? ' (kép)' : ''); }).join('; ') : 'không có trị riêng thực');
      out('e', E.length ? E.map(function (e) { return 'E(' + C3.f(e.l) + '): ' + (e.basis.length === 2 ? 'cả mặt phẳng' : 'đường qua ' + C3.tup(e.basis[0])); }).join(' | ') : '—');
      out('x', C3.tup(x)); out('ax', C3.tup(w));
      var n = Math.hypot(x[0], x[1]);
      var par = n > 1e-9 && Math.abs(x[0] * w[1] - x[1] * w[0]) / (n * (Math.hypot(w[0], w[1]) || 1)) < 0.006;
      out('k', n < 1e-9 ? 'x = 0 không tính là vectơ riêng' : par ? 'có, λ ≈ ' + C3.f((x[0] * w[0] + x[1] * w[1]) / (n * n)) : 'không');
    }
    function panel() {
      var E = C3.eig(st.A);
      if (!E.length) { P('<p>$p(\\lambda)$ không có nghiệm thực: không có đường thẳng nào qua gốc được giữ nguyên.</p>'); return; }
      P(E.map(function (e) {
        return '$$\\lambda = ' + C3.tex(e.l) + ':\\ \\ \\lambda I - A = ' + C3.matTex(C3.shift(st.A, e.l)) + ',\\quad E_\\lambda = \\operatorname{span}\\left(' + e.basis.map(C3.colTex).join(', ') + '\\right)$$';
      }).join(''));
    }
    function redo() { update(); panel(); if (B) B.build(draw); }
    function draw(board, C) {
      LA.grid2(board, M, C.purple, { n: 8 });
      var cols = [C.blue, C.orange];
      C3.eig(st.A).forEach(function (e, i) {
        if (e.basis.length === 2) {
          board.create('text', [-7.5, 6.8, 'Mọi đường qua gốc đều giữ nguyên'], { fontSize: 14, fixed: true, strokeColor: C.blue });
          return;
        }
        var v = e.basis[0], n = Math.hypot(v[0], v[1]), u = [v[0] / n, v[1] / n];
        board.create('line', [[0, 0], u], { strokeColor: cols[i], strokeWidth: 3, fixed: true, highlight: false });
        var ax = Math.abs(u[0]), ay = Math.abs(u[1]), r = 4.6 / Math.max(ax, ay, 0.01), sg = ay < 0.05 ? -1 : (u[1] > 0 ? 1 : -1);
        board.create('text', [sg * u[0] * r + (ax < 0.5 ? 0.35 : -0.6), sg * u[1] * r + (ax < 0.5 ? 0 : 0.55), 'E(' + C3.f(e.l) + ')'], { fontSize: 15, fixed: true, strokeColor: cols[i], cssStyle: 'font-weight:bold' });
      });
      var O = [0, 0];
      function image() { var m = M(); return C3.mv(m, st.x); }
      var q = board.create('point', [function () { return image()[0]; }, function () { return image()[1]; }], { name: function () { return st.t > 0.99 ? 'Ax' : ''; }, size: 3, color: C.green, fixed: true, label: { offset: [8, -12] } });
      LA.arrow(board, O, q, C.green, { strokeWidth: 4 });
      var h = board.create('point', st.x.slice(), { name: 'x', size: 6, color: C.purple, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5, label: { offset: [-16, 12] } });
      LA.arrow(board, O, h, C.purple);
      h.on('drag', function () { st.x = [Math.round(h.X() * 100) / 100, Math.round(h.Y() * 100) / 100]; setX(); update(); });
      board.on('update', function () { if (Math.abs(h.X() - st.x[0]) > 1e-9 || Math.abs(h.Y() - st.x[1]) > 1e-9) h.coords.setCoordinates(JXG.COORDS_BY_USER, st.x); });
    }
    redo();
    el.__debug = function () { return st; };
  });
})();
