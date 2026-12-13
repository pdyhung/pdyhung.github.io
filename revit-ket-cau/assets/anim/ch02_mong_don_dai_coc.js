/* Hoạt hình ch02 b6: móng đơn, cổ cột, thép lưới đáy móng, đài cọc 2x2 */
GeoAnim.register('ch02_mong_don_dai_coc', {
  bbox: [-0.5, 9.8, 16.5, -0.2],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var s = 2.2, Y1 = 7.6, D = 1.2, B = 1.5, hF = 0.7, cx = 3.4;
    var Ym = Y1 - D * s, Yb = Ym - hF * s, hw = B * s / 2;
    function dm(a, bb, col) { return [S.arrow(a, bb, { color: col, width: 2 }), S.arrow(bb, a, { color: col, width: 2 })]; }
    var lv1 = S.segment([0.2, Y1], [6.8, Y1], { color: K.yellow, width: 2.5, dash: 10 });
    var lvm = S.segment([0.2, Ym], [6.8, Ym], { color: K.yellow, width: 2, dash: 10 });
    var n1 = S.text([6.8, Y1 + 0.35], 'Tầng 1', { color: K.yellow, anchor: 'right', size: 0.8 });
    var nm = S.text([6.8, Ym + 0.35], 'Mặt móng', { color: K.yellow, anchor: 'right', size: 0.8 });
    var dD = dm([1.4, Y1], [1.4, Ym], K.orange);
    var tD = S.tex([1.6, (Y1 + Ym) / 2], '1200', { color: K.orange, size: 0.75, anchor: 'left' });
    var foot = S.polygon([[cx - hw, Yb], [cx + hw, Yb], [cx + hw, Ym], [cx - hw, Ym]], { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 3 });
    var dB = dm([cx - hw, 3.0], [cx + hw, 3.0], K.orange);
    var tB = S.tex([cx, 2.6], '1500', { color: K.orange, size: 0.75 });
    var dH = dm([5.4, Yb], [5.4, Ym], K.orange);
    var tH = S.tex([5.6, (Yb + Ym) / 2], '700', { color: K.orange, size: 0.75, anchor: 'left' });
    var nw = 0.3 * s / 2, topN = Y1 - 0.2;
    var neck = S.polygon([[cx - nw, Ym], [cx + nw, Ym], [cx + nw, topN], [cx - nw, topN]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 3 });
    var stub = S.polygon([[cx - nw, Y1], [cx + nw, Y1], [cx + nw, Y1 + 1.0], [cx - nw, Y1 + 1.0]], { color: K.blue, width: 2, dash: 8 });
    var nt = S.text([4.0, Y1 - 0.6], 'Top Offset = −50', { color: K.blue, anchor: 'left', size: 0.8 });
    var nb = 10, bars = [], ib, byy = Yb + 0.4;
    var barLine = S.segment([cx - hw + 0.11, byy], [cx - hw + 0.11 + (nb - 1) * 0.15 * s, byy], { color: K.red, width: 2 });
    for (ib = 0; ib < nb; ib++) bars.push(S.point([cx - hw + 0.11 + ib * 0.15 * s, byy], { color: K.red, r: 4 }));
    var bt = S.text([cx, byy + 0.55], 'Ø14 a150', { color: K.red, anchor: 'center', size: 0.7 });
    var vF = B * B * hF, lenN = D - 0.05, vN = 0.22 * 0.3 * lenN, barLen = 2 * nb * 1.4, kg = 0.00617 * 14 * 14 * barLen;
    var fF = S.tex([0.4, 1.8], 'V = 1{,}5\\cdot 1{,}5\\cdot 0{,}7 = ' + f(vF, 3) + '\\ \\mathrm{m^3}', { color: K.purple, size: 0.75, anchor: 'left' });
    var fN = S.tex([0.4, 1.0], '\\ell = 1{,}2 - 0{,}05 = ' + f(lenN, 2) + ';\\ V = ' + f(vN, 4) + '\\ \\mathrm{m^3}', { color: K.blue, size: 0.75, anchor: 'left' });
    var fR = S.tex([0.4, 0.3], '\\left\\lfloor \\tfrac{1400}{150}\\right\\rfloor + 1 = ' + nb + ';\\ m = ' + f(kg, 1) + '\\ \\mathrm{kg}', { color: K.red, size: 0.75, anchor: 'left' });
    /* đài cọc */
    var pp = 3, qx = 8.8, qy = 4.3, sP = 0.9, e = 0.35, Bc = (sP + 2 * e);
    function C(i, j) { return [qx + (e + i * sP) * pp, qy + (e + j * sP) * pp]; }
    var cap = S.polygon([[qx, qy], [qx + Bc * pp, qy], [qx + Bc * pp, qy + Bc * pp], [qx, qy + Bc * pp]], { color: K.purple, fill: K.purple, fillOpacity: 0.2, width: 3 });
    var piles = [], i, j;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) piles.push(S.circle(C(i, j), 0.5, { color: K.pink, fill: K.pink, fillOpacity: 0.45, width: 3 }));
    var cc = [qx + Bc * pp / 2, qy + Bc * pp / 2];
    var colp = S.polygon([[cc[0] - 0.33, cc[1] - 0.45], [cc[0] + 0.33, cc[1] - 0.45], [cc[0] + 0.33, cc[1] + 0.45], [cc[0] - 0.33, cc[1] + 0.45]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var dS = dm([14.1, C(0, 0)[1]], [14.1, C(0, 1)[1]], K.orange);
    var tS = S.tex([14.3, (C(0, 0)[1] + C(0, 1)[1]) / 2], '900', { color: K.orange, size: 0.75, anchor: 'left' });
    var dE = dm([8.5, qy], [8.5, C(0, 0)[1]], K.orange);
    var tE = S.tex([8.3, (qy + C(0, 0)[1]) / 2], '350', { color: K.orange, size: 0.75, anchor: 'right' });
    var dC = dm([qx, 3.7], [qx + Bc * pp, 3.7], K.orange);
    var tC = S.tex([qx + Bc * pp / 2, 3.25], '900 + 2\\cdot 350 = ' + Math.round(sP * 1000 + 2 * e * 1000), { color: K.orange, size: 0.75 });
    var vCap = Bc * Bc * 0.8;
    var fC = S.tex([8.3, 2.3], 'V = ' + f(Bc, 1) + '\\cdot ' + f(Bc, 1) + '\\cdot 0{,}8 = ' + f(vCap, 3) + '\\ \\mathrm{m^3}', { color: K.purple, size: 0.8, anchor: 'left' });
    var fP = S.tex([8.3, 1.4], '4\\cdot 12 = ' + 4 * 12 + '\\ \\mathrm{m\\ cọc}', { color: K.pink, size: 0.85, anchor: 'left' });
    var cap1 = S.text([qx, qy + Bc * pp + 0.45], 'Đài 2×2 cọc (mặt bằng)', { color: K.purple, anchor: 'left', size: 0.8 });

    S.step('Móng nằm dưới Tầng 1. Mặt móng cách Tầng 1 một khoảng $D = 1200$ mm.',
      [S.create([lv1, lvm]), S.write([n1, nm], { delay: 0.5 }), S.create(dD, { delay: 0.8 }), S.write(tD, { delay: 1 })]);
    S.step('Móng đơn $1500 \\times 1500 \\times 700$ đặt dưới cột, đỉnh móng ngang mặt móng: $V = B\\,L\\,h$.',
      [S.create(foot, { dur: 1.2 }), S.create([dB, dH], { delay: 0.8 }), S.write([tB, tH], { delay: 1 }), S.write(fF, { delay: 1.4 })]);
    S.step('<b>Cổ cột</b> chạy từ mặt móng lên Tầng 1 với Top Offset = −50: dài $1{,}2 - 0{,}05 = 1{,}15$ m.',
      [S.create(neck, { dur: 1.2 }), S.create(stub, { delay: 0.6 }), S.write(nt, { delay: 1 }), S.write(fN, { delay: 1.4 })]);
    S.step('Lưới thép đáy móng Ø14 a150: mỗi phương $\\lfloor 1400/150 \\rfloor + 1 = 10$ thanh dài 1,4 m.',
      [S.create(barLine, { dur: 0.8 }), S.lag(S.fadeIn(bars, { scale: 0.2, dur: 0.3 }), 0.1, 0.4), S.write(bt, { delay: 1.4 }), S.write(fR, { delay: 1.6 })]);
    S.step('Khi tải lớn, dùng <b>đài cọc</b>: nhìn mặt bằng, bốn cọc cách nhau 900 mm, từ tim cọc đến mép đài 350 mm.',
      [S.create(cap, { dur: 1 }), S.lag(S.create(piles), 0.25, 0.5), S.create(colp, { delay: 1.4 }), S.create([dS, dE], { delay: 1.6 }), S.write([tS, tE, cap1], { delay: 1.8 })]);
    S.step('Cạnh đài $B = (n-1)s + 2e = 900 + 2\\cdot 350 = 1600$ mm. Với dày 0,8 m và cọc dài 12 m ta tính được bê tông đài và tổng chiều dài cọc.',
      [S.create(dC), S.write(tC, { delay: 0.5 }), S.write([fC, fP], { delay: 1.2 })]);
    S.step('Tóm lại: $V_{\\text{móng}} = B\\,L\\,h$; cổ cột dài $D - 0{,}05$; $B = (n_x-1)s + 2e$; chiều dài cọc = số cọc nhân chiều dài mỗi cọc.',
      [S.indicate([fF, fN, fC, fP], { dur: 1.2 })], { wait: 1.2 });
  }
});
