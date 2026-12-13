/* Hoạt hình ch05 bài 6: độ vồng và độ võng */
GeoAnim.register('ch05_vong_vong', {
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

    function camberUp(P, Lx, EI, eEnd, eMid) { return P * Lx * Lx / EI * (eEnd / 8 + 5 * (eMid - eEnd) / 48); }
    function defUDL(wq, Lx, EI) { return 5 * wq * Math.pow(Lx, 4) / (384 * EI); }
    function defPoint(Pl, a, Lx, EI) { if (a > Lx / 2) a = Lx - a; return Pl * a * (3 * Lx * Lx - 4 * a * a) / (48 * EI); }
    var ws = 0.2 * 2.2 * 24.5, wDW = 0.075 * 22.5 * 8 / 5, w2 = 4.5 + wDW;
    var bt = 2200 * Math.sqrt(30 / 45), Ac = A + bt * 200, ybc = (A * yb + bt * 200 * 1750) / Ac;
    var Ic = I + A * Math.pow(ybc - yb, 2) + bt * Math.pow(200, 3) / 12 + bt * 200 * Math.pow(1750 - ybc, 2);
    var Pt = Aps * fpi;
    var up = camberUp(Pt, Lt, Eci * I, eEnd, eMid), dgd = defUDL(wg, Lt, Eci * I), dsl = defUDL(ws, Lt, Ec * I), d2l = defUDL(w2, Lt, Ec * Ic);
    var fin = 2.45 * up - 2.7 * dgd - 2.3 * dsl - 3 * d2l, ere = 1.8 * up - 1.85 * dgd;
    function trk(x0, EI) { var Pw = [145, 145, 35], pos = [x0, x0 + 4300, x0 + 8600], s = 0; for (var i = 0; i < 3; i++) if (pos[i] >= 0 && pos[i] <= Lt) s += defPoint(Pw[i] * 1000, pos[i], Lt, EI); return s; }
    var trBest = 0; for (var x = 0; x <= Lt; x += 50) trBest = Math.max(trBest, trk(x, Ec * Ic), trk(Lt - x - 8600, Ec * Ic));
    var dLane = defUDL(9.3, Lt, Ec * Ic), dLL = 0.4 * Math.max(1.33 * trBest, 0.25 * 1.33 * trBest + dLane);
    var sc = 1.3 / up, y0 = -1.2;
    var U = S.value(0), W = S.value(0), Q = S.value(0);
    var beam = S.path(function () {
      var p = [];
      for (var j = 0; j <= 40; j++) { var t = j / 40, d = (U.s.v * up - W.s.v * dgd - Q.s.v) * sc * 4 * t * (1 - t); p.push([-6.5 + 13 * t, y0 + d]); }
      return p;
    }, { color: K.white, width: 5 });
    var ref = S.segment([-6.5, y0], [6.5, y0], { color: K.grey, dash: 6, width: 2 });
    var s1 = S.polygon([[-6.5, y0 - 0.1], [-7, y0 - 0.8], [-6, y0 - 0.8]], { color: K.white, width: 2 });
    var s2 = S.polygon([[6.5, y0 - 0.1], [6, y0 - 0.8], [7, y0 - 0.8]], { color: K.white, width: 2 });
    var aUp = S.arrow([0, y0 + 0.2], [0, y0 + 1.3 * 1.0], { color: K.green, width: 4 });
    var aDn = S.arrow([0, y0 + 2.4], [0, y0 + 1.5], { color: K.red, width: 4 });
    var tUp = S.tex([2.4, 1.6], '\\Delta_P = \\dfrac{PL^2}{E_{ci}I}\\left(\\dfrac{e_e}{8} + \\dfrac{5(e_m - e_e)}{48}\\right) = ' + f(up, 1) + '\\ \\text{mm}\\ \\uparrow', { color: K.green, size: 0.8 });
    var tDn = S.tex([0, 3.6], '\\Delta_g = \\dfrac{5 w L^4}{384 E_{ci} I} = ' + f(dgd, 1) + '\\ \\text{mm}\\ \\downarrow', { color: K.red, size: 0.9 });
    var tEr = S.tex([0, 4.5], '\\text{Khi lắp dầm: } 1{,}80\\Delta_P - 1{,}85\\Delta_g = ' + f(ere, 1) + '\\ \\text{mm}\\ \\uparrow', { color: K.yellow, size: 0.85 });
    var tFi = S.tex([0, 4.5], '\\text{Cuối cùng: } 2{,}45\\Delta_P - 2{,}70\\Delta_g - 2{,}30\\Delta_{sl} - 3\\Delta_2 = ' + f(fin, 1) + '\\ \\text{mm}', { color: K.yellow, size: 0.8 });
    var tLL = S.tex([0, -3.0], '\\Delta_{LL} = ' + f(dLL, 1) + '\\ \\text{mm}\\ \\le\\ \\dfrac{L}{800} = ' + f(Lt / 800, 1) + '\\ \\text{mm}', { color: K.teal, size: 0.9 });
    var tLL2 = S.tex([0, -3.9], '(m N_L/N_b = 1{,}0 \\cdot 2/5 = 0{,}4;\\ \\text{xe tải kể cả xung kích 33\\%})', { color: K.muted, size: 0.7 });

    S.step('Dầm giản đơn kê trên hai gối, đang thẳng. Hình sau phóng đại độ cong theo phương đứng nhiều lần.',
      [S.create([s1, s2]), S.create(ref), S.create(beam, { delay: 0.4 })]);
    S.step('Cáp lệch tâm nén dầm làm dầm <b>ưỡn lên</b> (vồng): $\\Delta_P = ' + f(up, 1) + '$ mm giữa nhịp, tính theo cáp parabol với $e_e$, $e_m$.',
      [S.create(aUp), S.set(U, { v: 1, dur: 2, delay: 0.4 }), S.write(tUp, { delay: 0.8 })]);
    S.step('Trọng lượng bản thân $w_g = ' + f(wg, 2) + '$ kN/m kéo dầm <b>xuống</b> (võng) $\\Delta_g = ' + f(dgd, 1) + '$ mm. Hiệu của hai đại lượng là độ vồng ròng.',
      [S.fadeOut(tUp, { dur: 0.4 }), S.create(aDn, { delay: 0.3 }), S.write(tDn, { delay: 0.5 }), S.set(W, { v: 1, dur: 2, delay: 0.8 })]);
    S.step('Từ biến làm độ vồng và độ võng tăng theo thời gian. Khi lắp dầm, hệ số $1{,}80$ và $1{,}85$ cho vồng ròng $' + f(ere, 1) + '$ mm.',
      [S.fadeOut([aUp, aDn, tDn], { dur: 0.4 }), S.write(tEr, { delay: 0.4 }), S.set(U, { v: 1.8, dur: 1.5, delay: 0.5 }), S.set(W, { v: 1.85, dur: 1.5, delay: 0.5 })]);
    S.step('Sau khi đổ bản mặt cầu và lớp phủ, dầm võng thêm $2{,}30\\Delta_{sl} + 3\\Delta_2 = ' + f(2.3 * dsl + 3 * d2l, 1) + '$ mm. Độ vồng cuối cùng $' + f(fin, 1) + '$ mm.',
      [S.fadeOut(tEr, { dur: 0.4 }), S.write(tFi, { delay: 0.5 }), S.set(U, { v: 2.45, dur: 1.8, delay: 0.5 }), S.set(W, { v: 2.7, dur: 1.8, delay: 0.5 }), S.set(Q, { v: 2.3 * dsl + 3 * d2l, dur: 1.8, delay: 0.5 })]);
    S.step('Hoạt tải: độ võng một dầm $\\Delta_{LL} = ' + f(dLL, 1) + '$ mm, nhỏ hơn $L/800 = ' + f(Lt / 800, 1) + '$ mm nên đạt chỉ dẫn.',
      [S.write(tLL), S.write(tLL2, { delay: 0.6 }), S.indicate(tLL, { delay: 1.2 })], { wait: 1.2 });
  }
});
