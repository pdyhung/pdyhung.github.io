(function () {
  'use strict';
  /* Widget ch05_kiem_tra: kiểm tra khả năng chịu lực tiết diện chữ nhật cốt thép hai phía bằng công thức tay (TCVN 5574:2018)
     và đối chiếu với biểu đồ tương tác (tương thích biến dạng, cot-lib).
     Công thức tay: x từ phương trình hình chiếu (L.tcvn.checkRect), Mu = Rb·b·x(h0 − 0,5x) + Rsc·As'(h0 − a'), kiểm tra N·e ≤ Mu,
     e = η·e0 + h/2 − a. Đường "công thức tay": M = Mu(N) − N(h/2 − a) (hoặc Rs·As(h0 − a') + N(h/2 − a') khi x < 2a').
     Cấu hình: {"b":300,"h":500,"a":40,"n":3,"d":18,"B":"B25","thep":"CB400-V","N":800,"M":220,"eta":1,"l":3.6,"Nmax":4000,"Mmax":400} */
  GeoWidget.register('ch05_kiem_tra', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 300, h: cfg.h || 500, a: cfg.a || 40, n: cfg.n || 3, d: cfg.d || 18, B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V',
      N: cfg.N != null ? cfg.N : 800, M: cfg.M != null ? cfg.M : 220, eta: cfg.eta || 1, l: cfg.l || 3.6 };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {}, Nmx = cfg.Nmax || 4000, Mmx = cfg.Mmax || 400;
    W.N = ui.slider({ label: 'Lực dọc N', min: 0, max: Nmx, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    W.M = ui.slider({ label: 'Mômen M (từ phân tích)', min: 0, max: Mmx, step: 1, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    W.eta = ui.slider({ label: 'Hệ số uốn dọc η', min: 1, max: 1.6, step: 0.01, decimals: 2, value: st.eta, onInput: function (v) { st.eta = v; redraw(); } });
    W.n = ui.slider({ label: 'Số thanh mỗi phía (As = As\')', min: 2, max: 6, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính', value: String(st.d), options: [14, 16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    W.B = ui.select({ label: 'Cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k]; }), onChange: function (v) { st.B = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k], v = k === 'd' ? String(st[k]) : st[k]; if (w.set) w.set(v); else w.value = v; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['e', 'eₐ ; e₀ = max(M/N ; eₐ) ; e = ηe₀ + h/2 − a (mm)'], ['x', 'x ; ξR·h₀ ; trường hợp ; σs'], ['h', 'Công thức tay: N·e ; Mu (kN·m) ; N·e/Mu'],
      ['m', 'Khả năng mômen tại N: công thức tay ; biểu đồ (kN·m)'], ['k', 'Kết luận (mômen ηNe₀ so với khả năng)']]);
    var g = {};
    function hand(N, m, As) { // khả năng mômen quanh trọng tâm theo công thức tay, tại N
      var r = L.tcvn.checkRect({ N: N, e: 0, b: st.b, h: st.h, a: st.a, As: As, mat: m });
      if (r.alt) return { M: (m.Rs * As * (st.h - 2 * st.a) + N * 1000 * (st.h / 2 - st.a)) / 1e6, r: r };
      return { M: r.Mu - N * (st.h / 2 - st.a) / 1000, r: r };
    }
    function solve() {
      g.m = L.tcvnMat(st.B, st.thep);
      g.sec = L.rect({ b: st.b, h: st.h, a: st.a, top: [st.n, st.d], bot: [st.n, st.d] });
      g.As = st.n * L.barArea(st.d);
      g.ea = L.tcvn.ea(st.l * 1000, st.h);
      g.e0 = st.N > 0 ? L.tcvn.e0(st.M, st.N, g.ea, true) : 0;
      g.e = st.eta * g.e0 + st.h / 2 - st.a;
      g.r = L.tcvn.checkRect({ N: st.N, e: g.e, b: st.b, h: st.h, a: st.a, As: g.As, mat: g.m });
      g.Mh = hand(st.N, g.m, g.As).M;
      g.Md = L.Mcap(g.sec, g.m, st.N, 90);
      g.Mact = st.N * st.eta * g.e0 / 1000;
      g.curve = L.curve(g.sec, g.m, 90);
      g.N0 = L.N0(g.sec, g.m);
      g.hc = [];
      for (var i = 0; i <= 80; i++) {
        var N = g.N0 * i / 80, hm = hand(N, g.m, g.As).M;
        if (hm >= -1) g.hc.push([Math.max(0, hm), N]);
      }
    }
    var B = GeoWidget.board2d(ui, { bbox: [-40, 4000, 500, -300], axis: false, grid: false, keepAspect: false, ratio: 0.8, maxH: 540,
      hint: 'Trục ngang: M (kN·m) · Trục đứng: N (kN) · Xanh: biểu đồ tương tác (tương thích biến dạng) · Cam đứt: công thức tay · Điểm: (ηNe₀ ; N)', aria: 'Biểu đồ tương tác và đường khả năng tính bằng công thức tay' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      var Mm = 10, Nh = Math.max(g.N0, st.N) * 1.12, k;
      g.curve.forEach(function (p) { Mm = Math.max(Mm, p.M); });
      Mm = Math.max(Mm, g.Mact) * 1.25;
      var bb = [-Mm * 0.13, Nh, Mm, -Nh * 0.1];
      board.setBoundingBox(bb, false);
      var Mh = GeoWidget.mech(board, C), sx = nice(Mm), sy = nice(Nh);
      for (k = sx; k <= Mm; k += sx) { Mh.line([k, 0], [k, Nh], { color: C.border, width: 1 }); Mh.text([k, 0], F(k, 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (k = sy; k <= Nh * 0.93; k += sy) { Mh.line([0, k], [Mm, k], { color: C.border, width: 1 }); Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([bb[0], 0], [Mm, 0], { color: C.muted, width: 1.5 }); Mh.line([0, bb[3]], [0, Nh], { color: C.muted, width: 1.5 });
      Mh.text([Mm, -Nh * 0.06], 'M (kN·m) ', { size: 12, color: C.muted, ax: 'right' });
      Mh.text([0, Nh * 0.985], '  N (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
      var cv = g.curve.filter(function (p) { return p.N >= 0; });
      board.create('polygon', [[0, 0]].concat(cv.map(function (p) { return [p.M, p.N]; })), { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('curve', [cv.map(function (p) { return p.M; }), cv.map(function (p) { return p.N; })], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('curve', [g.hc.map(function (p) { return p[0]; }), g.hc.map(function (p) { return p[1]; })], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, fixed: true, highlight: false });
      var ly = Nh * 0.93, lx = Mm * 0.55;
      Mh.line([lx, ly], [lx + Mm * 0.06, ly], { color: C.blue, width: 3 }); Mh.text([lx + Mm * 0.07, ly], 'Biểu đồ tương tác', { size: 12, ax: 'left' });
      Mh.line([lx, ly - Nh * 0.06], [lx + Mm * 0.06, ly - Nh * 0.06], { color: C.orange, width: 2.5, dash: 2 }); Mh.text([lx + Mm * 0.07, ly - Nh * 0.06], 'Công thức tay', { size: 12, ax: 'left' });
      // điểm cân bằng ξR
      var bal = L.balanced(g.sec, g.m, 90); Mh.dot([bal.M, bal.N], { color: C.green, size: 4 }); Mh.text([bal.M + Mm * 0.02, bal.N], 'ξ = ξR', { size: 11, color: C.green, ax: 'left' });
      var ok = g.r.ok;
      Mh.line([0, st.N], [Mm, st.N], { color: C.muted, width: 1, dash: 3 });
      Mh.dot([g.Mact, st.N], { color: ok ? C.green : C.red, size: 6 });
      Mh.text([g.Mact - Mm * 0.02, st.N + Nh * 0.015], '(ηNe₀ ; N)', { size: 12, color: ok ? C.green : C.red, ax: 'right', ay: 'bottom' });
    }
    function redraw() {
      solve();
      var r = g.r;
      out('e', F(g.ea, 1) + ' ; ' + F(g.e0, 1) + ' ; ' + F(g.e, 1));
      out('x', F(Math.min(r.x, st.h), 1) + ' mm ; ' + F(r.xR, 1) + ' mm ; ' + (r.cas === 'lớn' ? 'lệch tâm lớn' : 'lệch tâm bé') + (r.alt ? ' (x < 2a\')' : '') + ' ; ' + F(r.sig, 0) + ' MPa');
      out('h', F(r.Ne, 1) + ' ; ' + F(r.Mu, 1) + ' ; ' + F(r.k, 3) + (r.ok ? ' ✓' : ' ✗'));
      out('m', F(g.Mh, 1) + ' ; ' + (g.Md == null ? 'N ngoài miền' : F(g.Md, 1)));
      out('k', F(g.Mact, 1) + ' kN·m ' + (r.ok ? '≤' : '>') + ' khả năng: ' + (r.ok ? 'đạt' : 'không đạt'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { e: g.e, x: g.r.x, Ne: g.r.Ne, Mu: g.r.Mu, k: g.r.k, Mhand: g.Mh, Mdiag: g.Md }; };
    redraw();
  });
})();
