/* Hoạt hình ch05 bài 2: đường cáp parabol và độ lệch tâm */
GeoAnim.register('ch05_toa_do_cap', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var fpu = 1860, Ep = 197000, A1 = 98.7, L = 33000, Lt = 32400, A = 564700, yb = 818, I = 1.93e11, Aps = 48 * A1;
    var fpj = 0.75 * fpu, Dset = 6, Kw = 6.6e-7, mu = 0.2, H = 80, fci = 36, dR = 17, nBo = 4;
    var ym = [100, 100, 250, 250], ye = [500, 800, 1100, 1300];
    function yAt(i, x) { return ym[i] + (ye[i] - ym[i]) * Math.pow(1 - 2 * x / L, 2); }
    function yBar(x) { return (yAt(0, x) + yAt(1, x) + yAt(2, x) + yAt(3, x)) / 4; }
    function EcF(f) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(f); }
    var fav = (ye[0] + ye[1] + ye[2] + ye[3] - ym[0] - ym[1] - ym[2] - ym[3]) / 4;
    var kf = Kw + mu * 8 * fav / (L * L);
    var Ls = L / 2, u0 = Dset * Ep * kf / fpj, xs = null, fa, ov = false;
    if (u0 < 1) xs = -Math.log(1 - Math.sqrt(u0)) / kf;
    if (xs !== null && xs <= Ls) fa = fpj * Math.exp(-2 * kf * xs);
    else { ov = true; xs = null; fa = (fpj * (1 - Math.exp(-kf * Ls)) - kf * Dset * Ep) / (Math.exp(kf * Ls) - 1); }
    function sBefore(x) { return fpj * Math.exp(-kf * Math.min(x, L - x)); }
    function sAfter(x) { var q = Math.min(x, L - x); return (ov || q < xs) ? fa * Math.exp(kf * q) : sBefore(x); }
    var midB = sBefore(L / 2), midA = sAfter(L / 2);
    var wg = A / 1e6 * 24.5, Mg = wg * Lt * Lt / 8e6;
    var eMid = yb - yBar(L / 2), eEnd = yb - yBar(0);
    var Eci = EcF(fci), Ec = EcF(45), nm = Ep / Eci;
    var Pm = Aps * midA, fcgp = Pm / A + Pm * eMid * eMid / I - Mg * 1e6 * eMid / I;
    var dES = (nBo - 1) / (2 * nBo) * nm * fcgp, fpi = midA - dES;
    var gh = 1.7 - 0.01 * H, gst = 35 / (7 + fci);
    var cr = 10 * fpi * Aps / A * gh * gst, sh = 83 * gh * gst, rl = dR, LT = cr + sh + rl, fpe = fpi - LT, fpy = 0.9 * fpu;
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function f(x, d) { return S.fmt(x, d === undefined ? 0 : d); }
    var gOp = { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 };

    var cols = [K.teal, K.green, K.orange, K.pink], sy = 3.4 / 1800;
    function X(x) { return -7 + 14 * x / L; }
    function Y(y) { return -3.2 + y * sy; }
    var beam = S.polygon(rect(-7, -3.2, 7, 0.2), gOp);
    var cg = S.segment([-7, Y(yb)], [7, Y(yb)], { color: K.white, dash: 6, width: 2 });
    var cgT = S.tex([0, Y(yb) + 0.4], '\\text{trọng tâm dầm: } y_b = 818\\ \\text{mm}', { color: K.white, size: 0.8 });
    var cab = [0, 1, 2, 3].map(function (i) {
      return S.path(function () { var p = []; for (var j = 0; j <= 40; j++) { var x = L * j / 40; p.push([X(x), Y(yAt(i, x))]); } return p; }, { color: cols[i], width: 3.5 });
    });
    var lab = [0, 1, 2, 3].map(function (i) { return S.tex([-7.55, Y(ye[i])], 'N_' + (i + 1), { color: cols[i], size: 0.8 }); });
    var fm = S.tex([0, 4.3], 'y(x) = y_m + (y_e - y_m)\\left(1 - \\frac{2x}{L}\\right)^2', { color: K.yellow, size: 0.95 });
    var fm4 = S.tex([0, 3.3], 'N_4:\\ y\\left(\\tfrac{L}{4}\\right) = 250 + 1050\\cdot 0{,}5^2 = ' + f(250 + 1050 * 0.25) + '\\ \\text{mm}', { color: cols[3], size: 0.85 });
    var ut = S.value(0);
    var vl = S.segment(function () { return [X(ut.s.v * L), -3.2]; }, function () { return [X(ut.s.v * L), 0.2]; }, { color: K.yellow, dash: 6, width: 2 });
    var pts = [0, 1, 2, 3].map(function (i) { return S.point(function () { return [X(ut.s.v * L), Y(yAt(i, ut.s.v * L))]; }, { color: cols[i], r: 5 }); });
    var pc = S.point(function () { return [X(ut.s.v * L), Y(yBar(ut.s.v * L))]; }, { color: K.yellow, r: 7 });
    var rd = S.tex([0, 3.3], function () {
      var x = ut.s.v * L, e = yb - yBar(x);
      return 'x = ' + f(x / 1000, 1) + '\\ \\text{m}:\\ \\ \\bar y = ' + f(yBar(x)) + ',\\ \\ e = y_b - \\bar y = ' + f(e) + '\\ \\text{mm}';
    }, { color: K.yellow, size: 0.85 });
    var slope = S.arrow([-7, Y(1300)], [-7 + 1.6, Y(1300) - 1.6 * (4 * 1050 / L) * sy / (14 / L)], { color: K.white, width: 3 });
    var th = S.tex([-4.6, 1.5], '\\tan\\theta_0 = \\dfrac{4f}{L} = ' + f(4 * 1050 / L, 3) + ',\\ \\theta_0 = ' + f(Math.atan(4 * 1050 / L) * 180 / Math.PI, 2) + '^\\circ', { color: K.white, size: 0.8 });

    S.step('Cáp trong dầm kéo sau không đi thẳng. Ta lấy mặt đứng dầm dài 33 m và đường <b>trọng tâm</b> mặt cắt, cao $y_b = 818$ mm tính từ đáy.',
      [S.create(beam), S.create(cg, { delay: 0.6 }), S.write(cgT, { delay: 1.1 })]);
    S.step('Bó N4 nằm cao $1300$ mm ở đầu dầm và hạ xuống $250$ mm ở giữa nhịp. Đường cáp là <b>parabol</b> đối xứng qua giữa nhịp.',
      [S.create(cab[3], { dur: 1.6 }), S.write(lab[3], { delay: 0.3 }), S.write(fm, { delay: 1.2 })]);
    S.step('Ba bó còn lại cùng dạng, chỉ khác $y_m$ và $y_e$. Thứ tự cao độ giữ nguyên dọc dầm nên các bó <b>không cắt nhau</b>.',
      [S.lag([S.create(cab[0], { dur: 1.2 }), S.create(cab[1], { dur: 1.2 }), S.create(cab[2], { dur: 1.2 })], 0.4), S.lag([S.write(lab[0]), S.write(lab[1]), S.write(lab[2])], 0.4)]);
    S.step('Tại $x = L/4$ thì $1 - 2x/L = 0{,}5$. Với N4: $y = 250 + 1050\\cdot 0{,}25 = ' + f(250 + 1050 * 0.25) + '$ mm.',
      [S.fadeOut(fm, { dur: 0.4 }), S.write(fm4, { delay: 0.5 })]);
    S.step('Dời một mặt cắt dọc dầm. Tâm nhóm bốn bó là <b>trung bình cộng</b> cao độ: $\\bar y = \\sum n_i y_i / \\sum n_i$ (điểm vàng).',
      [S.fadeOut(fm4, { dur: 0.4 }), S.show([vl].concat(pts, [pc])), S.write(rd, { delay: 0.5 }), S.set(ut, { v: 0.25, dur: 2, delay: 0.8 })]);
    S.step('Giữa nhịp cáp thấp nhất: $\\bar y = 175$ mm nên độ lệch tâm $e = ' + f(eMid) + '$ mm. Lực nén lệch tâm lớn nhất, chống mô men dương lớn nhất.',
      [S.set(ut, { v: 0.5, dur: 2 }), S.indicate(pc, { dur: 1.2, delay: 2 })]);
    S.step('Ở đầu dầm cáp nằm <b>trên</b> trọng tâm: $e = ' + f(eEnd) + '$ mm, mô men $Pe$ nhỏ và ngược dấu, bảo vệ thớ trên.',
      [S.set(ut, { v: 0, dur: 2.5 }), S.indicate(pc, { dur: 1.2, delay: 2.5 })]);
    S.step('Độ dốc đầu cáp là $y\'(0) = 4f/L$ với $f = y_e - y_m = 1050$ mm. Góc nghiêng này sinh thành phần lực đứng giúp chịu cắt (hình vẽ phóng đại theo phương đứng).',
      [S.fadeOut([rd, vl].concat(pts, [pc]), { dur: 0.4 }), S.create(slope, { delay: 0.5 }), S.write(th, { delay: 1 })]);
    S.step('Tóm lại: $y(x)$ parabol, $\\bar y$ là trung bình cao độ các bó, $e = y_b - \\bar y$ lớn nhất giữa nhịp.',
      [S.indicate(cab, { dur: 1.3 })], { wait: 1.2 });
  }
});
