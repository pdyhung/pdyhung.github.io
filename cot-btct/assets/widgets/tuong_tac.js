(function () {
  'use strict';
  /* Widget dùng chung `tuong_tac`: biểu đồ tương tác N–M của tiết diện cột (TCVN 5574:2018 và/hoặc ACI 318-19), điểm nội lực cần kiểm tra.
     Cấu hình JSON (mọi khoá đều tuỳ chọn):
     {"sec":{"type":"rect","b":400,"h":600,"a":50,"nb":3,"nh":4,"d":22}      hoặc {"type":"rect","b":300,"h":500,"a":40,"top":[3,22],"bot":[3,22]}
                                                                             hoặc {"type":"circle","D":500,"a":50,"n":8,"d":20}
      "code":"tcvn"|"aci"|"both", "tcvn":{"B":"B25","thep":"CB400-V"}, "aci":{"fc":28,"fy":420,"tie":"tied"},
      "axis":"x"|"y", "full":false (vẽ cả nửa M âm), "nominal":true (ACI: vẽ thêm đường danh nghĩa Pn–Mn), "bal":true (điểm cân bằng),
      "N":1500, "M":200     điểm nội lực (kN, kN·m) — có thanh trượt; "points":[[N,M,"nhãn"],…] điểm cố định thêm,
      "ctrls":["code","b","h","d","nb","nh","a","B","thep","fc","fy","tie","N","M"]  các điều khiển hiện ra (mặc định: theo code),
      "Nmax":4000,"Mmax":600  giới hạn thanh trượt N, M}
  */
  GeoWidget.register('tuong_tac', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var S0 = Object.assign({ type: 'rect', b: 400, h: 600, a: 50, nb: 3, nh: 4, d: 22 }, cfg.sec || {});
    var D0 = {
      sec: S0, code: cfg.code || 'both', B: (cfg.tcvn || {}).B || 'B25', thep: (cfg.tcvn || {}).thep || 'CB400-V',
      fc: (cfg.aci || {}).fc || 28, fy: (cfg.aci || {}).fy || 420, tie: (cfg.aci || {}).tie || 'tied',
      axis: cfg.axis || 'x', N: cfg.N != null ? cfg.N : 1500, M: cfg.M != null ? cfg.M : 200
    };
    var st = JSON.parse(JSON.stringify(D0));
    var isC = S0.type === 'circle', layered = !!(S0.top || S0.bot);
    var ctrls = cfg.ctrls || (['code'].concat(isC ? ['D', 'n', 'd'] : layered ? ['b', 'h', 'd', 'nl'] : ['b', 'h', 'd', 'nb', 'nh']).concat(['B', 'thep', 'fc', 'fy', 'N', 'M']));
    var has = function (k) { return ctrls.indexOf(k) >= 0; };
    var Nmx = cfg.Nmax || 8000, Mmx = cfg.Mmax || 1200;
    var W = {};
    if (has('code')) W.code = ui.select({ label: 'Tiêu chuẩn', value: st.code, options: [['both', 'TCVN 5574:2018 và ACI 318-19'], ['tcvn', 'TCVN 5574:2018'], ['aci', 'ACI 318-19']], onChange: function (v) { st.code = v; redraw(); } });
    if (has('b') && !isC) W.b = ui.slider({ label: 'Cạnh b', min: 200, max: 1000, step: 25, value: st.sec.b, unit: 'mm', onInput: function (v) { st.sec.b = v; redraw(); } });
    if (has('h') && !isC) W.h = ui.slider({ label: 'Cạnh h (theo phương uốn)', min: 200, max: 1200, step: 25, value: st.sec.h, unit: 'mm', onInput: function (v) { st.sec.h = v; redraw(); } });
    if (has('D') && isC) W.D = ui.slider({ label: 'Đường kính D', min: 300, max: 1500, step: 25, value: st.sec.D, unit: 'mm', onInput: function (v) { st.sec.D = v; redraw(); } });
    if (has('d')) W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.sec.d || (st.sec.top || [0, 20])[1]), options: [14, 16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { v = +v; st.sec.d = v; if (st.sec.top) st.sec.top[1] = v; if (st.sec.bot) st.sec.bot[1] = v; redraw(); } });
    if (has('nb') && !isC && !layered) W.nb = ui.slider({ label: 'Số thanh trên cạnh b (kể cả góc)', min: 2, max: 8, step: 1, value: st.sec.nb, onInput: function (v) { st.sec.nb = v; redraw(); } });
    if (has('nh') && !isC && !layered) W.nh = ui.slider({ label: 'Số thanh trên cạnh h (kể cả góc)', min: 2, max: 10, step: 1, value: st.sec.nh, onInput: function (v) { st.sec.nh = v; redraw(); } });
    if (has('nl') && layered) W.nl = ui.slider({ label: 'Số thanh mỗi phía (As = As\')', min: 2, max: 8, step: 1, value: (st.sec.top || st.sec.bot)[0], onInput: function (v) { if (st.sec.top) st.sec.top[0] = v; if (st.sec.bot) st.sec.bot[0] = v; redraw(); } });
    if (has('n') && isC) W.n = ui.slider({ label: 'Số thanh cốt dọc', min: 6, max: 24, step: 1, value: st.sec.n, onInput: function (v) { st.sec.n = v; redraw(); } });
    if (has('a')) W.a = ui.slider({ label: 'Khoảng cách a (mép → tâm thanh)', min: 30, max: 80, step: 1, value: st.sec.a, unit: 'mm', onInput: function (v) { st.sec.a = v; redraw(); } });
    if (has('B')) W.B = ui.select({ label: 'TCVN: cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Rb = ' + F(L.TCVN_BT[k].Rb, 1) + ' MPa)']; }), onChange: function (v) { st.B = v; redraw(); } });
    if (has('thep')) W.thep = ui.select({ label: 'TCVN: cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k + ' (Rs = ' + L.TCVN_THEP[k].Rs + ' MPa)']; }), onChange: function (v) { st.thep = v; redraw(); } });
    if (has('fc')) W.fc = ui.slider({ label: 'ACI: f\'c', min: 20, max: 60, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    if (has('fy')) W.fy = ui.select({ label: 'ACI: fy', value: String(st.fy), options: [['280', 'Grade 280 (fy = 280 MPa)'], ['420', 'Grade 420 (fy = 420 MPa)'], ['520', 'Grade 520 (fy = 520 MPa)']], onChange: function (v) { st.fy = +v; redraw(); } });
    if (has('tie')) W.tie = ui.select({ label: 'ACI: cốt đai', value: st.tie, options: [['tied', 'Đai thường (φ = 0,65)'], ['spiral', 'Đai xoắn (φ = 0,75)']], onChange: function (v) { st.tie = v; redraw(); } });
    if (has('N')) W.N = ui.slider({ label: 'Lực dọc N (nén +)', min: -Math.round(Nmx / 4), max: Nmx, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    if (has('M')) W.M = ui.slider({ label: 'Mômen M', min: cfg.full ? -Mmx : 0, max: Mmx, step: 5, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) {
        var w = W[k], v = k === 'code' ? st.code : k === 'B' ? st.B : k === 'thep' ? st.thep : k === 'fc' ? st.fc : k === 'fy' ? String(st.fy) : k === 'tie' ? st.tie : k === 'N' ? st.N : k === 'M' ? st.M : k === 'd' ? String(st.sec.d || st.sec.top[1]) : k === 'nl' ? (st.sec.top || st.sec.bot)[0] : st.sec[k];
        if (w.set) w.set(v); else w.value = v;
      });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['sec', 'Tiết diện, cốt thép'], ['t0', 'TCVN: N₀ = Rb·A + Rsc·As ; ξR'], ['tb', 'TCVN: điểm cân bằng (N ; M)'], ['tk', 'TCVN: khả năng M tại N ; hệ số sử dụng k (theo M) ; N/N₀'],
      ['a0', 'ACI: Po ; φPn,max'], ['ab', 'ACI: điểm cân bằng φ(Pb ; Mb)'], ['ak', 'ACI: φMn tại N ; k (theo M) ; N/φPn,max']]);
    var g = {};
    function mkSec() {
      var s = st.sec;
      if (s.type === 'circle') return L.circle(s);
      return L.rect(s);
    }
    function solve() {
      g.sec = mkSec();
      g.th = st.axis === 'y' ? 0 : 90;
      g.mt = L.tcvnMat(st.B, st.thep); g.ma = L.aciMat(st.fc, st.fy, { tie: st.tie });
      var showT = st.code !== 'aci', showA = st.code !== 'tcvn';
      g.showT = showT; g.showA = showA;
      var pick = function (mat, o) { return cfg.full ? L.diagram(g.sec, mat, st.axis, o) : L.curve(g.sec, mat, g.th, o); };
      g.cT = showT ? pick(g.mt, {}) : null;
      g.cA = showA ? pick(g.ma, { design: true }) : null;
      g.cAn = showA && cfg.nominal !== false ? pick(g.ma, {}) : null;
      g.bT = showT ? L.balanced(g.sec, g.mt, g.th) : null;
      g.bA = showA ? L.balanced(g.sec, g.ma, g.th, { design: true }) : null;
      var Mabs = Math.abs(st.M);
      g.kT = showT ? L.check(g.sec, g.mt, st.N, st.axis === 'y' ? 0 : Mabs, st.axis === 'y' ? Mabs : 0, { nTh: 4 }) : null;
      g.kA = showA ? L.check(g.sec, g.ma, st.N, st.axis === 'y' ? 0 : Mabs, st.axis === 'y' ? Mabs : 0, { nTh: 4 }) : null;
      // khung nhìn
      var Mm = 0, Nhi = 0, Nlo = 0;
      [g.cT, g.cA, g.cAn].forEach(function (c) { if (c) c.forEach(function (p) { Mm = Math.max(Mm, Math.abs(p.M)); Nhi = Math.max(Nhi, p.N); Nlo = Math.min(Nlo, p.N); }); });
      Mm = Math.max(Mm, Mabs, 10); Nhi = Math.max(Nhi, st.N, 10); Nlo = Math.min(Nlo, st.N);
      (cfg.points || []).forEach(function (p) { Mm = Math.max(Mm, Math.abs(p[1])); Nhi = Math.max(Nhi, p[0]); Nlo = Math.min(Nlo, p[0]); });
      var dN = Nhi - Nlo;
      g.bbox = [cfg.full ? -Mm * 1.2 : -Mm * 0.14, Nhi + dN * 0.14, Mm * 1.22, Nlo - dN * 0.12];
    }
    var B = GeoWidget.board2d(ui, { bbox: [-100, 4000, 600, -1000], axis: false, grid: false, keepAspect: false, ratio: 0.85, maxH: 560,
      hint: 'Trục ngang: M (kN·m) · Trục đứng: N (kN, nén dương) · Điểm xanh lá: đạt, đỏ: không đạt', aria: 'Biểu đồ tương tác lực dọc – mômen của tiết diện cột' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      board.setBoundingBox(g.bbox, false);
      var Mh = GeoWidget.mech(board, C), bb = g.bbox, x0 = bb[0], x1 = bb[2], y0 = bb[3], y1 = bb[1], dx = (bb[2] - bb[0]) * 0.018;
      var sx = nice(x1 - x0), sy = nice(y1 - y0), k;
      // lưới và trục
      for (k = Math.ceil(x0 / sx) * sx; k <= x1; k += sx) { Mh.line([k, y0], [k, y1], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([k, 0], F(k, 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (k = Math.ceil(y0 / sy) * sy; k <= y1; k += sy) { Mh.line([x0, k], [x1, k], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([x0, 0], [x1, 0], { color: C.muted, width: 1.5 }); Mh.line([0, y0], [0, y1], { color: C.muted, width: 1.5 });
      Mh.text([x1, 0], 'M (kN·m) ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0, y1 - (y1 - y0) * 0.01], '  N (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
      var curve = function (c, col, w, dash) {
        board.create('curve', [c.map(function (p) { return p.M; }), c.map(function (p) { return p.N; })], { strokeColor: col, strokeWidth: w, dash: dash || 0, fixed: true, highlight: false });
      };
      if (g.cAn) curve(g.cAn, C.orange, 1.5, 2);
      if (g.cA) { board.create('polygon', g.cA.map(function (p) { return [p.M, p.N]; }), { fixed: true, highlight: false, fillColor: C.fillOrange, fillOpacity: 1, withLines: false, vertices: { visible: false } }); curve(g.cA, C.orange, 3); }
      if (g.cT) { board.create('polygon', g.cT.map(function (p) { return [p.M, p.N]; }), { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } }); curve(g.cT, C.blue, 3); }
      if (cfg.bal !== false) {
        if (g.bT) { Mh.dot([g.bT.M, g.bT.N], { color: C.blue, size: 4 }); Mh.text([g.bT.M + dx, g.bT.N], 'cân bằng', { size: 11, color: C.blue, ax: 'left' }); }
        if (g.bA) { Mh.dot([g.bA.M, g.bA.N], { color: C.orange, size: 4 }); }
      }
      // chú giải
      var ly = y1 - (y1 - y0) * 0.05, lx = x0 + (x1 - x0) * (cfg.full ? 0.03 : 0.62);
      if (g.cT) { Mh.line([lx, ly], [lx + (x1 - x0) * 0.05, ly], { color: C.blue, width: 3 }); Mh.text([lx + (x1 - x0) * 0.06, ly], 'TCVN 5574:2018', { size: 12, ax: 'left' }); ly -= (y1 - y0) * 0.055; }
      if (g.cA) { Mh.line([lx, ly], [lx + (x1 - x0) * 0.05, ly], { color: C.orange, width: 3 }); Mh.text([lx + (x1 - x0) * 0.06, ly], 'ACI: φPn – φMn', { size: 12, ax: 'left' }); ly -= (y1 - y0) * 0.055; }
      if (g.cAn) { Mh.line([lx, ly], [lx + (x1 - x0) * 0.05, ly], { color: C.orange, width: 1.5, dash: 2 }); Mh.text([lx + (x1 - x0) * 0.06, ly], 'ACI: Pn – Mn', { size: 12, ax: 'left' }); }
      (cfg.points || []).forEach(function (p) { Mh.dot([p[1], p[0]], { color: C.purple, size: 4 }); if (p[2]) Mh.text([p[1] + dx, p[0]], p[2], { size: 12, color: C.purple, ax: 'left' }); });
      if (has('N') || has('M') || cfg.N != null) {
        var okAll = (!g.kT || g.kT.k <= 1) && (!g.kA || g.kA.k <= 1);
        Mh.dot([st.M, st.N], { color: okAll ? C.green : C.red, size: 6 });
        Mh.text([st.M + dx * 1.3, st.N], '(N ; M)', { size: 12, color: okAll ? C.green : C.red, ax: 'left', ay: 'bottom' });
      }
    }
    function redraw() {
      solve();
      var s = g.sec;
      out('sec', (s.type === 'circle' ? 'D = ' + s.D : s.b + '×' + s.h) + ' mm ; ' + L.barsText(s) + ' (As = ' + F(s.As, 0) + ' mm², μ = ' + F(s.mu * 100, 2) + '%)');
      if (g.showT) {
        out('t0', F(L.N0(s, g.mt), 0) + ' kN ; ' + F(L.xiR(g.mt), 3));
        out('tb', F(g.bT.N, 0) + ' kN ; ' + F(g.bT.M, 1) + ' kN·m');
        var mT = L.Mcap(s, g.mt, st.N, g.th);
        out('tk', (mT == null ? 'N ngoài miền' : F(mT, 1) + ' kN·m') + ' ; k = ' + F(g.kT.k, 3) + (g.kT.k <= 1 ? ' ✓' : ' ✗') + ' ; N/N₀ = ' + F(st.N / L.N0(s, g.mt), 3));
      } else { out('t0', '–'); out('tb', '–'); out('tk', '–'); }
      if (g.showA) {
        out('a0', F(L.N0(s, g.ma), 0) + ' kN ; ' + F(L.PnMax(s, g.ma) * (st.tie === 'spiral' ? 0.75 : 0.65), 0) + ' kN');
        out('ab', F(g.bA.N, 0) + ' kN ; ' + F(g.bA.M, 1) + ' kN·m (φ = ' + F(g.bA.phi, 2) + ')');
        var mA = L.Mcap(s, g.ma, st.N, g.th, { design: true });
        out('ak', (mA == null ? 'N ngoài miền' : F(mA, 1) + ' kN·m') + ' ; k = ' + F(g.kA.k, 3) + (g.kA.k <= 1 ? ' ✓' : ' ✗') + ' ; N/φPn,max = ' + F(st.N / (L.PnMax(s, g.ma) * (st.tie === 'spiral' ? 0.75 : 0.65)), 3));
      } else { out('a0', '–'); out('ab', '–'); out('ak', '–'); }
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { As: g.sec.As, N0: L.N0(g.sec, g.mt), Po: L.N0(g.sec, g.ma), kT: g.kT && g.kT.k, kA: g.kA && g.kA.k, bT: g.bT, bA: g.bA }; };
    redraw();
  });
})();
