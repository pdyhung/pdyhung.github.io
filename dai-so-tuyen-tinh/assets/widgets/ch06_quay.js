/* ch06_quay.js — Phép quay góc θ quanh gốc trong R²: hai cột của ma trận đi trên đường tròn đơn vị. */
(function () {
  'use strict';
  GeoWidget.register('ch06_quay', function (ui, el) {
    var H = window.CH06, st = { th: 60, x: [3, 1] }, inx = [];
    function M() { var r = st.th * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [[c, -s], [s, c]]; }
    function T(p) { return H.mv(M(), p); }
    ui.slider({ label: 'Góc quay θ', min: -180, max: 360, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; upd(); } });
    var g = ui.group('Vectơ x');
    [0, 1].forEach(function (i) { inx.push(ui.number({ label: 'Thành phần ' + (i + 1), value: st.x[i], min: -4, max: 4, step: 0.5, onChange: function (v) { st.x[i] = v; upd(); if (B) B.build(draw); } }, g)); });
    var out = ui.readout([['y', 'Rot(x)'], ['l', 'Độ dài |x| và |Rot(x)|']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 5, 6, -5], axis: true, grid: true, aria: 'Vectơ x, ảnh quay của nó và chữ F được quay' });
    var P = LA.panel(ui);
    function refresh() {
      H.sync(inx[0], st.x[0]); H.sync(inx[1], st.x[1]);
      var y = T(st.x), m = M();
      out('y', H.pair(y)); out('l', H.f(Math.hypot(st.x[0], st.x[1])) + ' và ' + H.f(Math.hypot(y[0], y[1])));
      P('$$A_{' + H.f(st.th, 0) + '^\\circ} = ' + H.tm(m) + ', \\qquad A\\vec x = ' + H.tv(y) + '$$');
    }
    function upd() { if (B) B.board.update(); refresh(); }
    function draw(board, C) {
      board.create('circle', [[0, 0], 1], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('circle', [H.hid(board, 0, 0), function () { return Math.hypot(st.x[0], st.x[1]); }], { strokeColor: C.purple, strokeOpacity: 0.35, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      H.poly(board, H.F, function (p) { return p; }, C.muted, { fillOpacity: 0.06 });
      H.poly(board, H.F, T, C.green, { fillOpacity: 0.15 });
      H.vec(board, function () { return [M()[0][0], M()[1][0]]; }, C.blue);
      H.vec(board, function () { return [M()[0][1], M()[1][1]]; }, C.orange);
      H.vec(board, function () { return T(st.x); }, C.green);
      H.label(board, function () { return T(st.x); }, 'Rot(x)', C.green);
      H.vec(board, function () { return st.x; }, C.purple);
      H.drag(board, st, 'x', C.purple, 'x', refresh);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
