/* Hoạt hình ch04 bài 3: từ trường của dây thẳng dài, lực từ lên dây, lực giữa hai dây song song */
GeoAnim.register('ch04_tu_truong_dong_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var MU0 = 4 * Math.PI * 1e-7;
    function dotSym(c, col, vis) { return [S.circle(c, 0.3, { color: col, width: 2.5, visible: vis }), S.point(c, { color: col, r: 4, visible: vis })]; }
    function crossSym(c, col, vis) { var d = 0.21; return [S.circle(c, 0.3, { color: col, width: 2.5, visible: vis }), S.segment([c[0] - d, c[1] - d], [c[0] + d, c[1] + d], { color: col, width: 2.5, visible: vis }), S.segment([c[0] - d, c[1] + d], [c[0] + d, c[1] - d], { color: col, width: 2.5, visible: vis })]; }
    // ---- Giai đoạn 1: dây thẳng dài, dòng đi ra khỏi trang
    var W = [-2.6, 0];
    var wire = dotSym(W, K.orange);
    var Il = S.tex([W[0], -4.5], 'I\\ \\text{(ra khỏi trang)}', { color: K.orange, size: 0.85 });
    var rings = [], arrs = [], rr = [1.2, 2.4, 3.6];
    rr.forEach(function (r) {
      rings.push(S.circle(W, r, { color: K.teal, width: 2 }));
      [45, 135, 225, 315].forEach(function (d) {
        var a = d * Math.PI / 180, p = [W[0] + r * Math.cos(a), W[1] + r * Math.sin(a)], t = [-Math.sin(a), Math.cos(a)];
        arrs.push(S.arrow([p[0] - 0.12 * t[0], p[1] - 0.12 * t[1]], [p[0] + 0.28 * t[0], p[1] + 0.28 * t[1]], { color: K.teal, width: 3 }));
      });
    });
    var hand = S.text([5.2, 3.2], 'Nắm tay phải:<br>ngón cái theo $I$,<br>các ngón theo $\\vec B$', { color: K.white, size: 0.9 });
    var ph = S.value(0.7), rv = S.value(1.2);
    function Pt() { return [W[0] + rv.s.v * Math.cos(ph.s.v), W[1] + rv.s.v * Math.sin(ph.s.v)]; }
    var tp = S.point(Pt, { color: K.yellow, r: 6 });
    var Bar = S.arrow(Pt, function () { var p = Pt(), a = ph.s.v, L = 2.0 / rv.s.v + 0.3; return [p[0] - L * Math.sin(a), p[1] + L * Math.cos(a)]; }, { color: K.yellow, width: 4 });
    var Blab = S.tex(function () { var p = Pt(), a = ph.s.v; return [p[0] + 0.55 * Math.cos(a) , p[1] + 0.55 * Math.sin(a)]; }, '\\vec B', { color: K.yellow });
    var gr = S.circle(W, function () { return rv.s.v; }, { color: K.yellow, width: 1.5, dash: 6 });
    var I = 5;
    var Bf = S.tex([5.2, 1.5], 'B=\\dfrac{\\mu_0 I}{2\\pi r}', { color: K.yellow, size: 1.15 });
    var Bnum = S.tex([5.2, -0.3], function () { var r = rv.s.v * 0.01; return 'r=' + S.fmt(rv.s.v, 1) + '\\ \\text{cm}'; }, { color: K.white, size: 0.9 });
    var Bnum2 = S.tex([5.2, -1.3], function () { var r = rv.s.v * 0.01, B = MU0 * I / (2 * Math.PI * r); return 'B=' + S.fmt(B * 1e6, 0) + '\\ \\mu\\text{T}'; }, { color: K.yellow, size: 1.0 });
    var Bnote = S.text([5.2, -2.4], '($I=5$ A) $B\\sim 1/r$', { color: K.grey, size: 0.85 });
    var stage1 = [].concat(wire, [Il], rings, arrs, [hand, tp, Bar, Blab, gr, Bf, Bnum, Bnum2, Bnote]);

    // ---- Giai đoạn 2: lực từ lên dây trong từ trường đều
    var xs = [];
    for (var i = -3; i <= 3; i++) for (var j = -2; j <= 2; j++) if (j !== 0) xs.push(S.tex([i * 2.2, j * 1.9], '\\times', { color: K.teal, size: 0.8 }));
    var Bl = S.tex([-7.7, 4.5], '\\vec B\\ \\text{(vào trang)}', { color: K.teal, anchor: 'left' });
    var wr = S.segment([-3.5, 0], [3.5, 0], { color: K.orange, width: 6 });
    var Ia = S.arrow([-1.2, 0], [1.2, 0], { color: K.white, width: 3 }), Il2 = S.tex([0, -0.6], 'I', { color: K.orange });
    var Fa = S.arrow([0, 0.2], [0, 2.4], { color: K.red, width: 4 }), Fl = S.tex([0.55, 1.9], '\\vec F', { color: K.red });
    var Lb = S.tex([4.55, 0], 'L', { color: K.orange, size: 0.9 });
    var BI = 0.4, BL = 0.5, BB = 0.8;
    var Ff = S.tex([0, -3.0], 'F=I\\,L\\,B\\sin\\theta', { color: K.red, size: 1.15 });
    var Fn = S.tex([0, -4.1], 'F=' + S.fmt(BI, 1) + '\\cdot' + S.fmt(BL, 1) + '\\cdot' + S.fmt(BB, 1) + '=' + S.fmt(BI * BL * BB, 3) + '\\ \\text{N}\\ \\ (I=' + S.fmt(BI, 1) + '\\ \\text{A},L=' + S.fmt(BL, 1) + '\\ \\text{m},B=' + S.fmt(BB, 1) + '\\ \\text{T})', { color: K.white, size: 0.8 });
    var stage2 = [].concat(xs, [Bl, wr, Ia, Il2, Fa, Fl, Lb, Ff, Fn]);

    // ---- Giai đoạn 3: hai dây song song
    var s = S.value(1), d1 = [-2.4, 0.2], d2 = [2.4, 0.2];
    var w1 = dotSym(d1, K.orange);
    var w2d = dotSym(d2, K.orange, function () { return s.s.v > 0; }), w2x = crossSym(d2, K.orange, function () { return s.s.v <= 0; });
    var I1 = S.tex([d1[0] - 0.8, -0.9], 'I_1', { color: K.orange }), I2 = S.tex([d2[0], -0.9], 'I_2', { color: K.orange });
    // B của dây 1 tại dây 2 (ccw: hướng lên), B của dây 2 tại dây 1 (hướng xuống nếu s>0)
    var B1at2 = S.arrow([d2[0], d2[1] + 0.35], function () { return [d2[0], d2[1] + 0.35 + 1.6]; }, { color: K.teal, width: 3 });
    var B2at1 = S.arrow([d1[0], d1[1] - 0.35], function () { return [d1[0], d1[1] - 0.35 - 1.6 * s.s.v]; }, { color: K.teal, width: 3 });
    var B1l = S.tex([d2[0] + 0.55, 1.6], '\\vec B_1', { color: K.teal }), B2l = S.tex(function () { return [d1[0] + 0.55, -0.3 - 0.9 * s.s.v]; }, '\\vec B_2', { color: K.teal });
    var F2 = S.arrow([d2[0] - 0.4, d2[1]], function () { return [d2[0] - 0.4 - 1.5 * s.s.v, d2[1]]; }, { color: K.red, width: 4 });
    var F1 = S.arrow([d1[0] + 0.4, d1[1]], function () { return [d1[0] + 0.4 + 1.5 * s.s.v, d1[1]]; }, { color: K.red, width: 4 });
    var Fl1 = S.tex(function () { return [d1[0] + 0.4 + 0.9 * s.s.v, 0.65]; }, '\\vec F_1', { color: K.red }), Fl2 = S.tex(function () { return [d2[0] - 0.4 - 0.9 * s.s.v, 0.65]; }, '\\vec F_2', { color: K.red });
    var dd = S.segment([d1[0], -2.6], [d2[0], -2.6], { color: K.grey, width: 2 }), dl = S.tex([0, -3.05], 'd', { color: K.grey });
    var I1v = 10, I2v = 10, dv = 0.1, fl = 2e-7 * I1v * I2v / dv;
    var Ft = S.tex([0, 3.9], '\\dfrac{F}{L}=\\dfrac{\\mu_0 I_1 I_2}{2\\pi d}', { color: K.yellow, size: 1.15 });
    var Fnum = S.tex([0, -4.2], '\\dfrac{F}{L}=\\dfrac{2\\cdot10^{-7}\\cdot' + I1v + '\\cdot' + I2v + '}{' + S.fmt(dv, 1) + '}=' + S.fmt(fl * 1e4, 1) + '\\cdot10^{-4}\\ \\text{N/m}', { color: K.white, size: 0.9 });
    var mode = S.text([0, 2.4], function () { return s.s.v > 0.5 ? '<b>cùng chiều</b>: hai dây <b>hút</b> nhau' : (s.s.v < -0.5 ? '<b>ngược chiều</b>: hai dây <b>đẩy</b> nhau' : ''); }, { color: K.white, size: 1.0 });
    var stage3 = [].concat(w1, w2d, w2x, [I1, I2, B1at2, B2at1, B1l, B2l, F1, F2, Fl1, Fl2, dd, dl, Ft, Fnum, mode]);
    var sum = [S.tex([0, 2.6], 'B=\\dfrac{\\mu_0 I}{2\\pi r}', { color: K.teal, size: 1.2 }),
      S.tex([0, 0.8], 'F=I\\,L\\,B\\sin\\theta', { color: K.red, size: 1.2 }),
      S.tex([0, -1.2], '\\dfrac{F}{L}=\\dfrac{\\mu_0 I_1 I_2}{2\\pi d}', { color: K.yellow, size: 1.2 })];

    S.step('Một dây thẳng dài có dòng điện $I$ chạy <b>ra khỏi trang</b> (dấu chấm). Dòng điện sinh ra từ trường xung quanh dây.',
      [S.create(wire), S.write(Il, { delay: 0.6 })]);
    S.step('Đường sức là những <b>đường tròn đồng tâm</b> với dây. Theo quy tắc nắm tay phải, ngón cái theo $I$ thì các ngón cuộn theo chiều $\\vec B$.',
      [S.lag(S.create(rings, { dur: 1 }), 0.25), S.fadeIn(arrs, { delay: 1.6 }), S.fadeIn(hand, { delay: 2 })]);
    S.step('$\\vec B$ luôn <b>tiếp tuyến</b> với đường tròn. Đi một vòng quanh dây, độ lớn $B$ không đổi, chỉ hướng quay.',
      [S.fadeIn([tp, Bar, Blab, gr]), S.set(ph, { v: 0.7 + 2 * Math.PI }, { dur: 5, delay: 0.5, ease: 'linear' })], { wait: 0.3 });
    S.step('Càng xa dây, từ trường càng yếu: $B=\\dfrac{\\mu_0 I}{2\\pi r}$, tỉ lệ nghịch với khoảng cách $r$.',
      [S.write(Bf), S.fadeIn([Bnum, Bnum2, Bnote], { delay: 0.8 }), S.set(rv, { v: 3.6 }, { dur: 3, delay: 1 }), S.set(rv, { v: 1.2 }, { dur: 3, delay: 4.2 })], { wait: 0.4 });
    S.step('Ngược lại, từ trường tác dụng <b>lực từ</b> lên dây có dòng điện: $F=ILB\\sin\\theta$, vuông góc với dây và $\\vec B$. Đây là nguyên lí của động cơ điện.',
      [S.fadeOut(stage1, { dur: 0.6 }), S.fadeIn(xs, { delay: 0.7 }), S.write(Bl, { delay: 0.9 }), S.create(wr, { delay: 1 }), S.create([Ia, Il2], { delay: 1.4 }), S.create([Fa, Fl], { delay: 2 }), S.fadeIn(Lb, { delay: 2.2 }),
       S.write(Ff, { delay: 2.6 }), S.write(Fn, { delay: 3.2 })], { wait: 1 });
    S.step('Hai dây song song <b>cùng chiều</b>: từ trường của dây này tác dụng lực lên dây kia và hai dây <b>hút</b> nhau.',
      [S.fadeOut(stage2, { dur: 0.6 }), S.create(w1, { delay: 0.7 }), S.create(w2d.concat(w2x), { delay: 0.8 }), S.fadeIn([I1, I2], { delay: 1 }), S.create([B1at2, B2at1], { delay: 1.4 }), S.fadeIn([B1l, B2l], { delay: 1.6 }),
       S.create([F1, F2], { delay: 2.2 }), S.fadeIn([Fl1, Fl2, mode], { delay: 2.4 }), S.create([dd, dl], { delay: 2.6 }), S.write(Ft, { delay: 3 }), S.write(Fnum, { delay: 3.6 })], { wait: 1 });
    S.step('Đảo chiều dòng ở một dây: các vectơ $\\vec B$ và lực đảo theo. Hai dây <b>ngược chiều</b> thì <b>đẩy</b> nhau, với cùng độ lớn $F/L$.',
      [S.set(s, { v: -1 }, { dur: 2 }), S.indicate([F1, F2], { delay: 2.2 })], { wait: 1 });
    S.step('Tổng kết: dòng điện sinh ra từ trường, từ trường lại tác dụng lực lên dòng điện.',
      [S.fadeOut(stage3, { dur: 0.7 }), S.lag(sum.map(function (x) { return S.write(x); }), 0.5, 0.8), S.indicate(sum[2], { delay: 3 })], { wait: 1.5 });
  }
});
