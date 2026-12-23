/* ch05_ep_ve_0.js — Cho mặt phẳng biến dần từ x sang Ax: các vectơ thuộc N(A) bị ép về gốc O. */
(function () {
  'use strict';
  GeoWidget.register('ch05_ep_ve_0', function (ui, el) {
    var st = { A: [[1, 2], [2, 4]], x: [2, -1], t: 0 }, B = null, sl;
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); redraw(); } });
    sl = ui.slider({ label: 'Tiến trình biến đổi t (0: x, 1: Ax)', min: 0, max: 1, step: 0.01, value: 0, decimals: 2, onInput: function (v) { st.t = v; if (B) B.board.update(); info(); } });
    var g = ui.group('Vectơ thử x (kéo điểm tím hoặc gõ số)');
    var nb = [0, 1].map(function (i) { return ui.number({ label: 'x' + (i + 1), value: st.x[i], min: -6, max: 6, step: 0.5, onChange: function (v) { st.x[i] = v; redraw(); } }, g); });
    var row = ui.row('Mẫu');
    [['Cột phụ thuộc', [[1, 2], [2, 4]], [2, -1]], ['Cột độc lập', [[2, 1], [1, 2]], [1, 1]], ['Cột thứ hai bằng 0', [[1, 0], [1, 0]], [0, 2]]].forEach(function (p) {
      ui.button(row, p[0], function () { st.A = p[1]; st.x = p[2].slice(); st.t = 0; sl.set(0); mi.set(st.A); redraw(); }, 'chip');
    });
    var out = ui.readout([['ax', 'Tích Ax'], ['in', 'x thuộc N(A)?'], ['ind', 'Hai cột của A'], ['n', 'N(A) là']]);
    B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: false, aria: 'Lưới biến đổi và không gian nghiệm' });
    function M() { var t = st.t, A = st.A; return [[1 - t + t * A[0][0], t * A[0][1]], [t * A[1][0], 1 - t + t * A[1][1]]]; }
    function at(v) { var m = M(); return [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]]; }
    var f = function (v) { return GeoWidget.fmt(v, 2); };
    function info() {
      nb.forEach(function (e, i) { if (document.activeElement !== e) { e.value = st.x[i]; e.classList.remove('invalid'); } });
      var y = LA.num(LA.mv(st.A, st.x)), r = LA.rank(st.A);
      out('ax', '(' + f(y[0]) + '; ' + f(y[1]) + ')');
      out('in', y[0] === 0 && y[1] === 0 ? 'Có' : 'Không');
      out('ind', r === 2 ? 'độc lập tuyến tính' : 'phụ thuộc tuyến tính');
      out('n', r === 2 ? 'chỉ gồm vectơ 0' : r === 1 ? 'một đường thẳng qua O' : 'cả mặt phẳng');
    }
    function draw(board, C) {
      LA.grid2(board, M, C.muted, { n: 7 });
      var nul = LA.num(LA.nullBasis(st.A));
      function hid(fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
      var O = hid(function () { return [0, 0]; });
      if (nul.length === 1) {
        var v = nul[0], n = Math.hypot(v[0], v[1]), u = [v[0] / n, v[1] / n];
        board.create('line', [O, hid(function () { return u; })], { strokeColor: C.red, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
        for (var k = -6; k <= 6; k += 2) if (k) (function (k) {
          board.create('point', [function () { return at([k * u[0], k * u[1]])[0]; }, function () { return at([k * u[0], k * u[1]])[1]; }], { name: '', size: 3, color: C.red, fixed: true, withLabel: false });
        })(k);
      }
      var p = board.create('point', st.x.slice(), { name: 'x', size: 5, color: C.purple, label: { strokeColor: C.purple } });
      p.on('drag', function () { st.x = [Math.round(p.X() * 2) / 2, Math.round(p.Y() * 2) / 2]; p.setPosition(JXG.COORDS_BY_USER, st.x); board.update(); info(); });
      LA.arrow(board, O, p, C.purple, { strokeWidth: 2, strokeOpacity: 0.6 });
      var q = hid(function () { return at(st.x); });
      LA.arrow(board, O, q, C.green);
      board.create('point', [function () { return at(st.x)[0]; }, function () { return at(st.x)[1]; }], { name: function () { return st.t === 1 ? 'Ax' : ''; }, size: 3, color: C.green, fixed: true, label: { strokeColor: C.green, offset: [8, -12] } });
    }
    function redraw() { info(); if (B) B.build(draw); }
    redraw();
    el.__debug = function () { return st; };
  });
})();
