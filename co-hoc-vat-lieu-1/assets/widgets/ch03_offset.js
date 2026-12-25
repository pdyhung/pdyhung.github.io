/* ch03_offset.js — Giới hạn chảy quy ước: kẻ đường song song đoạn đàn hồi từ biến dạng dư chọn trước. */
(function () {
  'use strict';
  GeoWidget.register('ch03_offset', function (ui, el) {
    var MAU = { al: ['Hợp kim nhôm', 70, 300, 12], cdc: ['Thép cường độ cao', 200, 900, 15], cap: ['Cáp ứng lực trước', 195, 1650, 12], tu: ['Tự chọn', 100, 500, 10] };
    var dau = { m: 'al', E: 70, s: 300, n: 12, off: 0.2 }, st = Object.assign({}, dau), B, P;
    var sm = ui.select({ label: 'Vật liệu', value: st.m, options: Object.keys(MAU).map(function (k) { return [k, MAU[k][0]]; }), onChange: function (v) { var a = MAU[v]; st.m = v; st.E = a[1]; st.s = a[2]; st.n = a[3]; dong(); ve(); } });
    function sl(k, label, a, b, step, dec, unit) { return ui.slider({ label: label, min: a, max: b, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; if (k !== 'off') { st.m = 'tu'; sm.value = 'tu'; } ve(); } }); }
    var S = { off: sl('off', 'Biến dạng dư quy ước', 0.02, 0.5, 0.01, 2, '%'), E: sl('E', 'Môđun đàn hồi E', 40, 220, 1, 0, 'GPa'), s: sl('s', 'Độ bền của mẫu (ứng suất ở 0,2%)', 100, 1800, 10, 0, 'MPa'), n: sl('n', 'Độ gãy của đường cong n', 6, 40, 1, 0, '') };
    function dong() { Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); sm.value = st.m; }
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'Giới hạn chảy quy ước'], ['e', 'Biến dạng tổng tại đó'], ['dh', 'Phần đàn hồi σ/E'], ['du', 'Phần dư']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo điểm tô màu để đổi hình', keepAspect: false, bbox: [-1.7, 11.9, 11.6, -3.2], aria: 'Đường song song dư 0,2 phần trăm' });
    P = CO.panel(ui);
    var E = function () { return st.E * 1000; };
    var eps = function (s) { return s / E() + 0.002 * Math.pow(s / st.s, st.n); };
    var giao = function () { return st.s * Math.pow(st.off / 100 / 0.002, 1 / st.n); };
    var xmax = function () { return st.s / E() + 0.0075; }, ymax = function () { return st.s * 1.35; };
    var X = function (e) { return 10 * e / xmax(); }, Y = function (s) { return 9.4 * s / ymax(); };
    function ve() {
      var s = giao(), o = st.off / 100;
      out('s', 'σ(' + CO.s(st.off, 2) + '%) = ' + CO.s(s, 0) + ' MPa');
      out('e', CO.s((s / E() + o) * 100, 3) + '%'); out('dh', CO.s(s / E() * 100, 3) + '%'); out('du', CO.s(st.off, 2) + '%');
      P('$$\\sigma = E\\,(\\varepsilon - ' + CO.n(o, 4) + ')$$$$\\varepsilon = \\frac{' + CO.n(s, 0) + '}{' + CO.n(E(), 0) + '} + ' + CO.n(o, 4) + ' = ' + CO.n(s / E() + o, 5) + '$$');
      Q && Q.setPositionDirectly(JXG.COORDS_BY_USER, [X(o), 0]);
      B && B.board.update();
    }
    var Q;
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [11, 0]], [[0, 0], [0, 10.2]]], { color: C.text, width: 1.6 });
      CO.text(board, [5.5, -1.45], 'biến dạng ε (%)', C.muted, { fontSize: 13 });
      CO.text(board, [0.2, 10.8], 'σ (MPa)', C.muted, { fontSize: 13, anchorX: 'left' });
      CO.vach(board, 'x', 10, function () { return xmax() * 100; }, C.muted); CO.vach(board, 'y', 9.4, ymax, C.muted);
      CO.draw(board, function () { var L = [], i, top = st.s * 1.2; for (i = 0; i <= 200; i++) { var s = top * i / 200, e = eps(s); if (e > xmax() * 1.02) break; L.push([X(e), Y(s)]); } return [L]; }, { color: C.blue, width: 3.5 });
      CO.draw(board, function () { var s = st.s * 1.2; return [[[0, 0], [X(s / E()), Y(s)]]]; }, { color: C.muted, width: 1.5, dash: 2 });
      CO.draw(board, function () { var o = st.off / 100, s = Math.min(st.s * 1.22, giao() * 1.12); return [[[X(o), 0], [X(o + s / E()), Y(s)]]]; }, { color: C.orange, width: 2.8 });
      CO.draw(board, function () { var s = giao(), x = X(s / E() + st.off / 100); return [[[0, Y(s)], [x, Y(s)], [x, 0]]]; }, { color: C.green, width: 1.5, dash: 2 });
      board.create('point', [function () { return X(st.off / 100 + giao() / E()); }, function () { return Y(giao()); }], { name: '', size: 5, color: C.green, fixed: true, showInfobox: false });
      CO.text(board, function () { return [X(st.off / 100 + giao() / E()) + 0.3, Y(giao()) - 0.5]; }, function () { return CO.s(giao(), 0) + ' MPa'; }, C.green, { anchorX: 'left', fontSize: 15 });
      Q = board.create('point', [X(st.off / 100), 0], { name: '', size: 6, color: C.red, showInfobox: false });
      Q.on('drag', function () { var v = Math.round(Q.X() / 10 * xmax() * 10000) / 100; st.off = Math.max(0.02, Math.min(0.5, v)); S.off.set(st.off); ve(); });
      CO.text(board, function () { return [X(st.off / 100) + 0.25, 0.45]; }, function () { return 'dư ' + CO.s(st.off, 2) + '%'; }, C.red, { fontSize: 13, anchorX: 'left' });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
