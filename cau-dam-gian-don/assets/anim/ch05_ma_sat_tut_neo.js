/* Hoạt hình ch05 bài 3: mất mát ma sát và tụt neo (kích hai đầu) */
GeoAnim.register('ch05_ma_sat_tut_neo', {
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

    var lo = Math.min(1250, Math.floor(Math.min(fa, midB) / 50) * 50 - 30), hi = fpj + 25;
    function X(x) { return -6 + 12 * x / L; }
    function Y(s) { return -3.2 + (s - lo) / (hi - lo) * 6.4; }
    var axX = S.segment([-6.3, -3.2], [6.3, -3.2], { color: K.grey, width: 2 });
    var axY = S.segment([-6, -3.2], [-6, 3.5], { color: K.grey, width: 2 });
    var t0 = S.tex([-6, -3.7], '0', { color: K.muted, size: 0.8 });
    var t1 = S.tex([0, -3.7], 'L/2', { color: K.muted, size: 0.8 });
    var t2 = S.tex([6, -3.7], 'L', { color: K.muted, size: 0.8 });
    var sL = S.tex([-7.1, 3.6], 'f_p', { color: K.white, size: 0.8 });
    var lj = S.segment([-6, Y(fpj)], [6, Y(fpj)], { color: K.yellow, dash: 6, width: 2 });
    var ljT = S.tex([-5.9, Y(fpj) + 0.35], 'f_{pj} = ' + f(fpj), { color: K.yellow, size: 0.8, anchor: 'left' });
    var l70 = S.segment([-6, Y(0.7 * fpu)], [6, Y(0.7 * fpu)], { color: K.red, dash: 8, width: 2 });
    var l70T = S.tex([0, Y(0.7 * fpu) - 0.4], '0{,}70 f_{pu} = ' + f(0.7 * fpu), { color: K.red, size: 0.75 });
    function curve(fn) { return function () { var p = []; for (var j = 0; j <= 66; j++) { var x = L * j / 66; p.push([X(x), Y(fn(x))]); } return p; }; }
    var cB = S.path(curve(sBefore), { color: K.blue, width: 4 });
    var cA = S.path(curve(sAfter), { color: K.green, width: 4 });
    var cBT = S.tex([0, Y(midB) + 0.6], '\\text{trước tụt neo}', { color: K.blue, size: 0.8 });
    var cAT = S.tex([-3.4, Y(sAfter(L * 0.15)) - 0.55], '\\text{sau tụt neo}', { color: K.green, size: 0.8 });
    var fx = S.tex([0, 4.45], '\\Delta f_{pF} = f_{pj}\\left(1 - e^{-kx}\\right),\\quad k = K + \\dfrac{8\\mu f}{L^2} = ' + f(kf * 1e6, 3) + '\\cdot 10^{-6}\\ \\text{/mm}', { color: K.white, size: 0.8 });
    var fm = S.tex([0, 4.45], 'f_{pj} e^{-kL/2} = ' + f(midB) + '\\ \\text{MPa},\\quad \\Delta f_{pF} = ' + f(fpj - midB) + '\\ \\text{MPa}', { color: K.blue, size: 0.85 });
    var fas = S.tex([0, 4.45], '\\Delta = ' + Dset + '\\ \\text{mm}\\ \\Rightarrow\\ f_a = ' + f(fa) + '\\ \\text{MPa tại neo}', { color: K.green, size: 0.85 });
    var fch = S.tex([0, 4.45], 'f_a = ' + f(fa) + ' \\le 0{,}70 f_{pu} = ' + f(0.7 * fpu) + '\\ \\Rightarrow\\ \\text{Đạt}', { color: K.yellow, size: 0.85 });
    var pA = S.point([X(0), Y(fa)], { color: K.green, r: 6 });
    var pM = S.point([X(L / 2), Y(midB)], { color: K.blue, r: 6 });

    S.step('Kích cáp 33 m từ <b>hai đầu</b> với $f_{pj} = 0{,}75 f_{pu} = ' + f(fpj) + '$ MPa. Trục ngang là vị trí dọc dầm, trục đứng là ứng suất cáp.',
      [S.create([axX, axY]), S.write([t0, t1, t2, sL], { delay: 0.5 }), S.create(lj, { delay: 0.8 }), S.write(ljT, { delay: 1.2 })]);
    S.step('Cáp cọ vào ống ghen nên ứng suất <b>giảm dần</b> khi xa đầu kích, theo hàm mũ.',
      [S.create(cB, { dur: 2 }), S.write(cBT, { delay: 1.5 }), S.write(fx, { delay: 0.3 })]);
    S.step('Giữa nhịp ứng suất thấp nhất: còn ' + f(midB) + ' MPa, mất mát ma sát ' + f(fpj - midB) + ' MPa.',
      [S.fadeOut(fx, { dur: 0.4 }), S.create(pM, { delay: 0.4 }), S.write(fm, { delay: 0.6 }), S.indicate(pM, { delay: 1.4 })]);
    S.step('Nhả kích, chêm neo tụt vào $' + Dset + '$ mm và cáp rút lại. Ma sát cản sự rút này, nên đường ứng suất mới (xanh lá) đổi chiều dốc.',
      [S.fadeOut(fm, { dur: 0.4 }), S.create(cA, { dur: 2, delay: 0.4 }), S.write(cAT, { delay: 1.6 })]);
    S.step('Vùng ảnh hưởng của tụt neo dài hơn nửa dầm nên hai bên chồng nhau, mọi mặt cắt đều tụt. Ứng suất tại neo còn $f_a = ' + f(fa) + '$ MPa.',
      [S.create(pA, { delay: 0.2 }), S.write(fas, { delay: 0.5 }), S.indicate(pA, { delay: 1.4 })]);
    S.step('Giới hạn ứng suất tại neo sau tụt neo là $0{,}70 f_{pu} = ' + f(0.7 * fpu) + '$ MPa. Cầu ví dụ thỏa vì $' + f(fa) + ' < ' + f(0.7 * fpu) + '$.',
      [S.fadeOut(fas, { dur: 0.4 }), S.create(l70, { delay: 0.4 }), S.write(l70T, { delay: 0.8 }), S.write(fch, { delay: 1.4 })]);
    S.step('Ma sát và tụt neo chỉ có ở kéo sau, xảy ra ngay lúc căng; ta tính chúng trước các mất mát khác.',
      [S.indicate([cB, cA], { dur: 1.3 }), S.indicate(fch, { dur: 1.3 })], { wait: 1 });
  }
});
