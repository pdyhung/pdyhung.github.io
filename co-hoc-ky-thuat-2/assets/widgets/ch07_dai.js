/* ch07_dai.js — Bộ truyền đai hở: puli R (trái), r (phải, chủ động), khoảng cách trục a; đai dẹt hoặc thang. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch07_dai', function (ui, el) {
    var dau = { R: 0.25, r: 0.1, a: 0.7, mu: 0.3, T: 900, loai: 'det', d2: 36 }, st = Object.assign({}, dau), sl = {}, B, pn;
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    var chon = ui.select({ label: 'Loại đai', value: st.loai, options: [['det', 'Đai dẹt'], ['thang', 'Đai thang']], onChange: function (v) { st.loai = v; ve(); } });
    truot('R', 'Bán kính puli lớn R', 0.2, 0.35, 0.01, 'm', 2); truot('r', 'Bán kính puli nhỏ r', 0.05, 0.2, 0.01, 'm', 2); truot('a', 'Khoảng cách trục a', 0.6, 1.2, 0.01, 'm', 2);
    truot('mu', 'Hệ số ma sát μ', 0.1, 0.6, 0.01, '', 2); truot('T', 'Lực căng T1 cho phép', 100, 2000, 10, 'N', 0); truot('d2', 'Góc rãnh 2δ (đai thang)', 30, 40, 1, '°', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); var s = chon && (chon.tagName ? chon : chon.input); if (s) s.value = st.loai; ve(); }, 'btn secondary');
    var out = ui.readout([['g', 'Góc nghiêng γ'], ['b1', 'Góc ôm puli nhỏ'], ['b2', 'Góc ôm puli lớn'], ['k', 'T1/T2 giới hạn'], ['T2', 'T2'], ['M1', 'Mômen trục nhỏ'], ['M2', 'Mômen trục lớn']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo thanh trượt hoặc gõ số · Cuộn để phóng to · Shift + kéo để dời', bbox: [-2.2, 3.4, 7.6, -4], aria: 'Truyền động đai giữa hai puli' }); pn = CO.panel(ui);
    var S = 5;
    function tinh() {
      var g = Math.asin((st.R - st.r) / st.a), b1 = Math.PI - 2 * g, m = st.loai === 'thang' ? st.mu / Math.sin(st.d2 / 2 * D) : st.mu, k = Math.exp(m * b1), T2 = st.T / k;
      return { g: g / D, b1: b1 / D, b2: 360 - b1 / D, m: m, k: k, T2: T2, M1: (st.T - T2) * st.r, M2: (st.T - T2) * st.R };
    }
    var P = function (cx, R, th) { return [cx + R * Math.cos(th * D), R * Math.sin(th * D)]; };
    var diem = function () { var g = tinh().g, a = st.a * S, R = st.R * S, r = st.r * S; return { g: g, a: a, R: R, r: r, tl: P(0, R, 90 - g), tr: P(a, r, 90 - g), dl: P(0, R, g - 90), dr: P(a, r, g - 90) }; };
    function ve() {
      var v = tinh();
      out('g', CO.s(v.g, 2) + '°'); out('b1', CO.s(v.b1, 2) + '°'); out('b2', CO.s(v.b2, 2) + '°'); out('k', CO.s(v.k, 2)); out('T2', CO.s(v.T2, 1) + ' N');
      out('M1', CO.s(v.M1, 2) + ' N·m'); out('M2', CO.s(v.M2, 2) + ' N·m');
      pn('$$\\mu' + (st.loai === 'thang' ? '_{eq} = \\frac{' + CO.n(st.mu, 2) + '}{\\sin ' + CO.n(st.d2 / 2, 1) + '^\\circ}' : '') + ' = ' + CO.n(v.m, 3) + ',\\quad \\beta = ' + CO.n(v.b1 * D, 3) + '$$$$T_2 = \\frac{' + CO.n(st.T, 0) + '}{' + CO.n(v.k, 2) + '} = ' + CO.n(v.T2, 1) + '\\text{ N}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { return CO.shape.pulley([0, 0], st.R * S); }, { color: C.text, fill: C.muted, opacity: 0.2 });
      CO.draw(board, function () { return CO.shape.pulley([st.a * S, 0], st.r * S); }, { color: C.text, fill: C.muted, opacity: 0.2 });
      CO.draw(board, function () { var d = diem(); return [CO.shape.arc([0, 0], d.R, 90 - d.g, 270 + d.g)[0], CO.shape.arc([d.a, 0], d.r, d.g - 90, 90 - d.g)[0], [d.tl, d.tr], [d.dl, d.dr]]; }, { color: C.orange, width: 3.5 });
      var keo = function (p, q, T) { var u = CO.unit(CO.sub(p, q)), l = 0.4 + 1.3 * T / st.T; return [u[0] * l, u[1] * l]; };
      CO.force(board, function () { return diem().tr; }, function () { var d = diem(); return keo(d.tl, d.tr, tinh().T2); }, C.green);
      CO.text(board, function () { var d = diem(); return [(d.tl[0] + d.tr[0]) / 2, (d.tl[1] + d.tr[1]) / 2 + 0.45]; }, 'T₂', C.green);
      CO.force(board, function () { return diem().dr; }, function () { var d = diem(); return keo(d.dl, d.dr, st.T); }, C.blue);
      CO.text(board, function () { var d = diem(); return [(d.dl[0] + d.dr[0]) / 2, (d.dl[1] + d.dr[1]) / 2 - 0.45]; }, 'T₁', C.blue);
      CO.couple(board, function () { return [st.a * S, 0]; }, 0.22, 1, C.purple);
      CO.text(board, [0, -2.3], function () { return 'R = ' + CO.s(st.R, 2) + ' m'; }, C.muted);
      CO.text(board, function () { return [st.a * S, -2.3]; }, function () { return 'r = ' + CO.s(st.r, 2) + ' m'; }, C.muted);
      CO.text(board, function () { return [st.a * S / 2, -2.75]; }, function () { return 'a = ' + CO.s(st.a, 2) + ' m'; }, C.muted);
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
