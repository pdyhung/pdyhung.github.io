/* ch01_kim.js — Kìm: vật kẹp cách chốt a, tay cách chốt b, lực tay F. mm, N. 1 đơn vị hình = 25 mm. */
(function () {
  'use strict';
  /* Màn hình hẹp: nới khung theo chiều đứng (chủ yếu phía dưới, chừa chỗ cho dòng gợi ý) để không bị cắt hai bên. */
  function vua(ui, b) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(520, Math.round(w * 0.72))), W = b[2] - b[0], H = b[1] - b[3], k = w < 480 ? 1.13 : 1;
    if (w >= 480) return b;
    H = Math.max(H * k, W * h / w) - H;
    return [b[0], b[1] + H * 0.15, b[2], b[3] - H * 0.85];
  }
  /* Điểm kéo: get() → [x,y]; set([x,y]) nhận vị trí chuột, ghi vào st */
  function keo(board, get, set, color) {
    var p = board.create('point', get(), { name: '', size: 7, color: color, fillOpacity: 0.4, withLabel: false });
    p.on('drag', function () { set([p.X(), p.Y()]); p.setPosition(JXG.COORDS_BY_USER, get()); });
    board.on('update', function () { var g = get(); if (Math.abs(p.X() - g[0]) + Math.abs(p.Y() - g[1]) > 1e-9) { p.coords.setCoordinates(JXG.COORDS_BY_USER, g); p.fullUpdate(); } });
    return p;
  }
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var K = 25;
  GeoWidget.register('ch01_kim', function (ui, el) {
    var dau = { F: 120, a: 30, b: 150, nua: false }, st = Object.assign({}, dau), sl = {}, B, bang;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('F', 'Lực tay F (mỗi cán)', 0, 250, 5, 'N'); truot('a', 'Chốt tới vật kẹp a', 10, 60, 1, 'mm'); truot('b', 'Chốt tới bàn tay b', 60, 200, 1, 'mm');
    var hop = ui.checkbox('Chỉ xem một nửa kìm (FBD)', st.nua, function (v) { st.nua = v; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); hop.checked = st.nua; Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['R', 'Lực kẹp R'], ['O', 'Lực ở chốt O_y'], ['MA', 'Lợi cơ học R/F'], ['s', 'Tay đi 10 mm thì hàm đi']]);
    B = GeoWidget.board2d(ui, { bbox: vua(ui, [-3.7, 4.6, 9.4, -4.8]), aria: 'Kìm, kéo được vật kẹp và bàn tay' }); bang = CO.panel(ui);
    var R = function () { return st.F * st.b / st.a; }, yT = function (x) { return 0.18 + (x - 0.5) * 0.125; };
    var N1 = [[8.7, 0.18 + 8.2 * 0.125], [0.5, 0.18], [0, 0], [-0.35, -0.3], [-2.8, -0.24]], N2 = N1.map(function (p) { return [p[0], -p[1]]; });
    function ve() {
      var r = R(); out('R', CO.s(r, 0) + ' N'); out('O', CO.s(r + st.F, 0) + ' N'); out('MA', CO.s(st.b / st.a, 2)); out('s', CO.s(10 * st.a / st.b, 2) + ' mm');
      bang('$$\\sum M_O = 0:\\ R = \\frac{F\\,b}{a} = \\frac{' + CO.n(st.F, 0) + ' \\cdot ' + CO.n(st.b, 0) + '}{' + CO.n(st.a, 0) + '} = ' + CO.n(r, 0) + '\\text{ N}$$'); B && B.board.update();
    }
    function draw(board, C) {
      var hai = function () { return !st.nua; }, dF = function () { return st.F ? 0.7 + st.F * 0.006 : 0; }, dR = function (x) { return x ? 0.7 + Math.min(1.2, x * 0.0012) : 0; }, xa = function () { return -st.a / K; }, xb = function () { return st.b / K; };
      CO.draw(board, function () { return hai() ? [N2] : []; }, { color: C.muted, width: 9 }); CO.draw(board, [N1], { color: C.text, width: 9 });
      CO.draw(board, function () { return hai() ? CO.shape.rect([xa(), 0], 0.34, 0.36) : []; }, { color: C.text, fill: C.yellow, opacity: 0.8, width: 1.5, layer: 6 });
      CO.force(board, function () { return [xb(), yT(xb()) + 0.15]; }, function () { return [0, -dF()]; }, C.blue, { into: true, label: function () { return 'F = ' + CO.s(st.F, 0) + ' N'; }, off: 0.35 });
      CO.force(board, function () { return [xb(), -yT(xb()) - 0.15]; }, function () { return [0, hai() ? dF() : 0]; }, C.blue, { into: true, label: function () { return 'F = ' + CO.s(st.F, 0) + ' N'; }, off: 0.35 });
      CO.force(board, function () { return [xa(), -0.42]; }, function () { return [0, -dR(R())]; }, C.orange, { label: function () { return 'R = ' + CO.s(R(), 0) + ' N'; }, off: 0.35 });
      CO.force(board, function () { return [xa(), 0.42]; }, function () { return [0, hai() ? dR(R()) : 0]; }, C.orange, { label: function () { return 'R = ' + CO.s(R(), 0) + ' N'; }, off: 0.35 });
      CO.force(board, [0, -0.2], function () { return [0, st.nua ? dR(R() + st.F) : 0]; }, C.orange, { into: true });
      CO.text(board, [0.3, -1.2], function () { return st.nua && st.F ? 'O_y = ' + CO.s(R() + st.F, 0) + ' N' : ''; }, C.orange, { anchorX: 'left', cssStyle: 'font-weight:600' });
      CO.draw(board, CO.shape.circle([0, 0], 0.17), { color: C.text, fill: C.bg, opacity: 1, layer: 7 }); CO.text(board, [0, 0.55], 'O', C.text);
      CO.draw(board, function () { return CO.shape.dim([xa(), -3.3], [0, -3.3], 0, 0.2).slice(0, 3).concat(CO.shape.dim([0, -3.3], [xb(), -3.3], 0, 0.2).slice(0, 3)); }, { color: C.muted, width: 1.3 });
      CO.text(board, function () { return [xa() / 2, -3.68]; }, 'a', C.muted); CO.text(board, function () { return [xb() / 2, -3.68]; }, function () { return 'b = ' + CO.s(st.b, 0) + ' mm'; }, C.muted);
      keo(board, function () { return [xa(), 0]; }, function (p) { st.a = Math.round(kep(-p[0] * K, 10, 60)); sl.a.set(st.a); ve(); }, C.orange);
      keo(board, function () { return [xb(), yT(xb())]; }, function (p) { st.b = Math.round(kep(p[0] * K, 60, 200)); sl.b.set(st.b); ve(); }, C.blue);
    }
    B.build(draw); ve(); el.__debug = function () { return Object.assign({ R: R() }, st); };
  });
})();
