/* ch06_ham_so.js — "Máy biến đổi" R² → R²: nhập x, xem f(x); lưới bị f uốn cong hay giữ thẳng. */
(function () {
  'use strict';
  var FS = {
    cong: { t: 'f(x; y) = (x + y²/4; y)', tex: 'f\\!\\left(\\begin{bmatrix}x\\\\y\\end{bmatrix}\\right)=\\begin{bmatrix}x+\\tfrac14 y^2\\\\ y\\end{bmatrix}', f: function (p) { return [p[0] + p[1] * p[1] / 4, p[1]]; } },
    xien: { t: 'g(x; y) = (x + y; y)', tex: 'g\\!\\left(\\begin{bmatrix}x\\\\y\\end{bmatrix}\\right)=\\begin{bmatrix}x+y\\\\ y\\end{bmatrix}', f: function (p) { return [p[0] + p[1], p[1]]; } },
    doi: { t: 'h(x; y) = (x + 2; y − 1)', tex: 'h\\!\\left(\\begin{bmatrix}x\\\\y\\end{bmatrix}\\right)=\\begin{bmatrix}x+2\\\\ y-1\\end{bmatrix}', f: function (p) { return [p[0] + 2, p[1] - 1]; } },
    ep: { t: 'k(x; y) = (x; 0)', tex: 'k\\!\\left(\\begin{bmatrix}x\\\\y\\end{bmatrix}\\right)=\\begin{bmatrix}x\\\\ 0\\end{bmatrix}', f: function (p) { return [p[0], 0]; } }
  };
  GeoWidget.register('ch06_ham_so', function (ui, el) {
    var H = window.CH06, st = { key: 'cong', x: [1, 2], grid: true }, inp = [];
    ui.select({ label: 'Chọn hàm', value: st.key, options: Object.keys(FS).map(function (k) { return [k, FS[k].t]; }), onChange: function (v) { st.key = v; B.build(draw); } });
    var g = ui.group('Vectơ đầu vào x');
    ['Thành phần 1', 'Thành phần 2'].forEach(function (l, i) {
      inp.push(ui.number({ label: l, value: st.x[i], min: -5, max: 5, step: 0.5, onChange: function (v) { st.x[i] = v; B.build(draw); } }, g));
    });
    ui.checkbox('Hiện ảnh của lưới ô vuông', st.grid, function (v) { st.grid = v; B.build(draw); });
    var out = ui.readout([['x', 'Đầu vào x'], ['y', 'Đầu ra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 9, -6], axis: true, grid: false, aria: 'Vectơ x và ảnh của nó, cùng ảnh của lưới ô vuông' });
    var P = LA.panel(ui);
    function cur() { return FS[st.key].f(st.x); }
    function refresh() {
      H.sync(inp[0], st.x[0]); H.sync(inp[1], st.x[1]);
      out('x', H.pair(st.x)); out('y', H.pair(cur()));
      P('$$' + FS[st.key].tex + ', \\qquad \\color{#2f9e44}{' + H.tv(cur()) + '}$$');
    }
    function draw(board, C) {
      if (st.grid) {
        var F = FS[st.key].f;
        for (var k = -4; k <= 4; k++) {
          [true, false].forEach(function (vert) {
            var xs = [], ys = [];
            for (var i = 0; i <= 48; i++) { var t = -4 + i / 6, q = F(vert ? [k, t] : [t, k]); xs.push(q[0]); ys.push(q[1]); }
            board.create('curve', [xs, ys], { strokeColor: C.green, strokeOpacity: k ? 0.4 : 0.85, strokeWidth: k ? 1 : 2, highlight: false, fixed: true });
          });
        }
      }
      H.drag(board, st, 'x', C.purple, 'x', function () { refresh(); });
      H.vec(board, function () { return st.x; }, C.purple);
      H.vec(board, cur, C.green);
      H.label(board, cur, 'f(x)', C.green);
      board.create('segment', [H.hid(board, function () { return st.x[0]; }, function () { return st.x[1]; }), H.hid(board, function () { return cur()[0]; }, function () { return cur()[1]; })], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
