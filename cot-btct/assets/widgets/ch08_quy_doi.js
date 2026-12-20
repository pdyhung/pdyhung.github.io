(function () {
  'use strict';
  /* Widget ch08_quy_doi: phương pháp gần đúng đổi nén lệch tâm xiên về nén lệch tâm phẳng tương đương (thường dùng ở Việt Nam, không phải điều khoản TCVN),
     so với kiểm tra trực tiếp bằng tương thích biến dạng trên đường đồng mức tại cùng N.
     Cấu hình: {"sec":{"type":"rect","b":400,"h":600,"a":50,"nb":3,"nh":3,"d":18}, "tcvn":{"B":"B25","thep":"CB400-V"}, "N":2000, "Mx":250, "My":120,
                "ctrls":["N","Mx","My","b","h","d","nb","nh","B"], "Mmax":500, "Nmax":5000} */
  GeoWidget.register('ch08_quy_doi', function (ui, el) {
    var L = window.CotLib, F = L.fmt, C8 = window.Ch08;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { sec: Object.assign({ type: 'rect', b: 400, h: 600, a: 50, nb: 3, nh: 3, d: 18 }, cfg.sec || {}), code: 'tcvn',
      B: (cfg.tcvn || {}).B || 'B25', thep: (cfg.tcvn || {}).thep || 'CB400-V', N: cfg.N != null ? cfg.N : 2000, Mx: cfg.Mx != null ? cfg.Mx : 250, My: cfg.My != null ? cfg.My : 120 };
    var st = JSON.parse(JSON.stringify(D0));
    var ctrls = cfg.ctrls || ['N', 'Mx', 'My', 'b', 'h', 'd', 'nb', 'nh', 'B'];
    var has = function (k) { return ctrls.indexOf(k) >= 0; };
    var Mmx = cfg.Mmax || 500, Nmx = cfg.Nmax || 5000, W = {};
    if (has('N')) W.N = ui.slider({ label: 'Lực dọc N', min: 100, max: Nmx, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    if (has('Mx')) W.Mx = ui.slider({ label: 'Mômen Mx (đã nhân η, uốn trong mặt phẳng chứa cạnh h)', min: 0, max: Mmx, step: 5, value: st.Mx, unit: 'kN·m', onInput: function (v) { st.Mx = v; redraw(); } });
    if (has('My')) W.My = ui.slider({ label: 'Mômen My (đã nhân η, uốn trong mặt phẳng chứa cạnh b)', min: 0, max: Mmx, step: 5, value: st.My, unit: 'kN·m', onInput: function (v) { st.My = v; redraw(); } });
    if (has('b')) W.b = ui.slider({ label: 'Cạnh b (theo phương x)', min: 250, max: 900, step: 25, value: st.sec.b, unit: 'mm', onInput: function (v) { st.sec.b = v; redraw(); } });
    if (has('h')) W.h = ui.slider({ label: 'Cạnh h (theo phương y)', min: 250, max: 900, step: 25, value: st.sec.h, unit: 'mm', onInput: function (v) { st.sec.h = v; redraw(); } });
    if (has('d')) W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.sec.d), options: [16, 18, 20, 22, 25, 28].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.sec.d = +v; redraw(); } });
    if (has('nb')) W.nb = ui.slider({ label: 'Số thanh trên cạnh b (kể cả góc)', min: 2, max: 6, step: 1, value: st.sec.nb, onInput: function (v) { st.sec.nb = v; redraw(); } });
    if (has('nh')) W.nh = ui.slider({ label: 'Số thanh trên cạnh h (kể cả góc)', min: 2, max: 6, step: 1, value: st.sec.nh, onInput: function (v) { st.sec.nh = v; redraw(); } });
    if (has('B')) W.B = ui.select({ label: 'Cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k]; }), onChange: function (v) { st.B = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k], v = ['b', 'h', 'nb', 'nh'].indexOf(k) >= 0 ? st.sec[k] : k === 'd' ? String(st.sec.d) : st[k]; if (w.set) w.set(v); else w.value = v; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['sec', 'Tiết diện, cốt thép'], ['dir', 'Phương chính (so Mx/h với My/b) ; h, b của bài toán quy đổi'], ['m0', 'x₁ = N/(Rb·b) ; h₀ ; m₀'],
      ['M', 'Mômen quy đổi M = M₁ + m₀·M₂·h/b'], ['kq', 'Quy đổi: M_gh một phương tại N ; k = M/M_gh'], ['kt', 'Tương thích biến dạng: |M| ; M_gh cùng phương ; k']]);
    var g = {};
    function solve() {
      g.sec = C8.sec(st.sec); g.m = C8.mat(st);
      g.r = L.tcvn.equivUni({ N: st.N, Mx1: st.Mx, My1: st.My, Cx: st.sec.b, Cy: st.sec.h, a: st.sec.a, mat: g.m });
      g.th = g.r.dir === 'x' ? 90 : 0;
      g.Mu = L.Mcap(g.sec, g.m, st.N, g.th);
      g.ct = L.contour(g.sec, g.m, st.N, { nTh: 72 });
      g.Mm = Math.hypot(st.Mx, st.My);
      g.t = g.ct.length && g.Mm > 1e-9 ? C8.ray(g.ct, st.Mx / g.Mm, st.My / g.Mm) : null;
      var R = 50; g.ct.forEach(function (p) { R = Math.max(R, Math.abs(p.Mx), Math.abs(p.My)); });
      R = Math.max(R, st.Mx, st.My, g.r.M);
      g.bbox = [-R * 0.25, R * 1.2, R * 1.3, -R * 0.25];
    }
    var B = GeoWidget.board2d(ui, { bbox: [-100, 500, 600, -100], axis: false, grid: false, keepAspect: true, ratio: 0.85, maxH: 520,
      hint: 'Xanh: đường đồng mức tại N (tương thích biến dạng) · Chấm xanh lá/đỏ: (Mx ; My) thật · Chấm tím trên trục: mômen quy đổi M · Vòng cam: khả năng một phương M_gh',
      aria: 'So sánh phương pháp quy đổi lệch tâm xiên về lệch tâm phẳng với đường đồng mức chính xác' });
    function draw(board, C) {
      board.setBoundingBox(g.bbox, true);
      var Mh = GeoWidget.mech(board, C), bb = g.bbox;
      C8.axes(Mh, C, bb, F);
      if (!g.ct.length) { Mh.text([bb[2] * 0.4, bb[1] * 0.5], 'N vượt khả năng chịu nén', { size: 14, color: C.red }); return; }
      var xs = g.ct.map(function (p) { return p.Mx; }), ys = g.ct.map(function (p) { return p.My; }); xs.push(xs[0]); ys.push(ys[0]);
      board.create('polygon', g.ct.map(function (p) { return [p.Mx, p.My]; }), { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      var onX = g.r.dir === 'x', Mq = onX ? [g.r.M, 0] : [0, g.r.M], Mg = onX ? [g.Mu, 0] : [0, g.Mu];
      Mh.line([0, 0], Mq, { color: C.purple, width: 4 });
      Mh.dot(Mq, { color: C.purple, size: 5 });
      var dy = (bb[1] - bb[3]) * 0.03;
      Mh.text(onX ? [g.r.M * 0.5, dy] : [dy, g.r.M * 0.5], 'M quy đổi = ' + F(g.r.M, 1), { size: 12, color: C.purple, ax: onX ? 'middle' : 'left', ay: onX ? 'bottom' : 'middle' });
      board.create('circle', [Mg, (bb[2] - bb[0]) * 0.012], { fixed: true, highlight: false, strokeColor: C.orange, strokeWidth: 2.5, fillOpacity: 0 });
      var ok = g.t !== null && g.Mm <= g.t;
      if (g.t !== null) { var ux = st.Mx / g.Mm, uy = st.My / g.Mm; Mh.line([0, 0], [ux * g.t, uy * g.t], { color: C.red, width: 1.3, dash: 2 }); }
      Mh.dot([st.Mx, st.My], { color: ok ? C.green : C.red, size: 6 });
      Mh.text([st.Mx, st.My], '  (Mx ; My)', { size: 12, color: ok ? C.green : C.red, ax: 'left', ay: 'bottom' });
      Mh.text([bb[2] * 0.97, bb[1] * 0.94], 'N = ' + F(st.N, 0) + ' kN', { size: 13, color: C.blue, ax: 'right' });
    }
    function redraw() {
      solve();
      var s = g.sec, r = g.r;
      out('sec', s.b + '×' + s.h + ' mm ; ' + L.barsText(s) + ' (μ = ' + F(s.mu * 100, 2) + '%) ; ' + st.B);
      out('dir', (r.dir === 'x' ? 'theo Mx' : 'theo My') + ' ; h = ' + r.h + ', b = ' + r.b + ' mm');
      out('m0', F(r.x1, 1) + ' mm ; ' + F(r.h0, 0) + ' mm ; ' + F(r.m0, 3) + (r.x1 > r.h0 ? ' (x₁ > h₀ nên m₀ = 0,4)' : ''));
      out('M', F(r.M, 1) + ' kN·m');
      out('kq', g.Mu == null ? 'N ngoài miền' : F(g.Mu, 1) + ' kN·m ; k = ' + F(r.M / g.Mu, 3) + (r.M <= g.Mu ? ' ✓' : ' ✗'));
      out('kt', g.t == null ? '–' : F(g.Mm, 1) + ' ; ' + F(g.t, 1) + ' kN·m ; k = ' + F(g.Mm / g.t, 3) + (g.Mm <= g.t ? ' ✓' : ' ✗'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { M: g.r.M, m0: g.r.m0, kq: g.Mu ? g.r.M / g.Mu : null, kt: g.t ? g.Mm / g.t : null }; };
    redraw();
  });
})();
