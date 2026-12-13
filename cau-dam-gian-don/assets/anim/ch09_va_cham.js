/* Hoạt hình ch09: ch09_va_cham — số liệu tính trong cảnh từ cầu ví dụ của chương */
GeoAnim.register('ch09_va_cham', {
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

    var by = -3.0, wy = -0.6, cx = -3.2, hw = 0.7, top = 2.4;
    var ground = S.polygon([[-8, by], [8, by], [8, by - 1.6], [-8, by - 1.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 2 });
    var water = S.polygon([[-8, by], [-0.5, by], [-0.5, wy], [-8, wy]], { color: K.teal, fill: K.teal, fillOpacity: 0.18, width: 0 });
    var wl = S.segment([-8, wy], [-0.5, wy], { color: K.teal, width: 2, dash: 8 });
    var pier = S.polygon([[cx - hw, by], [cx + hw, by], [cx + hw, top - 0.8], [cx + 1.1, top - 0.8], [cx + 1.1, top], [cx - 1.1, top], [cx - 1.1, top - 0.8], [cx - hw, top - 0.8]], { color: K.green, fill: K.green, fillOpacity: 0.22, width: 3 });
    var ship = S.polygon([[-8, -1.4], [-6.0, -1.4], [-5.2, -0.2], [-8, -0.2]], { color: K.red, fill: K.red, fillOpacity: 0.28, width: 3 });
    var cab = S.polygon([[-7.6, -0.2], [-6.6, -0.2], [-6.6, 0.6], [-7.6, 0.6]], { color: K.red, fill: K.red, fillOpacity: 0.2, width: 2 });
    var shipLb = S.text([-7.9, 1.3], 'tàu 500 DWT, 2 m/s', { color: K.red, size: 0.8, anchor: 'left' });
    var aPS = S.arrow([-5.4, -0.8], [cx - hw - 0.05, -0.8], { color: K.red, width: 4 });
    var barge = S.polygon([[-8, -1.1], [-5.3, -1.1], [-5.3, -0.2], [-8, -0.2]], { color: K.purple, fill: K.purple, fillOpacity: 0.28, width: 3 });
    var bargeLb = S.text([-7.9, 0.6], 'sà lan 1 500 Mg, 2 m/s', { color: K.purple, size: 0.8, anchor: 'left' });
    var aPB = S.arrow([-5.5, -0.65], [cx - hw - 0.05, -0.65], { color: K.purple, width: 4 });
    var truck = S.polygon([[-8, by], [-5.8, by], [-5.8, by + 1.3], [-6.5, by + 1.3], [-6.8, by + 1.9], [-8, by + 1.9]], { color: K.orange, fill: K.orange, fillOpacity: 0.28, width: 3 });
    var truckLb = S.text([-7.9, 0.0], 'xe tải lao khỏi đường', { color: K.orange, size: 0.8, anchor: 'left' });
    var hct = by + 0.6;
    var aCT = S.arrow([-5.0, hct], [cx - hw - 0.05, hct], { color: K.orange, width: 4 });
    var dim = S.segment([cx - hw - 0.35, by], [cx - hw - 0.35, hct], { color: K.yellow, width: 2 });
    var dimLb = S.text([cx - hw - 0.2, by + 1.2], '1,2 m', { color: K.yellow, size: 0.8, anchor: 'left' });
    var px = 0.2;
    var s1 = S.tex([px, 3.9], 'P_S = 1{,}2\\cdot 10^{5}\\,v\\sqrt{DWT}', { color: K.red, size: 0.95, anchor: 'left' });
    var s2 = S.tex([px, 2.8], '= 1{,}2\\cdot 10^{5}\\cdot 2{,}0\\cdot\\sqrt{500}', { color: K.muted, size: 0.85, anchor: 'left' });
    var s3 = S.tex([px, 1.7], 'P_S = ' + f0(E.PS) + '\\ \\text{kN}', { color: K.yellow, size: 1.2, anchor: 'left' });
    var q1 = S.tex([px, 3.9], 'KE = 500\\,C_H\\,W\\,V^2 = ' + f0(E.KE / 1000) + '\\ \\text{kJ}', { color: K.purple, size: 0.9, anchor: 'left' });
    var q2 = S.tex([px, 2.8], 'a_B = 3100\\left(\\sqrt{1+\\tfrac{KE}{5\\cdot 10^{6}}}-1\\right) = ' + f0(E.aB) + '\\ \\text{mm}', { color: K.muted, size: 0.85, anchor: 'left' });
    var q3 = S.tex([px, 1.7], 'P_B = 6\\cdot 10^{6}+1600\\,a_B = ' + f0(E.PB) + '\\ \\text{kN}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var c1 = S.tex([px, 3.9], 'CT = 1\\,800\\ \\text{kN}', { color: K.orange, size: 1.1, anchor: 'left' });
    var c2 = S.tex([px, 2.8], 'M = 1800\\cdot 1{,}2 = ' + f0(1800 * 1.2) + '\\ \\text{kN}{\\cdot}\\text{m}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var c3 = S.text([px, 1.8], 'khi trụ cách mép đường dưới 9 m và không có tường chắn', { color: K.muted, size: 0.75, anchor: 'left' });
    var scene = [ground, water, wl, pier, ship, cab, shipLb, aPS, barge, bargeLb, aPB, truck, truckLb, aCT, dim, dimLb];
    var vals = [['Gió (tổng)', E.Hwind, K.blue], ['Va xe', 1800, K.orange], ['Va tàu', E.PS, K.red], ['Va sà lan', E.PB, K.purple]];
    var bars = vals.map(function (v, i) {
      var yy = 3.2 - i * 1.7, len = 8.6 * v[1] / E.PB;
      return { lb: S.text([-7.7, yy], v[0], { color: v[2], size: 0.85, anchor: 'left' }),
        bar: S.polygon([[-4.3, yy - 0.4], [-4.3 + len, yy - 0.4], [-4.3 + len, yy + 0.4], [-4.3, yy + 0.4]], { color: v[2], fill: v[2], fillOpacity: 0.45, width: 2 }),
        v: S.tex([-4.3 + len + 0.2, yy], f0(v[1]) + '\\ \\text{kN}', { color: v[2], size: 0.8, anchor: 'left' }) };
    });
    var bAll = []; bars.forEach(function (o) { bAll.push(o.lb, o.bar, o.v); });
    var tEnd = S.tex([0, -3.9], 'P_S \\approx ' + f0(E.PS / E.Hwind) + '\\,H_{gió}', { color: K.yellow, size: 1.0 });

    S.step('Trụ nằm giữa sông, một con tàu mất lái lao tới. Tiêu chuẩn không tính từng vụ va mà quy về một <b>lực tĩnh tương đương</b> đặt vào trụ.',
      [S.create([ground, water, wl, pier], { dur: 1 }), S.fadeIn([ship, cab, shipLb], { delay: 0.6, shift: [-0.5, 0] })]);
    S.step('Tàu 500 DWT, vận tốc $v = 2$ m/s: $P_S = 1{,}2\\cdot 10^5\\, v\\sqrt{DWT}$ N. Tàu càng nặng, càng nhanh thì lực càng lớn.',
      [S.shift([ship, cab, shipLb], [1.2, 0], { dur: 1 }), S.fadeIn(aPS, { delay: 1, shift: [-0.4, 0] }), S.write(s1, { delay: 0.8 }), S.write(s2, { delay: 1.8 })]);
    S.step('Kết quả $P_S = ' + f0(E.PS) + '$ kN, đặt ở mực nước cao.',
      [S.write(s3), S.indicate(aPS, { delay: 0.6 })]);
    S.step('Với đoàn <b>sà lan</b> ta tính theo động năng: $KE = 500\\,C_H W V^2 = ' + f0(E.KE / 1000) + '$ kJ, từ đó suy ra độ hư hỏng mũi sà lan $a_B = ' + f0(E.aB) + '$ mm.',
      [S.fadeOut([ship, cab, shipLb, aPS, s1, s2, s3], { dur: 0.4 }), S.fadeIn([barge, bargeLb], { delay: 0.5 }), S.write(q1, { delay: 0.6 }), S.write(q2, { delay: 1.8 })]);
    S.step('Vì $a_B \\ge 100$ mm nên $P_B = 6{,}0\\cdot 10^6 + 1600\\,a_B = ' + f0(E.PB) + '$ kN.',
      [S.fadeIn(aPB, { shift: [-0.4, 0] }), S.write(q3, { delay: 0.5 }), S.indicate(aPB, { delay: 1.2 })]);
    S.step('Trụ gần đường bộ có thể bị <b>xe tải</b> va: lực $CT = 1\\,800$ kN đặt cao $1{,}2$ m so với mặt đường, theo mọi hướng.',
      [S.fadeOut([water, wl, barge, bargeLb, aPB, q1, q2, q3], { dur: 0.4 }), S.fadeIn([truck, truckLb], { delay: 0.5 }), S.fadeIn([aCT, dim, dimLb], { delay: 1.1 }), S.write(c1, { delay: 0.6 }), S.write(c2, { delay: 1.6 }), S.fadeIn(c3, { delay: 2.4 })]);
    S.step('So sánh với tổng lực gió ngang ' + f0(E.Hwind) + ' kN (Bài 2): lực va <b>lớn gấp chục lần</b>. Vì vậy trụ qua luồng tàu cần hệ phòng va.',
      [S.fadeOut(scene.concat([c1, c2, c3]), { dur: 0.5 }), S.lag(bAll.map(function (o) { return S.fadeIn(o, { shift: [-0.3, 0] }); }), 0.12, 0.6), S.write(tEnd, { delay: 1.8 })]);
    S.step('<b>Tổng kết:</b> va tàu, va sà lan, va xe đều quy về lực tĩnh; thuộc tổ hợp cực hạn, hệ số hoạt tải 0,5, không cộng với động đất.',
      [S.indicate(tEnd), S.indicate(bars[2].bar, { delay: 0.3 }), S.indicate(bars[3].bar, { delay: 0.6 })]);

  }
});
