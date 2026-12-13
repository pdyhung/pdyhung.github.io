/* Hoạt hình ch05 bài 4: mất mát do co ngắn đàn hồi */
GeoAnim.register('ch05_co_ngan_dan_hoi', {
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

    var base = -3.4, unit = 3.0 / (0.75 * nm * fcgp), cn = nm * fcgp;
    var vals = [0, 1, 2, 3].map(function (i) { return (nBo - 1 - i) / nBo * cn; });
    var cx = [-4.5, -1.5, 1.5, 4.5], cc = [K.teal, K.green, K.orange, K.pink];
    /* phần A: dầm co ngắn */
    var b0 = S.polygon(rect(-6, 0.2, 6, 1.6), gOp);
    var b1 = S.polygon(rect(-5.4, 0.2, 5.4, 1.6), { color: K.white, width: 2, dash: 6 });
    var cab = S.segment([-6, 0.5], [6, 0.5], { color: K.yellow, width: 3 });
    var aL = S.arrow([-7.6, 0.9], [-6.2, 0.9], { color: K.green, width: 4 });
    var aR = S.arrow([7.6, 0.9], [6.2, 0.9], { color: K.green, width: 4 });
    var tA = S.tex([0, 3.1], '\\text{Lực cáp } P \\text{ nén bê tông}\\ \\Rightarrow\\ \\text{dầm co ngắn}', { color: K.white, size: 0.9 });
    var tB = S.tex([0, -1.1], '\\text{cáp đã neo nên ngắn theo, } f_p \\text{ giảm}', { color: K.yellow, size: 0.9 });
    var tE = S.tex([0, -2.5], '\\Delta f_{pES} = \\dfrac{E_p}{E_{ci}} f_{cgp},\\quad n = \\dfrac{E_p}{E_{ci}} = ' + f(nm, 2), { color: K.yellow, size: 0.9 });
    /* ứng suất f_cgp */
    var tF = S.tex([0, 4.4], 'f_{cgp} = \\dfrac{P}{A} + \\dfrac{Pe^2}{I} - \\dfrac{M_g e}{I} = ' + f(fcgp, 1) + '\\ \\text{MPa}', { color: K.blue, size: 0.9 });
    /* phần B: cột */
    var ax = S.segment([-7, base], [7, base], { color: K.grey, width: 2 });
    var bars = [0, 1, 2, 3].map(function (i) {
      var h = Math.max(vals[i] * unit, 0.02);
      return S.polygon(rect(cx[i] - 0.7, base, cx[i] + 0.7, base + h), { color: cc[i], fill: cc[i], fillOpacity: 0.45, width: 2 });
    });
    var bl = [0, 1, 2, 3].map(function (i) { return S.tex([cx[i], base - 0.45], 'N_' + (i + 1), { color: cc[i], size: 0.9 }); });
    var bv = [0, 1, 2, 3].map(function (i) { return S.tex([cx[i], base + 0.4], f(vals[i], 1), { color: cc[i], size: 0.85 }); });
    var mn = (nBo - 1) / (2 * nBo) * cn;
    var ml = S.segment([-6.5, base + mn * unit], [6.5, base + mn * unit], { color: K.yellow, dash: 8, width: 2 });
    var mt = S.tex([0, 1.3], '\\text{trung bình } \\Delta f_{pES} = \\dfrac{N-1}{2N}\\, n f_{cgp} = ' + f(dES, 1) + '\\ \\text{MPa}', { color: K.yellow, size: 0.85 });
    var tN = S.tex([0, 3.6], '\\text{Bó căng sớm chịu nhiều lần co thêm}\\ (N = 4)', { color: K.white, size: 0.85 });

    S.step('Khi căng cáp, lực $P$ nén bê tông nên dầm <b>co ngắn</b> tức thời (nét đứt là chiều dài mới, phóng đại).',
      [S.create(b0), S.create(cab, { delay: 0.5 }), S.create([aL, aR], { delay: 0.8 }), S.create(b1, { delay: 1.4 }), S.write(tA, { delay: 0.6 })]);
    S.step('Cáp đã neo vào bê tông nên cũng ngắn theo, ứng suất cáp giảm một lượng $\\Delta f_{pES} = n f_{cgp}$.',
      [S.write(tB), S.write(tE, { delay: 1 })]);
    S.step('Ứng suất nén của bê tông tại trọng tâm cáp giữa nhịp là $f_{cgp} = ' + f(fcgp, 1) + '$ MPa (đã trừ phần kéo do trọng lượng bản thân).',
      [S.fadeOut(tA, { dur: 0.4 }), S.write(tF, { delay: 0.5 })]);
    S.step('Bây giờ căng $N = 4$ bó <b>lần lượt</b>. Mỗi lần căng một bó, bê tông lại co thêm và làm giảm lực của các bó đã căng trước đó.',
      [S.fadeOut([b0, b1, cab, aL, aR, tB, tE, tF], { dur: 0.6 }), S.write(tN, { delay: 0.8 }), S.create(ax, { delay: 0.8 })]);
    S.step('Bó N1 bị ảnh hưởng của 3 lần căng sau, N2 bị 2 lần, N3 bị 1 lần, N4 căng cuối <b>không mất</b>. Mất mát $= \\frac{N - i}{N}\\, n f_{cgp}$.',
      [S.lag(bars.map(function (b) { return S.create(b, { dur: 0.8 }); }), 0.5), S.lag(bl.concat(bv).map(function (t) { return S.write(t); }), 0.2, 1.2)]);
    S.step('Trung bình bốn bó: $\\Delta f_{pES} = \\frac{3}{8}\\, n f_{cgp} = ' + f(dES, 1) + '$ MPa, bằng một nửa kéo trước khi $N$ lớn.',
      [S.fadeOut(tN, { dur: 0.4 }), S.create(ml, { delay: 0.4 }), S.write(mt, { delay: 0.8 }), S.indicate(ml, { delay: 1.6 })]);
    S.step('Ứng suất cáp sau co ngắn: $f_{pi} = ' + f(midA) + ' - ' + f(dES, 1) + ' = ' + f(fpi) + '$ MPa. Đây là số liệu đầu vào cho mất mát theo thời gian ở bài sau.',
      [S.indicate(mt, { dur: 1.3 })], { wait: 1.2 });
  }
});
