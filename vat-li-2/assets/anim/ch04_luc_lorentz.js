/* Hoạt hình ch04 bài 2: lực từ lên điện tích chuyển động, quỹ đạo tròn, bộ lọc vận tốc */
GeoAnim.register('ch04_luc_lorentz', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [0, 0], r0 = 1.95, TP = 2 * Math.PI;
    var rv = S.value(r0), av = S.value(-Math.PI / 2 + 0.001);
    function P(a, r) { return [r * Math.cos(a), r * Math.sin(a)]; }
    function pp() { return P(av.s.v, rv.s.v); }
    function pe() { return P(-av.s.v, rv.s.v); }
    // trường B vào trang
    var xsB = [];
    for (var i = -3; i <= 3; i++) for (var j = -2; j <= 2; j++) xsB.push(S.tex([i * 2.2, j * 1.9], '\\times', { color: K.teal, size: 0.8 }));
    var Blab = S.tex([-7.7, 4.55], '\\vec B\\ \\text{(vào trang)}', { color: K.teal, anchor: 'left' });
    // proton
    var pr = S.point(pp, { color: K.orange, r: 7, label: 'p^+', labelDir: [0.0, -0.55] });
    function tang(a) { return [-Math.sin(a), Math.cos(a)]; }
    var vA = S.arrow(pp, function () { var p = pp(), t = tang(av.s.v); return [p[0] + 1.3 * t[0], p[1] + 1.3 * t[1]]; }, { color: K.blue, width: 3 });
    var vL = S.tex(function () { var p = pp(), t = tang(av.s.v); return [p[0] + 1.3 * t[0] + 0.55 * t[0] + 0.1, p[1] + 1.3 * t[1] + 0.55 * t[1] + 0.1]; }, '\\vec v', { color: K.blue });
    function inw(a) { return [-Math.cos(a), -Math.sin(a)]; }
    var fA = S.arrow(pp, function () { var p = pp(), n = inw(av.s.v); return [p[0] + 1.1 * n[0], p[1] + 1.1 * n[1]]; }, { color: K.red, width: 3 });
    var fL = S.tex(function () { var p = pp(), n = inw(av.s.v); return [p[0] + 1.55 * n[0], p[1] + 1.55 * n[1]]; }, '\\vec F', { color: K.red });
    var f1 = S.tex([4.2, 2.85], 'F=|q|\\,v\\,B\\sin\\theta', { color: K.red, size: 1.1, anchor: 'left' });
    var f1b = S.text([4.2, 0.95], '$\\vec F\\perp\\vec v$, $\\vec F\\perp\\vec B$', { color: K.white, size: 0.85, anchor: 'left' });
    var trail = S.path(function () { return S.circlePts(O, rv.s.v, -Math.PI / 2, av.s.v, 80); }, { color: K.yellow, width: 2.5 });
    var w0 = S.tex([4.2, -0.95], 'W=0', { color: K.yellow, anchor: 'left' });
    var w1 = S.text([4.2, -2.85], 'tốc độ $v$ không đổi', { color: K.yellow, size: 0.85, anchor: 'left' });
    var rf = S.tex([4.2, 2.85], 'r=\\dfrac{mv}{|q|B}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var Tf = S.tex([4.2, 0.95], 'T=\\dfrac{2\\pi m}{|q|B}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var ghost = S.circle(O, r0, { color: K.grey, width: 2, dash: 6 });
    var circ2 = S.circle(O, function () { return rv.s.v; }, { color: K.yellow, width: 2.5 });
    var kk = S.tex([-7.7, 2.85], function () { var k = rv.s.v / r0; return 'v=' + S.fmt(k, 1) + 'v_0\\ \\Rightarrow\\ r=' + S.fmt(k, 1) + 'r_0'; }, { color: K.yellow, anchor: 'left' });
    var kT = S.tex([-7.7, 0.95], 'T\\ \\text{không đổi}', { color: K.yellow, anchor: 'left' });
    var el = S.point(pe, { color: K.purple, r: 7, label: 'e^-', labelDir: [0, 0.55] });
    var elab = S.text([-7.7, -2.85], 'điện tích <b>âm</b>: quay <b>ngược</b> chiều', { color: K.purple, size: 0.9, anchor: 'left' });

    // bộ lọc vận tốc
    var E = 5000, B = 0.025, v0 = E / B;
    var X0 = -6, X1 = 6;
    var plT = S.segment([X0, 3.2], [X1, 3.2], { color: K.orange, width: 4 }), plB = S.segment([X0, -3.2], [X1, -3.2], { color: K.orange, width: 4 });
    var Ea = S.arrow([-7.2, 2.0], [-7.2, -1.2], { color: K.orange, width: 3 }), El = S.tex([-7.55, 0.4], '\\vec E', { color: K.orange });
    function traj(rho) { var g = 0.028 * (rho - 1) / (rho * rho); return S.path(function () { var pts = []; for (var k = 0; k <= 40; k++) { var x = X0 + (X1 - X0) * k / 40; pts.push([x, g * (x - X0) * (x - X0)]); } return pts; }, { color: rho === 1 ? K.yellow : K.blue, width: rho === 1 ? 3.5 : 2.5, dash: rho === 1 ? 0 : 7 }); }
    var tL = traj(0.7), tM = traj(1), tH = traj(1.5);
    var FE = S.arrow([-3.3, 0], [-3.3, -1.5], { color: K.orange, width: 3 }), FB = S.arrow([-3.3, 0], [-3.3, 1.5], { color: K.red, width: 3 });
    var FEl = S.tex([-2.75, -1.0], 'qE', { color: K.orange }), FBl = S.tex([-2.65, 1.0], 'qvB', { color: K.red });
    var lo = S.text([6.4, -2.85], '$v<E/B$', { color: K.blue, size: 0.85 }), hi = S.text([6.4, 0.95], '$v>E/B$', { color: K.blue, size: 0.85 });
    var vsel = S.tex([0, 4.55], 'qE=qvB\\ \\Rightarrow\\ v=E/B', { color: K.yellow, size: 1.05 });
    var vnum = S.tex([0, -4.55], 'v=\\dfrac{' + E + '}{' + S.fmt(B, 3) + '}=' + S.fmt(v0 / 1e5, 1) + '\\cdot10^{5}\\ \\text{m/s}', { color: K.yellow, size: 0.95 });
    var sum = [S.tex([0, 2.6], 'F=|q|vB\\sin\\theta,\\quad W_F=0', { color: K.red, size: 1.1 }),
      S.tex([0, 1.0], 'r=\\dfrac{mv}{|q|B},\\quad T=\\dfrac{2\\pi m}{|q|B}', { color: K.yellow, size: 1.1 }),
      S.tex([0, -0.9], 'v=\\dfrac{E}{B}\\ \\ (\\text{bộ lọc vận tốc})', { color: K.orange, size: 1.1 })];

    S.step('Từ trường đều $\\vec B$ hướng <b>vào trang</b> (dấu ×). Một proton mang điện dương bay vuông góc với $\\vec B$ với vận tốc $\\vec v$.',
      [S.lag(S.fadeIn(xsB, { dur: 0.6 }), 0.02), S.write(Blab, { delay: 0.8 }), S.create(pr, { delay: 1.2 }), S.create([vA, vL], { delay: 1.6 })]);
    S.step('Từ trường tác dụng <b>lực từ</b> $F=|q|vB\\sin\\theta$, vuông góc cả với $\\vec v$ lẫn $\\vec B$ (bàn tay phải): ở đây lực hướng lên.',
      [S.create([fA, fL]), S.write(f1, { delay: 0.5 }), S.write(f1b, { delay: 1 })]);
    S.step('Lực luôn vuông góc với vận tốc nên <b>không sinh công</b>: tốc độ không đổi, chỉ hướng đổi. Hạt chuyển động <b>tròn đều</b>.',
      [S.fadeIn(trail), S.set(av, { v: -Math.PI / 2 + TP }, { dur: 6.5, ease: 'linear' }), S.write(w0, { delay: 1.2 }), S.write(w1, { delay: 1.8 })], { wait: 0.4 });
    S.step('Lực từ đóng vai trò lực hướng tâm: $|q|vB=\\dfrac{mv^2}{r}$, nên có bán kính và chu kì như trên.',
      [S.fadeOut([f1, f1b, w0, w1]), S.write(rf, { delay: 0.5 }), S.write(Tf, { delay: 1.2 }), S.indicate(rf, { delay: 2 })]);
    S.step('Cho hạt nhanh gấp đôi: bán kính $r$ tăng gấp đôi, nhưng <b>chu kì $T$ không đổi</b>, vòng lớn đi nhanh hơn, vẫn hết một vòng trong cùng thời gian.',
      [S.fadeOut(trail, { dur: 0.3 }), S.fadeIn([ghost, circ2], { delay: 0.3 }), S.fadeIn(kk, { delay: 0.5 }), S.fadeIn(kT, { delay: 0.8 }),
       S.set(rv, { v: 2 * r0 }, { dur: 2, delay: 1 }), S.set(av, { v: -Math.PI / 2 + 2 * TP }, { dur: 6, delay: 1, ease: 'linear' })], { wait: 0.4 });
    S.step('Đổi dấu điện tích thì lực đổi chiều: êlectron mang điện âm quay <b>ngược chiều</b> proton (cùng độ lớn $|q|vB$).',
      [S.fadeOut([kk, kT, circ2, rf, Tf, vA, vL, fA, fL]), S.set(rv, { v: r0 }, { dur: 1 }), S.fadeIn(el, { delay: 1 }), S.write(elab, { delay: 1.2 }),
       S.set(av, { v: -Math.PI / 2 + 3 * TP }, { dur: 6, delay: 1.2, ease: 'linear' })], { wait: 0.4 });
    S.step('<b>Bộ lọc vận tốc</b>: thêm điện trường $\\vec E$ sao cho lực điện và lực từ ngược chiều. Hạt đi thẳng khi $qE=qvB$, tức $v=E/B$, không phụ thuộc khối lượng.',
      [S.fadeOut([pr, el, elab, ghost, Blab], { dur: 0.6 }), S.create([plT, plB], { delay: 0.6 }), S.create([Ea, El], { delay: 1 }),
       S.create([FE, FB, FEl, FBl], { delay: 1.8 }), S.create(tM, { delay: 2.4, dur: 1.5 }), S.write(vsel, { delay: 3 }), S.write(vnum, { delay: 3.6 })], { wait: 0.6 });
    S.step('Hạt nhanh hơn ($v>E/B$) bị lực từ thắng, lệch lên; hạt chậm hơn bị lực điện thắng, lệch xuống. Chỉ hạt đúng tốc độ $E/B$ lọt qua khe.',
      [S.create([tL, tH], { dur: 1.6 }), S.fadeIn([lo, hi], { delay: 1.2 }), S.indicate(tM, { delay: 1.8 })], { wait: 1 });
    S.step('Tổng kết: lực từ không sinh công, chỉ uốn quỹ đạo.',
      [S.fadeOut(xsB.concat([plT, plB, Ea, El, FE, FB, FEl, FBl, tL, tM, tH, lo, hi, vsel, vnum]), { dur: 0.7 }), S.lag(sum.map(function (s) { return S.write(s); }), 0.5, 0.8), S.indicate(sum[1], { delay: 3 })], { wait: 1.5 });
  }
});
