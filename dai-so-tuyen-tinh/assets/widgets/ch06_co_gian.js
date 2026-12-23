/* ch06_co_gian.js — Co giãn theo hai trục và các phép đối xứng cơ bản, tác động lên chữ F. */
(function () {
  'use strict';
  GeoWidget.register('ch06_co_gian', function (ui, el) {
    var H = window.CH06, st = { kx: 2, ky: 1, sx: 1, sy: 1, swap: false, p: [2, 3] }, inp = [];
    function M() { var a = st.sx * st.kx, d = st.sy * st.ky; return st.swap ? [[0, d], [a, 0]] : [[a, 0], [0, d]]; }
    function T(p) { return H.mv(M(), p); }
    var slx = ui.slider({ label: 'Hệ số theo phương ngang a', min: -3, max: 3, step: 0.5, value: 2, decimals: 1, onInput: function (v) { st.kx = v; upd(); } });
    var sly = ui.slider({ label: 'Hệ số theo phương dọc d', min: -3, max: 3, step: 0.5, value: 1, decimals: 1, onInput: function (v) { st.ky = v; upd(); } });
    var cs = ui.checkbox('Sau đó đổi chỗ hai thành phần (đối xứng qua y = x)', false, function (v) { st.swap = v; upd(); });
    var row = ui.row('Mẫu');
    [['Đối xứng qua Ox', 1, -1], ['Đối xứng qua Oy', -1, 1], ['Đối xứng qua O', -1, -1], ['Vị tự k = 2', 2, 2]].forEach(function (s) {
      ui.button(row, s[0], function () { st.kx = s[1]; st.ky = s[2]; slx.set(s[1]); sly.set(s[2]); upd(); }, 'chip');
    });
    var out = ui.readout([['p', 'Điểm (đỉnh chữ F)'], ['q', 'Ảnh của điểm'], ['d', 'Bề ngang × bề cao của ảnh F']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, aria: 'Chữ F và ảnh của nó qua phép co giãn, đối xứng' });
    var P = LA.panel(ui);
    function refresh() {
      var q = T(st.p), a = Math.abs(2 * st.kx), b = Math.abs(3 * st.ky);
      out('p', H.pair(st.p)); out('q', H.pair(q)); out('d', H.f(st.swap ? b : a) + ' × ' + H.f(st.swap ? a : b));
      P('$$A = ' + H.tm(M()) + ', \\qquad A' + H.tv(st.p) + ' = ' + H.tv(q) + '$$');
    }
    function upd() { if (B) B.board.update(); refresh(); }
    function draw(board, C) {
      H.poly(board, H.F, function (p) { return p; }, C.blue);
      H.poly(board, H.F, T, C.green);
      board.create('point', st.p.slice(), { name: '', size: 4, color: C.blue, fixed: true });
      board.create('point', [function () { return T(st.p)[0]; }, function () { return T(st.p)[1]; }], { name: '', size: 4, color: C.purple, fixed: true });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
