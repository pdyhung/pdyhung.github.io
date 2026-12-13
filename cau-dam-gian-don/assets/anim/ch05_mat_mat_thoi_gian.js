/* Hoạt hình ch05 bài 5: mất mát theo thời gian và ứng suất hữu hiệu */
GeoAnim.register('ch05_mat_mat_thoi_gian', {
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

    var lo = Math.floor((fpe - 40) / 50) * 50, hi = 1420;
    function Y(s) { return -3.2 + (s - lo) / (hi - lo) * 6.2; }
    var cx = [-6, -4, -2, 0, 2, 4, 6], w = 0.6;
    var lv = [fpj, midA, midA - dES, fpi - cr, fpi - cr - sh, fpe];
    /* mức sau mỗi bước: fpj, sau ma sát+tụt neo, sau ES, sau từ biến, sau co ngót, sau chùng */
    var lev = [fpj, midA, fpi, fpi - cr, fpi - cr - sh, fpe];
    var names = ['f_{pj}', '\\Delta f_{pF+A}', '\\Delta f_{pES}', '\\text{từ biến}', '\\text{co ngót}', '\\text{chùng}', 'f_{pe}'];
    var cols = [K.yellow, K.blue, K.purple, K.orange, K.teal, K.pink, K.green];
    var base = S.segment([-7, Y(lo)], [7, Y(lo)], { color: K.grey, width: 2 });
    var bars = [], vt = [], nt = [];
    var tops = [fpj, fpj, midA, fpi, fpi - cr, fpi - cr - sh, fpe], bots = [lo, midA, fpi, fpi - cr, fpi - cr - sh, fpe, lo];
    for (var i = 0; i < 7; i++) {
      bars.push(S.polygon(rect(cx[i] - w, Y(bots[i]), cx[i] + w, Y(tops[i])), { color: cols[i], fill: cols[i], fillOpacity: 0.4, width: 2 }));
      var d = (i === 0 || i === 6) ? [fpj, fpe][i / 6] : tops[i] - bots[i];
      vt.push(S.tex([cx[i], Y(tops[i]) + 0.4], (i === 0 || i === 6) ? f(d) : '-' + f(d, 1), { color: cols[i], size: 0.75 }));
      nt.push(S.tex([cx[i], Y(lo) - 0.45], names[i], { color: cols[i], size: 0.7 }));
    }
    var l80 = S.segment([-7, Y(0.8 * fpy)], [7, Y(0.8 * fpy)], { color: K.red, dash: 8, width: 2 });
    var l80T = S.tex([7, Y(0.8 * fpy) + 0.35], '0{,}80 f_{py} = ' + f(0.8 * fpy), { color: K.red, size: 0.75, anchor: 'right' });
    var note = S.tex([0, -4.5], '\\text{(trục ứng suất cắt từ ' + f(lo) + ' MPa)}', { color: K.muted, size: 0.7 });
    var fLT = S.tex([0, 4.45], '\\Delta f_{pCR} = 10\\dfrac{f_{pi}A_{ps}}{A_g}\\gamma_h\\gamma_{st} = ' + f(cr, 1) + '\\ \\text{MPa}', { color: K.orange, size: 0.85 });
    var fSH = S.tex([0, 4.45], '\\Delta f_{pSH} = 83\\,\\gamma_h\\gamma_{st} = ' + f(sh, 1) + '\\ \\text{MPa}', { color: K.teal, size: 0.85 });
    var fG = S.tex([0, 3.75], '\\gamma_h = 1{,}7 - 0{,}01H = ' + f(gh, 2) + ',\\quad \\gamma_{st} = \\dfrac{35}{7 + f\'_{ci}} = ' + f(gst, 3), { color: K.white, size: 0.8 });
    var fR = S.tex([0, 4.45], '\\Delta f_{pR} = ' + dR + '\\ \\text{MPa (tao tự chùng thấp)}', { color: K.pink, size: 0.85 });
    var fF = S.tex([0, 4.45], 'f_{pe} = ' + f(fpi) + ' - ' + f(LT, 1) + ' = ' + f(fpe) + ' \\le ' + f(0.8 * fpy) + '\\ \\text{MPa}', { color: K.green, size: 0.9 });

    S.step('Bắt đầu từ ứng suất kích $f_{pj} = ' + f(fpj) + '$ MPa. Hai mất mát đầu (ma sát, tụt neo) đưa ứng suất giữa nhịp về $' + f(midA) + '$ MPa.',
      [S.create(base), S.create(bars[0]), S.write([vt[0], nt[0]], { delay: 0.5 }), S.create(bars[1], { delay: 1.2 }), S.write([vt[1], nt[1]], { delay: 1.6 })]);
    S.step('Co ngắn đàn hồi trừ thêm $' + f(dES, 1) + '$ MPa, còn $f_{pi} = ' + f(fpi) + '$ MPa ngay sau khi truyền lực.',
      [S.create(bars[2]), S.write([vt[2], nt[2]], { delay: 0.5 })]);
    S.step('Sau đó dầm <b>từ biến</b> dưới nén kéo dài. Mất mát tỉ lệ với mức nén $f_{pi}A_{ps}/A_g$.',
      [S.write(fG), S.write(fLT, { delay: 0.5 }), S.create(bars[3], { delay: 1 }), S.write([vt[3], nt[3]], { delay: 1.5 })]);
    S.step('Bê tông mất nước nên <b>co ngót</b>: $83\\gamma_h\\gamma_{st} = ' + f(sh, 1) + '$ MPa, không phụ thuộc mức nén.',
      [S.fadeOut(fLT, { dur: 0.4 }), S.write(fSH, { delay: 0.5 }), S.create(bars[4], { delay: 0.8 }), S.write([vt[4], nt[4]], { delay: 1.3 })]);
    S.step('Thép <b>chùng</b> dần khi giữ nguyên chiều dài: lấy khoảng $' + dR + '$ MPa cho tao tự chùng thấp.',
      [S.fadeOut([fSH, fG], { dur: 0.4 }), S.write(fR, { delay: 0.5 }), S.create(bars[5], { delay: 0.8 }), S.write([vt[5], nt[5]], { delay: 1.3 })]);
    S.step('Tổng mất mát theo thời gian là $' + f(cr, 1) + ' + ' + f(sh, 1) + ' + ' + dR + ' = ' + f(LT, 1) + '$ MPa. Còn lại <b>ứng suất hữu hiệu</b> $f_{pe} = ' + f(fpe) + '$ MPa.',
      [S.fadeOut(fR, { dur: 0.4 }), S.create(bars[6], { delay: 0.5 }), S.write([vt[6], nt[6]], { delay: 1 }), S.write(fF, { delay: 1.4 })]);
    S.step('Kiểm tra giới hạn sử dụng $f_{pe} \\le 0{,}80 f_{py}$: ' + f(fpe) + ' < ' + f(0.8 * fpy) + ', đạt. Con số $f_{pe}$ dùng cho kiểm toán ở Chương 6.',
      [S.create(l80, { delay: 0.2 }), S.write([l80T, note], { delay: 0.6 }), S.indicate(bars[6], { delay: 1.2 })], { wait: 1.2 });
  }
});
