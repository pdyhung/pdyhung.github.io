/* Hoạt hình ch02 b4: work plane là hệ trục cục bộ; mái nghiêng, độ dốc, bước xà gồ */
GeoAnim.register('ch02_mat_phang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rad = Math.PI / 180;
    /* --- phần A: work plane xoay --- */
    var th = S.value(0);
    var O = [-4.5, -2.2], LC = 3.0, AL = 2.0;
    function ex() { var t = th.s.v * rad; return [Math.cos(t), Math.sin(t)]; }
    function ez() { var t = th.s.v * rad; return [-Math.sin(t), Math.cos(t)]; }
    function at(v, l) { return [O[0] + v[0] * l, O[1] + v[1] * l]; }
    var ground = S.segment([-7, O[1]], [1.5, O[1]], { color: K.muted, width: 2 });
    var gZ = S.arrow([3.2, O[1]], [3.2, 0], { color: K.muted, width: 3 });
    var gZt = S.tex([3.7, -0.1], 'Z', { color: K.muted });
    var gZn = S.text([3.2, -3.1], 'Z toàn cục: luôn hướng lên', { color: K.muted, size: 0.85, anchor: 'center' });
    var ax = S.arrow(O, function () { return at(ex(), AL); }, { color: K.blue, width: 3 });
    var az = S.arrow(O, function () { return at(ez(), AL); }, { color: K.green, width: 3 });
    var axT = S.tex(function () { return at(ex(), AL + 0.45); }, "x'", { color: K.blue });
    var azT = S.tex(function () { return [at(ez(), AL + 0.45)[0] - 0.35 * Math.cos(th.s.v * rad), at(ez(), AL + 0.45)[1] - 0.35 * Math.sin(th.s.v * rad)]; }, "z'", { color: K.green });
    var col = S.segment(O, function () { return at(ez(), LC); }, { color: K.yellow, width: 8 });
    var o0 = S.point(O, { color: K.white, r: 5 });
    var bad = S.text([-2.6, -0.9], 'Cột đổ nằm ngang!', { color: K.red, size: 0.95, anchor: 'center' });
    var partA = [ground, gZ, gZt, gZn, ax, az, axT, azT, col, o0, bad];

    /* --- phần B: kèo nghiêng --- */
    var half = 5900, rise = 940, U = 0.0011;
    var beta = Math.atan2(rise, half) / rad, bt = beta * rad;
    var rafter = Math.hypot(half, rise);
    var step = 1200, ph = step * Math.cos(bt), pv = step * Math.sin(bt);
    var E = [-6.3, 1.6], Rg = [E[0] + half * U, E[1] + rise * U];
    var colB = S.segment([E[0], E[1] - 5.5], E, { color: K.purple, width: 7 });
    var raf = S.segment(E, Rg, { color: K.yellow, width: 7 });
    var horiz = S.segment(E, [Rg[0], E[1]], { color: K.blue, width: 2.5, dash: 8 });
    var vert = S.segment([Rg[0], E[1]], Rg, { color: K.green, width: 2.5, dash: 8 });
    var hT = S.tex([(E[0] + Rg[0]) / 2, E[1] - 0.45], String(half), { color: K.blue, size: 0.85 });
    var vT = S.tex([Rg[0] + 0.55, E[1] + rise * U / 2], String(rise), { color: K.green, size: 0.85 });
    var ang = S.angle([E[0] + 1, E[1]], E, Rg, { r: 2.4, color: K.red, label: '\\beta', labelDir: [0.2, -0.0] });
    var ux = [Math.cos(bt), Math.sin(bt)], uz = [-Math.sin(bt), Math.cos(bt)];
    var bx = S.arrow(E, [E[0] + ux[0] * 1.8, E[1] + ux[1] * 1.8], { color: K.teal, width: 3 });
    var bz = S.arrow(E, [E[0] + uz[0] * 1.5, E[1] + uz[1] * 1.5], { color: K.pink, width: 3 });
    var bxT = S.tex([E[0] + ux[0] * 2.3 + 0.1, E[1] + ux[1] * 2.3 + 0.5], "x'", { color: K.teal });
    var bzT = S.tex([E[0] + uz[0] * 1.9 - 0.2, E[1] + uz[1] * 1.9 + 0.15], "z'", { color: K.pink });
    var tTan = S.tex([1.8, 3.8], '\\tan\\beta = \\dfrac{' + rise + '}{' + half + '}', { color: K.white, size: 1, anchor: 'left' });
    var tBeta = S.tex([1.8, 2.5], '\\beta \\approx ' + S.fmt(beta, 2) + '^\\circ', { color: K.red, size: 1.1, anchor: 'left' });
    var tLen = S.tex([1.8, 1.3], '\\sqrt{' + half + '^2 + ' + rise + '^2} \\approx ' + S.fmt(rafter, 0), { color: K.yellow, size: 0.95, anchor: 'left' });
    /* xà gồ */
    var ticks = [], k;
    for (k = 0; k <= 4; k++) ticks.push(S.point([E[0] + k * step * U * Math.cos(bt), E[1] + k * step * U * Math.sin(bt)], { color: K.orange, r: 5 }));
    var T0 = [1.4, -2.4], zu = 0.0042, T1 = [T0[0] + step * zu * Math.cos(bt), T0[1] + step * zu * Math.sin(bt)], Cc = [T1[0], T0[1]];
    var zS = S.segment(T0, T1, { color: K.orange, width: 4 });
    var zH = S.segment(T0, Cc, { color: K.blue, width: 4 });
    var zV = S.segment(Cc, T1, { color: K.green, width: 4 });
    var zSt = S.tex([(T0[0] + T1[0]) / 2 - 0.2, (T0[1] + T1[1]) / 2 + 0.5], String(step), { color: K.orange, size: 0.9 });
    var zHt = S.tex([(T0[0] + Cc[0]) / 2, T0[1] - 0.45], '1200\\cos\\beta \\approx ' + S.fmt(ph, 0), { color: K.blue, size: 0.85 });
    var zVt = S.tex([Cc[0] + 0.25, (Cc[1] + T1[1]) / 2], '\\approx ' + S.fmt(pv, 0), { color: K.green, size: 0.85, anchor: 'left' });
    var zVn = S.tex([(T0[0] + Cc[0]) / 2, T0[1] - 1.1], '\\text{cao lên } 1200\\sin\\beta \\approx ' + S.fmt(pv, 0), { color: K.green, size: 0.8 });
    var zT = S.text([1.4, -0.3], 'Phóng to một bước xà gồ trên mái', { color: K.muted, size: 0.85, anchor: 'left' });
    var px = half * Math.cos(bt) + rise * Math.sin(bt), pzv = -half * Math.sin(bt) + rise * Math.cos(bt);
    var tL1 = S.tex([1.3, 3.8], "x' = (P - O)\\cdot \\vec e_x", { color: K.teal, size: 0.9, anchor: 'left' });
    var tL2 = S.tex([1.3, 2.6], "x' = " + half + '\\cos\\beta + ' + rise + '\\sin\\beta \\approx ' + S.fmt(px, 0), { color: K.teal, size: 0.8, anchor: 'left' });
    var tL3 = S.tex([1.3, 1.4], "z' = -" + half + '\\sin\\beta + ' + rise + '\\cos\\beta = ' + S.fmt(Math.abs(pzv) < 1e-6 ? 0 : pzv, 0), { color: K.pink, size: 0.8, anchor: 'left' });
    var tL4 = S.text([1.3, 0.4], 'P = đỉnh kèo, nằm ngay trên trục x\'', { color: K.muted, size: 0.8, anchor: 'left' });
    var sm1 = S.text([0.9, 3.0], 'Z toàn cục hướng lên: cột đứng', { color: K.yellow, size: 0.85, anchor: 'left' });
    var sm2 = S.text([0.9, 1.8], 'Mặt kèo nghiêng: work plane theo kèo', { color: K.yellow, size: 0.85, anchor: 'left' });
    var sm3 = S.text([0.9, 0.6], 'Luôn kiểm tra work plane trước khi dựng', { color: K.yellow, size: 0.85, anchor: 'left' });
    var pt0 = S.point(E, { color: K.white, r: 5 });

    S.step('<b>Work plane</b> là hệ trục cục bộ: gốc O, trục x\' (xanh dương), z\' (xanh lá). Cột được dựng dọc theo z\'. Còn Z toàn cục thì luôn hướng lên.',
      [S.create([ground, gZ, o0, col], { dur: 0.8 }), S.fadeIn([gZt, gZn], { delay: 0.6 }), S.create([ax, az], { delay: 0.9 }), S.write([axT, azT], { delay: 1.4 })]);
    S.step('Nếu work plane bị xoay lên mặt đứng, z\' nằm ngang và cột dựng ra <b>nằm ngang</b> như cây gỗ đổ.',
      [S.set(th, { v: -90, dur: 2 }), S.fadeIn(bad, { delay: 1.8 })]);
    S.step('Đặt lại work plane về mặt bằng XY: z\' trùng Z toàn cục, cột đứng đúng.',
      [S.fadeOut(bad, { dur: 0.3 }), S.set(th, { v: 0, dur: 1.8, delay: 0.2 })]);
    S.step('Mái kèo BT-02 cao thêm ' + rise + ' mm trên nửa nhịp ' + half + ' mm. Độ dốc: $\\tan\\beta = ' + rise + '/' + half + '$, nên $\\beta \\approx ' + S.fmt(beta, 2) + '^\\circ$.',
      [S.fadeOut(partA, { dur: 0.6 }), S.create([colB, raf, pt0], { delay: 0.7, dur: 1 }), S.create([horiz, vert], { delay: 1.5 }), S.write([hT, vT], { delay: 1.9 }), S.create(ang, { delay: 2.2 }), S.write([tTan, tBeta], { delay: 2.5 })]);
    S.step('Trên mặt kèo, work plane nghiêng theo mái: x\' chạy dọc mái, z\' vuông góc mái. Nửa kèo dài $\\sqrt{' + half + '^2 + ' + rise + '^2} \\approx ' + S.fmt(rafter, 0) + '$ mm.',
      [S.create([bx, bz]), S.write([bxT, bzT], { delay: 0.6 }), S.write(tLen, { delay: 1 })]);
    S.step('Xà gồ cách nhau 1200 <b>theo mái</b>. Chiếu xuống: ngang chỉ ' + S.fmt(ph, 0) + ' mm, cao lên ' + S.fmt(pv, 0) + ' mm. Hai số đo khác nhau, nên phải nói rõ đo theo phương nào.',
      [S.fadeOut([tTan, tBeta, tLen], { dur: 0.4 }), S.lag(S.create(ticks), 0.2, 0.3), S.fadeIn(zT, { delay: 1.2 }), S.create([zS, zH, zV], { delay: 1.4 }), S.write([zSt, zHt, zVt, zVn], { delay: 2.2 })]);
    S.step('Tọa độ cục bộ của P: lấy $(P - O)$ nhân vô hướng với từng trục. Đỉnh kèo có $x\' \\approx ' + S.fmt(px, 0) + '$ và $z\' = 0$: nằm đúng trên mặt kèo.',
      [S.fadeOut([zT, zS, zH, zV, zSt, zHt, zVt, zVn], { dur: 0.5 }), S.write(tL1, { delay: 0.4 }), S.write(tL2, { delay: 1.2 }), S.write(tL3, { delay: 2 }), S.fadeIn(tL4, { delay: 2.8 })]);
    S.step('Tóm lại: dựng cột, kèo, liên kết thì Z phải hướng lên; dựng xà gồ trên mái thì đặt work plane theo mặt kèo.',
      [S.fadeOut([tL1, tL2, tL3, tL4], { dur: 0.4 }), S.fadeIn([sm1, sm2, sm3], { delay: 0.5 }), S.indicate([sm1, sm2], { delay: 1.2 })], { wait: 1.5 });
  }
});
