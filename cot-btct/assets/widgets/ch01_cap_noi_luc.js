(function () {
  'use strict';
  /* Widget ch01_cap_noi_luc: các tổ hợp nội lực của một tiết diện cột trên biểu đồ tương tác (uốn một phương),
     tự chọn ba cặp kinh điển (Nmax – M tương ứng, |M|max – N tương ứng, emax = |M|/N lớn nhất) và tìm tổ hợp quyết định (hệ số sử dụng k lớn nhất).
     Cấu hình JSON: {"sec":{"b":400,"h":400,"a":45,"nb":3,"nh":3,"d":20}, "code":"tcvn"|"aci", "B":"B25", "thep":"CB400-V", "fc":20, "fy":420,
       "combos":[[N,M,"TH1"],…], "Nmax":3500, "Mmax":300} */
  GeoWidget.register('ch01_cap_noi_luc', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = {
      sec: Object.assign({ type: 'rect', b: 400, h: 400, a: 45, nb: 3, nh: 3, d: 20 }, cfg.sec || {}),
      code: cfg.code || 'tcvn', B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V', fc: cfg.fc || 20, fy: cfg.fy || 420,
      combos: cfg.combos || [[2350, 85, 'TH1'], [1250, 190, 'TH2'], [380, 178, 'TH3'], [1900, 125, 'TH4'], [900, 150, 'TH5'], [1600, 150, 'TH6']],
      cur: 0
    };
    var st = JSON.parse(JSON.stringify(D0));
    var Nmx = cfg.Nmax || 3500, Mmx = cfg.Mmax || 300, W = {};
    W.code = ui.select({ label: 'Tiêu chuẩn của biểu đồ', value: st.code, options: [['tcvn', 'TCVN 5574:2018 (Rb, Rs tính toán)'], ['aci', 'ACI 318-19 (φPn – φMn, đai thường)']], onChange: function (v) { st.code = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.sec.d), options: [16, 18, 20, 22, 25, 28].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.sec.d = +v; redraw(); } });
    W.B = ui.select({ label: 'TCVN: cấp bê tông', value: st.B, options: ['B20', 'B25', 'B30', 'B35', 'B40'].map(function (k) { return [k, k + ' (Rb = ' + F(L.TCVN_BT[k].Rb, 1) + ' MPa)']; }), onChange: function (v) { st.B = v; redraw(); } });
    W.cur = ui.select({ label: 'Tổ hợp đang chỉnh', value: '0', options: st.combos.map(function (c, i) { return [String(i), c[2]]; }), onChange: function (v) { st.cur = +v; W.N.set(st.combos[st.cur][0]); W.M.set(st.combos[st.cur][1]); redraw(); } });
    W.N = ui.slider({ label: 'N của tổ hợp (nén +)', min: -500, max: Nmx, step: 10, value: st.combos[0][0], unit: 'kN', onInput: function (v) { st.combos[st.cur][0] = v; redraw(); } });
    W.M = ui.slider({ label: '|M| của tổ hợp', min: 0, max: Mmx, step: 1, value: st.combos[0][1], unit: 'kN·m', onInput: function (v) { st.combos[st.cur][1] = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      W.code.value = st.code; W.d.value = String(st.sec.d); W.B.value = st.B; W.cur.value = '0';
      W.N.set(st.combos[0][0]); W.M.set(st.combos[0][1]); redraw();
    }, 'btn secondary');
    var out = ui.readout([['sec', 'Tiết diện, cốt thép'], ['nmax', 'Cặp Nmax – M tương ứng'], ['mmax', 'Cặp |M|max – N tương ứng'], ['emax', 'Cặp emax = |M|/N lớn nhất'], ['gov', 'Tổ hợp quyết định (k lớn nhất)']]);
    var g = {};
    function solve() {
      g.sec = L.rect(st.sec);
      g.mat = st.code === 'aci' ? L.aciMat(st.fc, st.fy, { tie: 'tied' }) : L.tcvnMat(st.B, st.thep);
      var des = st.code === 'aci';
      g.curve = L.curve(g.sec, g.mat, 90, { design: des });
      g.rows = st.combos.map(function (c, i) {
        var N = c[0], M = Math.abs(c[1]), chk = L.check(g.sec, g.mat, N, M, 0, { nTh: 4 });
        var Mc = L.Mcap(g.sec, g.mat, N, 90, { design: des });
        return { i: i, N: N, M: M, name: c[2], e: N > 0 ? M / N * 1000 : Infinity, k: chk.k, Mcap: Mc };
      });
      var by = function (f) { return g.rows.reduce(function (p, q) { return f(q) > f(p) ? q : p; }, g.rows[0]); };
      g.pN = by(function (r) { return r.N; });
      g.pM = by(function (r) { return r.M - 1e-6 * r.N; });
      g.pE = by(function (r) { return r.e; });
      g.gov = by(function (r) { return r.k; });
      var Mm = 10, Nhi = 10, Nlo = 0;
      g.curve.forEach(function (p) { Mm = Math.max(Mm, p.M); Nhi = Math.max(Nhi, p.N); Nlo = Math.min(Nlo, p.N); });
      g.rows.forEach(function (r) { Mm = Math.max(Mm, r.M); Nhi = Math.max(Nhi, r.N); Nlo = Math.min(Nlo, r.N); });
      var dN = Nhi - Nlo;
      g.bbox = [-Mm * 0.14, Nhi + dN * 0.12, Mm * 1.35, Nlo - dN * 0.1];
    }
    var B = GeoWidget.board2d(ui, { bbox: [-30, 3500, 300, -900], axis: false, grid: false, keepAspect: false, ratio: 0.85, maxH: 560,
      hint: 'Trục ngang: |M| (kN·m) · Trục đứng: N (kN) · Vòng tròn: tổ hợp quyết định · Nét ngang: từ điểm nội lực tới biên ở cùng N',
      aria: 'Biểu đồ tương tác với các tổ hợp nội lực và ba cặp nội lực nguy hiểm' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 5))), r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      board.setBoundingBox(g.bbox, false);
      var Mh = GeoWidget.mech(board, C), bb = g.bbox, x0 = bb[0], x1 = bb[2], y0 = bb[3], y1 = bb[1], k;
      var sx = nice(x1 - x0), sy = nice(y1 - y0);
      for (k = Math.ceil(x0 / sx) * sx; k <= x1; k += sx) { Mh.line([k, y0], [k, y1], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([k, 0], F(k, 0), { size: 11, color: C.muted, ay: 'top' }); }
      for (k = Math.ceil(y0 / sy) * sy; k <= y1; k += sy) { Mh.line([x0, k], [x1, k], { color: C.border, width: 1 }); if (Math.abs(k) > 1e-9) Mh.text([0, k], F(k, 0) + ' ', { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([x0, 0], [x1, 0], { color: C.muted, width: 1.5 }); Mh.line([0, y0], [0, y1], { color: C.muted, width: 1.5 });
      Mh.text([x1, 0], '|M| (kN·m) ', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([0, y1 - (y1 - y0) * 0.01], '  N (kN)', { size: 12, color: C.muted, ax: 'left', ay: 'top' });
      var col = st.code === 'aci' ? C.orange : C.blue, fill = st.code === 'aci' ? C.fillOrange : C.fillBlue;
      board.create('polygon', g.curve.map(function (p) { return [p.M, p.N]; }), { fixed: true, highlight: false, fillColor: fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('curve', [g.curve.map(function (p) { return p.M; }), g.curve.map(function (p) { return p.N; })], { strokeColor: col, strokeWidth: 3, fixed: true, highlight: false });
      // tia hằng số lệch tâm qua cặp emax
      var pe = g.pE;
      if (pe.N > 0) { var t = (y1 - y0) * 0.9 / Math.max(pe.N, 1), tt = Math.min(t, (x1 * 0.97) / Math.max(pe.M, 1)); Mh.line([0, 0], [pe.M * tt, pe.N * tt], { color: C.purple, width: 1.2, dash: 2 }); }
      // nét ngang của tổ hợp quyết định
      var gv = g.gov;
      if (gv.Mcap != null) Mh.line([gv.M, gv.N], [gv.Mcap, gv.N], { color: gv.k <= 1 ? C.green : C.red, width: 2, dash: 1 });
      board.create('point', [gv.M, gv.N], { fixed: true, highlight: false, withLabel: false, name: '', size: 11, strokeColor: gv.k <= 1 ? C.green : C.red, strokeWidth: 2.5, fillOpacity: 0, fillColor: 'none' });
      var dy = (y1 - y0) * 0.035;
      g.rows.forEach(function (r) {
        var tags = [];
        if (r === g.pN) tags.push('Nmax'); if (r === g.pM) tags.push('Mmax'); if (r === g.pE) tags.push('emax');
        var c = tags.length ? C.purple : C.muted;
        Mh.dot([r.M, r.N], { color: r.i === st.cur ? C.text : c, size: r.i === st.cur ? 5 : 4 });
        Mh.text([r.M + (x1 - x0) * 0.028, r.N + dy * 0.45], r.name + (tags.length ? ' · ' + tags.join(', ') : ''), { size: 12, color: c, ax: 'left', ay: 'bottom' });
      });
    }
    function redraw() {
      solve();
      var s = g.sec, f = function (r) { return r.name + ' (' + F(r.N, 0) + ' ; ' + F(r.M, 0) + '), e = ' + (isFinite(r.e) ? F(r.e, 0) + ' mm' : '∞') + ', k = ' + F(r.k, 3); };
      out('sec', s.b + '×' + s.h + ' mm ; ' + L.barsText(s) + ' (As = ' + F(s.As, 0) + ' mm²) ; ' + (st.code === 'aci' ? 'f\'c = ' + st.fc + ' MPa, fy = ' + st.fy + ' MPa' : st.B + ', ' + st.thep));
      out('nmax', f(g.pN)); out('mmax', f(g.pM)); out('emax', f(g.pE));
      var inPick = g.gov === g.pN || g.gov === g.pM || g.gov === g.pE;
      out('gov', g.gov.name + ', k = ' + F(g.gov.k, 3) + (g.gov.k <= 1 ? ' ✓ đạt' : ' ✗ không đạt') + (inPick ? '' : ' (không nằm trong ba cặp kinh điển)'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { gov: g.gov.name, k: g.gov.k, pN: g.pN.name, pM: g.pM.name, pE: g.pE.name, rows: g.rows.map(function (r) { return [r.name, +r.k.toFixed(3)]; }) }; };
    redraw();
  });
})();
