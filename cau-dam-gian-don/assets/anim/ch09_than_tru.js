/* Hoạt hình ch09: ch09_than_tru — số liệu tính trong cảnh từ cầu ví dụ của chương */
GeoAnim.register('ch09_than_tru', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    const r1 = function (x) { return Math.round(x * 10) / 10; };
    const r2 = function (x) { return Math.round(x * 100) / 100; };
    const r3 = function (x) { return Math.round(x * 1000) / 1000; };
    const r0 = Math.round;
    const vn = function (x) { return String(x).replace('.', '{,}'); };
    const Ec = function (fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); };
    /* ---- cầu ví dụ ---- */
    const E = {};
    E.L = 32.4;
    E.wdc = 5 * 13.84 + 0.2 * 11 * 25 + 2 * 7.5;
    E.wdw = 0.075 * 22.5 * 8;
    E.Rdc = E.wdc * E.L; E.Rdw = E.wdw * E.L;
    E.Rtruck = 145 + 180 * (1 - 4.3 / E.L); E.Rlane = 9.3 * E.L;
    E.Rll1 = E.Rtruck * 1.33 + E.Rlane; E.Rll = 2 * E.Rll1;
    E.Rdc1 = E.Rdc / 5; E.Rdw1 = E.Rdw / 5; E.Rll5 = E.Rll / 5;
    E.Pb = 1.25 * E.Rdc1 + 1.5 * E.Rdw1 + 1.75 * E.Rll5;
    /* trụ: xà mũ 10,0 x 1,6 x 1,5; thân a = 7,0, b = 1,4 đầu tròn, H = 7,0 */
    const G = { Lx: 10, Bx: 1.6, hx: 1.5, a: 7, b: 1.4, H: 7 };
    G.Vxm = G.Lx * G.Bx * G.hx; G.Wxm = 25 * G.Vxm;
    (function () {
      const a = G.a, b = G.b, r = b / 2, x0 = (a - b) / 2, As = Math.PI * r * r / 2;
      G.A = (a - b) * b + Math.PI * r * r;
      G.It = b * Math.pow(a - b, 3) / 12 + 2 * (Math.PI * Math.pow(r, 4) / 8 + As * x0 * x0 + 2 * As * x0 * 4 * r / (3 * Math.PI));
      G.Il = (a - b) * Math.pow(b, 3) / 12 + Math.PI * Math.pow(r, 4) / 4;
    })();
    G.Wt = 25 * G.A * G.H; G.Lu = G.H + G.hx;
    G.slt = 2.1 * G.Lu / Math.sqrt(G.It / G.A); G.sll = 2.1 * G.Lu / Math.sqrt(G.Il / G.A);
    /* gió */
    const wind = function (V, A, Cd) { return Math.max(0.0006 * V * V * A * Cd, 1.8 * A); };
    E.hss = 2.8; E.Ass = E.hss * E.L;
    E.Pss38 = wind(38, E.Ass, 1.3); E.Pss38calc = 0.0006 * 38 * 38 * E.Ass * 1.3; E.Pmin = 1.8 * E.Ass;
    E.Pss55 = wind(55, E.Ass, 1.3);
    E.Vlim = Math.sqrt(1.8 / (0.0006 * 1.3));
    E.WL = 1.5 * E.L;
    E.Pt38 = wind(38, G.b * G.H, 1.4); E.Pxm38 = wind(38, G.Bx * G.hx, 1.4);
    E.pw = 0.514 * 0.7 * 4; E.Fw = E.pw * G.b * 4; E.Fw_sq = 0.514 * 1.4 * 4 * G.b * 4;
    /* va chạm */
    E.PS = 1.2e5 * 2.0 * Math.sqrt(500) / 1000;
    E.KE = 500 * 1.05 * 1500 * 4; E.aB = 3100 * (Math.sqrt(1 + E.KE / 5e6) - 1); E.PB = (E.aB < 100 ? 6e4 * E.aB : 6e6 + 1600 * E.aB) / 1000;
    /* động đất */
    E.A = 0.12; E.S = 1.2;
    const cmsF = function (A, S, T, soil) { let c; if (T > 4) c = 3 * A * S / Math.pow(T, 4 / 3); else if ((soil === 'III' || soil === 'IV') && T < 0.3) c = (0.8 + 4 * T) * A; else c = Math.min(2.5 * A, 1.2 * A * S / Math.pow(T, 2 / 3)); return c; };
    E.Wss = E.Rdc + E.Rdw; E.Weq = E.Wss + G.Wxm + 0.4 * G.Wt;
    E.EcMPa = Ec(30);
    E.kl = 3 * E.EcMPa * 1000 * G.Il / Math.pow(G.Lu, 3); E.kt = 3 * E.EcMPa * 1000 * G.It / Math.pow(G.Lu, 3);
    E.Tl = 2 * Math.PI * Math.sqrt(E.Weq / (9.81 * E.kl)); E.Tt = 2 * Math.PI * Math.sqrt(E.Weq / (9.81 * E.kt));
    E.Cl = cmsF(0.12, 1.2, E.Tl, 'II'); E.Ct = cmsF(0.12, 1.2, E.Tt, 'II');
    E.Cl_raw = 1.2 * 0.12 * 1.2 / Math.pow(E.Tl, 2 / 3);
    E.zss = G.H + G.hx + 0.2 + 1.0;
    E.Rl = 3; E.Rt = 2;
    E.Fss_l = E.Cl * E.Wss / E.Rl; E.Fxm_l = E.Cl * G.Wxm / E.Rl; E.Ft_l = E.Cl * G.Wt / E.Rl;
    E.Hl = E.Fss_l + E.Fxm_l + E.Ft_l;
    E.Ml = E.Fss_l * E.zss + E.Fxm_l * (G.H + G.hx / 2) + E.Ft_l * G.H / 2;
    E.Ht = E.Ct * (E.Wss + G.Wxm + G.Wt) / E.Rt;
    E.Mt = E.Ct * E.Wss / E.Rt * E.zss + E.Ct * G.Wxm / E.Rt * (G.H + G.hx / 2) + E.Ct * G.Wt / E.Rt * G.H / 2;
    E.Peq = 1.0 * (E.Rdc + E.Rdw + G.Wxm + G.Wt) + 0.5 * E.Rll;
    /* xà mũ */
    const XM = {};
    XM.P = E.Pb;
    XM.w = G.Bx * G.hx * 25; XM.lc = (G.Lx - G.a) / 2; XM.lv = 4.4 - G.a / 2;
    XM.Mu = XM.P * XM.lv + 1.25 * XM.w * XM.lc * XM.lc / 2; XM.Vu = XM.P + 1.25 * XM.w * XM.lc;
    XM.d = 1500 - 50 - 16 - 16; XM.b = 1600;
    XM.As = 0.85 * 30 * XM.b * XM.d * (1 - Math.sqrt(1 - 2 * XM.Mu * 1e6 / (0.9 * 0.85 * 30 * XM.b * XM.d * XM.d))) / 400;
    XM.nb = Math.ceil(XM.As / (Math.PI * 32 * 32 / 4));
    XM.dv = Math.max(0.9 * XM.d, 0.72 * 1500); XM.phiVc = 0.9 * 0.083 * 2 * Math.sqrt(30) * XM.b * XM.dv / 1000;
    XM.Vs = XM.Vu / 0.9 - XM.phiVc / 0.9; XM.Avs = XM.Vs * 1000 / (400 * XM.dv);
    XM.Vnmax = 0.9 * 0.25 * 30 * XM.b * XM.dv / 1000;
    XM.adr = XM.lv / (XM.d / 1000);
    /* thân trụ: P–M */
    const PM = function (h_m, b_m, d, s, fc, fy, dc) {
      const h = h_m * 1000, b = b_m * 1000, Ab = Math.PI * d * d / 4;
      const nl = Math.max(2, Math.round((h - 2 * dc) / s) + 1), nb = Math.max(2, Math.round((b - 2 * dc) / s) + 1), dy = (h - 2 * dc) / (nl - 1), L = [];
      for (let i = 0; i < nl; i++) { const cnt = (i === 0 || i === nl - 1) ? nb : 2; L.push({ y: dc + i * dy, As: cnt * Ab, cnt: cnt }); }
      let Ast = 0; L.forEach(function (l) { Ast += l.As; });
      const Ag = h * b, Po = 0.85 * fc * (Ag - Ast) + fy * Ast, Pmax = 0.8 * 0.75 * Po / 1000;
      const beta1 = fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - 0.05 * (fc - 28) / 7);
      const pt = function (c) {
        const a = Math.min(beta1 * c, h), Cc = 0.85 * fc * b * a; let P = Cc, M = Cc * (h / 2 - a / 2); const dt = L[L.length - 1].y, et = 0.003 * (dt - c) / c;
        L.forEach(function (l) { const e = 0.003 * (c - l.y) / c, fs = Math.max(-fy, Math.min(fy, 200000 * e)), F = l.As * (fs - (l.y <= a ? 0.85 * fc : 0)); P += F; M += F * (h / 2 - l.y); });
        const ey = fy / 200000, phi = et <= ey ? 0.75 : (et >= 0.005 ? 0.9 : 0.75 + 0.15 * (et - ey) / (0.005 - ey));
        return { P: phi * P / 1000, M: phi * M / 1e6 };
      };
      const pts = [{ P: -0.9 * fy * Ast / 1000, M: 0 }], N = 300;
      for (let k = 0; k <= N; k++) { const c = h * Math.exp(Math.log(0.03) + (Math.log(8) - Math.log(0.03)) * k / N), p = pt(c); pts.push({ P: Math.min(p.P, Pmax), M: p.M }); }
      pts.push({ P: Pmax, M: 0 });
      const Mr = function (P) { if (P > Pmax) return 0; for (let i = 0; i < pts.length - 1; i++) { if ((pts[i].P - P) * (pts[i + 1].P - P) <= 0 && pts[i + 1].P !== pts[i].P) { const t = (P - pts[i].P) / (pts[i + 1].P - pts[i].P); return pts[i].M + t * (pts[i + 1].M - pts[i].M); } } return 0; };
      return { Ast: Ast, Ag: Ag, Pmax: Pmax, Mr: Mr, rho: Ast / Ag, pts: pts };
    };
    const TH = PM(1.4, 7, 32, 125, 30, 400, 75);
    TH.Pu = E.Peq; TH.Mu = E.Ml;
    TH.sl = 2.1 * G.Lu / (0.2887 * 1.4);
    TH.Ig = 7 * Math.pow(1.4, 3) / 12;
    TH.EI = Ec(30) * 1000 * TH.Ig / (2.5 * 1.5); TH.Pe = Math.PI * Math.PI * TH.EI / Math.pow(2.1 * G.Lu, 2);
    TH.ds = Math.max(1, 1 / (1 - TH.Pu / (0.75 * TH.Pe)));
    TH.Mc = TH.Mu * TH.ds; TH.MrPu = TH.Mr(TH.Pu); TH.ratio = TH.Mc / TH.MrPu;
    TH.slt = 2.1 * G.Lu / (0.2887 * 7);
    
    /* thêm các đáp số dùng trong bài 2 */
    E.zbase = G.H + G.hx + 0.2; E.zWL = E.zbase + 3.725; E.zss2 = E.zbase + E.hss / 2;
    E.Mwind = E.Pss38 * E.zss2 + E.WL * E.zWL + E.Pxm38 * (G.H + G.hx / 2) + E.Pt38 * G.H / 2;
    E.Hwind = E.Pss38 + E.WL + E.Pxm38 + E.Pt38;
    E.Pt_l = wind(38, G.a * G.H, 1.4); E.Pxm_l = wind(38, G.Lx * G.hx, 1.4);
    
    var f0 = function (x) { return S.fmt(Math.round(x), 0); }, f1 = function (x) { return S.fmt(x, 1); }, f2 = function (x) { return S.fmt(x, 2); }, f3 = function (x) { return S.fmt(x, 3); };

    var pts = TH.pts, Pmx = 45000, Pmn = -40000, Mmx = 0;
    pts.forEach(function (p) { if (p.P <= Pmx && p.P >= Pmn) Mmx = Math.max(Mmx, p.M); });
    var X0 = 1.3, X1 = 7.6, Y0 = -3.6, Y1 = 3.4;
    var X = function (M) { return X0 + (X1 - X0) * 0.92 * M / Mmx; };
    var Y = function (P) { return Y0 + (Y1 - Y0) * (P - Pmn) / (Pmx - Pmn); };
    var curvePts = []; pts.forEach(function (p) { if (p.P <= Pmx) curvePts.push([X(p.M), Y(Math.max(Pmn, p.P))]); }); curvePts.push([X(0), Y(Pmx)]);
    var Pu = TH.Pu, Mc = TH.Mc, Mr = TH.MrPu;
    /* tiết diện thân */
    var sx0 = -7.4, sx1 = -1.6, sy0 = 1.6, sy1 = 3.4;
    var sec = S.polygon([[sx0, sy0], [sx1, sy0], [sx1, sy1], [sx0, sy1]], { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var bars = [], nl = 30, nbb = 6;
    for (var i = 0; i < nl; i++) { var xx = sx0 + 0.18 + i * (sx1 - sx0 - 0.36) / (nl - 1); bars.push(S.point([xx, sy0 + 0.18], { color: K.yellow, r: 3 })); bars.push(S.point([xx, sy1 - 0.18], { color: K.yellow, r: 3 })); }
    for (var j = 1; j < nbb - 1; j++) { var yy = sy0 + 0.18 + j * (sy1 - sy0 - 0.36) / (nbb - 1); bars.push(S.point([sx0 + 0.18, yy], { color: K.yellow, r: 3 })); bars.push(S.point([sx1 - 0.18, yy], { color: K.yellow, r: 3 })); }
    var secLb = S.text([sx0, sy1 + 0.35], 'thân trụ 7,0 × 1,4 m, ø32 a125', { color: K.muted, size: 0.75, anchor: 'left' });
    var axX = S.arrow([X0, Y(0) + 0.0 - (Y(0) - Y0)], [X1 + 0.2, Y0], { color: K.muted, width: 2 });
    var axY = S.arrow([X0, Y0], [X0, Y1 + 0.4], { color: K.muted, width: 2 });
    var axXl = S.tex([X1 - 0.3, Y0 - 0.4], '\\varphi M_n', { color: K.muted, size: 0.8 }), axYl = S.tex([X0 + 0.45, Y1 + 0.3], '\\varphi P_n', { color: K.muted, size: 0.8 });
    var zero = S.segment([X0, Y(0)], [X1, Y(0)], { color: K.grey, width: 1.5, dash: 6 });
    var curve = S.path(curvePts, { color: K.teal, width: 4, fill: K.teal, fillOpacity: 0.12 });
    var inside = S.tex([4.0, Y(Pmx * 0.55)], '\\text{an toàn}', { color: K.teal, size: 0.8 });
    var pm = S.point([X(Mc), Y(Pu)], { color: K.yellow, r: 7, label: '(M_c,\\,P_u)', labelDir: [0.0, 0.7] });
    var pr = S.point([X(Mr), Y(Pu)], { color: K.pink, r: 6, label: '\\varphi M_n', labelDir: [0.0, 0.7] });
    var link = S.segment([X(Mc), Y(Pu)], [X(Mr), Y(Pu)], { color: K.yellow, width: 3 });
    var pmax = S.text([X0 + 0.2, Y(Pmx) - 0.3], 'trục $P$ cắt bớt, phóng to vùng nhỏ', { color: K.muted, size: 0.7, anchor: 'left' });
    var tens = S.text([X0 + 0.2, Y(Pmn) + 0.35], 'vùng kéo', { color: K.muted, size: 0.7, anchor: 'left' });
    var px = -7.8;
    var r1t = S.tex([px, 0.6], '\\rho = ' + f2(TH.rho * 100) + '\\%\\ \\ge 1{,}0\\%', { color: K.yellow, size: 0.85, anchor: 'left' });
    var d1 = S.tex([px, 0.6], '\\delta_s = \\dfrac{1}{1-P_u/(\\varphi_K P_e)} = ' + f3(TH.ds), { color: K.orange, size: 0.8, anchor: 'left' });
    var d2 = S.tex([px, -0.7], 'M_c = \\delta_s M_u = ' + f3(TH.ds) + '\\cdot ' + f0(TH.Mu) + ' = ' + f0(Mc) + '\\ \\text{kN}{\\cdot}\\text{m}', { color: K.orange, size: 0.8, anchor: 'left' });
    var e1 = S.tex([px, -2.0], 'P_u = ' + f0(Pu) + '\\ \\text{kN}', { color: K.blue, size: 0.8, anchor: 'left' });
    var e2 = S.tex([px, -3.0], '\\dfrac{M_c}{\\varphi M_n} = \\dfrac{' + f0(Mc) + '}{' + f0(Mr) + '} = ' + f3(TH.ratio), { color: K.yellow, size: 0.95, anchor: 'left' });
    var ok = S.tex([px, -4.2], '\\le 1{,}0\\ \\Rightarrow\\ \\text{đạt}', { color: K.green, size: 1.0, anchor: 'left' });

    S.step('Thân trụ chịu <b>nén lớn</b> từ trọng lượng, cộng thêm <b>mô men</b> do gió, động đất, va chạm. Mặt cắt có chịu nổi cặp $(P, M)$ đó không?',
      [S.create(sec, { dur: 1 }), S.fadeIn(secLb, { delay: 0.6 }), S.lag(S.fadeIn(bars, { scale: 0.3 }), 0.01, 0.6)]);
    S.step('Trước hết kiểm tra hàm lượng cốt thép dọc: $\\rho = ' + f2(TH.rho * 100) + '\\%$, không nhỏ hơn giới hạn dưới $0{,}135f\'_c/f_y = 1{,}01\\%$.',
      [S.write(r1t), S.indicate(bars, { delay: 0.8, color: K.yellow })]);
    S.step('Biểu đồ tương tác vẽ trục ngang là sức kháng uốn $\\varphi M_n$, trục đứng là sức kháng nén $\\varphi P_n$.',
      [S.fadeOut(r1t, { dur: 0.4 }), S.create([axX, axY], { delay: 0.3 }), S.fadeIn([axXl, axYl, zero], { delay: 0.8 })]);
    S.step('Mỗi vị trí trục trung hòa cho một điểm. Nối lại được <b>đường biên sức kháng</b>: nằm trong là an toàn, nằm ngoài là phá hoại.',
      [S.create(curve, { dur: 2 }), S.fadeIn([inside, pmax, tens], { delay: 1.8 })]);
    S.step('Thân trụ cao ' + f1(G.H) + ' m, độ mảnh $KL_u/r = ' + f1(TH.sl) + '$ lớn hơn 22 nên phải <b>phóng đại mô men</b>: $\\delta_s = ' + f3(TH.ds) + '$.',
      [S.write(d1), S.write(d2, { delay: 1.2 })]);
    S.step('Đặt điểm $(M_c, P_u)$ lên biểu đồ với $P_u = ' + f0(Pu) + '$ kN. Điểm nằm <b>bên trong</b> đường biên.',
      [S.write(e1), S.create(pm, { delay: 0.5 }), S.create(pr, { delay: 1.0 }), S.create(link, { delay: 1.2 })]);
    S.step('Tỉ số $M_c/\\varphi M_n = ' + f3(TH.ratio) + '$ rất nhỏ so với 1: thân trụ theo phương dọc cầu đạt.',
      [S.write(e2), S.write(ok, { delay: 1.0 })]);
    S.step('<b>Tổng kết:</b> kiểm hàm lượng thép, phóng đại mô men nếu mảnh, rồi so cặp $(M_c, P_u)$ với biểu đồ P–M. Với hai phương dùng tổ hợp 100% + 30%.',
      [S.indicate(curve), S.indicate(pm, { delay: 0.4 }), S.indicate(ok, { delay: 0.6 })]);

  }
});
