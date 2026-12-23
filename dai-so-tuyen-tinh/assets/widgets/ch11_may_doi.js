/* ch11_may_doi.js — Máy đổi tọa độ: x = C[x]_B và [x]_B = C⁻¹x. Thanh t biến lưới vuông thành lưới của cơ sở. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }

  GeoWidget.register('ch11_may_doi', function (ui, el) {
    var st = { C: [[2, -1], [1, 1]], c: [2, 1], t: 1 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $C = [\\vec b_1\\ \\vec b_2]$', value: st.C, onChange: function (M) { st.C = LA.num(M); update(); } });
    var mc = LA.matrixInput(ui, { label: 'Tọa độ $[\\vec x]_{\\mathcal B}$', value: [[st.c[0]], [st.c[1]]], onChange: function (M) { st.c = [LA.num(M[0][0]), LA.num(M[1][0])]; update(); } });
    var mx = LA.matrixInput(ui, { label: 'hoặc gõ tọa độ chuẩn $\\vec x$', value: [[3], [3]], onChange: function (M) {
      var Ci = LA.inv(st.C); if (!Ci) return; st.c = LA.num(LA.mv(Ci, [M[0][0], M[1][0]])); mc.set([[st.c[0]], [st.c[1]]]); update(); } });
    var tl = ui.slider({ label: 't: từ lưới vuông (0) đến lưới của B (1)', min: 0, max: 1, step: 0.05, value: st.t, decimals: 2, onInput: function (v) { st.t = v; if (B) B.board.update(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.C = [[2, -1], [1, 1]]; st.c = [2, 1]; st.t = 1; mi.set(st.C); mc.set([[2], [1]]); tl.set(1); if (B) B.resetView(); update(); }, 'btn secondary');
    var out = ui.readout([['c', 'Đầu vào [x]_B'], ['x', 'Đầu ra x = C[x]_B'], ['d', 'det C']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: false, aria: 'Lưới biến đổi theo ma trận đổi cơ sở C' });
    var P = LA.panel(ui);

    function M() { var t = st.t, C = st.C; return [[1 - t + t * C[0][0], t * C[0][1]], [t * C[1][0], 1 - t + t * C[1][1]]]; }
    function x() { return LA.num(LA.mv(st.C, st.c)); }
    function update() {
      var X = x(), d = LA.det(st.C), Ci = LA.inv(st.C);
      out('c', pair(st.c)); out('x', pair(X)); out('d', f(LA.num(d)));
      mx.set([[X[0]], [X[1]]]);
      var h = '$$\\vec x = C[\\vec x]_{\\mathcal B} = ' + LA.texM(st.C) + LA.texV(st.c) + ' = ' + LA.texV(LA.mv(st.C, st.c)) + '$$';
      if (Ci) h += '$$[\\vec x]_{\\mathcal B} = C^{-1}\\vec x = ' + LA.texM(Ci) + LA.texV(LA.mv(st.C, st.c)) + ' = ' + LA.texV(st.c) + '$$';
      else h += '<p><b>det C = 0</b>: hai cột cùng phương nên không lập thành cơ sở của mặt phẳng. $C$ không khả nghịch, cả mặt phẳng bị ép xuống một đường thẳng (hoặc một điểm).</p>';
      P(h);
      if (B) B.build(draw);
    }
    function draw(board, C) {
      function hid(fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false }); }
      LA.grid2(board, M, C.purple, { n: 10 });
      var O = hid(0, 0);
      function col(j) { return hid(function () { return M()[0][j]; }, function () { return M()[1][j]; }); }
      LA.arrow(board, O, col(0), C.blue); LA.arrow(board, O, col(1), C.orange);
      var Xp = board.create('point', [function () { var m = M(); return m[0][0] * st.c[0] + m[0][1] * st.c[1]; }, function () { var m = M(); return m[1][0] * st.c[0] + m[1][1] * st.c[1]; }], { name: 'x', size: 6, color: C.green, fixed: true, label: { offset: [10, 10] } });
      LA.arrow(board, O, Xp, C.green, { strokeWidth: 2 });
    }
    update();
    el.__debug = function () { return st; };
  });
})();
