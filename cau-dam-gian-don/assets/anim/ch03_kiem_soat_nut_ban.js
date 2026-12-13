/* Hoạt hình ch03 b6: mặt cắt đã nứt, ứng suất thép f_s và khoảng cách thanh tối đa */
GeoAnim.register('ch03_kiem_soat_nut_ban', {
  bbox: [-1.5, 6.4, 13.5, -3.9],
  build: function (S, K) {
    var h = 200, cv = 25, db = 16, s = 200, fy = 400, Es = 200000, fc = 30, Ms = 30.7, ge = 0.75, sc = 50;
    var Ec = 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc), n = Math.round(Es / Ec);
    var d = h - cv - db / 2, As = Math.PI * db * db / 4 * 1000 / s, nAs = n * As;
    var x = (-nAs + Math.sqrt(nAs * nAs + 2 * 1000 * nAs * d)) / 1000;
    var Icr = 1000 * x * x * x / 3 + nAs * (d - x) * (d - x), fs = n * Ms * 1e6 * (d - x) / Icr;
    var dc = cv + db / 2, bs = 1 + dc / (0.7 * (h - dc)), smax = 123000 * ge / (bs * fs) - 2 * dc;
    var yT = h / sc, yB = (h - cv - db / 2); yB = (cv + db / 2) / sc;
    var xs = [2, 6, 10], x0 = 0, W = 12;
    var sec = S.polygon([[x0, 0], [W, 0], [W, yT], [x0, yT]], { color: K.blue, fill: K.blue, fillOpacity: 0.28, width: 2.5 });
    var bars = xs.map(function (px) { return S.point([px, yB], { color: K.orange, r: 8 }); });
    var yN = (h - x) / sc;
    var cx = [4, 8, 0.4, 11.6];
    var cracks = cx.map(function (px) { return S.polyline([[px, 0], [px + 0.12, yN * 0.35], [px - 0.1, yN * 0.7], [px + 0.05, yN]], { color: K.red, width: 2.5 }); });
    var na = S.segment([0, yN], [W, yN], { color: K.teal, width: 2, dash: 7 });
    var lna = S.tex([11, yN + 0.42], 'x = ' + S.fmt(x, 1), { color: K.teal, size: 0.85 });
    var lnn = S.tex([1.2, yN + 0.42], 'n = ' + n, { color: K.teal, size: 0.85 });
    var ds = S.segment([xs[0], -0.6], [xs[1], -0.6], { color: K.green, width: 3 });
    var lds = S.tex([(xs[0] + xs[1]) / 2, -1.2], 's = ' + s + '\\ \\text{mm}', { color: K.green, size: 0.95 });
    var dm = S.segment([xs[1], -1.9], [xs[1] + smax / sc, -1.9], { color: K.yellow, width: 3 });
    var lm = S.tex([xs[1] + smax / sc / 2, -2.5], 's_{max} = ' + S.fmt(smax, 0) + '\\ \\text{mm}', { color: K.yellow, size: 0.95 });
    var f1 = S.tex([6, 5.6], 'f_s = \\dfrac{n M_s (d - x)}{I_{cr}} = ' + S.fmt(fs, 1) + '\\ \\text{MPa} \\;<\\; 0{,}6f_y = ' + (0.6 * fy), { color: K.red, size: 0.95 });
    var f2 = S.tex([6, 4.7], 'd_c = ' + dc + ',\\ \\beta_s = ' + S.fmt(bs, 3), { color: K.purple, size: 0.9 });
    var f3 = S.tex([6, 4.7], 's_{max} = \\dfrac{123000\\,\\gamma_e}{\\beta_s f_s} - 2d_c = ' + S.fmt(smax, 0) + '\\ \\text{mm}', { color: K.yellow, size: 0.95 });
    var chk = S.tex([6, -3.3], 's = ' + s + ' \\le s_{max}\\ \\checkmark', { color: K.green, size: 1.05 });
    S.step('Mặt cắt dải bản 1 m, thép D16 cách $200$ mm. Dưới tải sử dụng, thớ dưới <b>nứt</b> ở giữa các thanh.',
      [S.create(sec), S.lag(bars.map(function (p) { return S.fadeIn(p, { scale: 0.3 }); }), 0.2, 0.6), S.lag(cracks.map(function (c) { return S.create(c, { dur: 0.8 }); }), 0.2, 1.4)]);
    S.step('Bỏ qua bê tông chịu kéo: trục trung hòa của mặt cắt nứt ở $x = ' + S.fmt(x, 1) + '$ mm tính từ thớ trên, với $n = E_s/E_c = ' + n + '$.',
      [S.create(na), S.write([lna, lnn], { delay: 0.6 })]);
    S.step('Mô men sử dụng $M_s = ' + S.fmt(Ms, 1) + '$ kN·m/m làm thép chịu ứng suất $f_s = ' + S.fmt(fs, 1) + '$ MPa, nhỏ hơn $0{,}6f_y$.',
      [S.write(f1, { dur: 1.6 }), S.indicate(bars, { delay: 1.2 })]);
    S.step('Khoảng cách thanh càng lớn, vết nứt càng rộng. Hiện tại $s = ' + s + '$ mm.', [S.create(ds), S.write(lds, { delay: 0.5 })]);
    S.step('Tính hệ số $\\beta_s$ từ $d_c$ (lớp bảo vệ cộng nửa đường kính thanh).', [S.fadeOut(f1, { dur: 0.4 }), S.write(f2, { delay: 0.5 })]);
    S.step('Khoảng cách tối đa cho phép (cấp phơi nhiễm 2, $\\gamma_e = 0{,}75$): $s_{max} = ' + S.fmt(smax, 0) + '$ mm.',
      [S.fadeOut(f2, { dur: 0.4 }), S.write(f3, { delay: 0.5, dur: 1.6 }), S.create(dm, { delay: 1.2 }), S.write(lm, { delay: 1.6 })]);
    S.step('<b>Kết luận:</b> $s = ' + s + ' \\le s_{max} = ' + S.fmt(smax, 0) + '$ mm, bản đạt yêu cầu kiểm soát nứt.',
      [S.write(chk), S.indicate(chk, { delay: 1 }), S.indicate(dm, { delay: 1 })], { wait: 1.5 });
  }
});
