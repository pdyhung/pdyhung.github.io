(function () {
  'use strict';
  /* Widget ch03_nen_dung_tam: cột chịu nén đúng tâm. Ba chế độ (chọn bằng cấu hình "mode", mỗi chế độ có bộ điều khiển riêng):
     "ngan": sức chịu nén của tiết diện ngắn: TCVN N0 = Rb·A + Rsc·As ; ACI Po = 0,85f'c(Ag − Ast) + fy·Ast, Pn,max = 0,80Po, φPn,max (đai thường)
     "tcvn": hệ số φ theo l0/h (TCVN, bảng: 6 → 0,92; 10 → 0,90; 15 → 0,83; 20 → 0,70) và φ·N0, so với φ·0,80·Po của ACI (cột ngắn)
     "aci" : cột tròn đai xoắn: ρs,min = 0,45(Ag/Ach − 1)f'c/fyt ; ρs = 4Asp/(Dch·s) ; φPn,max đai xoắn (0,75·0,85Po) so với đai thường (0,65·0,80Po)
     Cấu hình: {"mode":"ngan","b":400,"h":400,"k":3 (số thanh mỗi cạnh),"d":20,"B":"B25","thep":"CB400-V","fc":28,"fy":420,"l0":2.94,"N":2500,
                "D":500,"nc":8,"dc":22,"cov":40,"ds":10,"s":50,"fyt":420} */
  GeoWidget.register('ch03_nen_dung_tam', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { mode: cfg.mode || 'ngan', b: cfg.b || 400, h: cfg.h || 400, k: cfg.k || 3, d: cfg.d || 20, B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V',
      fc: cfg.fc || 28, fy: cfg.fy || 420, l0: cfg.l0 != null ? cfg.l0 : 2.94, N: cfg.N != null ? cfg.N : 2500,
      D: cfg.D || 500, nc: cfg.nc || 8, dc: cfg.dc || 22, cov: cfg.cov || 40, ds: cfg.ds || 10, s: cfg.s || 50, fyt: cfg.fyt || 420 };
    var st = JSON.parse(JSON.stringify(D0)), W = {}, mode = st.mode;
    function sl(k, o) { W[k] = ui.slider(Object.assign({ value: st[k], onInput: function (v) { st[k] = v; redraw(); } }, o)); }
    function se(k, o, num) { W[k] = ui.select(Object.assign({ value: String(st[k]), onChange: function (v) { st[k] = num ? +v : v; redraw(); } }, o)); }
    var dOpts = [14, 16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; });
    if (mode !== 'aci') {
      sl('b', { label: 'Cạnh b', min: 250, max: 800, step: 25, unit: 'mm' });
      sl('h', { label: 'Cạnh h (cạnh nhỏ khi tính l0/h)', min: 250, max: 800, step: 25, unit: 'mm' });
      sl('k', { label: 'Số thanh trên mỗi cạnh (kể cả góc)', min: 2, max: 6, step: 1 });
      se('d', { label: 'Đường kính cốt dọc', options: dOpts }, true);
      se('B', { label: 'TCVN: cấp bê tông', options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Rb = ' + F(L.TCVN_BT[k].Rb, 1) + ' MPa)']; }) });
      se('thep', { label: 'TCVN: cốt thép', options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k + ' (Rsc = ' + L.TCVN_THEP[k].Rsc + ' MPa)']; }) });
      sl('fc', { label: 'ACI: f\'c', min: 20, max: 50, step: 1, unit: 'MPa' });
      if (mode === 'tcvn') sl('l0', { label: 'Chiều dài tính toán l0', min: 0.5, max: 12, step: 0.05, decimals: 2, unit: 'm' });
      sl('N', { label: 'Lực nén tính toán N', min: 0, max: 8000, step: 10, unit: 'kN' });
    } else {
      sl('D', { label: 'Đường kính cột D', min: 300, max: 1200, step: 25, unit: 'mm' });
      sl('nc', { label: 'Số thanh cốt dọc', min: 6, max: 24, step: 1 });
      se('dc', { label: 'Đường kính cốt dọc', options: dOpts }, true);
      sl('fc', { label: 'f\'c', min: 20, max: 50, step: 1, unit: 'MPa' });
      sl('cov', { label: 'Lớp bảo vệ tới mặt ngoài đai xoắn', min: 25, max: 75, step: 5, unit: 'mm' });
      se('ds', { label: 'Đường kính thép đai xoắn', options: [8, 10, 12, 14, 16].map(function (x) { return [String(x), 'Φ' + x]; }) }, true);
      sl('s', { label: 'Bước xoắn s (tim đến tim)', min: 30, max: 120, step: 1, unit: 'mm' });
      sl('N', { label: 'Tải trọng hệ số Pu', min: 0, max: 15000, step: 10, unit: 'kN' });
    }
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var rows = mode === 'ngan' ? [['sec', 'Tiết diện, cốt thép'], ['t', 'TCVN: N₀ = Rb·A + Rsc·As (phần thép)'], ['a', 'ACI: Po ; Pn,max = 0,80Po ; φPn,max'], ['k', 'Hệ số sử dụng với N (TCVN, chưa kể φ uốn dọc) ; ACI']]
      : mode === 'tcvn' ? [['sec', 'Tiết diện, cốt thép'], ['l', 'l0/h ; λ = l0/i'], ['t', 'TCVN: φ ; φ·N₀'], ['k', 'Hệ số sử dụng N/(φN₀)'], ['a', 'ACI: φPn,max (cột ngắn, đai thường)']]
        : [['sec', 'Tiết diện, cốt thép'], ['r', 'ρs,min = 0,45(Ag/Ach − 1)f\'c/fyt ; ρs bố trí'], ['s', 'Bước xoắn lớn nhất ; khoảng hở'], ['p', 'φPn,max: đai xoắn ; đai thường'], ['k', 'Hệ số sử dụng Pu/(φPn,max)']];
    var out = ui.readout(rows);
    var g = {};
    function secRect() { return L.rect({ b: st.b, h: st.h, a: Math.max(40, 30 + st.d / 2 + 10), nb: st.k, nh: st.k, d: st.d }); }
    function solve() {
      if (mode !== 'aci') {
        g.sec = secRect(); g.mt = L.tcvnMat(st.B, st.thep); g.ma = L.aciMat(st.fc, st.fy, { tie: 'tied' });
        g.N0 = L.N0(g.sec, g.mt); g.Nc = g.mt.Rb * g.sec.Ag / 1000; g.Ns = g.mt.Rsc * g.sec.As / 1000;
        g.Po = L.N0(g.sec, g.ma); g.Pc = 0.85 * st.fc * (g.sec.Ag - g.sec.As) / 1000; g.Ps = st.fy * g.sec.As / 1000;
        g.Pmax = 0.8 * g.Po; g.phiP = 0.65 * g.Pmax;
        g.hmin = Math.min(st.b, st.h); g.l0h = st.l0 * 1000 / g.hmin; g.phi = L.tcvn.phi(g.l0h);
        g.lam = st.l0 * 1000 / (g.hmin / Math.sqrt(12));
      } else {
        var D = st.D, Dch = D - 2 * st.cov, a = st.cov + st.ds + st.dc / 2;
        g.sec = L.circle({ D: D, a: a, n: st.nc, d: st.dc });
        g.Dch = Dch; g.Ag = Math.PI * D * D / 4; g.Ach = Math.PI * Dch * Dch / 4;
        g.ma = L.aciMat(st.fc, st.fy, { tie: 'spiral' }); g.Po = L.N0(g.sec, g.ma);
        g.rmin = L.aci.rhoSpiral(g.Ag, g.Ach, st.fc, st.fyt); g.Asp = Math.PI * st.ds * st.ds / 4;
        g.rho = 4 * g.Asp / (Dch * st.s); g.smax = 4 * g.Asp / (Dch * g.rmin); g.clear = st.s - st.ds;
        g.pS = 0.75 * 0.85 * g.Po; g.pT = 0.65 * 0.80 * g.Po;
      }
    }
    var B = GeoWidget.board2d(ui, { bbox: [0, 10, 10, 0], axis: false, grid: false, keepAspect: false, ratio: mode === 'aci' ? 0.56 : 0.72, maxH: 500,
      hint: mode === 'ngan' ? 'Cột trái: TCVN (bê tông + thép) · Cột phải: ACI Po, rồi 0,80Po và φ·0,80Po · Nét đỏ: lực N'
        : mode === 'tcvn' ? 'Trục ngang: l0/h · Trục đứng: N (kN) · Xanh: φ·N₀ của TCVN · Cam đứt: φPn,max của ACI (cột ngắn) · Đỏ: lực N'
          : 'Trái: tiết diện, lõi trong đai xoắn (nét đứt) · Phải: hình chiếu đứng của đai xoắn với bước s',
      aria: 'Minh họa sức chịu nén đúng tâm của cột' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), bb, k, y1;
      if (mode === 'ngan') {
        var top = Math.max(g.N0, g.Po, st.N) * 1.18; bb = [-0.2, top, 6.4, -top * 0.08]; board.setBoundingBox(bb, false);
        var sy = nice(top);
        for (k = sy; k < top; k += sy) { Mh.line([0.5, k], [6.4, k], { color: C.border, width: 1 }); Mh.text([0.45, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
        Mh.line([0.5, 0], [6.4, 0], { color: C.muted, width: 1.5 });
        Mh.text([0.55, top * 0.99], ' N (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
        var bar = function (x0, x1, y0, y1v, fill, col, lab) { Mh.poly([[x0, y0], [x1, y0], [x1, y1v], [x0, y1v]], { fill: fill, color: col, width: 1.5 }); if (lab) Mh.text([(x0 + x1) / 2, (y0 + y1v) / 2], lab, { size: 11, color: col }); };
        bar(1.2, 2.6, 0, g.Nc, C.fillBlue, C.blue, 'Rb·A');
        bar(1.2, 2.6, g.Nc, g.N0, C.fillPurple, C.purple, 'Rsc·As');
        Mh.text([1.9, g.N0], 'N₀ = ' + F(g.N0, 0), { size: 12, color: C.blue, ay: 'bottom' });
        Mh.text([1.9, -top * 0.045], 'TCVN', { size: 12, color: C.blue });
        bar(3.6, 5.0, 0, g.Pc, C.fillOrange, C.orange, '0,85f\'c(Ag−Ast)');
        bar(3.6, 5.0, g.Pc, g.Po, C.fillPurple, C.purple, 'fy·Ast');
        Mh.text([4.3, g.Po], 'Po = ' + F(g.Po, 0), { size: 12, color: C.orange, ay: 'bottom' });
        Mh.line([3.4, g.Pmax], [5.2, g.Pmax], { color: C.orange, width: 2, dash: 2 }); Mh.text([5.25, g.Pmax], '0,80Po', { size: 11, color: C.orange, ax: 'left' });
        Mh.line([3.4, g.phiP], [5.2, g.phiP], { color: C.orange, width: 3 }); Mh.text([5.25, g.phiP], 'φPn,max', { size: 11, color: C.orange, ax: 'left' });
        Mh.text([4.3, -top * 0.045], 'ACI', { size: 12, color: C.orange });
        Mh.line([0.8, st.N], [6.0, st.N], { color: C.red, width: 2, dash: 1 }); Mh.text([0.85, st.N], 'N = ' + F(st.N, 0), { size: 11, color: C.red, ax: 'left', ay: 'bottom' });
      } else if (mode === 'tcvn') {
        y1 = Math.max(g.N0, g.phiP, st.N) * 1.15; bb = [-2.6, y1, 23.5, -y1 * 0.09]; board.setBoundingBox(bb, false);
        var sy2 = nice(y1);
        for (k = 0; k <= 22; k += 2) { Mh.line([k, 0], [k, y1], { color: C.border, width: 1 }); Mh.text([k, 0], String(k), { size: 11, color: C.muted, ay: 'top' }); }
        for (k = sy2; k < y1; k += sy2) { Mh.line([0, k], [23, k], { color: C.border, width: 1 }); Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
        Mh.line([0, 0], [23, 0], { color: C.muted, width: 1.5 }); Mh.line([0, 0], [0, y1], { color: C.muted, width: 1.5 });
        Mh.text([23, 0], 'l0/h ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
        Mh.text([0, y1 * 0.99], '  N (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
        var xs = [], ys = [];
        for (var i = 0; i <= 100; i++) { var x = 20 * i / 100; xs.push(x); ys.push(L.tcvn.phi(x) * g.N0); }
        Mh.line([0, g.N0], [20, g.N0], { color: C.blue, width: 1.2, dash: 2 }); Mh.text([20, g.N0], ' N₀', { size: 11, color: C.blue, ax: 'left' });
        board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
        Mh.line([20, 0], [20, y1 * 0.95], { color: C.muted, width: 1.2, dash: 2 }); Mh.text([20, y1 * 0.95], 'l0 = 20h', { size: 11, color: C.muted, ay: 'bottom' });
        Mh.line([0, g.phiP], [22, g.phiP], { color: C.orange, width: 2, dash: 2 }); Mh.text([22, g.phiP], 'ACI', { size: 11, color: C.orange, ax: 'right', ay: 'bottom' });
        Mh.line([0, st.N], [22, st.N], { color: C.red, width: 1.5, dash: 1 }); Mh.text([0.3, st.N], 'N', { size: 11, color: C.red, ax: 'left', ay: 'bottom' });
        var xc = Math.min(g.l0h, 22.5), yc = isFinite(g.phi) ? g.phi * g.N0 : 0;
        Mh.line([xc, 0], [xc, isFinite(g.phi) ? yc : y1 * 0.9], { color: isFinite(g.phi) ? C.purple : C.red, width: 1.5, dash: 2 });
        if (isFinite(g.phi)) Mh.dot([xc, yc], { color: st.N <= yc ? C.green : C.red, size: 6 });
      } else {
        var R = st.D / 2, gap = R * 0.5, ex0 = R + gap, ew = R * 1.2, H = R * 2;
        bb = [-R * 1.15, R * 1.25, ex0 + ew + R * 0.62, -R * 1.25];
        var cw = board.canvasWidth || 700, ch = board.canvasHeight || 400, ux = (bb[2] - bb[0]) / cw, uy = (bb[1] - bb[3]) / ch, uu = Math.max(ux, uy);
        var mx = (bb[0] + bb[2]) / 2, my = (bb[1] + bb[3]) / 2; bb = [mx - uu * cw / 2, my + uu * ch / 2, mx + uu * cw / 2, my - uu * ch / 2];
        board.setBoundingBox(bb, false);
        var circ = function (r, n) { var p = []; for (var i2 = 0; i2 < (n || 72); i2++) { var t = 2 * Math.PI * i2 / (n || 72); p.push([r * Math.cos(t), r * Math.sin(t)]); } return p; };
        Mh.poly(circ(R), { fill: C.bg, color: C.text, width: 2 });
        Mh.poly(circ(g.Dch / 2), { fill: C.fillBlue, color: C.blue, width: 1 });
        board.create('curve', [circ(g.Dch / 2 - st.ds / 2, 96).map(function (p) { return p[0]; }).concat([g.Dch / 2 - st.ds / 2]), circ(g.Dch / 2 - st.ds / 2, 96).map(function (p) { return p[1]; }).concat([0])], { strokeColor: C.orange, strokeWidth: Math.max(2, st.ds / 4), fixed: true, highlight: false });
        g.sec.bars.forEach(function (r) { board.create('circle', [[r.x, r.y], r.d / 2], { fixed: true, highlight: false, strokeColor: C.blue, fillColor: C.blue, fillOpacity: 0.85, strokeWidth: 1 }); });
        Mh.text([0, -R * 1.12], 'D = ' + st.D + ' mm ; Dch = ' + F(g.Dch, 0) + ' mm', { size: 12, color: C.muted });
        // hình chiếu đứng đai xoắn
        var xl = ex0, xr = ex0 + ew, yTop = R, yBot = -R, rr = (xr - xl) / 2, cxm = (xl + xr) / 2;
        Mh.line([xl, yBot], [xl, yTop], { color: C.text, width: 1.5 }); Mh.line([xr, yBot], [xr, yTop], { color: C.text, width: 1.5 });
        var px = [], py = [], s = st.s;
        for (var t2 = 0; t2 <= 1; t2 += 0.002) { var yy = yBot + (yTop - yBot) * t2, ph = 2 * Math.PI * (yy - yBot) / s; px.push(cxm + (rr - 6) * Math.cos(ph)); py.push(yy + 0 * ph); }
        board.create('curve', [px, py], { strokeColor: C.orange, strokeWidth: Math.max(1.5, st.ds / 5), fixed: true, highlight: false });
        var yy0 = yBot + s * Math.ceil(R / s);
        Mh.dim([xr + 4, yy0 - s / 2], [xr + 4, yy0 + s / 2], 's = ' + st.s, [R * 0.12, 0], { size: 11, tx: R * 0.12, ty: 0 });
        Mh.text([cxm, -R * 1.12], 'đai xoắn Φ' + st.ds, { size: 12, color: C.orange });
      }
    }
    function redraw() {
      solve();
      var s = g.sec;
      if (mode !== 'aci') {
        out('sec', s.b + '×' + s.h + ' mm ; ' + L.barsText(s) + ' (As = ' + F(s.As, 0) + ' mm², μ = ' + F(s.mu * 100, 2) + '%) ; ' + st.B + ', ' + st.thep + ' ; f\'c = ' + st.fc + ' MPa, fy = ' + st.fy + ' MPa');
        out('a', mode === 'ngan' ? F(g.Po, 0) + ' kN ; ' + F(g.Pmax, 0) + ' kN ; ' + F(g.phiP, 0) + ' kN' : F(g.phiP, 0) + ' kN (f\'c = ' + st.fc + ' MPa; độ mảnh xét riêng bằng phóng đại mômen)');
        if (mode === 'ngan') {
          out('t', F(g.N0, 0) + ' kN (thép chiếm ' + F(g.Ns / g.N0 * 100, 1) + '%)');
          out('k', 'N/N₀ = ' + F(st.N / g.N0, 3) + ' ; Pu/(φPn,max) = ' + F(st.N / g.phiP, 3) + (st.N <= g.phiP ? ' ✓' : ' ✗'));
        } else {
          out('l', F(g.l0h, 2) + ' ; ' + F(g.lam, 1) + (g.lam <= 14 ? ' (≤ 14: bỏ qua uốn dọc nếu tính lệch tâm)' : ''));
          if (isFinite(g.phi)) { out('t', F(g.phi, 3) + ' ; ' + F(g.phi * g.N0, 0) + ' kN'); out('k', F(st.N / (g.phi * g.N0), 3) + (st.N <= g.phi * g.N0 ? ' ✓ đạt' : ' ✗ không đạt')); }
          else { out('t', 'l0 > 20h: ngoài phạm vi bảng φ'); out('k', 'Tính như nén lệch tâm với ea và η (Chương 4, 5)'); }
        }
      } else {
        out('sec', 'D = ' + st.D + ' mm ; ' + L.barsText(s) + ' (Ast = ' + F(s.As, 0) + ' mm², ρg = ' + F(s.As / g.Ag * 100, 2) + '%) ; f\'c = ' + st.fc + ' MPa, fy = fyt = 420 MPa');
        out('r', F(g.rmin, 4) + ' ; ' + F(g.rho, 4) + (g.rho >= g.rmin ? ' ✓' : ' ✗ thiếu'));
        out('s', 's ≤ ' + F(g.smax, 1) + ' mm ; khoảng hở s − dđai = ' + F(g.clear, 0) + ' mm' + (g.clear >= 25 && g.clear <= 75 ? ' (trong 25–75 mm ✓)' : ' (ngoài 25–75 mm ✗)'));
        out('p', F(g.pS, 0) + ' kN ; ' + F(g.pT, 0) + ' kN (đai xoắn lợi ' + F((g.pS / g.pT - 1) * 100, 1) + '%)');
        out('k', F(st.N / g.pS, 3) + (st.N <= g.pS ? ' ✓' : ' ✗'));
      }
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return g; };
    redraw();
  });
})();
