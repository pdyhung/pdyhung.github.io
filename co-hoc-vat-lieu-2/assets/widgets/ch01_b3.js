// Chương 1 bài 3: cộng thành phần đứng của áp suất trên nửa vỏ trụ, ứng suất vòng.
(function () {
  'use strict';
  GeoWidget.register('ch01_b3', function (ui, el) {
    var dau = { p: 1.6, D: 800, t: 8, L: 100, n: 12, i: 8 }, st = Object.assign({}, dau), B, tay, sl = {}, y0 = 0.6;
    var them = function (k, label, a, b, step, dec, unit) { sl[k] = ui.slider({ label: label, min: a, max: b, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { if (k === 'n') st.i = Math.floor((st.i + 0.5) / st.n * v); st[k] = v; ve(); } }); };
    them('p', 'Áp suất dư p', 0.1, 5, 0.1, 1, 'MPa'); them('D', 'Đường kính D', 200, 2000, 10, 0, 'mm'); them('t', 'Chiều dày t', 3, 40, 0.5, 1, 'mm'); them('L', 'Chiều dài đoạn L', 10, 1000, 10, 0, 'mm'); them('n', 'Số dải n', 2, 40, 1, 0, '');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['S', 'Tổng phần đứng của n dải'], ['P', 'p·D·L'], ['e', 'Chênh lệch'], ['i', 'Dải cam: φ ; phần đứng'], ['s', 'σ_v = pD/2t'], ['d', 'σ_d = pD/4t']]), P = CO.panel(ui);
    var kn = function (F) { return CO.s(F / 1000, 2) + ' kN'; };
    var dF = function () { return st.p * st.D / 2 * Math.PI / st.n * st.L; }, phi = function (i) { return Math.PI * (i + 0.5) / st.n; };
    function ve() {
      var S = 0, j, F = st.p * st.D * st.L, b = XO.binhTru(st.p, st.D, st.t); for (j = 0; j < st.n; j++) S += dF() * Math.sin(phi(j));
      out('S', kn(S)); out('P', kn(F)); out('e', CO.s((S / F - 1) * 100, 2) + ' %'); out('i', CO.s(phi(st.i) * 180 / Math.PI, 1) + '° ; ' + kn(dF() * Math.sin(phi(st.i))));
      out('s', CO.s(b.sv, 2) + ' MPa'); out('d', CO.s(b.sd, 2) + ' MPa');
      P('$$\\sigma_v = \\dfrac{pDL}{2tL} = \\dfrac{' + CO.n(st.p, 1) + '\\times ' + CO.n(st.D, 0) + '}{2\\times ' + CO.n(st.t, 1) + '} = ' + CO.n(b.sv, 2) + '\\ \\text{MPa}$$');
      if (tay) { tay.setPositionDirectly(JXG.COORDS_BY_USER, dat(st.i, R() + 0.45)); B.board.update(); }
    }
    var R = function () { return 2.4 + 1.1 * (st.D - 200) / 1800; }, tv = function () { return Math.max(0.1, Math.min(0.5, 2 * R() * st.t / st.D)); };
    function dat(i, r) { var a = -phi(i); return [r * Math.cos(a), y0 + r * Math.sin(a)]; }
    var lp = function () { return 0.5 + 0.9 * Math.min(1, st.p / 5); };
    function draw(board, C) {
      CO.draw(board, function () { var a = CO.shape.arc([0, y0], R() + tv(), 180, 360)[0], b = CO.shape.arc([0, y0], R(), 360, 180)[0]; return [a.concat(b, [a[0]])]; }, { color: C.text, width: 1.6, fill: C.green, opacity: 0.4 });
      CO.draw(board, function () { return [[[-R() - 0.9, y0], [R() + 0.9, y0]]]; }, { color: C.red, width: 1.8, dash: 2 });
      CO.draw(board, function () { var L = [], j; for (j = 0; j < st.n; j++) { if (j === st.i) continue; var e = dat(j, R() - 0.04), a = dat(j, R() - 0.04 - lp()); L.push([a, e]); L = L.concat(CO.shape.head(e, CO.sub(e, a), 0.2)); } return L; }, { color: C.purple, width: 1.8 });
      CO.draw(board, function () { var e = dat(st.i, R() - 0.04), a = dat(st.i, R() - 0.04 - lp()); return [[a, e]].concat(CO.shape.head(e, CO.sub(e, a), 0.26)); }, { color: C.orange, width: 4 });
      CO.draw(board, function () { var e = dat(st.i, R() - 0.04), a = dat(st.i, R() - 0.04 - lp()), d = [a[0], e[1]]; return Math.abs(d[1] - a[1]) < 0.05 ? [] : [[a, d]].concat(CO.shape.head(d, [0, -1], 0.22)); }, { color: C.green, width: 3 });
      CO.draw(board, function () { var L = [], l = 0.7 + 1.5 * Math.min(1, XO.binhTru(st.p, st.D, st.t).sv / 200); [1, -1].forEach(function (d) { var x = d * (R() + tv() / 2), e = [x, y0 + 0.08 + l]; L.push([[x, y0 + 0.08], e]); L = L.concat(CO.shape.head(e, [0, 1], 0.32)); }); return L; }, { color: C.green, width: 4 });
      CO.text(board, function () { return [R() + tv() / 2 + 0.55, y0 + 0.9]; }, 'σ<sub>v</sub>', C.green, { fontSize: 16 });
      CO.text(board, function () { return [-R() - tv() / 2 - 0.5, y0 + 0.9]; }, 'σ<sub>v</sub>', C.green, { fontSize: 16 });
      CO.text(board, [0, y0 + 1.5], function () { return 'thành kéo lên: ' + kn(XO.binhTru(st.p, st.D, st.t).sv * 2 * st.t * st.L); }, C.green, { fontSize: 14 });
      CO.text(board, [0, y0 + 0.75], function () { return 'khí đẩy xuống: ' + kn(st.p * st.D * st.L); }, C.purple, { fontSize: 14 });
      tay = board.create('point', dat(st.i, R() + 0.45), { name: '', size: 6, color: C.orange, showInfobox: false });
      tay.on('drag', function () { var a = Math.atan2(y0 - tay.Y(), tay.X()); if (a < 0) a = tay.X() > 0 ? 0 : Math.PI; st.i = Math.max(0, Math.min(st.n - 1, Math.floor(a / Math.PI * st.n))); ve(); });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5.2, 3.3, 5.2, -4.6], 0.78, 540), ratio: 0.78, maxH: 540, aria: 'Áp suất trên nửa vỏ trụ', hint: 'Kéo chấm cam quanh cung để chọn dải' });
    if (B) B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
