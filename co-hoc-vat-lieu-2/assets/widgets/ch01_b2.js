// Chương 1 bài 2: cân bằng của nửa bình khi cắt vuông góc trục.
(function () {
  'use strict';
  GeoWidget.register('ch01_b2', function (ui, el) {
    var dau = { p: 1.2, D: 500, t: 6, nap: 'cau', x: 1 }, st = Object.assign({}, dau), B, tay, sl = {};
    var them = function (k, label, a, b, step, dec, unit) { sl[k] = ui.slider({ label: label, min: a, max: b, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; ve(); } }); };
    them('p', 'Áp suất dư p', 0.1, 5, 0.1, 1, 'MPa'); them('D', 'Đường kính D', 200, 2000, 10, 0, 'mm'); them('t', 'Chiều dày t', 3, 40, 0.5, 1, 'mm');
    var chon = ui.select({ label: 'Kiểu nắp', value: st.nap, options: [['cau', 'Bán cầu'], ['elip', 'Elip'], ['phang', 'Phẳng']], onChange: function (v) { st.nap = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); chon.value = st.nap; B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['m', 'D/t'], ['F', 'Khí đẩy pπD²/4'], ['A', 'Diện tích thành πDt'], ['s', 'σ_d = pD/4t'], ['d', 'σ_d tính với vành khăn đúng'], ['e', 'Công thức gọn lớn hơn']]), P = CO.panel(ui);
    var bi = function () { return XO.binhTru(st.p, st.D, st.t); }, luc = function () { return st.p * Math.PI * st.D * st.D / 4; };
    var kn = function (F) { return CO.s(F / 1000, 1) + ' kN'; };
    function ve() {
      var b = bi(), dung = XO.lame(st.p, st.D / 2, st.D / 2 + st.t, st.D / 2).sd;
      out('m', CO.s(b.tiso, 1) + (b.tiso < 20 ? ' (thành dày!)' : '')); out('F', kn(luc())); out('A', CO.s(Math.PI * st.D * st.t, 0) + ' mm²');
      out('s', CO.s(b.sd, 2) + ' MPa'); out('d', CO.s(dung, 2) + ' MPa'); out('e', CO.s((b.sd / dung - 1) * 100, 1) + ' %');
      P('$$\\sigma_d = \\dfrac{pD}{4t} = \\dfrac{' + CO.n(st.p, 1) + '\\times ' + CO.n(st.D, 0) + '}{4\\times ' + CO.n(st.t, 1) + '} = ' + CO.n(b.sd, 2) + '\\ \\text{MPa}$$');
      if (tay) { tay.setPositionDirectly(JXG.COORDS_BY_USER, [st.x, y0 - R() - 0.55]); B.board.update(); }
    }
    var y0 = 1.6, R = function () { return 1.5 + 1.0 * (st.D - 200) / 1800; }, tv = function () { return Math.max(0.07, Math.min(0.5, 2 * R() * st.t / st.D)); };
    var xt = -3.0, dai = function (v, m) { return 0.6 + 1.7 * Math.min(1, v / m); };
    function vo(r) { var a = st.nap === 'cau' ? r : st.nap === 'elip' ? r / 2 : 0.001, p = [[st.x, y0 + r]], j; for (j = 0; j <= 36; j++) { var g = (90 + 5 * j) * Math.PI / 180; p.push([xt + a * Math.cos(g), y0 + r * Math.sin(g)]); } p.push([st.x, y0 - r]); return p; }
    function draw(board, C) {
      CO.draw(board, function () { var a = vo(R()); return [a.concat([a[0]])]; }, { color: 'none', width: 0, fill: C.purple, opacity: 0.1 });
      CO.draw(board, function () { var a = vo(R() + tv()), b = vo(R()); if (st.nap === 'phang') a = a.map(function (q, i) { return i && i < a.length - 1 ? [q[0] - tv(), q[1]] : q; }); return [a.concat(b.slice().reverse(), [a[0]])]; }, { color: C.text, width: 1.6, fill: C.blue, opacity: 0.4 });
      CO.draw(board, function () { return [[[st.x, y0 + R() + 0.4], [st.x, y0 - R() - 0.5]]]; }, { color: C.red, width: 2, dash: 2 });
      CO.draw(board, function () { var L = [], i, l = dai(st.p, 5); for (i = -3; i <= 3; i++) { var y = y0 + i * R() * 0.27, e = [st.x + 0.08, y]; L.push([[st.x + 0.08 + l, y], e]); L = L.concat(CO.shape.head(e, [-1, 0], 0.22)); } return L; }, { color: C.purple, width: 2.4 });
      CO.draw(board, function () { var L = [], l = dai(bi().sd, 100); [1, -1].forEach(function (d) { var y = y0 + d * (R() + tv() / 2), e = [st.x + 0.08 + l, y]; L.push([[st.x + 0.08, y], e]); L = L.concat(CO.shape.head(e, [1, 0], 0.28)); }); return L; }, { color: C.blue, width: 4 });
      CO.text(board, function () { return [st.x + dai(st.p, 5) + 0.45, y0]; }, 'p', C.purple, { fontSize: 16 });
      CO.text(board, function () { return [st.x + dai(bi().sd, 100) + 0.5, y0 + R() + tv() / 2]; }, 'σ<sub>d</sub>', C.blue, { fontSize: 16 });
      // hai lực tổng
      CO.draw(board, [[[-5.4, -3.6], [5.4, -3.6]]], { color: C.muted, width: 1 });
      CO.draw(board, [[[-0.15, -2.95], [-3.4, -2.95]]].concat(CO.shape.head([-3.4, -2.95], [-1, 0], 0.4)), { color: C.purple, width: 6 }); CO.draw(board, [[[0.15, -2.95], [3.4, -2.95]]].concat(CO.shape.head([3.4, -2.95], [1, 0], 0.4)), { color: C.blue, width: 6 });
      CO.text(board, [-2.7, -4.1], function () { return 'khí đẩy ' + kn(luc()); }, C.purple, { fontSize: 14 }); CO.text(board, [2.7, -4.1], function () { return 'thành kéo ' + kn(bi().sd * Math.PI * st.D * st.t); }, C.blue, { fontSize: 14 });
      tay = board.create('point', [st.x, y0 - R() - 0.55], { name: '', size: 6, color: C.red, showInfobox: false });
      tay.on('drag', function () { st.x = Math.max(-1.6, Math.min(1.8, tay.X())); ve(); });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-6.2, 5, 6.2, -5], 0.82, 560), ratio: 0.82, maxH: 560, aria: 'Nửa bình cắt vuông góc trục', hint: 'Kéo chấm đỏ để dời mặt cắt' });
    if (B) B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
