(function () {
  'use strict';
  /* Widget ch08_bresler: hai phương pháp gần đúng cho uốn hai phương so với tương thích biến dạng (ACI, giá trị danh nghĩa).
     Hình: góc phần tư thứ nhất mặt cắt tại Pn: đường đồng mức chính xác, đường (Mx/Mox)^α + (My/Moy)^α = 1 với α chọn, và α = 1.
     Số đọc: phương pháp tải trọng nghịch đảo Bresler 1/Pni = 1/Pnx + 1/Pny − 1/Po cho cùng độ lệch tâm ex = My/Pn, ey = Mx/Pn.
     Cấu hình: {"sec":{…}, "code":"aci"|"tcvn", "aci":{"fc":32,"fy":420}, "tcvn":{"B":"B30","thep":"CB400-V"}, "N":3077, "Mx":385, "My":277, "alpha":1.5,
                "ctrls":["N","Mx","My","alpha","fc","d"], "Mmax":700, "Nmax":7000} */
  GeoWidget.register('ch08_bresler', function (ui, el) {
    var L = window.CotLib, F = L.fmt, C8 = window.Ch08;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { sec: Object.assign({ type: 'rect', b: 500, h: 500, a: 65, nb: 4, nh: 4, d: 25 }, cfg.sec || {}), code: cfg.code || 'aci',
      B: (cfg.tcvn || {}).B || 'B30', thep: (cfg.tcvn || {}).thep || 'CB400-V', fc: (cfg.aci || {}).fc || 32, fy: (cfg.aci || {}).fy || 420, tie: 'tied',
      N: cfg.N != null ? cfg.N : 3077, Mx: cfg.Mx != null ? cfg.Mx : 385, My: cfg.My != null ? cfg.My : 277, alpha: cfg.alpha || 1.5 };
    var st = JSON.parse(JSON.stringify(D0));
    var ctrls = cfg.ctrls || ['N', 'Mx', 'My', 'alpha'];
    var has = function (k) { return ctrls.indexOf(k) >= 0; };
    var Mmx = cfg.Mmax || 700, Nmx = cfg.Nmax || 7000, W = {};
    var aci = st.code === 'aci', nm = aci ? 'Pn' : 'N';
    if (has('fc') && aci) W.fc = ui.slider({ label: 'f\'c', min: 20, max: 50, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    if (has('B') && !aci) W.B = ui.select({ label: 'Cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k]; }), onChange: function (v) { st.B = v; redraw(); } });
    if (has('d')) W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.sec.d), options: [18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.sec.d = +v; redraw(); } });
    if (has('N')) W.N = ui.slider({ label: aci ? 'Lực dọc danh nghĩa Pn' : 'Lực dọc N', min: 100, max: Nmx, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    if (has('Mx')) W.Mx = ui.slider({ label: aci ? 'Mnx' : 'Mx', min: 0, max: Mmx, step: 5, value: st.Mx, unit: 'kN·m', onInput: function (v) { st.Mx = v; redraw(); } });
    if (has('My')) W.My = ui.slider({ label: aci ? 'Mny' : 'My', min: 0, max: Mmx, step: 5, value: st.My, unit: 'kN·m', onInput: function (v) { st.My = v; redraw(); } });
    if (has('alpha')) W.alpha = ui.slider({ label: 'Số mũ α của đường đồng mức gần đúng', min: 1, max: 2, step: 0.05, value: st.alpha, decimals: 2, onInput: function (v) { st.alpha = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k], v = k === 'd' ? String(st.sec.d) : st[k]; if (w.set) w.set(v); else w.value = v; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['o', 'Tại ' + nm + ': khả năng một phương Mox ; Moy'], ['al', 'Đường đồng mức gần đúng: (Mx/Mox)^α + (My/Moy)^α'], ['ex', 'Chính xác (tương thích biến dạng): |M| ; M_gh cùng phương ; k'],
      ['e', 'Độ lệch tâm ey = Mx/' + nm + ' ; ex = My/' + nm], ['br', aci ? 'Bresler: Pnx ; Pny ; Po → Pni' : 'Bresler: Nx ; Ny ; N0 → Ni'], ['cmp', aci ? 'So sánh: Pni ; Pn chính xác cùng ex, ey' : 'So sánh: Ni ; N chính xác cùng ex, ey']]);
    var g = {};
    function solve() {
      g.sec = C8.sec(st.sec); g.m = C8.mat(st);
      g.Po = L.N0(g.sec, g.m);
      g.ct = L.contour(g.sec, g.m, st.N, { nTh: 72 });
      g.Mox = g.ct.length ? C8.ray(g.ct, 1, 0) : null; g.Moy = g.ct.length ? C8.ray(g.ct, 0, 1) : null;
      g.Mm = Math.hypot(st.Mx, st.My);
      g.t = g.ct.length && g.Mm > 1e-9 ? C8.ray(g.ct, st.Mx / g.Mm, st.My / g.Mm) : null;
      var R = Math.max(g.Mox || 100, g.Moy || 100, st.Mx, st.My, 50);
      g.bbox = [-R * 0.12, R * 1.25, R * 1.3, -R * 0.12];
      g.ey = st.Mx / st.N * 1000; g.ex = st.My / st.N * 1000;
      g.Pnx = C8.PnUni(g.sec, g.m, g.ey, 90).N; g.Pny = C8.PnUni(g.sec, g.m, g.ex, 0).N;
      g.Pni = L.bresler(g.Pnx, g.Pny, g.Po);
      g.Pex = C8.PnExact(g.sec, g.m, g.ex, g.ey, { nTh: 36, it: 20 });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-50, 600, 650, -50], axis: false, grid: false, keepAspect: true, ratio: 0.85, maxH: 540,
      hint: 'Góc phần tư thứ nhất của mặt cắt tại lực dọc đã chọn · Xanh: đồng mức chính xác · Cam: đường gần đúng với α đang chọn · Xám: α = 1 (đường thẳng)',
      aria: 'Đường đồng mức chính xác và đường đồng mức gần đúng theo số mũ alpha' });
    function draw(board, C) {
      board.setBoundingBox(g.bbox, true);
      var Mh = GeoWidget.mech(board, C), bb = g.bbox;
      C8.axes(Mh, C, bb, F);
      if (!g.ct.length) { Mh.text([bb[2] * 0.4, bb[1] * 0.5], 'Lực dọc vượt khả năng chịu nén', { size: 14, color: C.red }); return; }
      var q1 = g.ct.filter(function (p) { return p.Mx >= -1e-6 && p.My >= -1e-6; }).sort(function (p, q) { return Math.atan2(p.My, p.Mx) - Math.atan2(q.My, q.Mx); });
      board.create('curve', [q1.map(function (p) { return p.Mx; }), q1.map(function (p) { return p.My; })], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      var pts = function (al) { var xs = [], ys = []; for (var i = 0; i <= 60; i++) { var u = i / 60 * Math.PI / 2, cx = Math.cos(u), sy = Math.sin(u); var r = 1 / Math.pow(Math.pow(cx / g.Mox, al) + Math.pow(sy / g.Moy, al), 1 / al); xs.push(r * cx); ys.push(r * sy); } return [xs, ys]; };
      var p1 = pts(1), pa = pts(st.alpha);
      board.create('curve', p1, { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('curve', pa, { strokeColor: C.orange, strokeWidth: 2.5, dash: 1, fixed: true, highlight: false });
      Mh.dot([g.Mox, 0], { color: C.blue, size: 3 }); Mh.dot([0, g.Moy], { color: C.blue, size: 3 });
      var off = (bb[2] - bb[0]) * 0.02;
      Mh.text([g.Mox + off, off * 2.5], 'Mox', { size: 11, color: C.blue, ax: 'left', ay: 'bottom' });
      Mh.text([off * 1.5, g.Moy + off], 'Moy', { size: 11, color: C.blue, ax: 'left', ay: 'bottom' });
      var ok = g.t !== null && g.Mm <= g.t;
      if (g.t !== null) { var ux = st.Mx / g.Mm, uy = st.My / g.Mm; Mh.line([0, 0], [ux * g.t, uy * g.t], { color: C.red, width: 1.2, dash: 2 }); }
      Mh.dot([st.Mx, st.My], { color: ok ? C.green : C.red, size: 6 });
      Mh.text([st.Mx, st.My], '  điểm', { size: 12, color: ok ? C.green : C.red, ax: 'left', ay: 'bottom' });
      Mh.text([bb[2] * 0.98, bb[1] * 0.95], (aci ? 'Pn = ' : 'N = ') + F(st.N, 0) + ' kN', { size: 13, color: C.blue, ax: 'right' });
      Mh.text([bb[2] * 0.98, bb[1] * 0.87], 'α = ' + F(st.alpha, 2), { size: 13, color: C.orange, ax: 'right' });
    }
    function redraw() {
      solve();
      if (g.ct.length) {
        out('o', F(g.Mox, 1) + ' ; ' + F(g.Moy, 1) + ' kN·m');
        var sa = Math.pow(st.Mx / g.Mox, st.alpha) + Math.pow(st.My / g.Moy, st.alpha), s1 = st.Mx / g.Mox + st.My / g.Moy;
        out('al', F(sa, 3) + (sa <= 1 ? ' ✓' : ' ✗') + ' (với α = 1: ' + F(s1, 3) + ')');
        out('ex', F(g.Mm, 1) + ' ; ' + (g.t ? F(g.t, 1) : '–') + ' kN·m ; k = ' + (g.t ? F(g.Mm / g.t, 3) : '–') + (g.t && g.Mm <= g.t ? ' ✓' : ' ✗'));
      } else { out('o', 'lực dọc vượt khả năng'); out('al', '–'); out('ex', '–'); }
      out('e', F(g.ey, 1) + ' ; ' + F(g.ex, 1) + ' mm');
      out('br', F(g.Pnx, 0) + ' ; ' + F(g.Pny, 0) + ' ; ' + F(g.Po, 0) + ' → ' + F(g.Pni, 0) + ' kN');
      out('cmp', F(g.Pni, 0) + ' ; ' + F(g.Pex, 0) + ' kN (Bresler/chính xác = ' + F(g.Pni / g.Pex, 3) + ')' + (aci && g.Pni < 0.1 * st.fc * g.sec.Ag / 1000 ? ' ; Pn < 0,1f\'cAg: Bresler kém tin cậy' : ''));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { Mox: g.Mox, Pnx: g.Pnx, Pny: g.Pny, Pni: g.Pni, Pex: g.Pex, k: g.t ? g.Mm / g.t : null }; };
    redraw();
  });
})();
