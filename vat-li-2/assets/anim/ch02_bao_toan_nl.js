/* Hoạt hình ch02 bài 7: bảo toàn năng lượng điện — súng điện tử (v = sqrt(2eΔV/m)) và khoảng cách gần nhất r_min = kQq/E */
GeoAnim.register('ch02_bao_toan_nl', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var eC = 1.60e-19, me = 9.11e-31, kC = 8.99e9;
    var dv = S.value(1000), s = S.value(0);
    var vf = function () { return Math.sqrt(2 * eC * dv.s.v * s.s.v / me); };
    var sci = function (x) { var p = Math.floor(Math.log10(x)); return S.fmt(x / Math.pow(10, p), 2) + '\\cdot10^{' + p + '}'; };
    // ---- Pha A: súng điện tử
    var plL = S.polygon([[-5.35, -2.0], [-5.0, -2.0], [-5.0, 2.0], [-5.35, 2.0]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var plR = S.polygon([[5.0, -2.0], [5.35, -2.0], [5.35, 2.0], [5.0, 2.0]], { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 });
    var pl1 = S.tex([-5.2, 2.6], '-', { color: K.blue, size: 1.3 }), pl2 = S.tex([5.2, 2.6], '+', { color: K.red, size: 1.3 });
    var el = S.point(function () { return [-4.7 + 9.4 * s.s.v, -1.2]; }, { color: K.teal, r: 8, label: 'e^-', labelDir: [0, 0.8] });
    var Ear = [S.arrow([4.2, 1.5], [-4.2, 1.5], { color: K.orange, width: 2.5, dash: 0 })];
    var Elab = S.tex([-3.6, 2.1], '\\vec E', { color: K.orange, size: 0.9 });
    var barK = S.polygon(function () { var x = -5 + 10 * s.s.v; return [[-5, -4.2], [x, -4.2], [x, -3.6], [-5, -3.6]]; }, { color: K.green, fill: K.green, fillOpacity: 0.65, width: 1.5 });
    var barU = S.polygon(function () { var x = -5 + 10 * s.s.v; return [[x, -4.2], [5, -4.2], [5, -3.6], [x, -3.6]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.55, width: 1.5 });
    var bkl = S.tex([-6.3, -3.9], 'K', { color: K.green, size: 0.95 }), bul = S.tex([6.3, -3.9], 'U', { color: K.purple, size: 0.95 });
    var tDV = S.tex(function () { return [0, 4.3]; }, function () { return '\\Delta V = ' + S.fmt(dv.s.v, 0) + '\\ \\text{V}'; }, { color: K.white, size: 1.0 });
    var tK = S.tex([-7.6, 4.3], function () { return 'K = ' + S.fmt(dv.s.v * s.s.v, 0) + '\\ \\text{eV}'; }, { color: K.green, size: 0.95, anchor: 'left' });
    var tU = S.tex([-7.6, 3.4], function () { return 'U = ' + S.fmt(dv.s.v * (1 - s.s.v), 0) + '\\ \\text{eV}'; }, { color: K.purple, size: 0.95, anchor: 'left' });
    var tS = S.tex([7.6, 4.3], function () { return 'K + U = ' + S.fmt(dv.s.v, 0) + '\\ \\text{eV}'; }, { color: K.white, size: 0.95, anchor: 'right' });
    var tv = S.tex([7.6, 3.4], function () { return 'v = ' + sci(Math.max(vf(), 1)) + '\\ \\text{m/s}'; }, { color: K.teal, size: 0.95, anchor: 'right' });
    var fv = S.tex([0, 0.1], '\\tfrac12 m v^2 = e\\,\\Delta V\\ \\Rightarrow\\ v = \\sqrt{\\dfrac{2e\\,\\Delta V}{m}}', { color: K.teal, size: 1.2 });
    var grpA = [plL, plR, pl1, pl2, el, Ear, Elab, barK, barU, bkl, bul, tDV, tK, tU, tS, tv, fv].reduce(function (p, c) { return p.concat(c); }, []);
    // ---- Pha B: khoảng cách gần nhất (hạt anpha - hạt nhân vàng)
    var kQq = kC * 79 * 2 * eC * 1e9 / 1.0;                 // MeV.fm  (Z = 79, q = 2e)
    var E0 = 5;                                              // MeV
    var rmin = kQq / E0;
    var gx = function (r) { return -6.5 + 0.065 * r; }, gy = function (U) { return -3.6 + 0.9 * U; };
    var ax = S.arrow([-7, -3.6], [7.4, -3.6], { color: K.grey, width: 2 }), ay = S.arrow([-6.5, -4.2], [-6.5, 4.8], { color: K.grey, width: 2 });
    var axl = S.tex([7.2, -4.2], 'r', { color: K.white, size: 0.9 }), ayl = S.tex([-5.9, 4.6], 'U', { color: K.purple, size: 0.9 });
    var cu = S.graph(function (x) { return gy(kQq / ((x + 6.5) / 0.065)); }, gx(30), gx(200), { color: K.purple, width: 3 });
    var eL = S.segment([-6.5, gy(E0)], [7, gy(E0)], { color: K.yellow, width: 2.5, dash: 8 });
    var eT = S.tex([7.4, gy(E0) + 0.45], 'E = K_0 = 5\\ \\text{MeV}', { color: K.yellow, size: 0.9, anchor: 'right' });
    var rr = S.value(200);
    var dot = S.point(function () { return [gx(rr.s.v), gy(kQq / rr.s.v)]; }, { color: K.pink, r: 8, label: '\\alpha', labelDir: [0.4, -0.55] });
    var kseg = S.segment(function () { return [gx(rr.s.v), gy(kQq / rr.s.v)]; }, function () { return [gx(rr.s.v), gy(E0)]; }, { color: K.green, width: 4 });
    var kt = S.tex([-1.5, 3.2], function () { return 'K = E - U = ' + S.fmt(Math.max(0, E0 - kQq / rr.s.v), 2) + '\\ \\text{MeV}'; }, { color: K.green, size: 0.95, anchor: 'left' });
    var nuc = S.point([-6.9, -3.6], { color: K.red, r: 10, label: 'Au', labelDir: [0, -0.75] });
    var rm = S.segment([gx(rmin), gy(E0)], [gx(rmin), -3.6], { color: K.red, dash: 6, width: 2 });
    var rml = S.tex([gx(rmin) + 0.15, -2.4], 'r_{\\min} = \\dfrac{kQq}{E} = ' + S.fmt(rmin, 1) + '\\ \\text{fm}', { color: K.red, size: 0.95, anchor: 'left' });
    // ---- tổng kết
    var s1 = S.tex([0, 2.7], 'K_1 + U_1 = K_2 + U_2\\quad\\Leftrightarrow\\quad \\Delta K = -q\\,\\Delta V', { color: K.yellow, size: 1.3 });
    var s2 = S.tex([0, 0.8], 'v = \\sqrt{\\dfrac{2|q|\\,\\Delta V}{m}}', { color: K.teal, size: 1.4 });
    var s3 = S.tex([0, -0.9], 'r_{\\min} = \\dfrac{kQq}{E},\\qquad E = \\tfrac12 m v_0^2 + \\dfrac{kQq}{r_0}', { color: K.red, size: 1.2 });
    var s4 = S.text([0, -2.5], 'Chỉ lực điện (lực thế) sinh công thì cơ năng được bảo toàn', { color: K.white, size: 0.95 });

    S.step('Súng điện tử: electron nằm yên ở bản âm, giữa hai bản có hiệu điện thế $\\Delta V = 1000$ V. Lúc này <b>toàn bộ năng lượng là thế năng</b> ($K = 0$).',
      [S.create([plL, plR]), S.fadeIn([pl1, pl2], { delay: 0.5 }), S.create(Ear, { delay: 0.8 }), S.fadeIn(Elab, { delay: 1.1 }), S.create(el, { delay: 1.2 }), S.create([barK, barU], { delay: 1.5 }), S.fadeIn([bkl, bul], { delay: 1.7 }), S.write(tDV, { delay: 1.8 }), S.write([tK, tU, tS], { delay: 2.2 })]);
    S.step('Thả electron: lực điện sinh công, electron tăng tốc về bản dương. Thế năng <b>giảm</b> bao nhiêu thì động năng <b>tăng</b> bấy nhiêu, tổng $K + U$ không đổi.',
      [S.write(tv), S.tween(function (t) { s.s.v = t * t; }, { dur: 3.5, delay: 0.6, ease: 'linear' }), S.indicate(tS, { delay: 4.2 })]);
    S.step('Ở bản dương toàn bộ thế năng đã thành động năng: $\\tfrac12 mv^2 = e\\,\\Delta V$, suy ra tốc độ $v = \\sqrt{2e\\Delta V/m} \\approx 1{,}9\\cdot10^7$ m/s.',
      [S.write(fv), S.indicate(tv, { delay: 1.2 })]);
    S.step('Tăng hiệu điện thế <b>gấp 4</b> ($4000$ V): động năng gấp 4 nên tốc độ chỉ tăng <b>gấp 2</b> (vì $v \\propto \\sqrt{\\Delta V}$).',
      [S.set(dv, { v: 4000, dur: 0.8 }), S.set(s, { v: 0, dur: 0.8 }), S.tween(function (t) { s.s.v = t * t; }, { dur: 3, delay: 1.2, ease: 'linear' }), S.indicate(tv, { delay: 4.3 })]);
    S.step('Hai điện tích cùng dấu: hạt $\\alpha$ ($q = 2e$) có động năng $5$ MeV bắn vào hạt nhân vàng ($Q = 79e$). Thế năng $U = kQq/r$ tăng khi lại gần.',
      [S.fadeOut(grpA, { dur: 0.6 }), S.create([ax, ay, nuc], { delay: 0.7 }), S.fadeIn([axl, ayl], { delay: 1 }), S.create(cu, { delay: 1.2, dur: 1.5 }), S.create(eL, { delay: 2.4 }), S.fadeIn(eT, { delay: 2.8 }), S.create([dot, kseg], { delay: 3.2 }), S.write(kt, { delay: 3.5 })]);
    S.step('Hạt tiến vào: $K = E - U$ giảm dần. Tại điểm gần nhất $K = 0$, nên $E = kQq/r_{\\min}$, suy ra $r_{\\min} = kQq/E$. Rồi hạt bị đẩy lại ra.',
      [S.set(rr, { v: rmin, dur: 4, ease: 'inOut' }), S.create(rm, { delay: 4 }), S.write(rml, { delay: 4.3 }), S.indicate(kt, { delay: 4.2 })]);
    S.step('Tổng kết: khi chỉ có lực điện sinh công, $K + U$ không đổi. Hệ quả: $v = \\sqrt{2|q|\\Delta V/m}$ và $r_{\\min} = kQq/E$.',
      [S.fadeOut([ax, ay, nuc, axl, ayl, cu, eL, eT, dot, kseg, kt, rm, rml], { dur: 0.7 }), S.write([s1, s2, s3], { delay: 0.8, dur: 1.2 }), S.fadeIn(s4, { delay: 2.4 }), S.indicate(s1, { delay: 3 })]);
  }
});
