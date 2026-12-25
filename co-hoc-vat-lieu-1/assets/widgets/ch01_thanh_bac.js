/* ch01_thanh_bac.js — Thanh tròn hai bậc, lực P1 tại B và P2 tại C: N, σ từng đoạn, tô màu theo mức sử dụng. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* Nới khung nhìn cho khớp tỉ lệ khung hình thật (màn hình hẹp có chiều cao tối thiểu 320) để không bị cắt mép */
  function khung(ui, b, o) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(o.maxH || 520, Math.round(w * (o.ratio || 0.72)))), W = b[2] - b[0], H = b[1] - b[3], e;
    if (H / W < h / w) { e = (W * h / w - H) / 2; o.bbox = [b[0], b[1] + e, b[2], b[3] - e]; } else { e = (H * w / h - W) / 2; o.bbox = [b[0] - e, b[1], b[2] + e, b[3]]; }
    return o;
  }
  GeoWidget.register('ch01_thanh_bac', function (ui, el) {
    var dau = { d1: 40, d2: 25, P1: 60, P2: 50, cp: 140 }, st = Object.assign({}, dau), sl = {}, B, pt = {}, XB = 5.2, XC = 9.6, Y = 2.6, YS = -3.2, kD = 0.041, kP = 0.017;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('d1', 'Đường kính đoạn AB, d₁', 10, 60, 1, 'mm'); truot('d2', 'Đường kính đoạn BC, d₂', 10, 60, 1, 'mm'); truot('P1', 'Lực P₁ tại B', -150, 150, 1, 'kN'); truot('P2', 'Lực P₂ tại C', -150, 150, 1, 'kN'); truot('cp', 'Ứng suất cho phép [σ]', 20, 300, 5, 'MPa');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['n1', 'N đoạn AB'], ['n2', 'N đoạn BC'], ['a1', 'A đoạn AB'], ['a2', 'A đoạn BC'], ['s1', 'σ đoạn AB'], ['s2', 'σ đoạn BC'], ['k', 'Kết luận']]);
    B = GeoWidget.board2d(ui, khung(ui, [-3.2, 6.5, 14.4, -6.8], { aria: 'Thanh hai bậc và biểu đồ ứng suất' })); var bang = CO.panel(ui);
    function A(d) { return Math.PI * d * d / 4; }
    function R() { var n1 = st.P1 + st.P2, n2 = st.P2; return { n: [n1, n2], s: [n1 * 1000 / A(st.d1), n2 * 1000 / A(st.d2)] }; }
    function vt(k) { return { d1: [XB / 2, Y + kD * st.d1], d2: [(XB + XC) / 2 + 0.6, Y + kD * st.d2], P1: [XB + kP * st.P1, Y], P2: [XC + kP * st.P2, Y] }[k]; }
    function ve() {
      var r = R(), a = Math.abs(r.s[0]), b = Math.abs(r.s[1]), m = Math.max(a, b);
      out('n1', CO.s(r.n[0], 0) + ' kN'); out('n2', CO.s(r.n[1], 0) + ' kN'); out('a1', CO.s(A(st.d1), 1) + ' mm²'); out('a2', CO.s(A(st.d2), 1) + ' mm²'); out('s1', CO.s(r.s[0], 1) + ' MPa'); out('s2', CO.s(r.s[1], 1) + ' MPa');
      out('k', (m === 0 ? 'Thanh không chịu lực' : Math.abs(a - b) < 0.02 * m ? 'Hai đoạn gần bằng nhau' : 'Nguy hiểm: đoạn ' + (a > b ? 'AB' : 'BC')) + (m > st.cp ? ', vượt [σ]' : ', đạt'));
      bang('$$\\sigma_{AB} = \\frac{' + CO.n(r.n[0] * 1000, 0) + '}{' + CO.n(A(st.d1), 1) + '} = ' + CO.n(r.s[0], 1) + '\\text{ MPa}$$$$\\sigma_{BC} = \\frac{' + CO.n(r.n[1] * 1000, 0) + '}{' + CO.n(A(st.d2), 1) + '} = ' + CO.n(r.s[1], 1) + '\\text{ MPa}$$');
      if (B && B.board) { Object.keys(pt).forEach(function (k) { pt[k].setPosition(JXG.COORDS_BY_USER, vt(k)); }); B.board.update(); }
    }
    function hs() { var r = R(); return 1.55 / Math.max(st.cp, Math.abs(r.s[0]), Math.abs(r.s[1])); }
    function draw(board, C) {
      var X = [[0, XB], [XB, XC]];
      CO.draw(board, CO.shape.fixed([0, Y], 2.6), { color: C.muted });
      X.forEach(function (x, i) {
        var h = function () { return kD * (i ? st.d2 : st.d1); }, hop = function () { return [[[x[0], Y + h()], [x[1], Y + h()], [x[1], Y - h()], [x[0], Y - h()], [x[0], Y + h()]]]; };
        /* 5 mức đậm + 1 mức vượt: chỉ một lớp hiện tại một thời điểm */
        [0.06, 0.2, 0.36, 0.52, 0.7, 0.6].forEach(function (op, j) { CO.draw(board, function () { var u = Math.abs(R().s[i]) / st.cp, k = u > 1 ? 5 : Math.min(4, Math.floor(u * 5)); return k === j ? hop() : []; }, { color: C.text, fill: j === 5 ? C.red : C.blue, opacity: op }); });
        CO.text(board, [(x[0] + x[1]) / 2, Y + 3.2], function () { return 'd' + (i ? '₂' : '₁') + ' = ' + (i ? st.d2 : st.d1) + ' mm'; }, C.orange, { fontSize: 14 });
        CO.draw(board, function () { var v = R().s[i] * hs(); return Math.abs(v) < 1e-9 ? [] : [[[x[0], YS], [x[0], YS + v], [x[1], YS + v], [x[1], YS], [x[0], YS]]]; }, { color: C.blue, fill: C.blue, opacity: 0.16 });
        CO.text(board, function () { var v = R().s[i]; return [(x[0] + x[1]) / 2, YS + v * hs() / 2 + (Math.abs(v * hs()) < 0.9 ? (v < 0 ? -0.75 : 0.65) : 0)]; }, function () { var v = R().s[i]; return (v > 0 ? '+' : '') + CO.s(v, 1); }, C.blue, { cssStyle: 'font-weight:600' });
      });
      CO.text(board, [0.35, Y - 2.85], 'A', C.text); CO.text(board, [XB, Y - 2.85], 'B', C.text); CO.text(board, [XC, Y - 2.85], 'C', C.text);
      CO.force(board, [XB, Y], function () { return [st.P1, 0]; }, C.blue, { scale: kP }); CO.force(board, [XC, Y], function () { return [st.P2, 0]; }, C.blue, { scale: kP });
      CO.text(board, function () { return [XB + kP * st.P1 + (st.P1 < 0 ? -0.5 : 0.5), Y - 0.62]; }, 'P₁', C.blue); CO.text(board, function () { return [XC + kP * st.P2 + (st.P2 < 0 ? -0.5 : 0.5), Y - 0.62]; }, 'P₂', C.blue);
      CO.draw(board, [[[0, YS], [XC, YS]]], { color: C.text, width: 1.6 });
      CO.draw(board, function () { var h = st.cp * hs(); return [[[0, YS + h], [XC, YS + h]], [[0, YS - h], [XC, YS - h]]]; }, { color: C.red, width: 1.6, dash: 2 });
      CO.text(board, function () { return [XC + 0.2, YS + st.cp * hs()]; }, '+[σ]', C.red, { anchorX: 'left', fontSize: 13 }); CO.text(board, function () { return [XC + 0.2, YS - st.cp * hs()]; }, '−[σ]', C.red, { anchorX: 'left', fontSize: 13 });
      CO.text(board, [-0.2, YS], 'σ (MPa)', C.text, { anchorX: 'right', fontSize: 13 });
      ['d1', 'd2', 'P1', 'P2'].forEach(function (k) {
        var c = k.charAt(0) === 'd' ? C.orange : C.blue, p = pt[k] = board.create('point', vt(k), { name: '', size: 5, fillColor: c, strokeColor: c, withLabel: false });
        p.on('drag', function () { st[k] = Math.round(k === 'd1' || k === 'd2' ? kep((p.Y() - Y) / kD, 10, 60) : kep((p.X() - (k === 'P1' ? XB : XC)) / kP, -150, 150)); sl[k].set(st[k]); ve(); });
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
