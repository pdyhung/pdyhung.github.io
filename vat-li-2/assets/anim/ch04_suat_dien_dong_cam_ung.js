/* Hoạt hình ch04 bài 5: suất điện động do chuyển động, năng lượng, máy phát xoay chiều, máy biến áp */
GeoAnim.register('ch04_suat_dien_dong_cam_ung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI;
    // ---- Giai đoạn 1: thanh trượt trên ray
    var XL = -6.4, YT = 2.4, TX = 3.5;
    var xb = S.value(-4.2);
    var B = 0.5, L = 0.4, v = 2.0, R = 0.8, emf = B * L * v, Ic = emf / R, Fh = B * Ic * L;
    var rails = [S.segment([XL, YT], [2.7, YT], { color: K.grey, width: 4 }), S.segment([XL, -YT], [2.7, -YT], { color: K.grey, width: 4 }), S.segment([XL, YT], [XL, -YT], { color: K.grey, width: 4 })];
    var zig = S.polyline([[XL, 0.9], [XL - 0.3, 0.6], [XL + 0.3, 0.2], [XL - 0.3, -0.2], [XL + 0.3, -0.6], [XL, -0.9]], { color: K.white, width: 3 });
    var Rl = S.tex([XL - 0.6, 0], 'R', { color: K.white, size: 0.9 });
    var xs = [];
    for (var i = 0; i < 6; i++) for (var j = -1; j <= 1; j++) xs.push(S.tex([-5.3 + i * 1.5, j * 1.4 + (j === 0 ? 0 : 0)], '\\times', { color: K.teal, size: 0.8 }));
    var Bl = S.tex([-4.6, 3.4], '\\vec B\\ \\text{(vào trang)}', { color: K.teal, size: 0.9 });
    var area = S.polygon(function () { return [[XL, -YT], [xb.s.v, -YT], [xb.s.v, YT], [XL, YT]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 0 });
    var bar = S.segment(function () { return [xb.s.v, -YT]; }, function () { return [xb.s.v, YT]; }, { color: K.orange, width: 6 });
    var vA = S.arrow(function () { return [xb.s.v + 0.2, 0.0]; }, function () { return [xb.s.v + 1.6, 0.0]; }, { color: K.blue, width: 4 });
    var vL = S.tex(function () { return [xb.s.v + 1.9, 0.35]; }, '\\vec v', { color: K.blue });
    var Ll = S.tex(function () { return [xb.s.v + 0.45, 2.0]; }, 'L', { color: K.orange, size: 0.9 });
    var t1 = S.tex([TX, 3.3], '\\Phi=B\\,L\\,x', { color: K.yellow, size: 1.0, anchor: 'left' });
    var t2 = S.tex([TX, 2.0], '\\Delta\\Phi=B\\,L\\,v\\,\\Delta t', { color: K.yellow, size: 1.0, anchor: 'left' });
    var t3 = S.tex([TX, 0.6], '\\mathcal{E}=\\dfrac{\\Delta\\Phi}{\\Delta t}=B\\,L\\,v', { color: K.yellow, size: 1.15, anchor: 'left' });
    var t4 = S.tex([TX, -1.0], '\\mathcal{E}=' + S.fmt(B, 1) + '\\cdot' + S.fmt(L, 1) + '\\cdot' + S.fmt(v, 1) + '=' + S.fmt(emf, 2) + '\\ \\text{V}', { color: K.white, size: 0.9, anchor: 'left' });
    var Ia = S.arrow(function () { return [xb.s.v - 0.4, -1.5]; }, function () { return [xb.s.v - 0.4, 1.5]; }, { color: K.orange, width: 4 });
    var Il = S.tex(function () { return [xb.s.v - 0.85, 0.2]; }, 'I', { color: K.orange });
    var t5 = S.tex([TX, 3.3], 'I=\\dfrac{\\mathcal{E}}{R}=\\dfrac{' + S.fmt(emf, 2) + '}{' + S.fmt(R, 1) + '}=' + S.fmt(Ic, 2) + '\\ \\text{A}', { color: K.orange, size: 0.95, anchor: 'left' });
    var Fa = S.arrow(function () { return [xb.s.v - 0.2, -1.9]; }, function () { return [xb.s.v - 1.7, -1.9]; }, { color: K.red, width: 4 });
    var Fl = S.tex(function () { return [xb.s.v - 1.0, -1.5]; }, '\\vec F', { color: K.red });
    var t6 = S.tex([TX, 2.0], 'F=BIL=' + S.fmt(Fh, 2) + '\\ \\text{N}', { color: K.red, size: 0.9, anchor: 'left' });
    var t7 = S.tex([TX, -0.2], 'P_{\\text{cơ}}=F\\,v=' + S.fmt(Fh * v, 2) + '\\ \\text{W}', { color: K.red, size: 0.95, anchor: 'left' });
    var t8 = S.tex([TX, -1.4], 'P_{\\text{điện}}=\\mathcal{E}I=' + S.fmt(emf * Ic, 2) + '\\ \\text{W}', { color: K.orange, size: 0.95, anchor: 'left' });
    var t9 = S.tex([TX, -2.7], 'P_{\\text{cơ}}=P_{\\text{điện}}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var stage1 = [].concat(rails, [zig, Rl], xs, [Bl, area, bar, vA, vL, Ll, t1, t2, t3, t4, Ia, Il, t5, Fa, Fl, t6, t7, t8, t9]);

    // ---- Giai đoạn 2: máy phát xoay chiều
    var th = S.value(0), C = [-4.0, 0], Lh = 1.9;
    var lines = [];
    for (var k = -4; k <= 4; k++) lines.push(S.arrow([-7.4, k * 0.55], [-0.9, k * 0.55], { color: K.teal, width: 2 }));
    var loop = S.segment(function () { return [C[0] + Lh * Math.sin(th.s.v), -Lh * Math.cos(th.s.v)]; }, function () { return [C[0] - Lh * Math.sin(th.s.v), Lh * Math.cos(th.s.v)]; }, { color: K.orange, width: 6 });
    var nA = S.arrow(C, function () { return [C[0] + 1.3 * Math.cos(th.s.v), 1.3 * Math.sin(th.s.v)]; }, { color: K.purple, width: 3 });
    var Bg = S.tex([-7.4, 3.2], '\\vec B', { color: K.teal });
    var thl = S.tex([-4.0, -3.4], function () { return '\\theta=\\omega t=' + S.fmt((th.s.v * 180 / PI) % 360, 0) + '^\\circ'; }, { color: K.purple, size: 0.95 });
    var gx0 = 0.6, gw = 7.0, amp = 2.0;
    function gx(a) { return gx0 + a / (4 * PI) * gw; }
    var N = 100, Bm = 0.5, A = 0.02, f = 50, w = 2 * PI * f, E0 = N * Bm * A * w;
    var ax = S.arrow([gx0 - 0.2, 0], [gx0 + gw + 0.4, 0], { color: K.grey, width: 2 }), ay = S.arrow([gx0, -2.6], [gx0, 2.9], { color: K.grey, width: 2 });
    var gPhi = S.graph(function (x) { return amp * Math.cos((x - gx0) / gw * 4 * PI); }, gx0, gx0 + gw, { color: K.yellow, width: 2.5, dash: 6 });
    var gE = S.graph(function (x) { return amp * Math.sin((x - gx0) / gw * 4 * PI); }, gx0, gx0 + gw, { color: K.red, width: 3.5 });
    var pP = S.point(function () { return [gx(th.s.v), amp * Math.cos(th.s.v)]; }, { color: K.yellow, r: 5 });
    var pE = S.point(function () { return [gx(th.s.v), amp * Math.sin(th.s.v)]; }, { color: K.red, r: 6 });
    var lP = S.tex([gx0 + 1.1, 3.1], '\\Phi=NBA\\cos\\omega t', { color: K.yellow, size: 0.8 }), lE = S.tex([gx0 + 5.6, 3.1], '\\mathcal{E}=\\mathcal{E}_0\\sin\\omega t', { color: K.red, size: 0.8 });
    var e0 = S.tex([gx0 + 3.5, -3.3], '\\mathcal{E}_0=NBA\\omega=' + S.fmt(E0, 0) + '\\ \\text{V}', { color: K.white, size: 0.9 });
    var e0b = S.text([gx0 + 3.5, -4.3], '$N=100$, $B=0{,}5$ T, $A=0{,}02$ m², $f=50$ Hz', { color: K.grey, size: 0.8 });
    var stage2 = [].concat(lines, [loop, nA, Bg, thl, ax, ay, gPhi, gE, pP, pE, lP, lE, e0, e0b]);

    // ---- Giai đoạn 3: máy biến áp
    var ph = S.value(0);
    var outer = S.polyline([[-3.2, -2.4], [3.2, -2.4], [3.2, 2.4], [-3.2, 2.4], [-3.2, -2.4]], { color: K.grey, width: 3 });
    var inner = S.polyline([[-2.0, -1.3], [2.0, -1.3], [2.0, 1.3], [-2.0, 1.3], [-2.0, -1.3]], { color: K.grey, width: 3 });
    var core = S.polygon([[-3.2, -2.4], [3.2, -2.4], [3.2, 2.4], [-3.2, 2.4]], { color: K.grey, fill: K.grey, fillOpacity: 0.12, width: 0 });
    var coil1 = [], coil2 = [];
    for (var m = 0; m < 7; m++) { var y1 = -1.0 + m * 0.33; coil1.push(S.segment([-3.55, y1 - 0.12], [-1.65, y1 + 0.12], { color: K.orange, width: 3.5 })); }
    for (var q = 0; q < 3; q++) { var y2 = -0.8 + q * 0.8; coil2.push(S.segment([1.65, y2 - 0.12], [3.55, y2 + 0.12], { color: K.purple, width: 3.5 })); }
    function sn() { return Math.sin(ph.s.v); }
    var fT = S.arrow(function () { return [-0.9 * sn(), 1.85]; }, function () { return [0.9 * sn(), 1.85]; }, { color: K.yellow, width: 4 });
    var fB = S.arrow(function () { return [0.9 * sn(), -1.85]; }, function () { return [-0.9 * sn(), -1.85]; }, { color: K.yellow, width: 4 });
    var fl = S.tex([0, 0], '\\Phi\\ \\text{biến thiên}', { color: K.yellow, size: 0.85 });
    var N1 = 1000, N2 = 100, U1 = 220, U2 = U1 * N2 / N1;
    var n1l = S.tex([-5.6, 0.8], 'N_1=' + N1, { color: K.orange, size: 1.0 }), u1l = S.tex([-5.6, -0.4], 'U_1=' + U1 + '\\ \\text{V}', { color: K.orange, size: 1.0 });
    var n2l = S.tex([5.6, 0.8], 'N_2=' + N2, { color: K.purple, size: 1.0 }), u2l = S.tex([5.6, -0.4], 'U_2=?', { color: K.purple, size: 1.0 });
    var u2n = S.tex([5.6, -0.4], 'U_2=' + S.fmt(U2, 0) + '\\ \\text{V}', { color: K.purple, size: 1.0 });
    var rt = S.tex([0, 3.95], '\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1}', { color: K.yellow, size: 1.15 });
    var rn = S.tex([0, -3.75], 'U_2=' + U1 + '\\cdot\\dfrac{' + N2 + '}{' + N1 + '}=' + S.fmt(U2, 0) + '\\ \\text{V}\\quad\\Rightarrow\\ \\text{hạ áp},\\ I_2=' + S.fmt(N1 / N2, 0) + 'I_1', { color: K.white, size: 0.85 });
    var stage3 = [].concat([core, outer, inner], coil1, coil2, [fT, fB, n1l, u1l, n2l, u2l, u2n, rt, rn]);
    var sum = [S.tex([0, 2.7], '\\mathcal{E}=B\\,L\\,v', { color: K.yellow, size: 1.2 }),
      S.tex([0, 1.0], '\\mathcal{E}_0=NBA\\omega', { color: K.red, size: 1.2 }),
      S.tex([0, -0.9], '\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1}', { color: K.purple, size: 1.2 })];

    S.step('Thanh dẫn dài $L$ trượt với vận tốc $\\vec v$ trên hai ray nối với điện trở $R$, trong từ trường đều $\\vec B$ hướng vào trang.',
      [S.create(rails, { dur: 1 }), S.create(zig, { delay: 0.6 }), S.write(Rl, { delay: 0.8 }), S.lag(S.fadeIn(xs, { dur: 0.4 }), 0.02, 1), S.write(Bl, { delay: 1.8 }), S.create(bar, { delay: 2.2 }), S.create([vA, vL], { delay: 2.6 }), S.fadeIn(Ll, { delay: 2.8 })], { wait: 0.6 });
    S.step('Thanh trượt làm <b>diện tích mạch tăng</b>: $\\Delta\\Phi=BLv\\,\\Delta t$. Theo Faraday, suất điện động $\\mathcal{E}=BLv$.',
      [S.fadeIn(area), S.set(xb, { v: 0.2 }, { dur: 3.5, delay: 0.3, ease: 'linear' }), S.write(t1, { delay: 0.6 }), S.write(t2, { delay: 1.4 }), S.write(t3, { delay: 2.2 }), S.write(t4, { delay: 3 })], { wait: 0.6 });
    S.step('Có suất điện động thì có dòng điện: $I=\\mathcal{E}/R$. Theo lực từ lên êlectron trong thanh, dòng chạy dọc thanh (ở đây hướng lên).',
      [S.set(xb, { v: -3.4 }, { dur: 1.2 }), S.fadeOut([t1, t2, t3, t4], { dur: 0.5 }), S.create([Ia, Il], { delay: 1.2 }), S.write(t5, { delay: 1.5 })], { wait: 0.6 });
    S.step('Dòng điện trong thanh chịu lực từ $F=BIL$, theo định luật Lenz <b>ngược chiều chuyển động</b>: đó là lực hãm. Muốn thanh chạy đều phải kéo nó.',
      [S.create([Fa, Fl]), S.write(t6, { delay: 0.6 }), S.set(xb, { v: 1.0 }, { dur: 3, delay: 0.5, ease: 'linear' })], { wait: 0.6 });
    S.step('<b>Bảo toàn năng lượng</b>: công suất cơ của lực kéo đúng bằng công suất điện tỏa nhiệt trên $R$. Không tốn công thì không có điện.',
      [S.write(t7), S.write(t8, { delay: 0.8 }), S.write(t9, { delay: 1.6 }), S.indicate(t9, { delay: 2.4 })], { wait: 1 });
    S.step('<b>Máy phát điện</b>: khung dây quay đều trong $\\vec B$, từ thông $\\Phi=NBA\\cos\\omega t$ biến thiên điều hòa nên $\\mathcal{E}=\\mathcal{E}_0\\sin\\omega t$ (xoay chiều), với $\\mathcal{E}_0=NBA\\omega$.',
      [S.fadeOut(stage1, { dur: 0.7 }), S.lag(S.create(lines, { dur: 0.5 }), 0.05, 0.8), S.write(Bg, { delay: 1.2 }), S.create([loop, nA], { delay: 1.4 }), S.create([ax, ay], { delay: 1.6 }), S.fadeIn(thl, { delay: 1.6 }),
       S.create([gPhi, gE], { delay: 2, dur: 1.2 }), S.fadeIn([pP, pE, lP, lE], { delay: 2.4 }), S.set(th, { v: 4 * PI }, { dur: 9, delay: 3, ease: 'linear' }), S.write(e0, { delay: 4 }), S.fadeIn(e0b, { delay: 4.4 })], { wait: 0.6 });
    S.step('<b>Máy biến áp</b>: dòng xoay chiều ở cuộn sơ cấp $N_1$ tạo từ thông biến thiên trong lõi sắt; từ thông này sinh suất điện động ở cuộn thứ cấp $N_2$, nên $\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1}$.',
      [S.fadeOut(stage2, { dur: 0.7 }), S.fadeIn([core, outer, inner], { delay: 0.8 }), S.lag(S.create(coil1.concat(coil2), { dur: 0.4 }), 0.08, 1.2), S.write([n1l, u1l, n2l, u2l], { delay: 2 }),
       S.fadeIn([fT, fB], { delay: 2.4 }), S.set(ph, { v: 4 * PI }, { dur: 8, delay: 2.4, ease: 'linear' }), S.write(rt, { delay: 3 }), S.fadeOut(u2l, { delay: 5.5, dur: 0.4 }), S.write(u2n, { delay: 6 }), S.write(rn, { delay: 6.4 })], { wait: 0.6 });
    S.step('Tổng kết: cảm ứng điện từ là cơ sở của thanh chuyển động, máy phát và máy biến áp.',
      [S.fadeOut(stage3, { dur: 0.7 }), S.lag(sum.map(function (x) { return S.write(x); }), 0.5, 0.8), S.indicate(sum[1], { delay: 3 })], { wait: 1.5 });
  }
});
