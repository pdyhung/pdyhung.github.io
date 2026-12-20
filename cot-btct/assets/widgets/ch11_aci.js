(function () {
  'use strict';
  /* Widget ch11_aci: quy trình thiết kế cột chữ nhật khung có giằng theo ACI 318-19 cho một tổ hợp (Pu, M1, M2):
     độ mảnh k·lu/r so với 34 + 12(M1/M2) ≤ 40 (M1/M2 âm khi cong một chiều); nếu mảnh: (EI)eff = 0,4EcIg/(1 + βdns), Pc, Cm, δ,
     M2,min = Pu(15 + 0,03h), Mc = δ·M2; kiểm tra bằng biểu đồ φPn–φMn với cốt thép đều theo chu vi; ρg trong 1–8%.
     Cấu hình: {"b":400,"h":600,"fc":28,"fy":420,"lu":3.9,"k":1,"Pu":2960,"M2":322,"r12":0.5,"bd":0.6,"nb":3,"nh":4,"d":22,"cov":40} */
  GeoWidget.register('ch11_aci', function (ui, el) {
    var L = window.CotLib, F = L.fmt, cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 400, h: cfg.h || 600, fc: cfg.fc || 28, fy: cfg.fy || 420, lu: cfg.lu || 3.9, k: cfg.k || 1, Pu: cfg.Pu != null ? cfg.Pu : 2960,
      M2: cfg.M2 != null ? cfg.M2 : 322, r12: cfg.r12 != null ? cfg.r12 : 0.5, bd: cfg.bd != null ? cfg.bd : 0.6, nb: cfg.nb || 3, nh: cfg.nh || 4, d: cfg.d || 22, cov: cfg.cov || 40 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.b = ui.slider({ label: 'Cạnh b', min: 200, max: 1000, step: 25, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h (phương uốn)', min: 200, max: 1200, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.fc = ui.slider({ label: 'f\'c', min: 20, max: 60, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    W.lu = ui.slider({ label: 'Chiều dài thông thuỷ lu', min: 2, max: 10, step: 0.1, decimals: 1, value: st.lu, unit: 'm', onInput: function (v) { st.lu = v; redraw(); } });
    W.k = ui.slider({ label: 'Hệ số chiều dài tính toán k (khung giằng ≤ 1)', min: 0.5, max: 1, step: 0.05, decimals: 2, value: st.k, onInput: function (v) { st.k = v; redraw(); } });
    W.Pu = ui.slider({ label: 'Pu', min: 0, max: 10000, step: 10, value: st.Pu, unit: 'kN', onInput: function (v) { st.Pu = v; redraw(); } });
    W.M2 = ui.slider({ label: 'M2 (mômen đầu lớn hơn)', min: 0, max: 1500, step: 1, value: st.M2, unit: 'kN·m', onInput: function (v) { st.M2 = v; redraw(); } });
    W.r12 = ui.slider({ label: 'M1/M2 (âm: cong một chiều)', min: -1, max: 1, step: 0.05, decimals: 2, value: st.r12, onInput: function (v) { st.r12 = v; redraw(); } });
    W.bd = ui.slider({ label: 'βdns', min: 0, max: 1, step: 0.05, decimals: 2, value: st.bd, onInput: function (v) { st.bd = v; redraw(); } });
    W.nb = ui.slider({ label: 'Số thanh trên cạnh b', min: 2, max: 8, step: 1, value: st.nb, onInput: function (v) { st.nb = v; redraw(); } });
    W.nh = ui.slider({ label: 'Số thanh trên cạnh h', min: 2, max: 10, step: 1, value: st.nh, onInput: function (v) { st.nh = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.d), options: [16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['s1', '① k·lu/r ; giới hạn 34 + 12(M1/M2) ≤ 40'], ['s2', '② Pc ; Cm ; δ'], ['s3', '③ M2,min ; Mc'], ['s4', '④ Cốt dọc ; ρg (1–8%)'],
      ['s5', '⑤ φPn,max ; φMn tại Pu'], ['s6', '⑥ Hệ số sử dụng']]);
    var g = {};
    function solve() {
      var b = st.b, h = st.h, m = L.aciMat(st.fc, st.fy), a = st.cov + 10 + st.d / 2;
      g.m = m; g.r = 0.3 * h; g.sl = st.k * st.lu * 1000 / g.r; g.lim = L.aci.slenderLimit(false, st.r12);
      g.slender = g.sl > g.lim;
      g.M2min = L.aci.M2min(st.Pu, h);
      if (g.slender) {
        var EI = L.aci.EIeff({ Ec: m.Ec, Ig: b * h * h * h / 12, bdns: st.bd });
        g.Pc = L.aci.Pc(EI, st.k, st.lu); g.Cm = L.aci.Cm(st.r12); g.delta = L.aci.delta(g.Cm, st.Pu, g.Pc);
        g.Mc = g.delta * Math.max(st.M2, g.M2min);
      } else { g.Pc = NaN; g.Cm = NaN; g.delta = 1; g.Mc = st.M2; }
      g.sec = L.rect({ b: b, h: h, a: a, nb: st.nb, nh: st.nh, d: st.d });
      g.rho = g.sec.As / (b * h);
      g.Pmax = 0.65 * L.PnMax(g.sec, m);
      g.phiMn = L.Mcap(g.sec, m, st.Pu, 90, { design: true });
      g.k = isFinite(g.Mc) ? L.check(g.sec, m, st.Pu, g.Mc, 0, { nTh: 4 }).k : Infinity;
      g.kN = st.Pu / g.Pmax;
      g.curve = L.curve(g.sec, m, 90, { design: true }); g.curveN = L.curve(g.sec, m, 90);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-50, 6000, 800, -500], axis: false, grid: false, keepAspect: false, ratio: 0.8, maxH: 520,
      hint: 'Cam đậm: φPn – φMn · Cam nét đứt: Pn – Mn · Điểm: (Mc ; Pu), xanh lá đạt, đỏ không đạt', aria: 'Biểu đồ tương tác thiết kế ACI với điểm nội lực đã phóng đại' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), Mm = Math.max(10, isFinite(g.Mc) ? g.Mc : 0), Nh = Math.max(10, st.Pu), Nl = 0;
      g.curveN.forEach(function (p) { Mm = Math.max(Mm, p.M); Nh = Math.max(Nh, p.N); Nl = Math.min(Nl, p.N); });
      var dN = Nh - Nl, bb = [-Mm * 0.14, Nh + dN * 0.12, Mm * 1.25, Nl - dN * 0.1];
      board.setBoundingBox(bb, false);
      var sx = nice(bb[2] - bb[0]), sy = nice(bb[1] - bb[3]), k;
      for (k = Math.ceil(bb[0] / sx) * sx; k <= bb[2]; k += sx) { Mh.line([k, bb[3]], [k, bb[1]], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([k, 0], F(k, 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (k = Math.ceil(bb[3] / sy) * sy; k <= bb[1]; k += sy) { Mh.line([bb[0], k], [bb[2], k], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([bb[0], 0], [bb[2], 0], { color: C.muted, width: 1.5 }); Mh.line([0, bb[3]], [0, bb[1]], { color: C.muted, width: 1.5 });
      Mh.text([bb[2], 0], 'M (kN·m) ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0, bb[1] - (bb[1] - bb[3]) * 0.01], '\u00a0\u00a0P (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
      board.create('curve', [g.curveN.map(function (p) { return p.M; }), g.curveN.map(function (p) { return p.N; })], { strokeColor: C.orange, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('polygon', g.curve.map(function (p) { return [p.M, p.N]; }), { fixed: true, highlight: false, fillColor: C.fillOrange, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('curve', [g.curve.map(function (p) { return p.M; }), g.curve.map(function (p) { return p.N; })], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      if (isFinite(g.Mc)) {
        var ok = g.k <= 1;
        if (g.slender && g.Mc > st.M2 + 1) { Mh.dot([st.M2, st.Pu], { color: C.muted, size: 4 }); Mh.force([st.M2, st.Pu], [g.Mc, st.Pu], '', { color: C.purple, width: 2 }); }
        Mh.dot([g.Mc, st.Pu], { color: ok ? C.green : C.red, size: 6 });
        Mh.text([g.Mc, st.Pu], '\u00a0\u00a0(Mc ; Pu)', { size: 12, color: ok ? C.green : C.red, ax: 'left', ay: 'bottom' });
      }
      Mh.text([Mm * 0.6, Nh + dN * 0.05], st.b + '×' + st.h + ' ; ' + L.barsText(g.sec), { size: 12, ax: 'left' });
    }
    function redraw() {
      solve();
      out('s1', F(g.sl, 1) + ' ; ' + F(g.lim, 1) + (g.slender ? ' → cột mảnh, phóng đại mômen' : ' → bỏ qua hiệu ứng bậc hai'));
      out('s2', g.slender ? F(g.Pc, 0) + ' kN ; ' + F(g.Cm, 2) + ' ; ' + (isFinite(g.delta) ? F(g.delta, 3) : 'Pu ≥ 0,75Pc: tăng tiết diện') : '— (không cần)');
      out('s3', (g.slender ? F(g.M2min, 1) + ' kN·m' : '— (chỉ dùng khi cột mảnh)') + ' ; ' + F(g.Mc, 1) + ' kN·m');
      out('s4', L.barsText(g.sec) + ' ; ' + F(g.rho * 100, 2) + '%' + (g.rho >= 0.01 && g.rho <= 0.08 ? ' ✓' : ' ✗'));
      out('s5', F(g.Pmax, 0) + ' kN ; ' + (g.phiMn == null ? 'Pu ngoài miền' : F(g.phiMn, 1) + ' kN·m'));
      out('s6', 'Pu/φPn,max = ' + F(g.kN, 3) + ' ; k = ' + F(g.k, 3) + (g.k <= 1 ? ' ✓' : ' ✗'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { sl: g.sl, lim: g.lim, Pc: g.Pc, Cm: g.Cm, delta: g.delta, Mc: g.Mc, rho: g.rho, Pmax: g.Pmax, k: g.k }; };
    redraw();
  });
})();
