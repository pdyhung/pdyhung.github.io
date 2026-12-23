/* ch09_det.js — Hình bình hành dựng trên các cột của A và của Aᵀ: hai hình khác nhau nhưng cùng diện tích (det). */
(function () {
  'use strict';
  var r1 = function (x) { return Math.round(x * 2) / 2; };
  GeoWidget.register('ch09_det', function (ui, el) {
    var START = { a: 3, b: 2, c: 1, d: 2 }, st = Object.assign({}, START), inp = {};
    var g = ui.group('Ma trận A = [a b; c d]');
    ['a', 'b', 'c', 'd'].forEach(function (k, i) {
      inp[k] = ui.number({ label: k + ' (dòng ' + (i < 2 ? 1 : 2) + ', cột ' + (i % 2 + 1) + ')', value: st[k], min: -5, max: 5, step: 0.5, onChange: function (v) { st[k] = v; B.build(draw); } }, g);
    });
    var row = ui.row('Ma trận mẫu');
    [['A đối xứng', 3, 1, 1, 2], ['det âm', 1, 3, 2, 1], ['det = 0', 2, 4, 1, 2]].forEach(function (m) {
      ui.button(row, m[0], function () { st = { a: m[1], b: m[2], c: m[3], d: m[4] }; B.build(draw); }, 'chip');
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, START); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['d', 'det A'], ['t', 'det Aᵀ'], ['s', 'Diện tích mỗi hình']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 8, 9, -5], axis: true, grid: true, aria: 'Hai hình bình hành dựng trên các cột của A và của A chuyển vị' });
    var P = LA.panel(ui);
    function refresh() {
      Object.keys(inp).forEach(function (k) { if (document.activeElement !== inp[k]) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); } });
      var A = [[st.a, st.b], [st.c, st.d]], d = LA.num(LA.det(A)), dt = LA.num(LA.det(LA.T(A)));
      out('d', GeoWidget.fmt(d, 2)); out('t', GeoWidget.fmt(dt, 2)); out('s', GeoWidget.fmt(Math.abs(d), 2));
      P('$$A = ' + LA.texM(A) + ',\\qquad A^T = ' + LA.texM(LA.T(A)) + '$$<p><span style="color:#3b82f6">■ Xanh: các cột của $A$</span> &nbsp; <span style="color:#e8590c">■ Cam (nét đứt): các cột của $A^T$, tức các dòng của $A$</span></p>');
    }
    function draw(board, C) {
      function hid(x, y) { return board.create('point', [x, y], { visible: false, withLabel: false }); }
      var O = hid(0, 0);
      function para(u, v, color, fill, dash) {
        var p = hid(function () { return u()[0]; }, function () { return u()[1]; });
        var q = hid(function () { return v()[0]; }, function () { return v()[1]; });
        var s = hid(function () { return u()[0] + v()[0]; }, function () { return u()[1] + v()[1]; });
        board.create('polygon', [O, p, s, q], { fillColor: fill, fillOpacity: 0.25, highlight: false, hasInnerPoints: false, borders: { strokeColor: color, strokeWidth: 1, dash: dash, highlight: false } });
        LA.arrow(board, O, p, color, { dash: dash }); LA.arrow(board, O, q, color, { dash: dash });
      }
      para(function () { return [st.a, st.c]; }, function () { return [st.b, st.d]; }, C.blue, C.fillBlue, 0);
      para(function () { return [st.a, st.b]; }, function () { return [st.c, st.d]; }, C.orange, C.fillOrange, 2);
      [['cột 1', 'a', 'c'], ['cột 2', 'b', 'd']].forEach(function (k) {
        var p = board.create('point', [st[k[1]], st[k[2]]], { name: k[0], size: 5, color: C.blue, label: { offset: [8, 10] } });
        p.on('drag', function () {
          st[k[1]] = Math.max(-5, Math.min(5, r1(p.X()))); st[k[2]] = Math.max(-5, Math.min(5, r1(p.Y())));
          p.setPosition(JXG.COORDS_BY_USER, [st[k[1]], st[k[2]]]); board.update(); refresh();
        });
      });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
