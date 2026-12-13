/* Hoạt hình ch12 b4: tính lún theo phân tầng cộng lún và kiểm tra đẩy nổi */
GeoAnim.register('ch12_tinh_lun_va_kiem_tra_day_noi', {
  bbox: [-8, 6.2, 8, -4.4],
  build: function (S, K) {
    var Bf = 1.5, P = 582, Df = 1.8, g0 = 20, gam = 19, beta = 0.8, E = [21340, 22430, 19780];
    function Ic(m, n) { var s = m * m + n * n + 1, t = 2 * m * n * Math.sqrt(s) / (s + m * m * n * n) * (s + 1) / s, a = Math.atan2(2 * m * n * Math.sqrt(s), s - m * m * n * n); return (t + a) / (4 * Math.PI); }
    function K0(z) { return z <= 0 ? 1 : 4 * Ic((Bf / 2) / z, (Bf / 2) / z); }
    var p = P / (Bf * Bf), sb0 = Df * g0, pg = p - sb0;
    function sbt(z) { return sb0 + gam * z; }
    var rows = [], Ssum = 0, Hc = 0;
    for (var i = 0; i < 15; i++) {
      var zt = i, zm = i + 0.5;
      if (K0(zt) * pg <= 0.2 * sbt(zt)) break;
      var Ei = zm < 2 ? E[0] : zm < 4 ? E[1] : E[2], sg = K0(zm) * pg, si = beta * sg * 1 / Ei * 100;
      rows.push({ z0: zt, z1: zt + 1, sg: sg, si: si }); Ssum += si; Hc = zt + 1;
    }
    var lo = 0, hi = 15; for (var k = 0; k < 40; k++) { var mid = (lo + hi) / 2; if (K0(mid) * pg > 0.2 * sbt(mid)) lo = mid; else hi = mid; }
    var zstar = lo;
    var x0 = 0.6, xs = 0.024, y0 = 3.6, ys = 0.55;
    function X(s) { return x0 + s * xs; } function Y(z) { return y0 - z * ys; }
    function curve(f, z1) { var a = []; for (var z = 0; z <= z1 + 1e-9; z += 0.25) a.push([X(f(z)), Y(z)]); return a; }
    var cx = -4.2, hw = 1.5;
    var ground = S.segment([-7.8, 4.6], [-0.4, 4.6], { color: K.muted, width: 2 });
    var foot = S.polygon([[cx - hw, y0], [cx + hw, y0], [cx + hw, y0 + 0.4], [cx - hw, y0 + 0.4]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var col = S.polygon([[cx - 0.5, y0 + 0.4], [cx - 0.5, 5.0], [cx + 0.5, 5.0], [cx + 0.5, y0 + 0.4]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var aN = S.arrow([cx, 6.0], [cx, 5.05], { color: K.blue, width: 4 });
    var tN = S.tex([cx + 0.25, 5.6], 'N = 582', { color: K.blue, anchor: 'left', size: 0.85 });
    var colr = [K.orange, K.teal, K.purple];
    var bands = [[0, 2], [2, 4], [4, 9]].map(function (b, i) {
      return S.polygon([[-7.8, Y(b[0])], [-0.4, Y(b[0])], [-0.4, Y(b[1])], [-7.8, Y(b[1])]], { color: colr[i], fill: colr[i], fillOpacity: 0.1, width: 1.5 });
    });
    var tE = [0, 1, 2].map(function (i) { var z = [1, 3, 6.5][i]; return S.tex([-7.6, Y(z)], 'E_' + (i + 1) + ' = ' + E[i], { color: colr[i], anchor: 'left', size: 0.75 }); });
    var ax1 = S.segment([x0, y0 + 0.2], [x0, Y(9)], { color: K.muted, width: 2 });
    var ax2 = S.segment([x0, y0], [7.0, y0], { color: K.muted, width: 2 });
    var axl = S.tex([7.6, y0 + 0.95], '\\sigma\\ (\\mathrm{kPa})', { color: K.muted, anchor: 'right', size: 0.8 });
    var axz = S.tex([x0 - 0.1, Y(9.5)], 'z', { color: K.muted, size: 0.8 });
    var cp = S.path(curve(function (z) { return p; }, 0), { color: K.orange, width: 3 });
    var pgl = S.segment([x0, y0 + 0.0], [X(pg), y0 + 0.0], { color: K.yellow, width: 4 });
    var tpg = S.tex([X(pg) + 0.1, y0 + 0.45], 'p_{gl} = ' + S.fmt(pg, 1), { color: K.yellow, anchor: 'right', size: 0.85 });
    var tp = S.tex([-4.0, -1.9], 'p = ' + S.fmt(p, 1) + ' \\to p_{gl} = p - \\gamma D_f', { color: K.yellow, size: 0.85 });
    var cbt = S.path(curve(sbt, 9), { color: K.blue, width: 3 });
    var tbt = S.tex([X(sbt(9)) + 0.1, Y(9)], '\\sigma_{bt}', { color: K.blue, anchor: 'left', size: 0.9 });
    var cgl = S.path(curve(function (z) { return K0(z) * pg; }, 9), { color: K.yellow, width: 3 });
    var tgl = S.tex([X(K0(1.2) * pg) + 0.2, Y(1.2)], '\\sigma_{gl} = K_0\\,p_{gl}', { color: K.yellow, anchor: 'left', size: 0.85 });
    var c02 = S.path(curve(function (z) { return 0.2 * sbt(z); }, 9), { color: K.green, width: 3, dash: 8 });
    var t02 = S.tex([X(0.2 * sbt(9)) + 0.1, Y(9)], '0{,}2\\sigma_{bt}', { color: K.green, anchor: 'left', size: 0.8 });
    var hcLine = S.segment([-7.8, Y(Hc)], [7.0, Y(Hc)], { color: K.red, width: 2.5, dash: 8 });
    var hcPt = S.point([X(K0(zstar) * pg), Y(zstar)], { color: K.red, r: 6 });
    var thc = S.tex([-0.9, Y(Hc) + 0.4], 'H_c = ' + Hc + '\\ \\mathrm{m}', { color: K.red, anchor: 'right', size: 0.85 });
    var slices = rows.map(function (r) { return S.polygon([[x0, Y(r.z0)], [X(r.sg), Y(r.z0)], [X(r.sg), Y(r.z1)], [x0, Y(r.z1)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.28, width: 1.5 }); });
    var tsi = rows.map(function (r) { return S.tex([7.6, Y((r.z0 + r.z1) / 2)], S.fmt(r.si, 2), { color: K.yellow, anchor: 'right', size: 0.7 }); });
    var hdr = S.tex([7.6, y0 + 0.5], 's_i\\ (\\mathrm{cm})', { color: K.yellow, anchor: 'right', size: 0.7 });
    var tS = S.tex([-4.0, -2.2], 'S = \\sum \\dfrac{\\beta\\,\\sigma_{gl,i}\\,h_i}{E_i} = ' + S.fmt(Ssum, 2) + '\\ \\mathrm{cm}', { color: K.yellow, size: 1.0 });
    // đẩy nổi
    var hwv = 1.0, Aa = 2.25, Fup = 10 * hwv * Aa, Gf = Aa * 0.4 * 25 + 0.9 * 300, kd = Gf / Fup;
    var water = S.segment([-7.8, y0 + hwv * ys], [-0.4, y0 + hwv * ys], { color: K.blue, width: 2.5, dash: 8 });
    var tw = S.tex([-7.6, y0 + hwv * ys + 0.35], 'MNN', { color: K.blue, anchor: 'left', size: 0.8 });
    var aF = S.arrow([cx, y0 - 1.3], [cx, y0 - 0.02], { color: K.blue, width: 5 });
    var tF = S.tex([cx + 0.25, y0 - 0.8], 'F_{dn}', { color: K.blue, anchor: 'left', size: 0.9 });
    var aG = S.arrow([cx + 0.9, y0 + 1.3], [cx + 0.9, y0 + 0.45], { color: K.green, width: 5 });
    var tG = S.tex([cx + 1.15, y0 + 1.0], 'G', { color: K.green, anchor: 'left', size: 0.9 });
    var u1 = S.tex([0.0, 3.4], 'F_{dn} = \\gamma_w h_w A = 10\\cdot' + S.fmt(hwv, 1) + '\\cdot' + S.fmt(Aa, 2) + ' = ' + S.fmt(Fup, 1) + '\\ \\mathrm{kN}', { anchor: 'left', color: K.blue, size: 0.85 });
    var u2 = S.tex([0.0, 2.0], 'G = ' + S.fmt(Aa * 0.4 * 25, 1) + ' + 0{,}9\\cdot300 = ' + S.fmt(Gf, 1) + '\\ \\mathrm{kN}', { anchor: 'left', color: K.green, size: 0.95 });
    var u3 = S.tex([0.0, 0.6], 'k = \\dfrac{G}{F_{dn}} = ' + S.fmt(kd, 1) + ' \\ge 1', { anchor: 'left', color: K.yellow, size: 1.05 });
    var u4 = S.text([0.0, -0.8], 'Nhẹ hơn nước đẩy thì phải neo hoặc tăng trọng lượng.', { color: K.muted });
    var plot = [ax1, ax2, axl, axz, cp, pgl, tpg, cbt, tbt, cgl, tgl, c02, t02, hcLine, hcPt, thc, hdr, tp].concat(slices, tsi, bands, tE);

    S.step('Móng $1{,}5 \\times 1{,}5$ m đặt sâu 1,8 m trên nền ba lớp có mô đun biến dạng $E_1, E_2, E_3$ khác nhau. Móng sẽ <b>lún</b> bao nhiêu?',
      [S.create(foot), S.create(col, { delay: 0.3 }), S.create(ground), S.create(aN, { delay: 0.8 }), S.write(tN, { delay: 1 }), S.fadeIn(bands, { delay: 0.5 }), S.fadeIn(tE, { delay: 1 })]);
    S.step('Áp lực đáy móng $p = 582/2{,}25 = 258{,}7$ kPa. Trừ phần đất đã đào đi: áp lực <b>gây lún</b> $p_{gl} = p - \\gamma D_f = 222{,}7$ kPa.',
      [S.create([ax1, ax2]), S.fadeIn([axl, axz], { delay: 0.5 }), S.create(pgl, { delay: 0.8 }), S.write([tpg, tp], { delay: 1.3 })]);
    S.step('Ứng suất do bản thân đất $\\sigma_{bt}$ tăng đều theo độ sâu.',
      [S.create(cbt, { dur: 1.6 }), S.write(tbt, { delay: 1.4 })]);
    S.step('Ứng suất gây lún $\\sigma_{gl} = K_0\\,p_{gl}$ <b>giảm nhanh</b> theo độ sâu vì tải lan rộng ra (hệ số $K_0$ tra theo tỉ số $z/B$).',
      [S.create(cgl, { dur: 2 }), S.write(tgl, { delay: 1.5 })]);
    S.step('Vùng chịu nén chỉ tính đến độ sâu mà $\\sigma_{gl} \\le 0{,}2\\sigma_{bt}$ — hai đường cắt nhau tại $H_c \\approx 4$ m; sâu hơn đất gần như không lún thêm.',
      [S.create(c02, { dur: 1.2 }), S.write(t02, { delay: 1 }), S.fadeIn(hcPt, { delay: 1.4 }), S.create(hcLine, { delay: 1.6 }), S.write(thc, { delay: 2 })]);
    S.step('Chia nền thành các lớp dày 1 m; mỗi lớp lún $s_i = \\beta\\,\\sigma_{gl,i}\\,h_i / E_i$ với $E$ của lớp đất đó.',
      [S.lag(S.create(slices), 0.3), S.write(hdr, { delay: 0.5 }), S.lag(S.write(tsi), 0.3, 0.8)], { wait: 1 });
    S.step('Cộng độ lún các lớp: $S = ' + Ssum.toFixed(2).replace('.', ',') + '$ cm — cần so với độ lún giới hạn cho phép.',
      [S.write(tS), S.indicate(tS, { delay: 0.8 })], { wait: 1 });
    S.step('Nếu có nước ngầm, còn phải kiểm tra <b>đẩy nổi</b>: áp lực nước đẩy lên $F = \\gamma_w h_w A$ so với trọng lượng $G$ của móng và tải giữ.',
      [S.fadeOut(plot.concat([tS, tN]), { dur: 0.6 }), S.create(water, { delay: 0.8 }), S.fadeIn(tw, { delay: 0.8 }), S.create(aF, { delay: 1.2 }), S.write(tF, { delay: 1.5 }), S.create(aG, { delay: 1.8 }), S.write(tG, { delay: 2.1 }), S.write(u1, { delay: 1.8 }), S.write(u2, { delay: 2.6 }), S.write(u3, { delay: 3.4 }), S.fadeIn(u4, { delay: 4 })], { wait: 1.5 });
  }
});
