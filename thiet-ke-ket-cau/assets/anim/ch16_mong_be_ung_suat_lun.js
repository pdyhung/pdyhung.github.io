/* Hoạt hình ch16 bài 1: móng bè — tải, ứng suất đáy móng, vùng tính lún và hệ số nền k = σtb/S */
GeoAnim.register('ch16_mong_be_ung_suat_lun', {
  bbox: [-8, 5, 8, -6.5],
  build: function (S, K) {
    // ---- số liệu ví dụ của khóa (tính bằng JS)
    var b = 18.65, a = 42.35, N = 136260, h = 0.35, R = 255.9, Ma = 60000, Mb = 10000, Ssm = 8.06;
    var F = a * b, Wa = b * a * a / 6, Wb = a * b * b / 6, G = F * h * 25, Nt = N + G, tb = Nt / F;
    var dReal = Ma / Wa + Mb / Wb, smax = tb + dReal, smin = tb - dReal, R12 = 1.2 * R;
    var Hc = 6 + 0.1 * b, Hs = 9 + 0.15 * b, kk = tb / (Ssm / 100);
    function f(x, d) { return S.fmt(x, d); }
    function fi(x) { return Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); }
    // ---- hình: nền, bè, cột
    var yb = -1.0, xl = -6.5, xr = 1.5, xm = -2.5, hw = 4.0, sc = 0.0062;
    var soil = S.polygon([[-7.5, -0.2], [3.5, -0.2], [3.5, -6.4], [-7.5, -6.4]], { color: K.orange, fill: K.orange, fillOpacity: 0.1, width: 1.5 });
    var soilT = S.text([-7.2, -5.9], 'Nền đất', { color: K.orange, anchor: 'left' });
    var mat = S.polygon([[xl, yb], [xr, yb], [xr, -0.2], [xl, -0.2]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 3 });
    var matT = S.tex([xm, -0.6], '\\text{Móng bè}', { color: K.white, size: 0.75 });
    var ghost = S.polygon([[xl, yb], [xr, yb], [xr, -0.2], [xl, -0.2]], { color: K.muted, width: 1.5, dash: 6 });
    var colX = [-5.5, -3.5, -1.5, 0.5], cols = [], floors = [], i;
    colX.forEach(function (x) { cols.push(S.segment([x, -0.2], [x, 3.6], { color: K.blue, width: 4 })); });
    [0.6, 1.5, 2.4, 3.3].forEach(function (y) { floors.push(S.segment([-6.0, y], [1.0, y], { color: K.muted, width: 2 })); });
    var grp = [mat, matT, cols, floors].reduce(function (acc, x) { return acc.concat(x); }, []);
    // tải xuống
    var nArr = colX.map(function (x) { return S.arrow([x, 4.35], [x, 3.7], { color: K.red, width: 3 }); });
    var nLab = S.tex([xm, 4.7], 'N^{tc} = ' + fi(N) + '\\ \\text{kN}', { color: K.red, size: 0.8 });
    // ---- ứng suất đáy móng, d = độ lệch do moment (kPa)
    var dv = S.value(0);
    function sig(x) { return tb + dv.s.v * (x - xm) / hw; }
    function bot(x) { return yb - sig(x) * sc; }
    function bad() { return sig(xr) > R12 || sig(xl) <= 0; }
    var press = S.polygon(function () { return [[xl, yb], [xr, yb], [xr, bot(xr)], [xl, bot(xl)]]; },
      { color: function () { return bad() ? K.red : K.teal; }, fill: function () { return bad() ? K.red : K.teal; }, fillOpacity: 0.3, width: 2 });
    var uAr = [-6.2, -5.4, -4.7, -0.3, 0.5, 1.2].map(function (x) {
      return S.arrow(function () { return [x, bot(x)]; }, [x, yb], { color: function () { return bad() ? K.red : K.teal; }, width: 2.5 });
    });
    var lTb = S.tex([xm, -1.65], '\\sigma_{tb} = ' + f(tb, 1) + '\\ \\text{kPa}', { color: K.teal, size: 0.8 });
    var lL = S.tex(function () { return [xl + 0.9, bot(xl) - 0.4]; }, function () { return '\\sigma_{min}=' + f(sig(xl), 1); }, { color: function () { return bad() ? K.red : K.teal; }, size: 0.7 });
    var lR = S.tex(function () { return [xr - 0.9, bot(xr) - 0.4]; }, function () { return '\\sigma_{max}=' + f(sig(xr), 1); }, { color: function () { return bad() ? K.red : K.teal; }, size: 0.7 });
    var yR = yb - R * sc, yR12 = yb - R12 * sc;
    var lnR = S.segment([-7.2, yR], [3.3, yR], { color: K.yellow, width: 2, dash: 8 });
    var lnR12 = S.segment([-7.2, yR12], [3.3, yR12], { color: K.orange, width: 2, dash: 8 });
    var tR = S.tex([-7.0, yR + 0.3], 'R', { color: K.yellow, size: 0.8 });
    var tR12 = S.tex([-6.8, yR12 - 0.3], '1{,}2R', { color: K.orange, size: 0.8 });
    // ---- vùng tính lún
    var v = 0.4, xc = 2.2, xs = 2.9;
    var brC = S.segment([xc, yb], [xc, yb - v * Hc], { color: K.blue, width: 4 });
    var brS = S.segment([xs, yb], [xs, yb - v * Hs], { color: K.purple, width: 4 });
    var tkC = S.segment([xc - 0.15, yb - v * Hc], [xc + 0.15, yb - v * Hc], { color: K.blue, width: 4 });
    var tkS = S.segment([xs - 0.15, yb - v * Hs], [xs + 0.15, yb - v * Hs], { color: K.purple, width: 4 });
    var tC = S.tex([xc - 0.05, yb - v * Hc - 0.35], 'H_c', { color: K.blue, size: 0.85 });
    var tS = S.tex([xs, yb - v * Hs - 0.35], 'H_s', { color: K.purple, size: 0.85 });
    // ---- bảng bên phải
    var X = 3.8, o = { anchor: 'left', size: 0.72 };
    var pF = S.tex([X, 3.9], 'F = ab = ' + f(F, 0) + '\\ \\text{m}^2', { anchor: 'left', size: 0.72, color: K.white });
    var pG = S.tex([X, 3.0], 'G = F h \\gamma_{bt} \\approx ' + fi(G) + '\\ \\text{kN}', { anchor: 'left', size: 0.72, color: K.white });
    var pN = S.tex([X, 2.1], 'N_{\\text{tổng}} = ' + fi(Nt) + '\\ \\text{kN}', { anchor: 'left', size: 0.72, color: K.red });
    var pS1 = S.tex([X, 0.9], '\\sigma_{tb} = \\dfrac{N_{\\text{tổng}}}{F}', { anchor: 'left', size: 0.8, color: K.teal });
    var pS2 = S.tex([X, -0.1], '= ' + f(tb, 1) + '\\ \\text{kPa}', { anchor: 'left', size: 0.8, color: K.teal });
    var pC = S.tex([X, -1.1], '\\sigma_{tb} \\le R = ' + f(R, 1) + '\\ \\checkmark', { anchor: 'left', size: 0.72, color: K.yellow });
    var pMa = S.tex([X, 3.9], 'M_a = ' + fi(Ma) + '\\ \\text{kN}\\cdot\\text{m}', { anchor: 'left', size: 0.72, color: K.pink });
    var pMb = S.tex([X, 3.1], 'M_b = ' + fi(Mb) + '\\ \\text{kN}\\cdot\\text{m}', { anchor: 'left', size: 0.72, color: K.pink });
    var pMx = S.tex([X, 2.0], function () { return '\\sigma_{max} = ' + f(sig(xr), 1); }, { anchor: 'left', size: 0.8, color: function () { return sig(xr) > R12 ? K.red : K.teal; } });
    var pMn = S.tex([X, 1.2], function () { return '\\sigma_{min} = ' + f(sig(xl), 1); }, { anchor: 'left', size: 0.8, color: function () { return sig(xl) <= 0 ? K.red : K.teal; } });
    var pK1 = S.tex([X, 0.1], '\\sigma_{max} \\le 1{,}2R = ' + f(R12, 1), { anchor: 'left', size: 0.72, color: K.orange });
    var pK2 = S.tex([X, -0.8], '\\sigma_{min} > 0', { anchor: 'left', size: 0.72, color: K.orange });
    var pHc = S.tex([X, 3.9], 'H_c = 6 + 0{,}1b = ' + f(Hc, 2) + '\\ \\text{m}', { anchor: 'left', size: 0.72, color: K.blue });
    var pHs = S.tex([X, 3.0], 'H_s = 9 + 0{,}15b = ' + f(Hs, 2) + '\\ \\text{m}', { anchor: 'left', size: 0.72, color: K.purple });
    var pGl = S.tex([X, 1.8], '\\sigma_{gl} \\le 0{,}2\\,\\sigma_{bt}', { anchor: 'left', size: 0.85, color: K.yellow });
    var pSs = S.tex([X, 3.9], 'S = ' + f(Ssm, 2) + '\\ \\text{cm}', { anchor: 'left', size: 0.85, color: K.green });
    var pK = S.tex([X, 2.6], 'k = \\dfrac{\\sigma_{tb}}{S}', { anchor: 'left', size: 0.85, color: K.yellow });
    var pKv = S.tex([X, 1.4], '\\approx ' + fi(kk) + '\\ \\text{kN/m}^3', { anchor: 'left', size: 0.85, color: K.yellow });

    S.step('Khi các cột đứng dày và nền tốt, ta đổ <b>một tấm bè</b> liền khối dưới cả nhà (dưới 10 tầng) thay cho nhiều móng đơn.',
      [S.create(soil), S.fadeIn(soilT, { delay: 0.5 }), S.create(mat, { delay: 0.4 }), S.write(matT, { delay: 1 }),
       S.lag(S.create(cols, { dur: 0.8 }), 0.15, 1), S.lag(S.create(floors, { dur: 0.6 }), 0.15, 1.8)]);
    S.step('Từ ETABS ta lấy <b>tải tiêu chuẩn</b> $N^{tc} = ' + fi(N) + '$ kN dồn xuống các chân cột, cộng thêm trọng lượng bè $G$.',
      [S.lag(S.create(nArr), 0.15), S.write(nLab, { delay: 0.5 }), S.write(pF, { delay: 1 }), S.write(pG, { delay: 1.6 }), S.write(pN, { delay: 2.2 })]);
    S.step('Đất đẩy ngược lên đáy bè. Nếu tải đúng tâm, ứng suất đều: $\\sigma_{tb} = N_{tổng}/F = ' + f(tb, 1) + '$ kPa, nhỏ hơn $R = ' + f(R, 1) + '$ kPa. Đạt.',
      [S.create(press), S.lag(S.create(uAr), 0.1, 0.3), S.write(lTb, { delay: 1 }), S.create(lnR, { delay: 1.2 }), S.write(tR, { delay: 1.4 }),
       S.write(pS1, { delay: 1.5 }), S.write(pS2, { delay: 2 }), S.write(pC, { delay: 2.5 })]);
    S.step('Khi có moment (gió, tải lệch), đáy bè nghiêng: $\\sigma = \\sigma_{tb} \\pm M_a/W_a \\pm M_b/W_b$. Với số liệu ví dụ, một mép $' + f(smax, 1) + '$ kPa, mép kia $' + f(smin, 1) + '$ kPa.',
      [S.fadeOut([lnR, tR, nArr, nLab, lTb, pF, pG, pN, pS1, pS2, pC].reduce(function (c, x) { return c.concat(x); }, []), { dur: 0.5 }),
       S.write(pMa, { delay: 0.5 }), S.write(pMb, { delay: 0.9 }), S.fadeIn([lL, lR], { delay: 1.3 }),
       S.set(dv, { v: dReal }, { dur: 1.8, delay: 1.3 }), S.write(pMx, { delay: 1.5 }), S.write(pMn, { delay: 1.9 })]);
    S.step('Tăng moment lên nữa: ứng suất mép lớn vượt $1{,}2R = ' + f(R12, 1) + '$ kPa. Bè phải thỏa cả $\\sigma_{max} \\le 1{,}2R$ và $\\sigma_{min} > 0$ (đáy không bị nhấc lên).',
      [S.create(lnR, { dur: 0.6 }), S.write(tR, { delay: 0.3 }), S.create(lnR12, { delay: 0.5 }), S.write(tR12, { delay: 0.8 }), S.write(pK1, { delay: 0.6 }), S.write(pK2, { delay: 0.9 }),
       S.set(dv, { v: 150 }, { dur: 2.5, delay: 1 })], { wait: 1 });
    S.step('Bước sang tính lún. Với bè rộng $b = ' + f(b, 2) + '$ m, vùng nén lún dày $H_c = 6 + 0{,}1b$ (nền cát) hay $H_s = 9 + 0{,}15b$ (nền sét); dừng ở nơi $\\sigma_{gl} \\le 0{,}2\\sigma_{bt}$.',
      [S.fadeOut([press, uAr, lL, lR, lnR, lnR12, tR, tR12, pMa, pMb, pMx, pMn, pK1, pK2].reduce(function (c, x) { return c.concat(x); }, []), { dur: 0.5 }),
       S.create(brC, { delay: 0.6 }), S.create(tkC, { delay: 1.2 }), S.write(tC, { delay: 1.3 }), S.create(brS, { delay: 1.6 }), S.create(tkS, { delay: 2.2 }), S.write(tS, { delay: 2.3 }),
       S.write(pHc, { delay: 1.4 }), S.write(pHs, { delay: 2.4 }), S.write(pGl, { delay: 3 })]);
    S.step('Cộng độ lún các lớp trong vùng đó được $S = ' + f(Ssm, 2) + '$ cm: cả tấm bè lún xuống (hình vẽ phóng đại). Nền yếu thì cả nhà lún theo.',
      [S.fadeOut([brC, brS, tkC, tkS, tC, tS, pHc, pHs, pGl], { dur: 0.5 }), S.fadeIn(ghost, { delay: 0.3 }),
       S.shift(grp, [0, -0.3], { dur: 1.8, delay: 0.6 }), S.write(pSs, { delay: 1.2 })]);
    S.step('Hệ số nền là áp lực chia cho độ lún: $k = \\sigma_{tb}/S = ' + f(tb, 1) + '/0{,}0806 \\approx ' + fi(kk) + '$ kN/m³, số để nhập vào SAFE ở bài sau.',
      [S.write(pK, { delay: 0.2 }), S.write(pKv, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> $\\sigma_{tb} \\le R$, $\\sigma_{max} \\le 1{,}2R$, $\\sigma_{min} > 0$; rồi tính lún $S$ và lấy $k = \\sigma_{tb}/S$.',
      [S.indicate(pKv, { dur: 1.2 }), S.indicate(pSs, { dur: 1.2, delay: 0.3 })], { wait: 1.5 });
  }
});
