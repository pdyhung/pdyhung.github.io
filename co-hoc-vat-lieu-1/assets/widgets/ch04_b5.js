/* ch04_b5.js — Mặt trượt lớn nhất; so τ trong mặt phẳng và tuyệt đối (σ3 = 0). */
(function () {
  'use strict';
  GeoWidget.register('ch04_b5', function (ui, el) {
    var dau = { x: 90, y: 30, xy: 40, th: -18.4 }, st = Object.assign({}, dau), B, tay;
    st.th = VL.chinh(st).ts;
    var sth = ui.slider({ label: 'Góc θ', min: -90, max: 90, step: 0.1, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; ve(); } });
    var dong = CH04.truotUS(ui, st, function () { ve(); });
    var row = ui.row('Nhảy tới');
    ui.button(row, 'θs (τ lớn nhất)', function () { set(VL.chinh(st).ts); }, 'chip');
    ui.button(row, 'θp (mặt chính)', function () { set(VL.chinh(st).t1); }, 'chip');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); st.th = VL.chinh(st).ts; sth.set(st.th); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['now', 'Tại θ: σx′ ; τx′y′'], ['s', 'θs ; θp1'], ['p', 'σ1 ; σ2 ; σ3'], ['r', 'τ trong mặt phẳng'], ['a', 'τ tuyệt đối']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5.6, 5.3, 5.6, -6.2], 1, 600), ratio: 1, maxH: 600, aria: 'Phân tố và ba giá trị ứng suất tiếp', hint: 'Kéo chấm xanh lá để xoay phân tố' });
    function set(v) { st.th = v; sth.set(v); ve(); }
    function ve() {
      var r = VL.rot(st, st.th), p = VL.chinh(st);
      out('now', CH04.s(r.x) + ' ; ' + CH04.s(r.xy) + ' MPa');
      out('s', p.R < 0.05 ? 'mọi góc' : CH04.s(p.ts) + '° ; ' + CH04.s(p.t1) + '°');
      out('p', CH04.s(p.s1) + ' ; ' + CH04.s(p.s2) + ' ; 0');
      out('r', CH04.s(p.R) + ' MPa'); out('a', CH04.s(p.tabs) + ' MPa' + (p.tabs > p.R + 0.05 ? ' (lớn hơn R)' : ' (= R)'));
      if (B && B.board) { tay.dong(); B.board.update(); }
    }
    function draw(board, C) {
      var c = [0, 2.3], a = 1.1;
      CO.draw(board, [[c, [3.2, 2.3]]], { color: C.muted, width: 1.3, dash: 2 });
      CH04.phanTo(board, C, c, a, function () { return st.th; }, function () { return st; });
      CO.text(board, [-5.2, 4.8], function () { return 'θ = ' + CH04.s(st.th) + '°'; }, C.green, { fontSize: 16, anchorX: 'left' });
      tay = CH04.tayNam(board, C, c, a * Math.SQRT2, function () { return st.th + 45; }, function (v) { set(Math.round(CH04.chuan(v - 45) * 2) / 2); });
      [['(σ1 − σ2)/2, trong mặt xy', function (p) { return p.R; }, C.blue], ['|σ1|/2, ngoài mặt phẳng', function (p) { return Math.abs(p.s1) / 2; }, C.muted], ['|σ2|/2, ngoài mặt phẳng', function (p) { return Math.abs(p.s2) / 2; }, C.muted]].forEach(function (q, i) {
        var y = -1.4 - i * 1.4;
        var len = function () { var p = VL.chinh(st); return 8.4 * q[1](p) / Math.max(1, p.tabs); };
        var max = function () { var p = VL.chinh(st); return q[1](p) >= p.tabs - 0.05 && p.tabs > 0.05; };
        CO.draw(board, function () { var l = len(); return [[[-5, y], [-5 + l, y], [-5 + l, y - 0.55], [-5, y - 0.55], [-5, y]]]; }, { color: q[2], fill: q[2], opacity: 0.3 });
        CO.draw(board, function () { var l = len(); return max() ? [[[-5, y], [-5 + l, y], [-5 + l, y - 0.55], [-5, y - 0.55], [-5, y]]] : []; }, { color: C.purple, fill: C.purple, opacity: 0.45, width: 2.5 });
        CO.text(board, [-5, y + 0.35], q[0], C.text, { fontSize: 13, anchorX: 'left' });
        CO.text(board, function () { return [-4.8 + len(), y - 0.28]; }, function () { return CH04.s(q[1](VL.chinh(st))); }, C.text, { fontSize: 13, anchorX: 'left' });
      });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
