(function () {
  'use strict';
  /* Widget ch05_he_so_eta: hệ số xét ảnh hưởng uốn dọc η (TCVN 5574:2018).
     D = kb·Eb·I + ks·Es·Is; kb = 0,15/(φL(0,3 + δe)); ks = 0,7; δe = e0/h kẹp trong [0,15; 1,5]; φL = 1 + M1L/M1 ≤ 2;
     Ncr = π²D/l0²; η = 1/(1 − N/Ncr). e0 = max(M/N; ea) (siêu tĩnh), ea = max(l/600; h/30; 10).
     Cấu hình: {"b":300,"h":500,"a":40,"n":3,"d":18,"B":"B25","l":3.8,"psi":0.7,"N":2000,"M":120,"phiL":1.5} */
  GeoWidget.register('ch05_he_so_eta', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 300, h: cfg.h || 500, a: cfg.a || 40, n: cfg.n || 3, d: cfg.d || 18, B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V',
      l: cfg.l || 3.8, psi: cfg.psi || 0.7, N: cfg.N != null ? cfg.N : 2000, M: cfg.M != null ? cfg.M : 120, phiL: cfg.phiL || 1.5 };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {};
    W.l = ui.slider({ label: 'Chiều dài cột l', min: 2, max: 12, step: 0.1, decimals: 1, value: st.l, unit: 'm', onInput: function (v) { st.l = v; redraw(); } });
    W.psi = ui.slider({ label: 'Hệ số ψ (l₀ = ψ·l)', min: 0.5, max: 2, step: 0.05, decimals: 2, value: st.psi, onInput: function (v) { st.psi = v; redraw(); } });
    W.N = ui.slider({ label: 'Lực dọc N', min: 50, max: cfg.Nmax || 5000, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    W.M = ui.slider({ label: 'Mômen M', min: 0, max: cfg.Mmax || 400, step: 1, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    W.phiL = ui.slider({ label: 'φL = 1 + M₁L/M₁ (tải dài hạn)', min: 1, max: 2, step: 0.05, decimals: 2, value: st.phiL, onInput: function (v) { st.phiL = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h theo phương uốn', min: 250, max: 1000, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.b = ui.slider({ label: 'Cạnh b', min: 200, max: 800, step: 25, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    W.n = ui.slider({ label: 'Số thanh mỗi phía', min: 2, max: 6, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính', value: String(st.d), options: [14, 16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    W.B = ui.select({ label: 'Cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Eb = ' + F(L.TCVN_BT[k].Eb, 0) + ' MPa)']; }), onChange: function (v) { st.B = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k], v = k === 'd' ? String(st[k]) : st[k]; if (w.set) w.set(v); else w.value = v; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['l', 'l₀ ; λ = l₀/i'], ['e', 'eₐ ; e₀ ; δe (đã kẹp)'], ['k', 'kb ; ks'], ['D', 'D (kN·m²)'], ['n', 'Ncr ; N/Ncr'], ['eta', 'η ; e = ηe₀ + h/2 − a']]);
    var g = {};
    function solve() {
      g.m = L.tcvnMat(st.B, st.thep);
      g.sec = L.rect({ b: st.b, h: st.h, a: st.a, top: [st.n, st.d], bot: [st.n, st.d] });
      g.l0 = st.psi * st.l;
      g.lam = L.tcvn.lambda(g.sec, g.l0, 'x');
      g.ea = L.tcvn.ea(st.l * 1000, st.h);
      g.e0 = L.tcvn.e0(st.M, st.N, g.ea, true);
      g.r = L.tcvn.Ncr({ sec: g.sec, mat: g.m, l0: g.l0, e0: g.e0, phiL: st.phiL });
      g.eta = g.lam <= 14 ? 1 : L.tcvn.eta(st.N, g.r.Ncr);
      g.etaF = L.tcvn.eta(st.N, g.r.Ncr);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-0.1, 3.3, 1.15, 0.6], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 460,
      hint: 'Trục ngang: N/Ncr · Trục đứng: η = 1/(1 − N/Ncr) · Điểm: cột đang xét', aria: 'Đồ thị hệ số uốn dọc theo tỉ số lực dọc trên lực tới hạn' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), k, i, xs = [], ys = [];
      for (k = 1; k <= 3; k += 0.5) { Mh.line([0, k], [1.05, k], { color: C.border, width: 1 }); Mh.text([-0.01, k], F(k, 1), { size: 11, color: C.muted, ax: 'right' }); }
      for (k = 0.2; k <= 1.001; k += 0.2) { Mh.line([k, 0.85], [k, 3.15], { color: C.border, width: 1 }); Mh.text([k, 0.82], F(k, 1), { size: 11, color: C.muted, ay: 'top' }); }
      Mh.line([0, 0.85], [0, 3.15], { color: C.muted, width: 1.5 }); Mh.line([0, 0.85], [1.05, 0.85], { color: C.muted, width: 1.5 });
      Mh.text([1.08, 0.75], 'N/Ncr', { size: 12, color: C.muted, ax: 'right', ay: 'top' });
      Mh.text([0.01, 3.25], 'η', { size: 13, color: C.muted, ax: 'left' });
      for (i = 0; i <= 120; i++) { var t = 0.68 * i / 120; xs.push(t); ys.push(1 / (1 - t)); }
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      Mh.line([1, 0.85], [1, 3.15], { color: C.red, width: 1.5, dash: 2 });
      Mh.text([0.99, 3.1], 'N = Ncr: mất ổn định', { size: 11, color: C.red, ax: 'right' });
      var t0 = st.N / g.r.Ncr;
      if (t0 < 0.69) {
        Mh.dot([t0, 1 / (1 - t0)], { color: g.lam <= 14 ? C.green : C.purple, size: 6 });
        Mh.text([t0 + 0.03, 1 / (1 - t0) + 0.08], 'η = ' + F(1 / (1 - t0), 3), { size: 12, color: C.purple, ax: 'left', ay: 'bottom' });
      } else Mh.text([0.6, 2.2], t0 >= 1 ? 'N ≥ Ncr: phải tăng tiết diện' : 'η = ' + F(g.etaF, 2) + ': quá lớn, nên tăng tiết diện', { size: 13, color: C.red });
      if (g.lam <= 14) Mh.text([0.5, 2.6], 'λ ≤ 14: lấy η = 1', { size: 13, color: C.green });
    }
    function redraw() {
      solve();
      var r = g.r;
      out('l', F(g.l0, 2) + ' m ; ' + F(g.lam, 1) + (g.lam <= 14 ? ' (≤ 14: η = 1)' : ''));
      out('e', F(g.ea, 1) + ' mm ; ' + F(g.e0, 1) + ' mm ; ' + F(r.de, 3));
      out('k', F(r.kb, 4) + ' ; 0,7');
      out('D', F(r.D / 1e9, 0));
      out('n', F(r.Ncr, 0) + ' kN ; ' + F(st.N / r.Ncr, 3));
      out('eta', (isFinite(g.eta) ? F(g.eta, 3) : '∞ (N ≥ Ncr)') + ' ; ' + (isFinite(g.eta) ? F(g.eta * g.e0 + st.h / 2 - st.a, 1) + ' mm' : '–'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { l0: g.l0, lam: g.lam, e0: g.e0, kb: g.r.kb, D: g.r.D, Ncr: g.r.Ncr, eta: g.eta }; };
    redraw();
  });
})();
