/* Hoạt hình ch03 b4: phần hẫng, hoạt tải bánh xe và lực va vào lan can */
GeoAnim.register('ch03_ban_hang_va_cham', {
  bbox: [-1.5, 5.8, 12.5, -3.5],
  build: function (S, K) {
    var u = 5;                       /* 1 m = 5 đơn vị */
    var xe = 0.5, xg = 6.0, xb = xe + 0.5 * u;
    var de = 1.1, bar = 0.5, c = 0.3, H = 0.9, Lt = 1.07, Ft = 240, P = 72.5 * 1.33;
    var X = de - bar - c, Eh = 1140 + 0.833 * X * 1000, MLL = 1.2 * P * X / (Eh / 1000);
    var Lc = Lt + 2 * H, Mc = Ft * H / Lc;
    var slab = S.polygon([[xe, 0], [11.5, 0], [11.5, -1], [xe, -1]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var girder = S.polygon([[xg - 0.9, -1], [xg + 0.9, -1], [xg + 0.9, -1.5], [xg + 0.3, -1.5], [xg + 0.3, -3.3], [xg - 0.3, -3.3], [xg - 0.3, -1.5], [xg - 0.9, -1.5]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var axis = S.line([xg, -3.4], [xg, 0.6], { color: K.muted, width: 1.5, dash: 6 });
    var barr = S.polygon([[xe, 0], [xb, 0], [xb, H * u], [xe, H * u]], { color: K.teal, fill: K.teal, fillOpacity: 0.35, width: 2.5 });
    var lbar = S.text([xe + 1.25, 1.8], 'lan can', { color: K.teal, size: 0.85 });
    var dim = S.segment([xe, -1.6], [xg, -1.6], { color: K.green, width: 2 });
    var ldim = S.tex([(xe + xg) / 2, -2.1], 'd_e = ' + S.fmt(de, 1) + '\\ \\text{m}', { color: K.green, size: 0.9 });
    var xw = xb + c * u;
    var wheel = S.arrow([xw, 2.9], [xw, 0.1], { color: K.red, width: 5 });
    var lw = S.tex([xw + 0.3, 2.4], 'P = ' + S.fmt(P, 1), { color: K.red, size: 0.85, anchor: 'left' });
    var dc = S.segment([xb, 0.7], [xw, 0.7], { color: K.orange, width: 2 });
    var ldc = S.tex([(xb + xw) / 2, 1.2], '300', { color: K.orange, size: 0.8 });
    var dX = S.segment([xw, 0.7], [xg, 0.7], { color: K.yellow, width: 2 });
    var lX = S.tex([(xw + xg) / 2, 1.2], 'X = ' + S.fmt(X, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.85 });
    var f1 = S.tex([7.0, 5.1], 'E = 1140 + 0{,}833X = ' + S.fmt(Eh, 0) + '\\ \\text{mm}', { color: K.orange, size: 0.9 });
    var f2 = S.tex([7.0, 4.0], 'M_{LL+IM} = \\dfrac{1{,}2\\,P\\,X}{E} = ' + S.fmt(MLL, 1) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.red, size: 0.9 });
    var yF = H * u;
    var Fa = S.arrow([xb + 2.4, yF], [xb + 0.15, yF], { color: K.pink, width: 5 });
    var lF = S.tex([xb + 2.6, yF], 'F_t = ' + Ft + '\\ \\text{kN}', { color: K.pink, size: 0.85, anchor: 'left' });
    var dH = S.segment([xe - 0.4, 0], [xe - 0.4, yF], { color: K.purple, width: 2 });
    var lH = S.tex([xe - 0.9, yF / 2], 'H', { color: K.purple, size: 0.9 });
    var f3 = S.tex([7.0, 2.4], 'M_c = \\dfrac{F_t H}{L_t + 2H} = \\dfrac{' + Ft + '\\cdot ' + S.fmt(H, 1) + '}{' + S.fmt(Lc, 2) + '} = ' + S.fmt(Mc, 1) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.pink, size: 0.9 });
    var f4 = S.tex([7.0, 1.2], '1{,}75\\,M_{LL+IM} = ' + S.fmt(1.75 * MLL, 1) + ' \\;<\\; M_c = ' + S.fmt(Mc, 1), { color: K.yellow, size: 0.95 });
    S.step('Phần hẫng là <b>công-xôn</b> nhô ra ngoài dầm biên, mang lan can. Mô men âm ở chân hẫng thường lớn nhất của bản.',
      [S.create(slab, { dur: 1 }), S.fadeIn(girder, { shift: [0, -0.3], delay: 0.4 }), S.create(axis, { delay: 0.8 }), S.create(barr, { delay: 1 }), S.fadeIn(lbar, { delay: 1.6 })]);
    S.step('Hẫng dài $d_e = ' + S.fmt(de, 1) + '$ m tính từ tim dầm biên.', [S.create(dim), S.write(ldim, { delay: 0.5 })]);
    S.step('Hoạt tải: tâm bánh xe cách mặt lan can $300$ mm, tức cách tim dầm biên $X = ' + S.fmt(X, 1) + '$ m.',
      [S.create(wheel), S.write(lw, { delay: 0.5 }), S.create([dc, dX], { delay: 0.6 }), S.write([ldc, lX], { delay: 1 })]);
    S.step('Dải tương đương của phần hẫng: $E = ' + S.fmt(Eh, 0) + '$ mm, cho mô men hoạt tải $M_{LL+IM} = ' + S.fmt(MLL, 1) + '$ kN·m/m.',
      [S.write(f1), S.write(f2, { delay: 1 }), S.indicate(wheel, { delay: 1.5 })]);
    S.step('Xe còn có thể <b>va ngang</b> vào lan can: lực $F_t = ' + Ft + '$ kN (cấp TL-4, giả định) đặt ở độ cao $H = ' + S.fmt(H, 1) + '$ m.',
      [S.fadeOut([wheel, lw, dc, ldc, dX, lX, f1, f2], { dur: 0.5 }), S.create(Fa, { delay: 0.6 }), S.write(lF, { delay: 1 }), S.create(dH, { delay: 1 }), S.write(lH, { delay: 1.3 })]);
    S.step('Lực phân bố trên chiều dài $L_c = L_t + 2H = ' + S.fmt(Lc, 2) + '$ m của bản: $M_c = ' + S.fmt(Mc, 1) + '$ kN·m/m.',
      [S.write(f3, { dur: 1.6 })]);
    S.step('Tổ hợp <b>Cực hạn II</b> (va xe, $\\varphi = 1{,}0$) cho mô men lớn hơn Cường độ I nên thường chi phối cốt thép hẫng.',
      [S.write(f4, { dur: 1.4 }), S.indicate(f4, { delay: 1.6 })], { wait: 1.5 });
  }
});
