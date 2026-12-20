(function () {
  'use strict';
  /* Widget ch11_tcvn: đi trọn các bước thiết kế cột chữ nhật cốt thép đối xứng theo TCVN 5574:2018 cho một cặp nội lực:
     ea, e0, l0 = ψ·H, λ, D – Ncr – η (với μ giả thiết), e, x1, lệch tâm lớn/bé, As = A's (L.tcvn.designSym), μmin, gợi ý thanh
     và kiểm tra lại bằng biểu đồ tương tác (tương thích biến dạng) với thép đã chọn (η tính lại theo thép thật).
     Cấu hình: {"b":400,"h":600,"a":50,"B":"B30","thep":"CB400-V","H":4.5,"psi":0.7,"N":2900,"M":420,"phiL":1.6,"mu":2} */
  GeoWidget.register('ch11_tcvn', function (ui, el) {
    var L = window.CotLib, F = L.fmt, cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 400, h: cfg.h || 600, a: cfg.a || 50, B: cfg.B || 'B30', thep: cfg.thep || 'CB400-V', H: cfg.H || 4.5, psi: cfg.psi || 0.7,
      N: cfg.N != null ? cfg.N : 2900, M: cfg.M != null ? cfg.M : 420, phiL: cfg.phiL || 1.6, mu: cfg.mu || 2 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.b = ui.slider({ label: 'Cạnh b', min: 200, max: 1000, step: 25, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h (phương uốn)', min: 200, max: 1200, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.B = ui.select({ label: 'Cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Rb = ' + F(L.TCVN_BT[k].Rb, 1) + ')']; }), onChange: function (v) { st.B = v; redraw(); } });
    W.thep = ui.select({ label: 'Cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k]; }), onChange: function (v) { st.thep = v; redraw(); } });
    W.H = ui.slider({ label: 'Chiều cao tầng H', min: 2.5, max: 8, step: 0.1, decimals: 1, value: st.H, unit: 'm', onInput: function (v) { st.H = v; redraw(); } });
    W.psi = ui.select({ label: 'Hệ số ψ (l0 = ψH)', value: String(st.psi), options: [['0.5', '0,5 (hai đầu ngàm)'], ['0.7', '0,7 (khung nhiều nhịp, thói quen thiết kế)'], ['1', '1,0'], ['2', '2,0 (công xôn)']], onChange: function (v) { st.psi = +v; redraw(); } });
    W.N = ui.slider({ label: 'Lực dọc N', min: 100, max: 10000, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    W.M = ui.slider({ label: 'Mômen M', min: 0, max: 1500, step: 5, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    W.phiL = ui.slider({ label: 'φL = 1 + M1L/M1', min: 1, max: 2, step: 0.05, decimals: 2, value: st.phiL, onInput: function (v) { st.phiL = v; redraw(); } });
    W.mu = ui.slider({ label: 'μt giả thiết để tính D', min: 0.5, max: 4, step: 0.1, decimals: 1, value: st.mu, unit: '%', onInput: function (v) { st.mu = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['s1', '① ea ; e0 = max(M/N; ea)'], ['s2', '② l0 ; λ = l0/i'], ['s3', '③ Ncr ; η'], ['s4', '④ e ; x1 ; ξR·h0 ; trường hợp'],
      ['s5', '⑤ As = A\'s cần ; μmin·b·h0'], ['s6', '⑥ Chọn mỗi phía ; μt'], ['s7', '⑦ Kiểm tra lại (η theo thép chọn): k']]);
    var g = {};
    var CH = []; [2, 3, 4, 5, 6].forEach(function (n) { [16, 18, 20, 22, 25, 28, 32].forEach(function (d) { CH.push([n, d, n * L.barArea(d)]); }); });
    CH.sort(function (p, q) { return p[2] - q[2]; });
    function solve() {
      var b = st.b, h = st.h, a = st.a, h0 = h - a, m = L.tcvnMat(st.B, st.thep);
      g.m = m; g.ea = L.tcvn.ea(st.H * 1000, h); g.e0 = L.tcvn.e0(st.M, st.N, g.ea, true);
      g.l0 = st.psi * st.H; g.lam = g.l0 * 1000 / (0.289 * h);
      var As1 = st.mu / 100 * b * h0 / 2, Is = 2 * As1 * Math.pow(h / 2 - a, 2);
      if (g.lam <= 14) { g.Ncr = Infinity; g.eta = 1; }
      else { g.Ncr = L.tcvn.Ncr({ sec: { h: h, b: b, Ix: b * h * h * h / 12, Isx: Is }, mat: m, l0: g.l0, e0: g.e0, phiL: st.phiL }).Ncr; g.eta = L.tcvn.eta(st.N, g.Ncr); }
      g.d = isFinite(g.eta) ? L.tcvn.designSym({ N: st.N, e0: g.e0, eta: g.eta, b: b, h: h, a: a, mat: m }) : null;
      g.lamW = g.l0 * 1000 / (0.289 * Math.min(b, h));
      g.Amin = L.tcvn.muMin(Math.max(g.lam, g.lamW)) / 100 * b * h0;
      var need = g.d ? Math.max(g.d.As, g.Amin) : Infinity, sp = function (n, d) { return n === 1 ? 0 : (b - 2 * a) / (n - 1) - d; };
      g.pick = null;
      for (var i = 0; i < CH.length; i++) if (CH[i][2] >= need && sp(CH[i][0], CH[i][1]) >= 50) { g.pick = CH[i]; break; }
      if (g.pick) {
        g.sec = L.rect({ b: b, h: h, a: a, top: [g.pick[0], g.pick[1]], bot: [g.pick[0], g.pick[1]] });
        g.eta2 = g.lam <= 14 ? 1 : L.tcvn.eta(st.N, L.tcvn.Ncr({ sec: g.sec, mat: m, l0: g.l0, e0: g.e0, phiL: st.phiL }).Ncr);
        g.Md = g.eta2 * g.e0 * st.N / 1000;
        g.k = isFinite(g.eta2) ? L.check(g.sec, m, st.N, g.Md, 0, { nTh: 4 }).k : Infinity;
        g.curve = L.curve(g.sec, m, 90);
      } else { g.sec = null; g.curve = null; }
    }
    var B = GeoWidget.board2d(ui, { bbox: [-50, 6000, 800, -500], axis: false, grid: false, keepAspect: false, ratio: 0.8, maxH: 520,
      hint: 'Đường xanh: biểu đồ tương tác TCVN của tiết diện với thép đã chọn · Điểm: (η·e0·N ; N)', aria: 'Biểu đồ tương tác kiểm tra thiết kế theo TCVN' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), Mm = Math.max(10, (g.Md || 0)), Nh = Math.max(10, st.N), Nl = 0;
      if (g.curve) g.curve.forEach(function (p) { Mm = Math.max(Mm, p.M); Nh = Math.max(Nh, p.N); Nl = Math.min(Nl, p.N); });
      var dN = Nh - Nl, bb = [-Mm * 0.14, Nh + dN * 0.12, Mm * 1.25, Nl - dN * 0.1];
      board.setBoundingBox(bb, false);
      var sx = nice(bb[2] - bb[0]), sy = nice(bb[1] - bb[3]), k;
      for (k = Math.ceil(bb[0] / sx) * sx; k <= bb[2]; k += sx) { Mh.line([k, bb[3]], [k, bb[1]], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([k, 0], F(k, 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (k = Math.ceil(bb[3] / sy) * sy; k <= bb[1]; k += sy) { Mh.line([bb[0], k], [bb[2], k], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([bb[0], 0], [bb[2], 0], { color: C.muted, width: 1.5 }); Mh.line([0, bb[3]], [0, bb[1]], { color: C.muted, width: 1.5 });
      Mh.text([bb[2], 0], 'M (kN·m) ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0, bb[1] - (bb[1] - bb[3]) * 0.01], '\u00a0\u00a0N (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
      if (g.curve) {
        board.create('polygon', g.curve.map(function (p) { return [p.M, p.N]; }), { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [g.curve.map(function (p) { return p.M; }), g.curve.map(function (p) { return p.N; })], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
        var ok = g.k <= 1;
        Mh.dot([g.Md, st.N], { color: ok ? C.green : C.red, size: 6 });
        Mh.text([g.Md, st.N], '\u00a0\u00a0(ηe0N ; N)', { size: 12, color: ok ? C.green : C.red, ax: 'left', ay: 'bottom' });
        Mh.text([Mm * 0.62, Nh + dN * 0.05], st.b + '×' + st.h + ', mỗi phía ' + g.pick[0] + 'Φ' + g.pick[1], { size: 12, ax: 'left' });
      } else Mh.text([Mm * 0.5, Nh * 0.5], 'Không chọn được thép: tăng tiết diện hoặc cấp bê tông', { size: 13, color: C.red });
    }
    function redraw() {
      solve();
      out('s1', F(g.ea, 1) + ' mm ; ' + F(g.e0, 1) + ' mm');
      out('s2', F(g.l0, 2) + ' m ; ' + F(g.lam, 1) + (g.lam <= 14 ? ' ≤ 14: η = 1' : ' > 14: xét uốn dọc'));
      out('s3', (isFinite(g.Ncr) ? F(g.Ncr, 0) + ' kN' : '—') + ' ; ' + (isFinite(g.eta) ? F(g.eta, 3) : 'N ≥ Ncr: tăng tiết diện'));
      if (g.d) {
        out('s4', F(g.d.e, 1) + ' mm ; ' + F(g.d.x1, 1) + ' mm ; ' + F(g.d.xR, 1) + ' mm ; lệch tâm ' + g.d.cas);
        out('s5', F(g.d.As, 0) + ' mm²' + (g.d.AsRaw < 0 ? ' (bê tông đủ, đặt thép tối thiểu)' : '') + ' ; ' + F(g.Amin, 0) + ' mm²');
      } else { out('s4', '—'); out('s5', '—'); }
      if (g.pick) {
        out('s6', g.pick[0] + 'Φ' + g.pick[1] + ' (' + F(g.pick[2], 0) + ' mm²) ; ' + F(2 * g.pick[2] / (st.b * (st.h - st.a)) * 100, 2) + '%');
        out('s7', 'η = ' + F(g.eta2, 3) + ' ; k = ' + F(g.k, 3) + (g.k <= 1 ? ' ✓' : ' ✗ (tăng thép)'));
      } else { out('s6', 'không có phương án phù hợp'); out('s7', '—'); }
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { ea: g.ea, e0: g.e0, lam: g.lam, Ncr: g.Ncr, eta: g.eta, As: g.d && g.d.As, cas: g.d && g.d.cas, pick: g.pick, k: g.k }; };
    redraw();
  });
})();
