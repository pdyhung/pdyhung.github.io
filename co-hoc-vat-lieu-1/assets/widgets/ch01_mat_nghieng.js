/* ch01_mat_nghieng.js — Thanh kéo nén, xoay mặt cắt θ: N, V, σ, τ và đồ thị theo θ. */
(function () {
  'use strict';
  var D = Math.PI / 180, kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* Nới khung nhìn cho khớp tỉ lệ khung hình thật (màn hình hẹp có chiều cao tối thiểu 320) để không bị cắt mép */
  function khung(ui, b, o) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(o.maxH || 520, Math.round(w * (o.ratio || 0.72)))), W = b[2] - b[0], H = b[1] - b[3], e;
    if (H / W < h / w) { e = (W * h / w - H) / 2; o.bbox = [b[0], b[1] + e, b[2], b[3] - e]; } else { e = (H * w / h - W) / 2; o.bbox = [b[0] - e, b[1], b[2] + e, b[3]]; }
    return o;
  }
  GeoWidget.register('ch01_mat_nghieng', function (ui, el) {
    var dau = { th: 30, P: 80, A: 1000 }, st = Object.assign({}, dau), sl = {}, B, pN, pG, Y = 3.1, h = 1, XC = 0.6, GX = -4.5, GW = 9, GY = -4.6, GH = 3.7, LN = 2.75;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('th', 'Góc nghiêng θ', 0, 75, 0.5, '°', 1); truot('P', 'Lực P (âm: nén)', -200, 200, 5, 'kN'); truot('A', 'Diện tích tiết diện A', 200, 4000, 50, 'mm²');
    var hang = ui.row('Góc đặc biệt'); [0, 30, 45, 60, 75].forEach(function (g) { ui.button(hang, g + '°', function () { st.th = g; sl.th.set(g); ve(); }, 'chip'); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s0', 'σ₀ = P/A'], ['At', 'Diện tích mặt nghiêng'], ['N', 'N trên mặt nghiêng'], ['V', 'V trên mặt nghiêng'], ['s', 'σ trên mặt nghiêng'], ['t', '|τ| trên mặt nghiêng'], ['m', 'τ lớn nhất (ở 45°)']]);
    B = GeoWidget.board2d(ui, khung(ui, [-6.3, 6.1, 6, -7.5], { ratio: 1.05, maxH: 580, aria: 'Thanh kéo nén với mặt cắt nghiêng và đồ thị ứng suất' })); var bang = CO.panel(ui);
    function R() { return VL.nghieng(st.P * 1000, st.A, st.th); }
    function u(a) { return [Math.cos(a * D), Math.sin(a * D)]; }
    function dN() { var n = u(st.th); return [XC + LN * n[0], Y + LN * n[1]]; }
    function gt() { return [GX + GW * st.th / 90, GY + GH * R0().s]; }
    function R0() { return VL.nghieng(1, 1, st.th); }
    function ve() {
      var r = R(), c = Math.cos(st.th * D), s0 = st.P * 1000 / st.A;
      out('s0', CO.s(s0, 1) + ' MPa'); out('At', CO.s(st.A / c, 0) + ' mm²'); out('N', CO.s(st.P * c, 1) + ' kN'); out('V', CO.s(Math.abs(st.P) * Math.sin(st.th * D), 1) + ' kN'); out('s', CO.s(r.s, 1) + ' MPa'); out('t', CO.s(Math.abs(r.t), 1) + ' MPa'); out('m', CO.s(Math.abs(s0) / 2, 1) + ' MPa');
      bang('$$\\sigma = ' + CO.p(s0, 1) + '\\cos^2 ' + CO.n(st.th, 1) + '^\\circ = ' + CO.n(r.s, 1) + '\\text{ MPa}$$$$|\\tau| = \\tfrac12\\cdot ' + CO.n(Math.abs(s0), 1) + '\\cdot\\sin ' + CO.n(2 * st.th, 1) + '^\\circ = ' + CO.n(Math.abs(r.t), 1) + '\\text{ MPa}$$');
      if (B && B.board) { pN && pN.setPosition(JXG.COORDS_BY_USER, dN()); pG && pG.setPosition(JXG.COORDS_BY_USER, gt()); B.board.update(); }
    }
    function draw(board, C) {
      /* phần trái: mép cắt đi qua (XC, Y) */
      var e = function () { return h * Math.tan(st.th * D); }, he = function () { return h; };
      CO.draw(board, [[[-4.6, Y + h], [5, Y + h], [5, Y - h], [-4.6, Y - h], [-4.6, Y + h]]], { color: C.muted, dash: 2, width: 1.3 });
      CO.draw(board, function () { var x = e(), y = he(); return [[[-4.6, Y + h], [XC - x, Y + h], [XC - x, Y + y], [XC + x, Y - y], [XC + x, Y - h], [-4.6, Y - h], [-4.6, Y + h]]]; }, { color: C.text, fill: C.muted, opacity: 0.28 });
      CO.draw(board, function () { var x = e(), y = he(); return [[[XC - x, Y + y], [XC + x, Y - y]]]; }, { color: C.red, width: 4 });
      CO.draw(board, function () { return [[[XC, Y], [XC + 3.4, Y]], [[XC, Y], dN()]]; }, { color: C.muted, dash: 2, width: 1.4 });
      var nghieng = function () { var p = dN(); return Math.atan2(p[1] - Y, p[0] - XC) / D; };
      CO.draw(board, function () { return st.th > 1 ? CO.shape.arc([XC, Y], 1.15, 0, nghieng()) : []; }, { color: C.muted });
      CO.text(board, function () { var a = nghieng() / 2 * D; return [XC + 1.55 * Math.cos(a), Y + 1.55 * Math.sin(a)]; }, function () { return st.th > 6 ? 'θ' : ''; }, C.muted);
      /* P ở đầu trái: kéo hướng sang trái, nén hướng sang phải */
      CO.force(board, function () { return [st.P < 0 ? -5.9 : -4.6, Y]; }, function () { return [st.P > 0 ? -1.2 : st.P < 0 ? 1.2 : 0, 0]; }, C.blue, {});
      CO.text(board, [-5.4, Y + 0.6], function () { return st.P ? 'P' : ''; }, C.blue, { cssStyle: 'font-weight:600' });
      /* N, V: tổng luôn là vectơ ngang cân bằng với P (dài 2) */
      var g = function () { return st.P > 0 ? 1 : st.P < 0 ? -1 : 0; }, L = 2;
      var vN = function () { return CO.mul(g() * L * Math.cos(st.th * D), u(st.th)); }, vV = function () { return CO.mul(g() * L * Math.sin(st.th * D), u(st.th - 90)); };
      CO.force(board, [XC, Y], vN, C.blue, {}); CO.force(board, [XC, Y], vV, C.orange, {});
      /* nhãn đặt lệch khỏi đường pháp tuyến và mép cắt */
      CO.text(board, function () { var v = vN(), w = u(st.th + 90); return [XC + v[0] + 0.45 * w[0], Y + v[1] + 0.45 * w[1]]; }, function () { return Math.abs(st.P) > 0 ? 'N' : ''; }, C.blue, { cssStyle: 'font-weight:600' });
      CO.text(board, function () { var v = vV(), w = u(st.th); return [XC + v[0] + 0.45 * w[0], Y + v[1] + 0.45 * w[1]]; }, function () { return st.P && st.th > 3 ? 'V' : ''; }, C.orange, { cssStyle: 'font-weight:600' });
      /* đồ thị */
      var a = [], b = [], i; for (i = 0; i <= 90; i += 1.5) { var q = VL.nghieng(1, 1, i); a.push([GX + GW * i / 90, GY + GH * q.s]); b.push([GX + GW * i / 90, GY + GH * q.t]); }
      CO.draw(board, [[[GX, GY + GH + 0.4], [GX, GY], [GX + GW + 0.4, GY]]], { color: C.text, width: 1.6 });
      CO.draw(board, [[[GX, GY + GH], [GX + GW, GY + GH]], [[GX, GY + GH / 2], [GX + GW, GY + GH / 2]], [[GX + GW / 2, GY], [GX + GW / 2, GY + GH]]], { color: C.border, width: 1.2 });
      [0, 30, 45, 60, 90].forEach(function (v) { CO.text(board, [GX + GW * v / 90, GY - 0.45], v + '°', C.muted, { fontSize: 13 }); });
      [[0.5, 'σ₀/2'], [1, 'σ₀']].forEach(function (v) { CO.text(board, [GX - 0.2, GY + GH * v[0]], v[1], C.muted, { fontSize: 13, anchorX: 'right' }); });
      CO.draw(board, [a], { color: C.blue, width: 3 }); CO.draw(board, [b], { color: C.orange, width: 3 });
      CO.text(board, [GX + GW * 0.3, GY + GH * 0.93], 'σ', C.blue, { fontSize: 17 }); CO.text(board, [GX + GW * 0.73, GY + GH * 0.51], '|τ|', C.orange, { fontSize: 17 });
      CO.draw(board, function () { var x = GX + GW * st.th / 90; return [[[x, GY], [x, GY + GH + 0.2]]]; }, { color: C.red, dash: 2, width: 1.6 });
      board.create('point', [function () { return GX + GW * st.th / 90; }, function () { return GY + GH * R0().t; }], { name: '', size: 5, fixed: true, fillColor: C.orange, strokeColor: C.orange, withLabel: false });
      pG = board.create('point', gt(), { name: '', size: 5, fillColor: C.blue, strokeColor: C.blue, withLabel: false });
      pG.on('drag', function () { st.th = Math.round(kep((pG.X() - GX) / GW * 90, 0, 75) * 2) / 2; sl.th.set(st.th); ve(); });
      pN = board.create('point', dN(), { name: '', size: 6, fillColor: C.red, strokeColor: C.red, withLabel: false });
      pN.on('drag', function () { st.th = Math.round(kep(Math.atan2(pN.Y() - Y, Math.max(0, pN.X() - XC)) / D, 0, 75) * 2) / 2; sl.th.set(st.th); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
