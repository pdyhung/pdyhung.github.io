/* ch06_chieu.js — Chiếu x lên đường thẳng L = span(v): hình chiếu, phần dư vuông góc, ma trận chiếu. */
(function () {
  'use strict';
  GeoWidget.register('ch06_chieu', function (ui, el) {
    var H = window.CH06, st = { v: [2, 1], x: [2, 4] }, inp = {};
    ['v', 'x'].forEach(function (k) {
      var g = ui.group(k === 'v' ? 'Vectơ chỉ phương v của L' : 'Vectơ x');
      inp[k] = [0, 1].map(function (i) { return ui.number({ label: 'Thành phần ' + (i + 1), value: st[k][i], min: -6, max: 6, step: 0.5, onChange: function (t) { st[k][i] = t; B.build(draw); } }, g); });
    });
    var out = ui.readout([['c', 'Hệ số (x·v)/(v·v)'], ['p', 'Hình chiếu của x'], ['r', 'Phần dư x − proj'], ['d', '(x − proj)·v']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: true, aria: 'Hình chiếu của vectơ x lên đường thẳng L' });
    var P = LA.panel(ui);
    function vv() { return st.v[0] * st.v[0] + st.v[1] * st.v[1]; }
    function c() { return (st.x[0] * st.v[0] + st.x[1] * st.v[1]) / vv(); }
    function proj() { return [c() * st.v[0], c() * st.v[1]]; }
    function refresh() {
      ['v', 'x'].forEach(function (k) { H.sync(inp[k][0], st[k][0]); H.sync(inp[k][1], st[k][1]); });
      if (vv() === 0) { out('c', 'không xác định'); out('p', 'v = 0 không tạo ra đường thẳng'); out('r', '—'); out('d', '—'); P('Hãy chọn $\\vec v \\neq \\vec 0$.'); return; }
      var p = proj(), r = [st.x[0] - p[0], st.x[1] - p[1]], a = st.v[0], b = st.v[1], n = vv();
      out('c', H.f(c(), 3)); out('p', H.pair(p)); out('r', H.pair(r)); out('d', H.f(r[0] * a + r[1] * b));
      P('$$A = \\frac{1}{' + H.tn(n) + '}' + H.tm([[a * a, a * b], [a * b, b * b]]) + ', \\qquad A\\vec x = ' + H.tv(p) + '$$');
    }
    function draw(board, C) {
      if (vv() > 0) {
        board.create('line', [H.hid(board, 0, 0), H.hid(board, function () { return st.v[0]; }, function () { return st.v[1]; })], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
        H.vec(board, proj, C.green, { strokeWidth: 5 });
        H.label(board, function () { var p = proj(); return [p[0], p[1] - 0.25]; }, 'proj', C.green);
        board.create('segment', [H.hid(board, function () { return st.x[0]; }, function () { return st.x[1]; }), H.hid(board, function () { return proj()[0]; }, function () { return proj()[1]; })], { strokeColor: C.red, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      }
      H.vec(board, function () { return st.v; }, C.blue);
      H.drag(board, st, 'v', C.blue, 'v', function () { board.update(); refresh(); });
      H.vec(board, function () { return st.x; }, C.purple);
      H.drag(board, st, 'x', C.purple, 'x', refresh);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
