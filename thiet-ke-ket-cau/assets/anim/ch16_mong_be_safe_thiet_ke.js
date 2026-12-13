/* Hoạt hình ch16 bài 2: móng bè trong SAFE — lò xo nền, nước đẩy nổi, moment dải, thép dải 1 m, chọc thủng, thép chờ */
GeoAnim.register('ch16_mong_be_safe_thiet_ke', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    // ---- số liệu (tính bằng JS)
    var kk = 2249, ka = 20000, cell = 3, Kmid = ka * cell * cell, Kedge = Kmid / 2, Kcor = Kmid / 4;
    var gw = 10, hw = 2.7, u = gw * hw, wb = 25 * 1.0;
    var Mu = 735, Rb = 17, Rs = 435, bb = 1000, h0s = 950;
    var am = Mu * 1e6 / (Rb * bb * h0s * h0s), xi = 1 - Math.sqrt(1 - 2 * am), As = Rb * bb * h0s * xi / Rs;
    var A25 = 5 * Math.PI * 25 * 25 / 4, A16 = 5 * Math.PI * 16 * 16 / 4, Asmin = 0.001 * bb * h0s;
    var Rbt = 1.15, Cx = 0.4, Cy = 0.5, F = 4000;
    function Lx(h) { return Cx + h; }
    function Ly(h) { return Cy + h; }
    function uu(h) { return 2 * (Lx(h) + Ly(h)); }
    function Fbu(h) { return Rbt * uu(h) * h * 1000; }
    var Ac = Cx * Cy * 1e6, A10 = 10 * Math.PI * 20 * 20 / 4;
    function f(x, d) { return S.fmt(x, d); }
    function fi(x) { return Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); }
    function cat(list) { return list.reduce(function (c, x) { return c.concat(x); }, []); }
    var i;
    // ---- phần A: mặt cắt đứng qua bè
    var mat = S.polygon([[-5.5, -1.2], [5.5, -1.2], [5.5, -0.2], [-5.5, -0.2]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 3 });
    var matT = S.tex([3.2, -0.7], '\\text{bè dày } 1{,}0\\ \\text{m}', { color: K.white, size: 0.7 });
    var cx = [-4, 0, 4], cols = [], pAr = [], pLb = [];
    cx.forEach(function (x) {
      cols.push(S.segment([x, -0.2], [x, 2.8], { color: K.white, width: 5 }));
      pAr.push(S.arrow([x, 4.1], [x, 3.0], { color: K.red, width: 3 }));
      pLb.push(S.tex([x + 0.5, 3.8], 'P', { color: K.red, size: 0.8 }));
    });
    var springs = [], sx = [];
    for (i = 0; i < 12; i++) {
      var x = -5.5 + i, pts = [[x, -1.2], [x, -1.5]], j;
      for (j = 0; j < 6; j++) { pts.push([x + (j % 2 ? -0.2 : 0.2), -1.5 - 0.22 - j * 0.22]); }
      pts.push([x, -3.05], [x, -3.25]);
      sx.push(x); springs.push(S.polyline(pts, { color: K.teal, width: 2 }));
    }
    var ground = S.segment([-6.3, -3.25], [6.3, -3.25], { color: K.orange, width: 3 });
    var kLab = S.tex([0, -3.9], 'k = ' + fi(kk) + '\\ \\text{kN/m}^3\\ \\ \\text{(Soil Subgrade, Linear)}', { color: K.teal, size: 0.85 });
    var lEnd = S.tex([-5.5, -3.65], '\\text{biên / góc}', { color: K.yellow, size: 0.7 });
    var lMid = S.tex([0.5, -3.65], '\\text{giữa}', { color: K.yellow, size: 0.7 });
    var kP1 = S.tex([0, -4.2], 'K = k\\,a\\,b = ' + fi(ka) + '\\cdot ' + cell * cell + ' = ' + fi(Kmid) + '\\ \\text{kN/m (ô giữa)}', { color: K.yellow, size: 0.8 });
    var kP2 = S.tex([0, -4.75], '\\text{biên } ' + fi(Kedge) + '\\ ;\\ \\text{góc } ' + fi(Kcor) + '\\ \\text{kN/m}', { color: K.yellow, size: 0.8 });
    // phản lực đất đều + biểu đồ moment dải
    var L0 = -5.5, L1 = 5.5, q = 3 / (L1 - L0);
    function M(x) { var m = q * (x - L0) * (x - L0) / 2; cx.forEach(function (c) { if (x > c) m -= (x - c); }); return m; }
    var mmax = 0; for (i = 0; i <= 110; i++) mmax = Math.max(mmax, Math.abs(M(L0 + i * 0.1)));
    var base = -3.65, ms = 0.8 / mmax, mpts = [[L0, base]];
    for (i = 0; i <= 110; i++) mpts.push([L0 + i * 0.1, base - M(L0 + i * 0.1) * ms]);
    mpts.push([L1, base]);
    var rAr = [], rx;
    for (rx = -5; rx <= 5.01; rx += 1.25) rAr.push(S.arrow([rx, -2.0], [rx, -1.25], { color: K.teal, width: 2.5 }));
    var qLab = S.tex([6.9, -1.6], 'q', { color: K.teal, size: 0.9 });
    var mDia = S.polygon(mpts, { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 2.5 });
    var mBase = S.segment([L0, base], [L1, base], { color: K.muted, width: 1.5 });
    var mLab = S.tex([6.9, base], 'M', { color: K.yellow, size: 0.9 });
    var mLow = S.text([-4, base - M(-4) * ms - 0.35], 'căng dưới', { color: K.teal });
    var mTop = S.text([-2, base - M(-2) * ms + 0.35], 'căng trên', { color: K.orange });
    // nước đẩy nổi
    var wAr = [], dAr = [], wx = [-5, -3.75, -2.5, -1.25, 0, 1.25, 2.5, 3.75, 5], uS = 0.09;
    wx.forEach(function (x) { wAr.push(S.arrow([x, -1.2 - u * uS], [x, -1.2], { color: K.blue, width: 3 })); });
    [-5, -2, 2, 5].forEach(function (x) { dAr.push(S.arrow([x, -0.2 + wb * 0.09], [x, -0.2], { color: K.red, width: 3 })); });
    var uLab = S.tex([0, -4.3], 'u = \\gamma_w h_w = ' + gw + '\\cdot ' + f(hw, 1) + ' = ' + f(u, 0) + '\\ \\text{kPa}\\ >\\ 25\\cdot 1{,}0 = ' + f(wb, 0) + '\\ \\text{kPa}', { color: K.blue, size: 0.85 });
    var uTag = S.tex([-2, 2.45], 'w = 25', { color: K.red, size: 0.7 });
    // ---- phần B: tiết diện dải 1 m
    var sx0 = -6.5, sx1 = -2.5, sy0 = -3.2, sy1 = 0.8;
    var sec = S.polygon([[sx0, sy0], [sx1, sy0], [sx1, sy1], [sx0, sy1]], { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var topBars = [], botBars = [];
    for (i = 0; i < 5; i++) {
      topBars.push(S.point([-6.1 + 0.8 * i, sy1 - 0.2], { color: K.yellow, r: 8 }));
      botBars.push(S.point([-6.1 + 0.8 * i, sy0 + 0.2], { color: K.green, r: 6 }));
    }
    var dimH = S.arrow([-7.1, sy0], [-7.1, sy1 - 0.2], { color: K.muted, width: 2 });
    var dimHt = S.tex([-7.1, sy1 - 0.2 + 0.4], 'h_0', { color: K.muted, size: 0.8 });
    var dimB = S.tex([-4.5, sy0 - 0.45], 'b = 1000', { color: K.muted, size: 0.8 });
    var X = -1.2;
    var b1 = S.tex([X, 3.9], 'M = ' + fi(Mu) + '\\ \\text{kN}\\cdot\\text{m/m},\\ \\ h_0 = ' + h0s + '\\ \\text{mm}', { anchor: 'left', size: 0.8, color: K.pink });
    var b2 = S.tex([X, 2.7], '\\alpha_m = \\dfrac{M}{R_b\\, b\\, h_0^2} = ' + f(am, 4), { anchor: 'left', size: 0.8, color: K.white });
    var b3 = S.tex([X, 1.5], '\\xi = 1 - \\sqrt{1 - 2\\alpha_m} = ' + f(xi, 4), { anchor: 'left', size: 0.8, color: K.white });
    var b4 = S.tex([X, 0.3], 'A_s = \\dfrac{R_b\\, b\\, h_0\\, \\xi}{R_s} = ' + fi(As) + '\\ \\text{mm}^2', { anchor: 'left', size: 0.8, color: K.yellow });
    var b5 = S.tex([X, -1.0], '5\\Phi 25\\ \\text{(a200)} = ' + fi(A25) + '\\ \\text{mm}^2\\ \\ge A_s\\ \\checkmark', { anchor: 'left', size: 0.8, color: K.yellow });
    var b6 = S.tex([X, -2.1], '5\\Phi 16\\ \\text{(a200)} = ' + fi(A16) + '\\ \\ge 0{,}1\\%\\,b h_0 = ' + fi(Asmin) + '\\ \\checkmark', { anchor: 'left', size: 0.8, color: K.green });
    // ---- phần C: chọc thủng (mặt bằng)
    var hv = S.value(0.95), sp = 3, o = [-4.0, 0.3];
    var colR = S.polygon([[o[0] - Cx * sp / 2, o[1] - Cy * sp / 2], [o[0] + Cx * sp / 2, o[1] - Cy * sp / 2], [o[0] + Cx * sp / 2, o[1] + Cy * sp / 2], [o[0] - Cx * sp / 2, o[1] + Cy * sp / 2]],
      { color: K.white, fill: K.white, fillOpacity: 0.35, width: 3 });
    var colT = S.tex(o, '\\text{cột}', { color: K.white, size: 0.7 });
    var crit = S.polygon(function () {
      var w = Lx(hv.s.v) * sp / 2, hh = Ly(hv.s.v) * sp / 2;
      return [[o[0] - w, o[1] - hh], [o[0] + w, o[1] - hh], [o[0] + w, o[1] + hh], [o[0] - w, o[1] + hh]];
    }, { color: K.orange, width: 3, dash: 9, fill: K.orange, fillOpacity: 0.07 });
    var h2 = S.arrow([o[0] + Cx * sp / 2, o[1]], function () { return [o[0] + Lx(hv.s.v) * sp / 2, o[1]]; }, { color: K.yellow, width: 2 });
    var h2t = S.tex(function () { return [o[0] + (Cx + Lx(hv.s.v)) * sp / 4, o[1] + 0.4]; }, 'h_0/2', { color: K.yellow, size: 0.7 });
    var lxT = S.tex(function () { return [o[0], o[1] - Ly(hv.s.v) * sp / 2 - 0.4]; }, function () { return 'L_x = C_x + h_0 = ' + f(Lx(hv.s.v), 2); }, { color: K.orange, size: 0.75 });
    var lyT = S.tex(function () { return [o[0] + Lx(hv.s.v) * sp / 2 + 0.2, o[1] + Ly(hv.s.v) * sp / 2 - 0.3]; }, function () { return 'L_y = ' + f(Ly(hv.s.v), 2); }, { color: K.orange, size: 0.75, anchor: 'left' });
    var Xc = 0.8, bs = 0.0005;
    var c1 = S.tex([Xc, 4.0], function () { return 'u = 2(L_x + L_y) = ' + f(uu(hv.s.v), 2) + '\\ \\text{m}'; }, { anchor: 'left', size: 0.8, color: K.orange });
    var c2 = S.tex([Xc, 3.0], function () { return 'F_{b,u} = R_{bt}\\,u\\,h_0 = ' + fi(Fbu(hv.s.v)) + '\\ \\text{kN}'; }, { anchor: 'left', size: 0.8, color: K.teal });
    var bF = S.polygon([[Xc, 1.6], [Xc + F * bs, 1.6], [Xc + F * bs, 1.1], [Xc, 1.1]], { color: K.red, fill: K.red, fillOpacity: 0.4, width: 2 });
    var bC = S.polygon(function () { var e = Xc + Fbu(hv.s.v) * bs; return [[Xc, 0.7], [e, 0.7], [e, 0.2], [Xc, 0.2]]; },
      { color: function () { return Fbu(hv.s.v) >= F ? K.teal : K.red; }, fill: function () { return Fbu(hv.s.v) >= F ? K.teal : K.red; }, fillOpacity: 0.4, width: 2 });
    var bFt = S.tex([Xc + F * bs + 0.2, 1.35], 'F = ' + fi(F), { anchor: 'left', size: 0.75, color: K.red });
    var bCt = S.tex(function () { return [Xc + Fbu(hv.s.v) * bs + 0.2, 0.45]; }, 'F_{b,u}', { anchor: 'left', size: 0.75, color: K.teal });
    var bLine = S.segment([Xc + F * bs, 1.8], [Xc + F * bs, 0.0], { color: K.red, width: 2, dash: 7 });
    var c3 = S.tex([Xc, -0.8], function () { var r = F / Fbu(hv.s.v); return '\\dfrac{F}{F_{b,u}} = ' + f(r, 3) + (r <= 1 ? '\\ \\le 1\\ \\checkmark' : '\\ >1'); },
      { anchor: 'left', size: 0.95, color: function () { return F <= Fbu(hv.s.v) ? K.yellow : K.red; } });
    // ---- phần D: thép chờ
    var qc = [-3.5, 0.2], qw = Cx * 6, qh = Cy * 6;
    var cs = S.polygon([[qc[0] - qw / 2, qc[1] - qh / 2], [qc[0] + qw / 2, qc[1] - qh / 2], [qc[0] + qw / 2, qc[1] + qh / 2], [qc[0] - qw / 2, qc[1] + qh / 2]],
      { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var dots = [], dp = [[-0.9, 1.2], [0, 1.2], [0.9, 1.2], [-0.9, -1.2], [0, -1.2], [0.9, -1.2], [-0.9, 0.4], [0.9, 0.4], [-0.9, -0.4], [0.9, -0.4]];
    dp.forEach(function (p) { dots.push(S.point([qc[0] + p[0], qc[1] + p[1] * 0.9], { color: K.yellow, r: 7 })); });
    var cdim = S.tex([qc[0], qc[1] - qh / 2 - 0.45], '400 \\times 500', { color: K.muted, size: 0.8 });
    var d1 = S.tex([0.4, 3.2], 'A_c = 400 \\times 500 = ' + fi(Ac) + '\\ \\text{mm}^2', { anchor: 'left', size: 0.8, color: K.white });
    var d2 = S.tex([0.4, 2.0], '1\\%\\,A_c = ' + fi(0.01 * Ac) + '\\ \\text{mm}^2', { anchor: 'left', size: 0.85, color: K.yellow });
    var d3 = S.tex([0.4, 0.8], '10\\Phi 20 = ' + fi(A10) + '\\ \\text{mm}^2\\ \\ge 2\\,000\\ \\checkmark', { anchor: 'left', size: 0.85, color: K.yellow });
    var sum = S.tex([0, 4.3], '\\text{lò xo } k \\ \\to\\ \\text{dải 1 m} \\ \\to\\ A_s \\ \\to\\ F \\le F_{b,u} \\ \\to\\ \\ge 1\\%\\,A_c', { color: K.yellow, size: 0.85 });

    S.step('Trong SAFE, đất dưới bè được thay bằng các <b>lò xo</b> có độ cứng nền $k = ' + fi(kk) + '$ kN/m³ (gán Soil Subgrade, để <b>Linear</b>).',
      [S.create(mat), S.write(matT, { delay: 0.5 }), S.lag(S.create(cols), 0.2, 0.6), S.lag(S.create(pAr, { dur: 0.6 }), 0.2, 1), S.fadeIn(pLb, { delay: 1.6 }),
       S.lag(S.create(springs, { dur: 0.7 }), 0.1, 1.6), S.create(ground, { delay: 2.2 }), S.write(kLab, { delay: 2.5 })]);
    S.step('Cách thứ hai là lò xo điểm: $K = k\\,a\\,b$ theo ô lưới $3 \\times 3$ m — ô giữa $' + fi(Kmid) + '$, biên $' + fi(Kedge) + '$ (một nửa), góc $' + fi(Kcor) + '$ kN/m (một phần tư).',
      [S.fadeOut(kLab, { dur: 0.4 }), S.write(lEnd, { delay: 0.5 }), S.write(lMid, { delay: 0.8 }), S.write(kP1, { delay: 1.1 }), S.write(kP2, { delay: 1.8 }),
       S.indicate([springs[0], springs[6]], { dur: 1.2, delay: 0.5 })]);
    S.step('Cột đẩy xuống, đất đẩy lên. Trên dải 1 m, moment <b>đổi dấu</b>: căng dưới ở chân cột, căng trên giữa ô — nên bè cần thép cả lớp trên lẫn lớp dưới.',
      [S.fadeOut(cat([springs, ground, lEnd, lMid, kP1, kP2]), { dur: 0.5 }), S.lag(S.create(rAr, { dur: 0.6 }), 0.1, 0.5), S.write(qLab, { delay: 1 }),
       S.create(mBase, { delay: 1.2 }), S.create(mDia, { dur: 1.8, delay: 1.4 }), S.write(mLab, { delay: 1.6 }), S.fadeIn(mLow, { delay: 3 }), S.fadeIn(mTop, { delay: 3.3 })]);
    S.step('Nếu mực nước ngầm cao, nước <b>đẩy lên</b> $u = ' + gw + ' \\times ' + f(hw, 1) + ' = ' + f(u, 0) + '$ kPa, lớn hơn tự trọng bè $' + f(wb, 0) + '$ kPa. Vì vậy phải xét thêm tổ hợp áp lực nước SOI.',
      [S.fadeOut(cat([rAr, qLab, mDia, mBase, mLab, mLow, mTop]), { dur: 0.5 }), S.lag(S.create(wAr, { dur: 0.7 }), 0.08, 0.6), S.lag(S.create(dAr, { dur: 0.7 }), 0.1, 1.2),
       S.write(uTag, { delay: 1.8 }), S.write(uLab, { delay: 2 })]);
    S.step('Từ moment lớn nhất $M = ' + fi(Mu) + '$ kN·m/m của dải 1 m: $A_s = ' + fi(As) + '$ mm². Chọn lớp trên $5\\Phi25$ a200 và lớp dưới $\\Phi16$ a200 (đủ thép tối thiểu).',
      [S.fadeOut(cat([mat, matT, cols, pAr, pLb, wAr, dAr, uTag, uLab]), { dur: 0.5 }), S.create(sec, { delay: 0.6 }), S.create(dimH, { delay: 0.9 }), S.write(dimHt, { delay: 1 }), S.write(dimB, { delay: 1.1 }),
       S.write(b1, { delay: 1.2 }), S.write(b2, { delay: 1.8 }), S.write(b3, { delay: 2.4 }), S.write(b4, { delay: 3 }),
       S.lag(S.create(topBars), 0.12, 3.6), S.write(b5, { delay: 4 }), S.lag(S.create(botBars), 0.12, 4.6), S.write(b6, { delay: 5 })], { wait: 0.8 });
    S.step('Kiểm tra chọc thủng: tháp $45^\\circ$ mở từ mép cột ra $h_0/2$ mỗi phía, chu vi $u = 2(L_x + L_y) = ' + f(uu(0.95), 2) + '$ m; $F_{b,u} = R_{bt}\\,u\\,h_0 = ' + fi(Fbu(0.95)) + '$ kN lớn hơn $F = 4000$ kN.',
      [S.fadeOut(cat([sec, topBars, botBars, dimH, dimHt, dimB, b1, b2, b3, b4, b5, b6]), { dur: 0.5 }), S.create(colR, { delay: 0.6 }), S.write(colT, { delay: 0.9 }),
       S.create(crit, { delay: 1.2 }), S.create(h2, { delay: 1.6 }), S.write(h2t, { delay: 1.8 }), S.write(lxT, { delay: 2 }), S.write(lyT, { delay: 2.2 }),
       S.write(c1, { delay: 2.4 }), S.write(c2, { delay: 2.9 }), S.create(bF, { delay: 3.4 }), S.write(bFt, { delay: 3.6 }), S.create(bC, { delay: 3.8 }), S.write(bCt, { delay: 4 }),
       S.create(bLine, { delay: 4.2 }), S.write(c3, { delay: 4.4 })], { wait: 0.8 });
    S.step('Thử giảm $h_0$ xuống $0{,}75$ m cho nhẹ bè: $F_{b,u} = ' + fi(Fbu(0.75)) + '$ kN, hệ số $' + f(F / Fbu(0.75), 3) + '$ — sát 1, hết dự trữ; thép uốn tăng nữa.',
      [S.set(hv, { v: 0.75 }, { dur: 2.6 })], { wait: 1.2 });
    S.step('Chân cột liên kết khớp vẫn cần <b>thép chờ</b> đâm xuống bè: tối thiểu $1\\%$ tiết diện cột $= ' + fi(0.01 * Ac) + '$ mm²; $10\\Phi20 = ' + fi(A10) + '$ mm² đạt.',
      [S.fadeOut(cat([colR, colT, crit, h2, h2t, lxT, lyT, c1, c2, bF, bC, bFt, bCt, bLine, c3]), { dur: 0.5 }), S.create(cs, { delay: 0.6 }), S.write(cdim, { delay: 0.9 }),
       S.lag(S.create(dots), 0.12, 1.2), S.write(d1, { delay: 1 }), S.write(d2, { delay: 1.8 }), S.write(d3, { delay: 2.6 })]);
    S.step('<b>Tóm lại:</b> gán hệ số nền $k$, xét tổ hợp có nước SOI, tính thép dải 1 m cả hai lớp, kiểm tra $F \\le F_{b,u}$ và đặt thép chờ $\\ge 1\\%$ tiết diện cột.',
      [S.write(sum), S.indicate(sum, { dur: 1.2, delay: 1 })], { wait: 1.5 });
  }
});
