/* Hoạt hình ch07 b2: kiểm tra nứt theo phân bố cốt thép - bản mặt cầu h=200, phi16 a150 */
GeoAnim.register('ch07_nut', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var b = 1000, h = 200, dc = 33, dB = 16, sB = 150, fc = 30, fy = 400, Ms = 30, ge = 1, Es = 200000;
    var Ec = 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc), n = Es / Ec;
    var As = b / sB * Math.PI * dB * dB / 4, d = h - dc;
    var x = (-n * As + Math.sqrt(Math.pow(n * As, 2) + 2 * b * n * As * d)) / b;
    var Icr = b * Math.pow(x, 3) / 3 + n * As * Math.pow(d - x, 2);
    var fss = n * Ms * 1e6 * (d - x) / Icr;
    var bs = 1 + dc / (0.7 * (h - dc));
    function smaxOf(g) { return 123000 * g / (bs * fss) - 2 * dc; }
    var sm1 = smaxOf(1), sm2 = smaxOf(0.75);
    var k = 0.025, xl = -7.4, xr = -1.6, top = 3.4;
    function Y(mm) { return top - k * mm; }
    var sec = S.polygon([[xl, Y(0)], [xr, Y(0)], [xr, Y(h)], [xl, Y(h)]], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var bx = [-6.4, -4.5, -2.6], bars = bx.map(function (u) { return S.point([u, Y(d)], { color: K.orange, r: 7 }); });
    var lh = S.tex([xl - 0.15, (Y(0) + Y(h)) / 2], 'h', { color: K.white, size: 0.85, anchor: 'right' });
    var ldc = S.tex([xr + 0.2, (Y(d) + Y(h)) / 2], 'd_c', { color: K.green, size: 0.85, anchor: 'left' });
    var dcl = S.segment([xr + 0.05, Y(d)], [xr + 0.05, Y(h)], { color: K.green, width: 3 });
    var ls = S.tex([-5.45, Y(h) - 0.55], 's', { color: K.blue, size: 0.9 });
    var sl = S.segment([bx[0], Y(h) - 0.3], [bx[1], Y(h) - 0.3], { color: K.blue, width: 3 });
    // vết nứt: hình nêm từ đáy lên tới trục trung hòa
    var cr = [0, 1].map(function (i) { var m = (bx[i] + bx[i + 1]) / 2; return S.polygon([[m - 0.07, Y(h)], [m + 0.07, Y(h)], [m, Y(x)]], { color: K.red, fill: K.red, fillOpacity: 0.7, width: 1.5 }); });
    var na = S.segment([xl - 0.2, Y(x)], [xr + 0.2, Y(x)], { color: K.yellow, width: 2, dash: 8 });
    var lx = S.tex([xr + 0.45, Y(x)], 'x', { color: K.yellow, size: 0.9, anchor: 'left' });
    var lMs = S.tex([-4.5, 4.45], 'M_s\\ (\\gamma = 1)', { color: K.blue, size: 0.9 });
    var arM = S.arc([-4.5, Y(h / 2)], 2.2, 205, 335, { color: K.blue, width: 3 });
    var zc = S.polygon([[xl, Y(0)], [xr, Y(0)], [xr, Y(x)], [xl, Y(x)]], { color: K.blue, fill: K.blue, fillOpacity: 0.28, width: 0 });
    var ln = S.tex([-4.5, 4.0], 'n = E_s/E_c = ' + S.fmt(n, 2), { color: K.teal, size: 0.8 });

    var r1 = S.tex([3.6, 3.4], 'x = ' + S.fmt(x, 1) + '\\ \\mathrm{mm}', { size: 0.95, color: K.yellow });
    var r1b = S.tex([3.6, 4.35], '\\dfrac{b x^2}{2} = n A_s (d - x)', { size: 0.9 });
    var r2 = S.tex([3.6, 2.4], 'I_{cr} = ' + S.fmt(Icr / 1e6, 1) + '\\cdot 10^{6}\\ \\mathrm{mm^4}', { size: 0.9 });
    var r3 = S.tex([3.6, 1.35], 'f_{ss} = \\dfrac{n M_s (d - x)}{I_{cr}} = ' + S.fmt(fss, 1) + '\\ \\mathrm{MPa}', { size: 0.9, color: K.orange });
    var r3b = S.tex([3.6, 0.3], 'f_{ss} \\le 0{,}6 f_y = ' + (0.6 * fy) + '\\ \\mathrm{MPa}', { size: 0.8, color: K.green });
    var sv = S.value(sm1);
    var scale = 0.0072, bxL = -0.3;
    var barS = S.polygon([[bxL, -2.1], [bxL + sB * scale, -2.1], [bxL + sB * scale, -2.6], [bxL, -2.6]], { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2 });
    var barM = S.polygon(function () { return [[bxL, -3.3], [bxL + sv.s.v * scale, -3.3], [bxL + sv.s.v * scale, -3.8], [bxL, -3.8]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.45, width: 2 });
    var lbs = S.tex([bxL + sB * scale + 0.2, -2.35], 's = ' + sB, { color: K.blue, size: 0.85, anchor: 'left' });
    var lbm = S.tex(function () { return [bxL + sv.s.v * scale + 0.2, -3.55]; }, function () { return 's_{max} = ' + S.fmt(sv.s.v, 0); }, { color: K.yellow, size: 0.85, anchor: 'left' });
    var fmx = S.tex([3.6, -1.25], 's_{max} = \\dfrac{123000\\,\\gamma_e}{\\beta_s f_{ss}} - 2 d_c,\\ \\ \\beta_s = ' + S.fmt(bs, 3), { size: 0.8 });
    var ok = S.tex([3.6, -4.55], 's \\le s_{max}\\ \\Rightarrow\\ \\text{đạt}', { size: 1.0, color: K.green });
    var g2 = S.tex([3.6, -4.55], '\\gamma_e = 0{,}75:\\ s_{max} = ' + S.fmt(sm2, 0) + ' > s \\Rightarrow \\text{vẫn đạt}', { size: 0.9, color: K.orange });
    var sum = S.tex([0, -4.4], 's \\le \\dfrac{123000\\,\\gamma_e}{\\beta_s f_{ss}} - 2d_c', { size: 1.3, color: K.yellow });

    S.step('Bản mặt cầu đã đủ sức kháng uốn vẫn có thể nứt rộng. Tiêu chuẩn không tính bề rộng vết nứt mà khống chế <b>khoảng cách $s$</b> giữa các thanh thép chịu kéo.',
      [S.create(sec, { dur: 1 }), S.lag(bars.map(function (p) { return S.create(p); }), 0.2, 0.8), S.write(lh, { delay: 1 }), S.create(dcl, { delay: 1.3 }), S.write(ldc, { delay: 1.5 }), S.create(sl, { delay: 1.7 }), S.write(ls, { delay: 1.9 })]);
    S.step('Kiểm tra nứt dùng tải <b>sử dụng không nhân hệ số</b>: mô men $M_s$ làm đáy bản nứt, vết nứt nêm lên tới gần trục trung hòa.',
      [S.write(lMs), S.create(arM, { delay: 0.3 }), S.lag(cr.map(function (c) { return S.create(c); }), 0.3, 0.8), S.create(na, { delay: 1.8 }), S.write(lx, { delay: 2 })]);
    S.step('Bỏ bê tông vùng kéo, đổi thép sang bê tông bằng $n = E_s/E_c$. Trục trung hòa của <b>mặt cắt nứt</b> cân bằng mô men tĩnh vùng nén và vùng kéo quy đổi.',
      [S.fadeIn(zc), S.write(ln, { delay: 0.4 }), S.write(r1b, { delay: 0.8 }), S.write(r1, { delay: 1.8 })]);
    S.step('Từ $x$ tính được mô men quán tính mặt cắt nứt $I_{cr}$ và ứng suất thép kéo $f_{ss}$ ở tải sử dụng, thường yêu cầu $f_{ss} \\le 0{,}6f_y$.',
      [S.write(r2), S.write(r3, { delay: 1 }), S.write(r3b, { delay: 2 })]);
    S.step('Đổi $f_{ss}$ thành khoảng cách lớn nhất cho phép: ứng suất thép càng lớn, thanh càng phải đặt sát nhau. Mép kéo càng xa tâm thanh ($d_c$ lớn) thì $s_{max}$ càng nhỏ.',
      [S.fadeOut([r1, r1b, r2, ln, zc]), S.write(fmx, { delay: 0.6 })]);
    S.step('Với $\\gamma_e = 1$: $s_{max} \\approx ' + S.fmt(sm1, 0) + '$ mm, còn thực tế $s = ' + sB + '$ mm. Thanh bố trí dày hơn giới hạn nhiều nên <b>đạt</b>.',
      [S.create(barS), S.write(lbs, { delay: 0.4 }), S.create(barM, { delay: 0.8 }), S.write(lbm, { delay: 1 }), S.write(ok, { delay: 1.6 })]);
    S.step('Ở môi trường khắc nghiệt (cấp 2, $\\gamma_e = 0{,}75$), $s_{max}$ co lại còn $' + S.fmt(sm2, 0) + '$ mm: vẫn đạt, nhưng dư địa ít hơn.',
      [S.fadeOut(ok), S.set(sv, { v: sm2 }, { dur: 1.6, ease: 'inOut' }), S.set(barM, { color: K.orange, fill: K.orange }, { dur: 1.6 }), S.write(g2, { delay: 1.2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> khống chế nứt = giữ khoảng cách thanh không vượt $s_{max}$; dùng nhiều thanh nhỏ thay vì ít thanh to.',
      [S.fadeOut([g2, fmx, barS, barM, lbs, lbm, r3, r3b, lMs, arM].concat(cr, [na, lx, zc])), S.write(sum, { delay: 0.8 }), S.indicate(sum, { delay: 1.8 })], { wait: 1.5 });
  }
});
