/* Hoạt hình ch06 bài 5: hàm lượng thép tối thiểu — sau khi nứt thép phải gánh lực kéo của bê tông; Mu(As) so với Mcr; As,min theo EN 1992 */
GeoAnim.register('ch06_ham_luong_thep_toi_thieu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var b = 200, h = 400, h0 = 360, Rb = 11.5, Rs = 260, fck = 16, i;
    var fctm = 0.3 * Math.pow(fck, 2 / 3);
    var Tc = 0.25 * fctm * b * h / 1000, Mcr = fctm * b * h * h / 6 / 1e6;
    function Mu(As) { var x = Rs * As / (Rb * b); return Rs * As * (h0 - x / 2) / 1e6; }
    var lo = 1, hi = 500, mid;
    for (i = 0; i < 60; i++) { mid = (lo + hi) / 2; if (Mu(mid) < Mcr) lo = mid; else hi = mid; }
    var Acr = mid, A1 = 0.26 * fctm / Rs * b * h, A2 = 0.0018 * b * h, Amin = Math.max(A1, A2), Atcvn = 0.001 * b * h;
    function Ab(n, d) { return n * Math.PI * d * d / 4; }
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    // ---- mặt cắt và ứng suất ----
    var u = 0.012, ox = -6.4, oy = -3.2, W = b * u, H = h * u, top = oy + H, midY = oy + H / 2, ybar = oy + 0.45;
    var ck = S.value(0);
    var sec = S.polygon(rect(ox, oy, ox + W, top), { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 2.5 });
    var bars = [S.circle([ox + 0.55, ybar], 0.14, { color: K.red, fill: K.red, fillOpacity: 0.9, width: 1.5 }), S.circle([ox + W - 0.55, ybar], 0.14, { color: K.red, fill: K.red, fillOpacity: 0.9, width: 1.5 })];
    var title = S.text([ox + W / 2, top + 0.45], 'Mặt cắt dầm $200 \\times 400$', { color: K.muted, size: 0.8 });
    var na = S.segment([ox - 0.2, midY], [ox + W + 2.6, midY], { color: K.white, width: 1.5, dash: 6 });
    var sigC = S.polygon([[ox + W, top], [ox + W + 1.6, top], [ox + W, midY]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var sigT = S.polygon(function () { var tw = 1.6 * (1 - ck.s.v) + 0.001; return [[ox + W, midY], [ox + W, oy], [ox + W + tw, oy]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2 });
    var lfc = S.tex([ox + W + 1.7, oy - 0.4], 'f_{ctm}', { color: K.orange, size: 0.85 });
    var lcr = S.tex([ox + W + 2.4, top - 0.3], 'f_{c}', { color: K.blue, size: 0.85 });
    var aT = S.arrow([ox + W, ybar], function () { return [ox + W + 0.3 + 2.2 * ck.s.v, ybar]; }, { color: K.red, width: 4 });
    var lT = S.tex([ox + W + 3.3, ybar], 'T_s', { color: K.red, size: 0.9 });
    var tx = 0.2;
    var c1 = S.tex([tx, 3.3], 'T_c = \\dfrac{1}{2}\\,f_{ctm}\\,b\\,\\dfrac{h}{2} = 0{,}25\\,f_{ctm}\\,b\\,h', { color: K.orange, size: 0.85, anchor: 'left' });
    var c2 = S.tex([tx, 2.0], 'f_{ctm} = 0{,}3\\,f_{ck}^{2/3} = 0{,}3\\cdot' + fck + '^{2/3} = ' + S.fmt(fctm, 2) + '\\ \\mathrm{MPa}', { size: 0.8, anchor: 'left' });
    var c3 = S.tex([tx, 0.8], 'T_c = 0{,}25\\cdot' + S.fmt(fctm, 2) + '\\cdot' + b + '\\cdot' + h + ' = ' + S.fmt(Tc, 1) + '\\ \\mathrm{kN}', { color: K.orange, size: 0.85, anchor: 'left' });
    var c4 = S.tex([tx, -0.6], 'T_s = R_s A_s \\ge T_c \\Rightarrow A_s \\ge ' + S.fmt(Tc * 1000 / Rs, 0) + '\\ \\mathrm{mm^2}', { color: K.red, size: 0.85, anchor: 'left' });
    var secAll = [sec, bars, title, na, sigC, sigT, lfc, lcr, aT, lT];
    var txt1 = [c1, c2, c3, c4];

    // ---- đồ thị Mu(As) ----
    var gx0 = -6.5, gy0 = -3.5, sx = 0.048, sy = 0.26;
    function GX(A) { return gx0 + A * sx; }
    function GY(M) { return gy0 + M * sy; }
    var ax1 = S.segment([gx0, gy0], [GX(245), gy0], { color: K.white, width: 1.5 });
    var ax2 = S.segment([gx0, gy0], [gx0, GY(21)], { color: K.white, width: 1.5 });
    var tks = [];
    for (i = 0; i <= 200; i += 50) tks.push(S.tex([GX(i), gy0 - 0.35], '' + i, { size: 0.7 }));
    for (i = 0; i <= 20; i += 10) tks.push(S.tex([gx0 - 0.4, GY(i)], '' + i, { size: 0.7 }));
    tks.push(S.text([GX(230), gy0 - 0.85], '$A_s$ (mm²)', { color: K.muted, size: 0.75 }));
    tks.push(S.text([gx0 + 0.6, GY(22.2)], '$M$ (kN·m)', { color: K.muted, size: 0.75 }));
    var pts = []; for (i = 0; i <= 230; i += 5) pts.push([GX(i), GY(Mu(i))]);
    var curve = S.polyline(pts, { color: K.green, width: 4 });
    var lcurve = S.tex([GX(190), GY(Mu(190)) - 1.0], 'M_u = R_sA_s(h_0 - x/2)', { color: K.green, size: 0.75 });
    var mcr = S.segment([gx0, GY(Mcr)], [GX(245), GY(Mcr)], { color: K.yellow, width: 2.5, dash: 8 });
    var lmcr = S.tex([GX(200), GY(Mcr) - 0.4], 'M_{cr} = ' + S.fmt(Mcr, 1), { color: K.yellow, size: 0.85 });
    var bad = S.polygon(rect(gx0, gy0, GX(Acr), GY(Mcr)), { color: K.red, fill: K.red, fillOpacity: 0.2, width: 0 });
    var lbad = [S.tex([GX(30), GY(9.0)], 'M_u < M_{cr}', { color: K.red, size: 0.8 }), S.text([GX(30), GY(7.9)], 'gãy giòn', { color: K.red, size: 0.75 })];
    var vAcr = S.segment([GX(Acr), gy0], [GX(Acr), GY(Mcr)], { color: K.red, width: 2, dash: 6 });
    var lAcr = S.tex([GX(Acr) + 0.45, GY(Mcr / 2)], S.fmt(Acr, 0), { color: K.red, size: 0.75 });
    var f1 = S.tex([-6.5, 4.3], 'M_{cr} = f_{ctm}\\,\\dfrac{b h^2}{6} = ' + S.fmt(Mcr, 2) + '\\ \\mathrm{kN{\\cdot}m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var e1 = S.tex([-6.5, 4.3], 'A_{s,min1} = 0{,}26\\,\\dfrac{f_{ctm}}{f_{yk}}\\,b\\,h = ' + S.fmt(A1, 1) + ',\\quad A_{s,min2} = 0{,}0018\\,bh = ' + S.fmt(A2, 0), { color: K.orange, size: 0.8, anchor: 'left' });
    var e2 = S.tex([-6.5, 3.3], 'A_{s,min} = \\max(A_{s,min1};\\,A_{s,min2}) = ' + S.fmt(Amin, 1) + '\\ \\mathrm{mm^2}', { color: K.green, size: 0.85, anchor: 'left' });
    var vMin = S.segment([GX(Amin), gy0], [GX(Amin), GY(Mu(Amin))], { color: K.green, width: 2.5, dash: 6 });
    var pMin = S.point([GX(Amin), GY(Mu(Amin))], { color: K.green, r: 6 });
    var lMin = S.tex([GX(Amin) + 0.9, GY(Mu(Amin)) + 0.45], 'M_u = ' + S.fmt(Mu(Amin), 1), { color: K.green, size: 0.8 });
    var choices = [{ n: 2, d: 8 }, { n: 2, d: 10 }, { n: 2, d: 12 }], chPts = [], chLab = [];
    choices.forEach(function (c2, k) {
      var A = Ab(c2.n, c2.d), ok = A >= Amin, col = ok ? K.green : K.red;
      chPts.push(S.point([GX(A), gy0], { color: col, r: 7 }));
      chLab.push(S.tex([GX(A) - (ok ? 0 : 0.5), gy0 + (k % 2 ? 0.9 : 0.5)], '2\\phi' + c2.d + (ok ? '\\ \\checkmark' : '\\ \\times'), { color: col, size: 0.75 }));
    });
    var tcvn = S.segment([GX(Atcvn), gy0], [GX(Atcvn), GY(Mcr)], { color: K.muted, width: 2, dash: 5 });
    var tcvnL = S.text([GX(Atcvn) - 0.1, GY(Mcr) + 0.7], 'TCVN $0{,}1\\%\\,bh = ' + S.fmt(Atcvn, 0) + '$', { color: K.muted, size: 0.7 });
    var sum = S.tex([-6.5, 4.3], '\\text{Mặt cắt nào cũng cần } A_s \\ge A_{s,min}\\ \\text{(mỗi lớp trên, dưới)}', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Trước khi nứt, bê tông chịu kéo cùng thép: ứng suất kéo ở thớ dưới tăng đến $f_{ctm}$, tạo thành tam giác ứng suất cạnh mặt cắt.',
      [S.create(sec), S.fadeIn(bars, { delay: 0.5, scale: 0.2 }), S.write(title, { delay: 0.3 }), S.create(na, { delay: 0.7 }), S.create(sigC, { delay: 1 }), S.create(sigT, { delay: 1.3 }), S.write([lfc, lcr], { delay: 1.8 })]);
    S.step('Dầm <b>nứt</b>: bê tông vùng kéo mất khả năng chịu lực, tam giác biến mất và toàn bộ lực kéo $T_c$ dồn sang hai thanh thép nhỏ.',
      [S.set(ck, { v: 1 }, { dur: 2.2 }), S.create(aT, { delay: 0.2 }), S.write(lT, { delay: 0.8 }), S.write(c1, { delay: 1 })], { wait: 0.8 });
    S.step('Với $f_{ctm} = 0{,}3 f_{ck}^{2/3} = ' + S.fmt(fctm, 2) + '$ MPa, lực kéo bê tông vừa mất là $T_c = ' + S.fmt(Tc, 1) + '$ kN. Thép phải đủ gánh: $A_s \\ge ' + S.fmt(Tc * 1000 / Rs, 0) + '$ mm².',
      [S.write(c2), S.write(c3, { delay: 1 }), S.write(c4, { delay: 2 }), S.indicate(aT, { delay: 2.4 })], { wait: 0.8 });
    S.step('Cách nhìn khác: so khả năng chịu mô-men của thép $M_u$ với mô-men nứt $M_{cr} = ' + S.fmt(Mcr, 1) + '$ kN·m. Thép ít thì $M_u$ thấp theo $A_s$.',
      [S.fadeOut(secAll.concat(txt1), { dur: 0.7 }), S.write([ax1, ax2], { delay: 0.8 }), S.write(tks, { delay: 1 }), S.create(curve, { delay: 1.4, dur: 2 }), S.write(lcurve, { delay: 2.8 }), S.create(mcr, { delay: 2.4 }), S.write(lmcr, { delay: 2.8 }), S.write(f1, { delay: 2.8 })], { wait: 0.8 });
    S.step('Khi $A_s < ' + S.fmt(Acr, 0) + '$ mm², $M_u < M_{cr}$: dầm vừa nứt là thép chảy đứt ngay, <b>gãy giòn không báo trước</b>.',
      [S.fadeIn(bad, { dur: 1 }), S.create(vAcr, { delay: 0.5 }), S.write(lAcr, { delay: 0.8 }), S.write(lbad, { delay: 0.8 })], { wait: 1 });
    S.step('Tiêu chuẩn đặt thêm biên an toàn (công thức EN 1992 trong bảng tính của khóa): $A_{s,min} = ' + S.fmt(Amin, 1) + '$ mm², lớn hơn mức $' + S.fmt(Acr, 0) + '$ mm² vừa tìm.',
      [S.fadeOut(f1, { dur: 0.4 }), S.write(e1, { delay: 0.5 }), S.write(e2, { delay: 1.6 }), S.create(vMin, { delay: 2 }), S.fadeIn(pMin, { delay: 2.4 }), S.write(lMin, { delay: 2.6 })], { wait: 1 });
    S.step('Kiểm tra các phương án: $2\\phi8$ ($' + S.fmt(Ab(2, 8), 0) + '$ mm²) không đủ; $2\\phi10$ ($' + S.fmt(Ab(2, 10), 0) + '$) và $2\\phi12$ ($' + S.fmt(Ab(2, 12), 0) + '$) đạt. Mức $0{,}1\\%$ của TCVN còn thoáng hơn.',
      [S.fadeOut([e1, e2], { dur: 0.4 }), S.fadeIn(chPts, { delay: 0.5 }), S.write(chLab, { delay: 0.8 }), S.create(tcvn, { delay: 1.6 }), S.write(tcvnL, { delay: 1.8 })], { wait: 1 });
    S.step('Tóm lại: mọi mặt cắt đều phải có $A_s \\ge A_{s,min}$. Thép tính theo mô-men mà nhỏ hơn mức này thì lấy $A_{s,min}$; đổi $2\\phi16$ sang $\\phi10$ hay $\\phi12$ phải kiểm tra lại.',
      [S.write(sum), S.indicate([vMin, pMin], { delay: 0.8 })], { wait: 1.2 });
  }
});
