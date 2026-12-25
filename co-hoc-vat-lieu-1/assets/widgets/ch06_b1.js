/* ch06_b1.js — Saint-Venant: kéo mặt cắt ra xa đầu thanh, xem phân bố σ đều dần. */
(function () {
  'use strict';
  GeoWidget.register('ch06_b1', function (ui, el) {
    var dau = { P: 48, b: 80, t: 10, x: 0.5 }, st = Object.assign({}, dau), B, tay, W = window.CH06;
    var sx = ui.slider({ label: 'Vị trí mặt cắt x/b', min: 0.25, max: 1.5, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = v; ve(); } });
    var g = ui.group('Số liệu thanh');
    var nP = ui.number({ label: 'P (kN)', value: st.P, min: 1, max: 500, onChange: function (v) { st.P = v; ve(); } }, g);
    var nb = ui.number({ label: 'b (mm)', value: st.b, min: 20, max: 400, onChange: function (v) { st.b = v; ve(); } }, g);
    var nt = ui.number({ label: 't (mm)', value: st.t, min: 2, max: 50, onChange: function (v) { st.t = v; ve(); } }, g);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sx.set(st.x); nP.value = st.P; nb.value = st.b; nt.value = st.t; if (B) B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['x', 'Khoảng cách x'], ['tb', 'σtb = P/A'], ['hi', 'σmax (giữa bề rộng)'], ['lo', 'σmin (ở mép)'], ['k', 'Tỉ số σmax / σtb']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.3, 2.1, 7.2, -2.1], 0.55), ratio: 0.55, aria: 'Phân bố ứng suất trên mặt cắt của thanh chịu lực tập trung', hint: 'Kéo chấm đỏ dọc thanh' });
    var S = function () { return W.sv(st.x); };
    var X = function () { return st.x * 2; };
    function ve() {
      var r = S(), tb = st.P * 1000 / (st.b * st.t);
      out('x', GeoWidget.fmt(st.x * st.b, 1) + ' mm');
      out('tb', GeoWidget.fmt(tb, 1) + ' MPa');
      out('hi', GeoWidget.fmt(r.hi * tb, 1) + ' MPa');
      out('lo', GeoWidget.fmt(r.lo * tb, 1) + ' MPa');
      out('k', GeoWidget.fmt(r.hi, 3));
      if (B && B.board) { tay.dong(); B.board.update(); }
    }
    B.build(function (board, C) {
      CO.draw(board, [[[0, 1], [6, 1], [6, -1], [0, -1], [0, 1]]], { color: C.text, fill: C.muted, opacity: 0.14 });
      CO.force(board, [-0.05, 0], [-1.05, 0], C.blue, { width: 4 });
      CO.text(board, [-0.75, 0.3], 'P', C.blue, { fontSize: 16 });
      CO.text(board, [6.5, 0], '…', C.muted, { fontSize: 20 });
      CO.draw(board, function () { var x = X(); return [[[x, -1.3], [x, 1.3]]]; }, { color: C.red, width: 2 });
      var k = 0.85;
      CO.draw(board, function () { var f = S().f, x = X(), L = []; for (var i = 0; i <= 8; i++) { var y = -1 + i / 4, l = k * f(y / 2); L.push([[x, y], [x + l, y]]); if (l > 0.2) L = L.concat(CO.shape.head([x + l, y], [1, 0], 0.12)); } return L; }, { color: C.blue, width: 2 });
      CO.draw(board, function () { var f = S().f, x = X(), p = []; for (var i = 0; i <= 60; i++) { var y = -1 + i / 30; p.push([x + k * f(y / 2), y]); } return [p]; }, { color: C.blue, width: 2.5 });
      CO.draw(board, function () { var x = X() + k; return [[[x, -1.2], [x, 1.2]]]; }, { color: C.green, width: 2, dash: 2 });
      CO.text(board, function () { return [X() + k, 1.55]; }, 'σ<sub>tb</sub>', C.green, { fontSize: 15 });
      CO.text(board, function () { return [X() + 0.25, -1.65]; }, 'x', C.red, { fontSize: 15 });
      tay = W.keo(board, C.red, function () { return [X(), -1.3]; }, function (x) { st.x = Math.round(W.kep(x / 2, 0.25, 1.5) * 20) / 20; sx.set(st.x); ve(); });
    });
    ve();
    el.__debug = function () { return st; };
  });
})();
