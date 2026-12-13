/* Hoạt hình ch09: ch09_xa_mu — số liệu tính trong cảnh từ cầu ví dụ của chương */
GeoAnim.register('ch09_xa_mu', {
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

    var k = 1.1, yc0 = 0.4, yc1 = 1.5, hs = 3.5 * k;
    var sx = [-4.4, -2.2, 0, 2.2, 4.4];
    var stem = S.polygon([[-hs, -3.1], [hs, -3.1], [hs, yc0], [-hs, yc0]], { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var cap = S.polygon([[-5 * k, yc0], [5 * k, yc0], [5 * k, yc1], [-5 * k, yc1]], { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var arrows = sx.map(function (x) { return S.arrow([x * k, 3.3], [x * k, yc1 + 0.1], { color: K.blue, width: 3.5 }); });
    var cant = [[-1, -1], [1, 1]].map(function (s) {
      var xa = s[1] * hs, xb = s[1] * 5 * k;
      return S.polygon([[xa, yc0], [xb, yc0], [xb, yc1], [xa, yc1]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    });
    var face = [-1, 1].map(function (s) { return S.segment([s * hs, yc0 - 0.3], [s * hs, yc1 + 0.3], { color: K.red, width: 2.5, dash: 6 }); });
    var dim = S.segment([hs, -0.1], [4.4 * k, -0.1], { color: K.yellow, width: 2 });
    var dimLb = S.tex([(hs + 4.4 * k) / 2, -0.55], 'l_v = ' + f1(XM.lv) + '\\ \\text{m}', { color: K.yellow, size: 0.8 });
    var pu = S.tex([0, 4.45], 'P_u = 1{,}25\\cdot ' + f0(E.Rdc1) + ' + 1{,}5\\cdot ' + f0(E.Rdw1) + ' + 1{,}75\\cdot ' + f0(E.Rll5) + ' = ' + f0(E.Pb) + '\\ \\text{kN}', { color: K.blue, size: 0.85 });
    var mu = S.tex([0, -3.7], 'M_u = P_u\\,l_v + 1{,}25\\,w\\dfrac{l_c^2}{2} = ' + f0(XM.Mu) + '\\ \\text{kN}{\\cdot}\\text{m}', { color: K.yellow, size: 0.9 });
    var vu = S.tex([0, -4.4], 'V_u = P_u + 1{,}25\\,w\\,l_c = ' + f0(XM.Vu) + '\\ \\text{kN}', { color: K.yellow, size: 0.9 });
    var as1 = S.tex([0, -3.7], 'A_s = ' + f0(XM.As) + '\\ \\text{mm}^2 \\Rightarrow ' + XM.nb + '\\,\\varnothing 32', { color: K.green, size: 0.95 });
    var sc1 = S.tex([0, -3.7], 'V_u = ' + f0(XM.Vu) + ' \\ \\text{kN}\\ ' + (XM.Vu <= XM.phiVc ? '\\le' : '>') + '\\ \\varphi V_c = ' + f0(XM.phiVc) + '\\ \\text{kN}', { color: K.yellow, size: 0.95 });
    var sc2 = S.tex([0, -4.4], 'l_v/d = ' + f2(XM.adr) + ' < 2', { color: K.muted, size: 0.85 });
    /* tiết diện xà mũ */
    var rx0 = -7.6, rx1 = -5.5, ry0 = -4.2, ry1 = -2.1;
    var sec = S.polygon([[rx0, ry0], [rx1, ry0], [rx1, ry1], [rx0, ry1]], { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.15 });
    var nb = XM.nb, perRow = Math.min(nb, 5), bars = [];
    for (var i = 0; i < nb; i++) {
      var row = Math.floor(i / perRow), cnt = Math.min(perRow, nb - row * perRow), col = i - row * perRow;
      var xx = cnt === 1 ? (rx0 + rx1) / 2 : rx0 + 0.25 + col * (rx1 - rx0 - 0.5) / (cnt - 1);
      bars.push(S.point([xx, ry1 - 0.25 - row * 0.28], { color: K.green, r: 5 }));
    }
    var secLb = S.text([rx0, ry1 + 0.3], 'mặt cắt mép thân', { color: K.muted, size: 0.7, anchor: 'left' });

    S.step('Xà mũ trụ thân đặc nhận phản lực của <b>năm gối</b> rồi truyền xuống thân trụ ở giữa. Hai đầu xà mũ nhô ra khỏi thân.',
      [S.create([stem, cap], { dur: 1 }), S.lag(S.fadeIn(arrows, { shift: [0, 0.6] }), 0.15, 0.8)]);
    S.step('Mỗi gối có phản lực tính toán Cường độ I: $P_u = 1{,}25R_{DC}+1{,}5R_{DW}+1{,}75R_{LL+IM}$.',
      [S.write(pu)]);
    S.step('Ba gối trên thân trụ truyền thẳng xuống thân, gần như không gây uốn. Chỉ <b>hai gối ngoài</b> nằm ngoài mép thân mới làm xà mũ uốn.',
      [S.set([arrows[1], arrows[2], arrows[3]], { color: K.grey, opacity: 0.6 }), S.indicate([arrows[0], arrows[4]], { delay: 0.3 }), S.create(face, { delay: 0.3 })]);
    S.step('Mỗi đầu xà mũ làm việc như một <b>dầm công xon ngàm tại mép thân</b>, dài $l_c = ' + f1(XM.lc) + '$ m; gối ngoài cách mép $l_v = ' + f1(XM.lv) + '$ m.',
      [S.create(cant, { delay: 0.2 }), S.create(dim, { delay: 0.6 }), S.fadeIn(dimLb, { delay: 0.8 })]);
    S.step('Mô men và lực cắt tại mép thân: $M_u = P_u l_v + 1{,}25\\,w\\,l_c^2/2$ và $V_u = P_u + 1{,}25\\,w\\,l_c$ với $w = ' + f0(XM.w) + '$ kN/m là trọng lượng xà mũ.',
      [S.write(mu), S.write(vu, { delay: 1.2 })]);
    S.step('Từ $M_u$ tính cốt thép chịu kéo ở mặt trên: $A_s = ' + f0(XM.As) + '$ mm², chọn <b>' + XM.nb + ' thanh ø32</b>.',
      [S.fadeOut([mu, vu], { dur: 0.4 }), S.create(sec, { delay: 0.4 }), S.fadeIn(secLb, { delay: 0.6 }), S.fadeIn(bars, { delay: 0.8 }), S.write(as1, { delay: 0.8 })]);
    S.step('Kiểm toán cắt: so $V_u$ với sức kháng cắt của bê tông $\\varphi V_c = ' + f0(XM.phiVc) + '$ kN. Vì $l_v/d$ nhỏ (dưới 2), xà mũ làm việc gần như <b>dầm cao</b>, cần xét thêm mô hình thanh chống – giằng.',
      [S.fadeOut(as1, { dur: 0.4 }), S.write(sc1, { delay: 0.4 }), S.write(sc2, { delay: 1.2 }), S.indicate(cant, { delay: 1.4 })]);
    S.step('<b>Tổng kết:</b> chỉ gối ngoài mép thân gây uốn; tính $M_u$, $V_u$ như công xon ngàm tại mép thân, rồi kiểm toán uốn và cắt.',
      [S.indicate([arrows[0], arrows[4]]), S.indicate(face, { delay: 0.3 })]);

  }
});
