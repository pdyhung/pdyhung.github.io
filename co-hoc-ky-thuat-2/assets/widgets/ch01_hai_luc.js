/* ch01_hai_luc.js — Thanh chịu lực ở hai khớp A (đứng yên) và B (kéo được): đổi độ cong, độ lớn, góc lệch δ so với đường AB. kN, m. */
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
  var A = [-2.5, -0.8];
  GeoWidget.register('ch01_hai_luc', function (ui, el) {
    var dau = { bx: 2.5, by: 1.2, c: 1.2, F: 10, d: 0 }, st = Object.assign({}, dau), sl = {}, B, bang;
    function truot(k, label, a, b, buoc, dv, tp) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: tp, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('F', 'Lực F (dương: kéo, âm: nén)', -15, 15, 0.5, 'kN', 1); truot('d', 'Góc lệch δ khỏi đường AB', -45, 45, 1, '°', 0); truot('c', 'Độ cong của thanh', -2, 2, 0.1, 'm', 1);
    truot('bx', 'Hoành độ của B', 0.5, 4, 0.1, 'm', 1); truot('by', 'Tung độ của B', -2, 2.5, 0.1, 'm', 1);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['L', 'Khoảng cách AB'], ['g', 'Đường AB nghiêng'], ['S', 'Tổng lực'], ['M', 'Mômen dư quanh A'], ['k', 'Kết luận']]);
    B = GeoWidget.board2d(ui, { bbox: vua(ui, [-5.6, 4.1, 5.6, -4]), aria: 'Thanh hai lực, kéo được khớp B' }); bang = CO.panel(ui);
    var P = function () { return [st.bx, st.by]; }, AB = function () { return CO.sub(P(), A); }, u = function () { var g = (CO.dir(AB()) + st.d) * Math.PI / 180; return [Math.cos(g), Math.sin(g)]; };
    var M = function () { return CO.M2(AB(), CO.mul(st.F, u())); };
    function ve() {
      var l = CO.len(AB()), m = M(), g = CO.dir(AB()); if (g > 180) g -= 360; if (Math.abs(m) < 1e-9) m = 0;
      out('L', CO.s(l, 2) + ' m'); out('g', CO.s(g, 1) + '°'); out('S', '0 (luôn đúng)'); out('M', CO.s(m, 2) + ' kN·m');
      out('k', !st.F ? 'Không chịu lực' : m ? 'Quay ' + (m > 0 ? 'ngược' : 'thuận') + ' kim: chưa cân bằng' : st.F > 0 ? 'Cân bằng, thanh chịu kéo' : 'Cân bằng, thanh chịu nén');
      bang('$$\\sum M_A = F \\cdot AB \\cdot \\sin\\delta = ' + CO.p(st.F, 1) + ' \\cdot ' + CO.n(l, 2) + ' \\cdot \\sin' + (st.d < 0 ? '(' + CO.n(st.d, 0) + '^\\circ)' : CO.n(st.d, 0) + '^\\circ') + ' = ' + CO.n(m, 2) + '\\text{ kN}\\cdot\\text{m}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      board.create('line', [function () { return A; }, P].map(function (f) { return board.create('point', [function () { return f()[0]; }, function () { return f()[1]; }], { visible: false, withLabel: false }); }), { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      CO.draw(board, function () { var v = AB(), k = CO.unit(v), n = [-k[1], k[0]], L = [], i, t; for (i = 0; i <= 40; i++) { t = i / 40; L.push(CO.add(A, CO.mul(t, v), CO.mul(4 * st.c * t * (1 - t), n))); } return [L]; }, { color: C.text, width: 8 });
      var s = 0.12, nh = function () { return CO.s(Math.abs(st.F), 1) + ' kN'; };
      [[function () { return A; }, -1], [P, 1]].forEach(function (d) {
        CO.force(board, d[0], function () { return st.F > 0 ? CO.mul(d[1] * st.F, u()) : [0, 0]; }, C.orange, { scale: s });
        CO.force(board, d[0], function () { return st.F < 0 ? CO.mul(d[1] * st.F, u()) : [0, 0]; }, C.orange, { scale: s, into: true });
        CO.text(board, function () { var v = u(), k = d[1] * (0.35 + 0.06 * Math.abs(st.F)); return CO.add(d[0](), [k * v[0] - 0.4 * v[1], k * v[1] + 0.4 * v[0]]); }, function () { return st.F ? nh() : ''; }, C.orange, { cssStyle: 'font-weight:600' });
      });
      CO.couple(board, function () { return CO.add(CO.mul(0.5, CO.add(A, P())), [0, -0.1]); }, 0.55, M, C.purple);
      CO.draw(board, CO.shape.circle(A, 0.14), { color: C.text, fill: C.bg, opacity: 1, layer: 7 });
      CO.text(board, function () { var k = CO.unit(AB()); return CO.add(A, [k[1] * 0.45, -k[0] * 0.45]); }, 'A', C.text); CO.text(board, function () { var k = CO.unit(AB()); return CO.add(P(), [k[1] * 0.5, -k[0] * 0.5]); }, 'B', C.text);
      keo(board, P, function (p) { st.bx = +kep(p[0], 0.5, 4).toFixed(1); st.by = +kep(p[1], -2, 2.5).toFixed(1); sl.bx.set(st.bx); sl.by.set(st.by); ve(); }, C.blue);
    }
    B.build(draw); ve(); el.__debug = function () { return Object.assign({ M: M() }, st); };
  });
})();
