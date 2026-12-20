(function () {
  'use strict';
  /* Widget ch08_dong_muc: đường đồng mức Mx–My của mặt tương tác tại nhiều mức lực dọc (TCVN hoặc ACI thiết kế),
     điểm nội lực (Mx ; My) tại lực dọc N, tia mômen và hệ số sử dụng k = |M| / |M_gh| theo cùng phương, cùng N.
     Cấu hình: {"sec":{"type":"rect","b":500,"h":500,"a":55,"nb":4,"nh":4,"d":22}, "code":"tcvn"|"aci",
       "tcvn":{"B":"B30","thep":"CB400-V"}, "aci":{"fc":30,"fy":420,"tie":"tied"}, "levels":[0,1000,2000,3000,4000],
       "N":2000, "Mx":250, "My":150, "point":true, "ctrls":["code","N","Mx","My","d","B"], "Mmax":600, "nTh":48} */
  GeoWidget.register('ch08_dong_muc', function (ui, el) {
    var L = window.CotLib, F = L.fmt, C8 = window.Ch08;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { sec: Object.assign({ type: 'rect', b: 500, h: 500, a: 55, nb: 4, nh: 4, d: 22 }, cfg.sec || {}), code: cfg.code || 'tcvn',
      B: (cfg.tcvn || {}).B || 'B30', thep: (cfg.tcvn || {}).thep || 'CB400-V', fc: (cfg.aci || {}).fc || 30, fy: (cfg.aci || {}).fy || 420, tie: (cfg.aci || {}).tie || 'tied',
      N: cfg.N != null ? cfg.N : 2000, Mx: cfg.Mx != null ? cfg.Mx : 250, My: cfg.My != null ? cfg.My : 150 };
    var st = JSON.parse(JSON.stringify(D0));
    var levels = cfg.levels || [0, 1000, 2000, 3000, 4000], point = cfg.point !== false, nTh = cfg.nTh || 48;
    var ctrls = cfg.ctrls || ['code', 'N', 'Mx', 'My', 'd'];
    var has = function (k) { return ctrls.indexOf(k) >= 0; };
    var Mmx = cfg.Mmax || 600, Nmx = cfg.Nmax || 6000, W = {};
    if (has('code')) W.code = ui.select({ label: 'Tiêu chuẩn', value: st.code, options: [['tcvn', 'TCVN 5574:2018 (giả thiết của sách)'], ['aci', 'ACI 318-19: φPn – φMnx – φMny']], onChange: function (v) { st.code = v; dirty = true; redraw(); } });
    if (has('b')) W.b = ui.slider({ label: 'Cạnh b (theo phương x)', min: 250, max: 1000, step: 25, value: st.sec.b, unit: 'mm', onInput: function (v) { st.sec.b = v; dirty = true; redraw(); } });
    if (has('h')) W.h = ui.slider({ label: 'Cạnh h (theo phương y)', min: 250, max: 1000, step: 25, value: st.sec.h, unit: 'mm', onInput: function (v) { st.sec.h = v; dirty = true; redraw(); } });
    if (has('d')) W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.sec.d), options: [16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.sec.d = +v; dirty = true; redraw(); } });
    if (has('nb')) W.nb = ui.slider({ label: 'Số thanh trên cạnh b (kể cả góc)', min: 2, max: 7, step: 1, value: st.sec.nb, onInput: function (v) { st.sec.nb = v; dirty = true; redraw(); } });
    if (has('nh')) W.nh = ui.slider({ label: 'Số thanh trên cạnh h (kể cả góc)', min: 2, max: 7, step: 1, value: st.sec.nh, onInput: function (v) { st.sec.nh = v; dirty = true; redraw(); } });
    if (has('B')) W.B = ui.select({ label: 'TCVN: cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k]; }), onChange: function (v) { st.B = v; dirty = true; redraw(); } });
    if (has('fc')) W.fc = ui.slider({ label: 'ACI: f\'c', min: 20, max: 50, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; dirty = true; redraw(); } });
    if (has('N')) W.N = ui.slider({ label: 'Lực dọc N (nén +)', min: -1000, max: Nmx, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    if (has('Mx') && point) W.Mx = ui.slider({ label: 'Mômen Mx', min: -Mmx, max: Mmx, step: 5, value: st.Mx, unit: 'kN·m', onInput: function (v) { st.Mx = v; redraw(); } });
    if (has('My') && point) W.My = ui.slider({ label: 'Mômen My', min: -Mmx, max: Mmx, step: 5, value: st.My, unit: 'kN·m', onInput: function (v) { st.My = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0)); dirty = true;
      Object.keys(W).forEach(function (k) { var w = W[k], v = k === 'b' || k === 'h' || k === 'nb' || k === 'nh' ? st.sec[k] : k === 'd' ? String(st.sec.d) : st[k]; if (w.set) w.set(v); else w.value = v; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['sec', 'Tiết diện, cốt thép'], ['nmax', 'Lực dọc giới hạn: nén lớn nhất ; kéo lớn nhất'], ['ax', 'Tại N: khả năng một phương Mx,gh ; My,gh'],
      ['d45', 'Tại N: theo phương chéo 45° (mỗi thành phần)'], ['k', 'Điểm: |M| ; M_gh cùng phương ; hệ số sử dụng k']]);
    var g = {}, dirty = true;
    function solve() {
      if (dirty) {
        g.sec = C8.sec(st.sec); g.m = C8.mat(st); g.des = st.code === 'aci';
        g.lv = levels.map(function (N) { return { N: N, ct: L.contour(g.sec, g.m, N, { nTh: nTh, design: g.des }) }; }).filter(function (q) { return q.ct.length > 2; });
        g.Nmax = g.des ? L.PnMax(g.sec, g.m) * (st.tie === 'spiral' ? 0.75 : 0.65) : L.N0(g.sec, g.m);
        g.Nmin = L.Nt(g.sec, g.m) * (g.des ? 0.9 : 1);
        var R = 10; g.lv.forEach(function (q) { q.ct.forEach(function (p) { R = Math.max(R, Math.abs(p.Mx), Math.abs(p.My)); }); });
        g.R = R; dirty = false;
      }
      g.ct = (st.N < g.Nmax && st.N > g.Nmin) ? L.contour(g.sec, g.m, st.N, { nTh: Math.max(nTh, 72), design: g.des }) : [];
      var R2 = g.R; g.ct.forEach(function (p) { R2 = Math.max(R2, Math.abs(p.Mx), Math.abs(p.My)); });
      if (point) R2 = Math.max(R2, Math.abs(st.Mx), Math.abs(st.My));
      g.bbox = [-R2 * 1.22, R2 * 1.22, R2 * 1.22, -R2 * 1.22];
      g.Mm = Math.hypot(st.Mx, st.My);
      g.t = g.ct.length && g.Mm > 1e-9 ? C8.ray(g.ct, st.Mx / g.Mm, st.My / g.Mm) : null;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-600, 600, 600, -600], axis: false, grid: false, keepAspect: true, ratio: 0.9, maxH: 560,
      hint: 'Trục ngang: Mx · trục đứng: My (kN·m) · Đường mảnh: đồng mức ở các lực dọc cố định · Đường đậm: đồng mức tại N đang chọn · Nét đứt đỏ: tia mômen',
      aria: 'Các đường đồng mức Mx–My của mặt tương tác cột tại nhiều mức lực dọc' });
    function draw(board, C) {
      board.setBoundingBox(g.bbox, true);
      var Mh = GeoWidget.mech(board, C), bb = g.bbox, R = bb[2];
      C8.axes(Mh, C, bb, F);
      var cols = [C.purple, C.blue, C.green, C.orange, C.red, C.yellow];
      g.lv.forEach(function (q, i) {
        var col = cols[i % cols.length], xs = q.ct.map(function (p) { return p.Mx; }), ys = q.ct.map(function (p) { return p.My; });
        xs.push(xs[0]); ys.push(ys[0]);
        board.create('curve', [xs, ys], { strokeColor: col, strokeWidth: 1.3, dash: 2, fixed: true, highlight: false });
        var p = q.ct[Math.round(q.ct.length * (0.10 + 0.035 * i)) % q.ct.length];
        Mh.text([p.Mx, p.My], ' ' + F(q.N, 0), { size: 11, color: col, ax: 'left', ay: 'bottom' });
      });
      if (g.ct.length > 2) {
        board.create('polygon', g.ct.map(function (p) { return [p.Mx, p.My]; }), { fixed: true, highlight: false, fillColor: st.code === 'aci' ? C.fillOrange : C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        var xs = g.ct.map(function (p) { return p.Mx; }), ys = g.ct.map(function (p) { return p.My; }); xs.push(xs[0]); ys.push(ys[0]);
        board.create('curve', [xs, ys], { strokeColor: st.code === 'aci' ? C.orange : C.blue, strokeWidth: 3, fixed: true, highlight: false });
      }
      Mh.text([-R * 1.18, R * 1.13], 'N = ' + F(st.N, 0) + ' kN' + (g.ct.length ? '' : ' (ngoài miền)'), { size: 13, color: st.code === 'aci' ? C.orange : C.blue, ax: 'left' });
      Mh.text([-R * 1.18, R * 1.03], 'nét mảnh: N cố định (kN)', { size: 11, color: C.muted, ax: 'left' });
      if (point) {
        var ok = g.t !== null && g.Mm <= g.t;
        if (g.t !== null) {
          var ux = st.Mx / g.Mm, uy = st.My / g.Mm;
          Mh.line([0, 0], [ux * g.t, uy * g.t], { color: C.red, width: 1.5, dash: 2 });
          Mh.dot([ux * g.t, uy * g.t], { color: C.orange, size: 4 });
        }
        Mh.dot([st.Mx, st.My], { color: ok ? C.green : C.red, size: 6 });
        Mh.text([st.Mx, st.My], '  (Mx ; My)', { size: 12, color: ok ? C.green : C.red, ax: 'left', ay: 'bottom' });
      }
    }
    function redraw() {
      solve();
      var s = g.sec;
      out('sec', s.b + '×' + s.h + ' mm ; ' + L.barsText(s) + ' (As = ' + F(s.As, 0) + ' mm², μ = ' + F(s.mu * 100, 2) + '%)' + (g.des ? ' ; ACI thiết kế' : ' ; TCVN'));
      out('nmax', F(g.Nmax, 0) + ' kN ; ' + F(g.Nmin, 0) + ' kN');
      if (g.ct.length) {
        var px = C8.ray(g.ct, 1, 0), py = C8.ray(g.ct, 0, 1), pd = C8.ray(g.ct, Math.SQRT1_2, Math.SQRT1_2);
        out('ax', F(px, 1) + ' ; ' + F(py, 1) + ' kN·m');
        out('d45', F(pd * Math.SQRT1_2, 1) + ' kN·m (bằng ' + F(pd * Math.SQRT1_2 / px * 100, 0) + '% khả năng một phương Mx)');
      } else { out('ax', 'N nằm ngoài miền chịu lực'); out('d45', '–'); }
      if (point) {
        if (!g.ct.length) out('k', 'N vượt khả năng: k = ' + F(st.N > 0 ? st.N / g.Nmax : st.N / g.Nmin, 2) + ' ✗');
        else if (g.Mm < 1e-9) out('k', '0 ; – ; k = 0');
        else out('k', F(g.Mm, 1) + ' ; ' + F(g.t, 1) + ' kN·m ; k = ' + F(g.Mm / g.t, 3) + (g.Mm <= g.t ? ' ✓' : ' ✗'));
      } else out('k', '–');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { k: g.t ? g.Mm / g.t : null, Mcap: g.t, levels: g.lv.length }; };
    redraw();
  });
})();
