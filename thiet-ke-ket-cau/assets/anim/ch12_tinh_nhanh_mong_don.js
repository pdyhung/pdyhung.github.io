/* Hoạt hình ch12 b5: tính nhanh móng đơn — trọng lượng, áp lực bốn góc, so với R, lật */
GeoAnim.register('ch12_tinh_nhanh_mong_don', {
  bbox: [-8, 4.4, 8, -5.6],
  build: function (S, K) {
    var Lx = 1.8, Ly = 1.4, D = 0.5, h = 2.0, gc = 24, gs = 18, R = 200, nu = 1.15, cxm = 0.5, Fz = 34, Fy = 11, H = 2.0;
    var A = Lx * Ly, Fswt = D * gc, Fsoil = (h - D) * gs, Gk = A * (Fswt + Fsoil), Fdz = 1.1 * Gk + Fz;
    var Ix = Lx * Math.pow(Ly, 3) / 12, Mxc = Fy * H;
    var q0 = Fdz / A / nu, dq = Mxc * (Ly / 2) / Ix / nu, qmax = q0 + dq, qmin = q0 - dq;
    var MR = Gk * Ly / 2, MO = Mxc, kx = MR / MO;
    var cx = -4.3, w = Ly * 2.4, hw = w / 2, yg = 0, yb = -1.8, yt = -1.35, sc = 0.014;
    var u = S.value(0), mm = S.value(0);
    var ground1 = S.segment([-7.8, yg], [cx - 0.5, yg], { color: K.muted, width: 2 });
    var ground2 = S.segment([cx + 0.5, yg], [-0.4, yg], { color: K.muted, width: 2 });
    var soil = S.polygon([[cx - hw, yt], [cx + hw, yt], [cx + hw, yg], [cx - hw, yg]], { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 1.5 });
    var foot = S.polygon([[cx - hw, yb], [cx + hw, yb], [cx + hw, yt], [cx - hw, yt]], { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var col = S.polygon([[cx - 0.48, yt], [cx - 0.48, 1.8], [cx + 0.48, 1.8], [cx + 0.48, yt]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var aFz = S.arrow([cx, 3.4], [cx, 1.85], { color: K.blue, width: 4 });
    var tFz = S.tex([cx + 0.25, 2.9], 'F_z = 34', { color: K.blue, anchor: 'left', size: 0.85 });
    var aFy = S.arrow([cx - 0.48 - 1.7, 0.7], [cx - 0.5, 0.7], { color: K.red, width: 4 });
    var tFy = S.tex([cx - 0.48 - 1.8, 0.7], 'F_y = 11', { color: K.red, anchor: 'right', size: 0.85 });
    var dimH = S.segment([cx - hw - 0.3, yb], [cx - hw - 0.3, 0.7], { color: K.muted, width: 1.5, dash: 5 });
    var tH = S.tex([cx - hw - 0.4, -0.55], 'H', { color: K.muted, anchor: 'right', size: 0.85 });
    var tD = S.tex([cx + hw + 0.2, (yb + yt) / 2], 'D = 0{,}5', { color: K.white, anchor: 'left', size: 0.8 });
    var tSoil = S.tex([cx + hw + 0.2, (yt + yg) / 2], '\\gamma_s = 18', { color: K.orange, anchor: 'left', size: 0.8 });
    var tAbs = S.tex([cx, yb + 0.5 - 0.5], '', { size: 0.1 });
    var e1 = S.tex([0.4, 3.4], 'G_k = A\\,(D\\gamma_c + (h-D)\\gamma_s)', { anchor: 'left', color: K.orange, size: 0.9 });
    var e1b = S.tex([0.4, 2.5], '= ' + S.fmt(A, 2) + '\\,(' + S.fmt(Fswt, 0) + ' + ' + S.fmt(Fsoil, 0) + ') = ' + S.fmt(Gk, 1) + '\\ \\mathrm{kN}', { anchor: 'left', color: K.orange, size: 0.9 });
    var e2 = S.tex([0.4, 1.4], 'F_{dz} = 1{,}1\\,G_k + F_z = ' + S.fmt(Fdz, 1) + '\\ \\mathrm{kN}', { anchor: 'left', color: K.yellow, size: 0.9 });
    var e3 = S.tex([0.4, 0.5], 'q_{tb} = \\dfrac{F_{dz}}{A\\,\\nu} = ' + S.fmt(q0, 1) + '\\ \\mathrm{kPa}', { anchor: 'left', color: K.orange, size: 0.9 });
    var pres = S.polygon(function () { var a = u.s.v * q0, d = mm.s.v * dq; return [[cx - hw, yb], [cx + hw, yb], [cx + hw, yb - (a + d) * sc], [cx - hw, yb - (a - d) * sc]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 3 });
    var e4 = S.tex([0.4, -0.6], 'M_x = F_y H = ' + S.fmt(Mxc, 0) + '\\ \\mathrm{kN\\cdot m}', { anchor: 'left', color: K.red, size: 0.9 });
    var e5 = S.tex([0.4, -1.7], 'q = q_{tb} \\pm \\dfrac{M_x\\,y}{I_x\\,\\nu}:\\ ' + S.fmt(qmin, 1) + ' \\ldots ' + S.fmt(qmax, 1), { anchor: 'left', color: K.orange, size: 0.9 });
    var tqmax = S.tex([cx + hw + 0.15, yb - qmax * sc], 'q_{\\max}', { color: K.orange, anchor: 'left', size: 0.85 });
    var tqmin = S.tex([cx - hw - 0.15, yb - qmin * sc], 'q_{\\min}', { color: K.orange, anchor: 'right', size: 0.85 });
    var lR = S.segment([cx - hw - 0.2, yb - R * sc], [cx + hw + 0.2, yb - R * sc], { color: K.teal, width: 2.5, dash: 8 });
    var lR12 = S.segment([cx - hw - 0.2, yb - 1.2 * R * sc], [cx + hw + 0.2, yb - 1.2 * R * sc], { color: K.green, width: 2.5, dash: 8 });
    var tR = S.tex([cx + hw + 0.3, yb - R * sc], 'R = 200', { color: K.teal, anchor: 'left', size: 0.8 });
    var tR12 = S.tex([cx + hw + 0.3, yb - 1.2 * R * sc], '1{,}2R = 240', { color: K.green, anchor: 'left', size: 0.8 });
    var e6 = S.tex([0.4, -2.8], 'q_{\\max}/(1{,}2R) = ' + S.fmt(qmax / (1.2 * R), 3) + ' < 1', { anchor: 'left', color: K.green, size: 1.0 });
    var tMR = S.tex([0.4, -3.9], 'M_R = G_k\\,\\dfrac{L_y}{2} = ' + S.fmt(MR, 1), { anchor: 'left', color: K.green, size: 0.9 });
    var tMO = S.tex([0.4, -4.8], 'M_O = ' + S.fmt(MO, 0) + ',\\quad k = \\dfrac{M_R}{M_O} = ' + S.fmt(kx, 2), { anchor: 'left', color: K.red, size: 0.9 });
    var chk = S.tex([5.7, -2.8], '\\checkmark', { color: K.green, size: 1.3 });
    var chk2 = S.tex([6.8, -4.4], '\\checkmark', { color: K.green, size: 1.3 });

    S.step('Móng đơn $1{,}8 \\times 1{,}4$ m, dày 0,5 m, đáy sâu 2 m; chân cột có $F_z = 34$ kN và lực ngang $F_y = 11$ kN đặt cao $H = 2$ m so với đáy.',
      [S.create(foot), S.create(soil, { delay: 0.2 }), S.create(col, { delay: 0.4 }), S.create([ground1, ground2]), S.create(aFz, { delay: 1 }), S.write(tFz, { delay: 1.2 }), S.create(aFy, { delay: 1.5 }), S.write(tFy, { delay: 1.7 }), S.create(dimH, { delay: 2 }), S.write([tH, tD, tSoil], { delay: 2.2 })]);
    S.step('Trọng lượng $G_k$ gồm móng và <b>đất đắp trên móng</b>, tính cho cả diện tích $A$.',
      [S.indicate([foot, soil], { dur: 1.2 }), S.write(e1), S.write(e1b, { delay: 1 })]);
    S.step('Lực đứng tính toán $F_{dz} = 1{,}1G_k + F_z$ (hệ số 1,1 kể thêm sai lệch trọng lượng); chia diện tích và hệ số $\\nu$ được áp lực trung bình đều.',
      [S.write(e2), S.create(pres, { delay: 0.8, dur: 0.1 }), S.set(u, { v: 1, dur: 1.6, delay: 0.9 }), S.write(e3, { delay: 1.5 })], { wait: 0.8 });
    S.step('Lực ngang $F_y$ tạo mô men $M_x = F_yH = 22$ kN·m ở đáy: áp lực lệch hình thang, $q = q_{tb} \\pm M_x y/(I_x\\nu)$.',
      [S.write(e4), S.set(mm, { v: 1, dur: 2, delay: 0.5 }), S.fadeOut([e1, e1b, e2], { delay: 1 }), S.write(e5, { delay: 1.6 }), S.fadeIn([tqmax, tqmin], { delay: 2 })], { wait: 0.8 });
    S.step('So sánh với sức chịu tải $R = 200$ kPa (và $1{,}2R$ cho tổ hợp có gió): $q_{\\max}$ còn xa mức này, nên áp lực <b>đạt</b>.',
      [S.create([lR, lR12]), S.write([tR, tR12], { delay: 0.6 }), S.write(e6, { delay: 1.2 }), S.fadeIn(chk, { delay: 1.8 })], { wait: 0.8 });
    S.step('Kiểm tra lật quanh mép móng: mô men giữ $M_R = G_kL_y/2$ so với mô men gây lật $M_O = 22$ kN·m, hệ số $k = M_R/M_O \\approx 3{,}1$ — <b>đạt</b>.',
      [S.fadeOut([e3, e4, e5], { dur: 0.4 }), S.write(tMR, { delay: 0.5 }), S.write(tMO, { delay: 1.2 }), S.fadeIn(chk2, { delay: 1.9 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> đủ ba bước cho móng đơn — $G_k$ và $F_{dz}$; áp lực bốn góc $q_{\\max} \\le 1{,}2R$, $q_{\\min} \\ge 0$; kiểm tra lật (và trượt).',
      [S.indicate([e6, tMO], { dur: 1.2 })], { wait: 1.5 });
  }
});
