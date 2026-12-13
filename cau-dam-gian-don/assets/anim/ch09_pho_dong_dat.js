/* Hoạt hình ch09: ch09_pho_dong_dat — số liệu tính trong cảnh từ cầu ví dụ của chương */
GeoAnim.register('ch09_pho_dong_dat', {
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

    var A = 0.12, S0 = 1.2, gx = -5, gy = -3.5, hh = 4.3;
    var dv = S.value(0);
    var stemPts = function () { var v = dv.s.v, o = []; for (var i = 0; i <= 8; i++) { var t = i / 8; o.push([gx + v * t * t, gy + hh * t]); } return o; };
    var ground = S.segment([-8, gy], [-2, gy], { color: K.grey, width: 3 });
    var hatch = S.polygon([[-8, gy], [-2, gy], [-2, gy - 0.5], [-8, gy - 0.5]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 0 });
    var stem = S.polyline(stemPts, { color: K.green, width: 9 });
    var mass = S.polygon(function () { var x = gx + dv.s.v, y = gy + hh; return [[x - 1.1, y], [x + 1.1, y], [x + 1.1, y + 0.8], [x - 1.1, y + 0.8]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var wLb = S.tex(function () { return [gx + dv.s.v, gy + hh + 0.4]; }, 'W', { color: K.blue, size: 0.9 });
    var shake = S.arrow([-7.6, gy - 0.9], [-6.4, gy - 0.9], { color: K.red, width: 3 });
    var shakeLb = S.text([-6.2, gy - 0.9], 'nền rung', { color: K.red, size: 0.75, anchor: 'left' });
    var tW = S.tex([-7.7, 4.6], 'W = ' + f0(E.Weq) + '\\ \\text{kN}', { color: K.blue, size: 0.8, anchor: 'left' });
    var px = 0.3;
    var t1 = S.tex([px, 4.4], 'T = 2\\pi\\sqrt{\\dfrac{W}{g\\,k}}', { color: K.orange, size: 0.95, anchor: 'left' });
    var t2 = S.tex([px + 3.6, 4.4], 'k = \\dfrac{3E_cI}{L_u^3} = ' + f0(E.kl) + '\\ \\text{kN/m}', { color: K.muted, size: 0.8, anchor: 'left' });
    var t3 = S.tex([px, 3.2], 'T_l = ' + f3(E.Tl) + '\\ \\text{s},\\quad T_t = ' + f3(E.Tt) + '\\ \\text{s}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var c1 = S.tex([px, 4.4], 'C_{sm} = \\dfrac{1{,}2\\,A\\,S}{T^{2/3}} \\le 2{,}5A', { color: K.orange, size: 0.95, anchor: 'left' });
    var c2 = S.tex([px, 3.2], 'A = 0{,}12,\\ S = 1{,}2 \\Rightarrow 2{,}5A = ' + f3(2.5 * A), { color: K.muted, size: 0.85, anchor: 'left' });
    var X0 = 1.0, Xs = 2.0, Y0 = -3.2, Ys = 13;
    var X = function (T) { return X0 + Xs * T; }, Y = function (c) { return Y0 + Ys * c; };
    var axX = S.arrow([X0 - 0.1, Y0], [7.6, Y0], { color: K.muted, width: 2 }), axY = S.arrow([X0, Y0 - 0.1], [X0, 2.0], { color: K.muted, width: 2 });
    var axXl = S.tex([7.4, Y0 - 0.45], 'T\\ (\\text{s})', { color: K.muted, size: 0.75 }), axYl = S.tex([X0 + 0.7, 2.0], 'C_{sm}', { color: K.muted, size: 0.75 });
    var cap = S.segment([X0, Y(2.5 * A)], [7.0, Y(2.5 * A)], { color: K.grey, width: 1.5, dash: 6 });
    var curve = S.graph(function (x) { return Y(cmsF(A, S0, Math.max((x - X0) / Xs, 1e-6), 'II')); }, X0 + 0.01, 7.0, { color: K.teal, width: 4 });
    var pl = S.point([X(E.Tl), Y(E.Cl)], { color: K.yellow, r: 6, label: 'T_l', labelDir: [0.4, 0.5] });
    var pt = S.point([X(E.Tt), Y(E.Ct)], { color: K.pink, r: 6, label: 'T_t', labelDir: [-0.4, 0.5] });
    var tCl = S.tex([3.6, 1.3], 'C_{sm} = ' + f3(E.Cl) + '\\ \\text{(dọc)}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var f1t = S.tex([px, 4.4], 'F = \\dfrac{C_{sm}\\,W}{R}', { color: K.orange, size: 0.95, anchor: 'left' });
    var f2t = S.tex([px, 3.2], 'F_{ss} = \\dfrac{' + f3(E.Cl) + '\\cdot ' + f0(E.Wss) + '}{3} = ' + f0(E.Fss_l) + '\\ \\text{kN}', { color: K.blue, size: 0.85, anchor: 'left' });
    var f3t = S.tex([px, 2.2], 'M = \\sum F_i z_i = ' + f0(E.Ml) + '\\ \\text{kN}{\\cdot}\\text{m}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var aF = S.arrow([gx + 1.4, gy + hh + 0.4], [gx + 2.8, gy + hh + 0.4], { color: K.orange, width: 4 });
    var chartAll = [axX, axY, axXl, axYl, cap, curve, pl, pt, tCl];

    S.step('Khi nền rung, khối lượng $W$ ở đỉnh trụ bị lắc ngang như <b>quả lắc</b>. Trụ càng mềm thì lắc càng chậm.',
      [S.create([ground, hatch, stem], { dur: 1 }), S.create(mass, { delay: 0.6 }), S.fadeIn([wLb, tW], { delay: 1.2 }), S.fadeIn([shake, shakeLb], { delay: 1.2 })]);
    S.step('Trụ dao động qua lại với chu kỳ $T = 2\\pi\\sqrt{W/(gk)}$, trong đó $k$ là độ cứng công xon của trụ.',
      [S.set(dv, { v: 0.7, dur: 0.5 }), S.set(dv, { v: -0.7, dur: 0.8, delay: 0.5 }), S.set(dv, { v: 0.5, dur: 0.8, delay: 1.3 }), S.set(dv, { v: -0.3, dur: 0.8, delay: 2.1 }), S.set(dv, { v: 0, dur: 0.6, delay: 2.9 }), S.write(t1), S.write(t2, { delay: 0.8 })]);
    S.step('Với cầu ví dụ: dọc cầu $T_l = ' + f3(E.Tl) + '$ s, ngang cầu (trụ cứng hơn nhiều) chỉ $T_t = ' + f3(E.Tt) + '$ s.',
      [S.write(t3)]);
    S.step('Phổ phản ứng cho biết gia tốc quán tính theo $T$: $C_{sm} = 1{,}2AS/T^{2/3}$, nhưng không vượt $2{,}5A$. Với $A = 0{,}12$, $S = 1{,}2$ (đất loại II).',
      [S.fadeOut([t1, t2, t3], { dur: 0.4 }), S.write(c1, { delay: 0.4 }), S.write(c2, { delay: 1.2 }), S.create([axX, axY], { delay: 0.4 }), S.fadeIn([axXl, axYl], { delay: 1.0 }), S.create(curve, { delay: 1.0, dur: 1.6 }), S.create(cap, { delay: 1.2 })]);
    S.step('Cả hai chu kỳ của trụ này đều nằm trên đoạn nằm ngang của phổ nên $C_{sm} = 2{,}5A = ' + f3(E.Cl) + '$.',
      [S.create([pl, pt]), S.fadeIn(tCl, { delay: 0.6 }), S.indicate(cap, { delay: 0.8 })]);
    S.step('Lực động đất thiết kế $F = C_{sm}W/R$, chia cho hệ số điều chỉnh $R$ (dọc cầu $R = 3$). Kết cấu nhịp cho $F_{ss} = ' + f0(E.Fss_l) + '$ kN.',
      [S.fadeOut([c1, c2], { dur: 0.4 }), S.write(f1t, { delay: 0.4 }), S.write(f2t, { delay: 1.2 }), S.fadeIn(aF, { delay: 1.2, shift: [-0.4, 0] })]);
    S.step('Cộng các lực của nhịp, xà mũ, thân với cánh tay đòn: mô men tại đỉnh bệ $M = ' + f0(E.Ml) + '$ kN·m (dọc cầu).',
      [S.write(f3t), S.indicate(aF, { delay: 0.8 })]);
    S.step('<b>Tổng kết:</b> chu kỳ $T$ của trụ, phổ $C_{sm}$, rồi $F = C_{sm}W/R$ và mô men tại đỉnh bệ để kiểm toán thân trụ.',
      [S.indicate(f3t), S.indicate(curve, { delay: 0.4 })]);

  }
});
