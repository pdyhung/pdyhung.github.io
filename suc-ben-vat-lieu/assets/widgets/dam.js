(function () {
  'use strict';
  /* Widget dầm dùng chung: đọc cấu hình JSON từ data-cfg, vẽ dầm, tải, phản lực và các biểu đồ V, M, độ võng y.
     Quy ước: M dương căng thớ dưới, vẽ phía trên trục; V = dM/dx; độ võng âm là hướng xuống. */
  var KEYLBL = { v: 'Độ lớn', x: 'Vị trí', x1: 'Bắt đầu', x2: 'Kết thúc', v2: 'Cường độ cuối' };
  GeoWidget.register('dam', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L = cfg.L || 6, show = cfg.show || ['V', 'M'], D = JSON.parse(JSON.stringify(cfg.loads || [])), sup0 = { L: cfg.L, xa: cfg.xa, xb: cfg.xb };
    var st = { loads: JSON.parse(JSON.stringify(D)), L: L, xa: cfg.xa, xb: cfg.xb, sec: 0 };
    var sliders = [];
    if (cfg.varL) sliders.push({ s: ui.slider({ label: 'Nhịp L', min: cfg.varL[0], max: cfg.varL[1], step: 0.1, value: L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; if (cfg.xb == null || cfg.xb === sup0.L) st.xb = v; st.loads.forEach(function (q, i) { ['x', 'x1', 'x2'].forEach(function (k) { if (q[k] != null) q[k] = Math.min(q[k], v); }); if (D[i].x2 === sup0.L) q.x2 = v; }); redraw(); } }), get: function () { return st.L; }, def: L });
    st.loads.forEach(function (q, i) {
      (q.s || []).forEach(function (k) {
        var isPos = k !== 'v' && k !== 'v2', unit = isPos ? 'm' : (q.t === 'P' ? 'kN' : q.t === 'w' ? 'kN/m' : 'kN·m');
        var mn = isPos ? 0 : (q.min != null ? q.min : 0), mx = isPos ? (cfg.varL ? cfg.varL[1] : L) : (q.max != null ? q.max : Math.max(1, 2 * Math.abs(q[k])));
        var lab = (KEYLBL[k] || k) + ' ' + (q.name || q.t);
        var s = ui.slider({ label: lab, min: mn, max: mx, step: isPos ? Math.max(0.05, Math.round(L / 120 * 20) / 20) : (mx - mn > 40 ? 1 : 0.5), value: q[k], decimals: isPos ? 2 : 1, unit: unit,
          onInput: function (v) { q[k] = v; if (q.t === 'w' && q.x2 < q.x1 + 0.05) { if (k === 'x1') q.x1 = Math.max(0, q.x2 - 0.05); else q.x2 = Math.min(st.L, q.x1 + 0.05); } redraw(); } });
        sliders.push({ s: s, get: function () { return q[k]; }, def: D[i][k], set: function (v) { q[k] = v; } });
      });
    });
    var secSel = null;
    if (cfg.design) {
      secSel = ui.select({ label: 'Chọn thép hình I', value: '0', options: GeoWidget.ISHAPES.map(function (s, i) { return [String(i), s.name + ' (S ≈ ' + GeoWidget.fmt(s.S / 1e3, 0) + '·10³ mm³)']; }), onChange: function (v) { st.sec = +v; redraw(); } });
    }
    var row = ui.row();
    if (cfg.design) ui.button(row, 'Chọn hình nhỏ nhất đạt', function () { var r = solve(), Sreq = need(r); var i = GeoWidget.ISHAPES.findIndex(function (s) { return s.S >= Sreq; }); st.sec = i < 0 ? GeoWidget.ISHAPES.length - 1 : i; secSel.value = String(st.sec); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.loads = JSON.parse(JSON.stringify(D)); st.L = L; st.xa = cfg.xa; st.xb = cfg.xb; var j = 0; if (cfg.varL) { sliders[0].s.set(L); j = 1; } st.loads.forEach(function (q, i) { (q.s || []).forEach(function (k) { sliders[j].s.set(D[i][k]); j++; }); }); if (secSel) { st.sec = 0; secSel.value = '0'; } redraw(); }, 'btn secondary');
    var rows = [['r', 'Phản lực']];
    if (show.indexOf('V') >= 0) rows.push(['v', 'Lực cắt lớn nhất |V|']);
    rows.push(['m', 'Mômen dương lớn nhất; âm lớn nhất']);
    if (show.indexOf('y') >= 0) rows.push(['y', 'Độ võng lớn nhất']);
    if (cfg.formula) rows.push(['f', 'M(x) bằng hàm kỳ dị (kN·m, x tính bằng m)']);
    if (cfg.S) rows.push(['s', 'Ứng suất lớn nhất σ = |M|max/S']);
    if (cfg.design) { rows.push(['n', 'S cần = |M|max/σ_cp']); rows.push(['k', 'Thép hình đã chọn']); }
    var out = ui.readout(rows);
    var nb = 1 + show.length;
    var B = GeoWidget.board2d(ui, { bbox: [-0.12 * L, 1.9, 1.1 * L, 1.4 - 3 * nb], axis: false, grid: false, keepAspect: false, ratio: Math.min(1.05, 0.32 + 0.22 * nb), maxH: 520,
      hint: cfg.hint || 'Trên cùng: dầm và tải. Các biểu đồ: giá trị dương vẽ phía trên trục', aria: 'Dầm, tải trọng và biểu đồ nội lực' });
    function clampLoads() { return st.loads.map(function (q) { var c = Object.assign({}, q); ['x', 'x1', 'x2'].forEach(function (k) { if (c[k] != null) c[k] = Math.min(c[k], st.L); }); return c; }); }
    function solve() { return GeoWidget.beamSolve({ L: st.L, sup: cfg.sup || 'ss', xa: st.xa, xb: st.xb, xm: cfg.xm, EI: cfg.EI || 1e4, loads: clampLoads() }); }
    function need(r) { return Math.max(Math.abs(r.extM.max), Math.abs(r.extM.min)) * 1e6 / cfg.design.sall; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = solve(), Ln = st.L, sx = 0.025 * L, sy = 0.32, i;
      var curve = function (pts, col, w, dash) { board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: col, strokeWidth: w || 2, dash: dash || 0, fixed: true, highlight: false }); };
      var tri = function (x, y, fill) { M.poly([[x, y], [x - sx, y - sy], [x + sx, y - sy]], { fill: fill || C.bg, color: C.text, width: 1.5 }); };
      /* dầm */
      M.poly([[0, -0.09], [Ln, -0.09], [Ln, 0.09], [0, 0.09]], { fill: C.fillBlue, color: C.text, width: 1.5 });
      var sup = cfg.sup || 'ss', xa = st.xa != null ? st.xa : 0, xb = st.xb != null ? st.xb : Ln;
      var wall = function (x, side) { M.line([x, -0.55], [x, 0.55], { color: C.text, width: 3 }); for (var k = 0; k < 5; k++) M.line([x, -0.5 + k * 0.25], [x + side * sx * 0.9, -0.35 + k * 0.25], { color: C.muted, width: 1 }); };
      if (sup === 'ss' || sup === 'cont') { tri(xa, -0.09); tri(xb, -0.09); M.line([xb - 1.3 * sx, -0.09 - sy - 0.08], [xb + 1.3 * sx, -0.09 - sy - 0.08], { color: C.text, width: 1.5 }); if (sup === 'cont') tri(cfg.xm != null ? cfg.xm : Ln / 2, -0.09); }
      if (sup === 'cant' || sup === 'pc' || sup === 'ff') wall(0, -1);
      if (sup === 'pc') { tri(xb, -0.09); M.line([xb - 1.3 * sx, -0.09 - sy - 0.08], [xb + 1.3 * sx, -0.09 - sy - 0.08], { color: C.text, width: 1.5 }); }
      if (sup === 'ff') wall(Ln, 1);
      /* tải */
      var wmax = 1; st.loads.forEach(function (q) { if (q.t === 'w') wmax = Math.max(wmax, Math.abs(q.v), Math.abs(q.v2 != null ? q.v2 : q.v)); });
      st.loads.forEach(function (q) {
        if (q.t === 'P') { M.force([q.x, 1.35], [q.x, 0.12], (q.name || 'P') + ' = ' + GeoWidget.fmt(q.v, 1), { labelAt: [q.x, 1.62], fontSize: 12 }); }
        else if (q.t === 'w') {
          var w2 = q.v2 != null ? q.v2 : q.v, h1 = 0.25 + 0.75 * q.v / wmax, h2 = 0.25 + 0.75 * w2 / wmax;
          if (q.x2 - q.x1 > 1e-6) {
            M.poly([[q.x1, 0.12], [q.x2, 0.12], [q.x2, 0.12 + h2], [q.x1, 0.12 + h1]], { fill: C.dark ? 'rgba(255,120,60,0.18)' : 'rgba(232,89,12,0.12)', color: C.red, width: 1.2 });
            var n = Math.max(2, Math.round((q.x2 - q.x1) / Ln * 14));
            for (i = 0; i <= n; i++) { var xx = q.x1 + (q.x2 - q.x1) * i / n, hh = h1 + (h2 - h1) * i / n; if (hh > 0.3) board.create('arrow', [[xx, 0.12 + hh], [xx, 0.13]], { strokeColor: C.red, strokeWidth: 1.3, lastArrow: { type: 2, size: 3 }, fixed: true, highlight: false }); }
            M.text([(q.x1 + q.x2) / 2, 0.12 + Math.max(h1, h2) + 0.25], (q.name || 'w') + ' = ' + (q.v2 != null && q.v2 !== q.v ? GeoWidget.fmt(q.v, 1) + '→' + GeoWidget.fmt(w2, 1) : GeoWidget.fmt(q.v, 1)) + ' kN/m', { color: C.red, size: 12 });
          }
        } else if (q.t === 'C') {
          var pts = [], cw = q.v >= 0; for (i = 0; i <= 24; i++) { var t = (cw ? 2.6 - 2.2 * i / 24 : 0.4 + 2.2 * i / 24) * Math.PI / 2 * 1.2; pts.push([q.x + 0.05 * L * Math.cos(t), 0.55 * Math.sin(t)]); }
          board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.red, strokeWidth: 2.5, lastArrow: { type: 2, size: 4 }, fixed: true, highlight: false });
          M.text([q.x, 0.95], (q.name || 'M₀') + ' = ' + GeoWidget.fmt(Math.abs(q.v), 1), { color: C.red, size: 12 });
        }
      });
      r.reac.forEach(function (q) { if (q.t === 'P' && Math.abs(q.v) > 1e-6) { var up = q.v < 0; M.force([q.x, up ? -1.25 : -0.5], [q.x, up ? -0.5 : -1.25], GeoWidget.fmt(Math.abs(q.v), 2), { color: C.green, labelAt: [q.x + 0.06 * L, -1.0], fontSize: 12, width: 2.5 }); } });
      /* biểu đồ */
      show.forEach(function (k, j) {
        var y0 = -3 * (j + 1) - 0.3, f = k === 'V' ? r.V : k === 'M' ? r.M : function (x) { return r.y(x) * 1000; };
        var ex = k === 'V' ? r.extV : k === 'M' ? r.extM : { max: r.extY.max * 1000, min: r.extY.min * 1000, xmax: r.extY.xmax, xmin: r.extY.xmin };
        var amp = Math.max(Math.abs(ex.max), Math.abs(ex.min), 1e-9), sc = 1.15 / amp;
        M.line([-0.02 * L, y0], [Ln + 0.02 * L, y0], { color: C.muted, width: 1 });
        var pts = r.xs.map(function (x) { return [x, y0 + f(x) * sc]; });
        var col = k === 'V' ? C.green : k === 'M' ? C.blue : C.orange;
        M.poly([[0, y0]].concat(pts).concat([[Ln, y0]]), { fill: k === 'V' ? (C.dark ? 'rgba(80,200,120,0.18)' : 'rgba(30,140,70,0.12)') : k === 'M' ? C.fillBlue : (C.dark ? 'rgba(255,150,60,0.15)' : 'rgba(232,89,12,0.1)'), color: col, width: 0 });
        curve(pts, col, 2.2);
        M.text([-0.06 * L, y0 + 0.9], k === 'V' ? 'V (kN)' : k === 'M' ? 'M (kN·m)' : 'y (mm)', { color: col, size: 12, ax: 'left' });
        if (Math.abs(ex.max) > amp * 0.02 && ex.max > 0) { M.dot([ex.xmax, y0 + ex.max * sc], { color: col, size: 2.5 }); M.text([ex.xmax, y0 + ex.max * sc + 0.3], GeoWidget.fmt(ex.max, 2), { color: col, size: 12 }); }
        if (Math.abs(ex.min) > amp * 0.02 && ex.min < 0) { M.dot([ex.xmin, y0 + ex.min * sc], { color: col, size: 2.5 }); M.text([ex.xmin, y0 + ex.min * sc - 0.3], GeoWidget.fmt(ex.min, 2), { color: col, size: 12 }); }
      });
    }
    function redraw() {
      var r = solve(), parts = [];
      r.reac.forEach(function (q) { if (Math.abs(q.v) < 1e-9 && q.t === 'C') return; parts.push(q.t === 'P' ? 'R_' + q.r + ' = ' + GeoWidget.fmt(-q.v, 2) + ' kN' + (q.v > 1e-9 ? ' (hướng xuống)' : '') : 'M_' + q.r + ' = ' + GeoWidget.fmt(Math.abs(q.v), 2) + ' kN·m (' + (q.v > 0 ? 'thuận' : 'ngược') + ' chiều kim đồng hồ)'); });
      out('r', parts.join('; '));
      if (show.indexOf('V') >= 0) out('v', GeoWidget.fmt(Math.max(Math.abs(r.extV.max), Math.abs(r.extV.min)), 2) + ' kN');
      out('m', (r.extM.max > 1e-6 ? GeoWidget.fmt(r.extM.max, 2) + ' kN·m tại x = ' + GeoWidget.fmt(r.extM.xmax, 2) + ' m' : 'không có') + '; ' + (r.extM.min < -1e-6 ? GeoWidget.fmt(r.extM.min, 2) + ' kN·m tại x = ' + GeoWidget.fmt(r.extM.xmin, 2) + ' m' : 'không có'));
      if (show.indexOf('y') >= 0) { var ym = Math.abs(r.extY.min) > Math.abs(r.extY.max) ? [r.extY.min, r.extY.xmin] : [r.extY.max, r.extY.xmax]; out('y', GeoWidget.fmt(ym[0] * 1000, 2) + ' mm tại x = ' + GeoWidget.fmt(ym[1], 2) + ' m'); }
      if (cfg.formula) {
        var tl = [], f2 = function (v) { return GeoWidget.fmt(Math.abs(v), 2); }, br = function (a) { return a < 1e-9 ? 'x' : '⟨x − ' + GeoWidget.fmt(a, 2) + '⟩'; };
        var add = function (a, v, txt, o) { if (Math.abs(v) < 1e-9 || a >= st.L - 1e-9) return; tl.push({ a: a, v: v, txt: txt, o: o }); };
        r.items.forEach(function (q) {
          if (q.t === 'P') add(q.x, -q.v, br(q.x) + (q.x < 1e-9 ? '' : '¹'), q.r ? 0 : 1);
          else if (q.t === 'C') add(q.x, q.v, q.x < 1e-9 ? '' : '⟨x − ' + GeoWidget.fmt(q.x, 2) + '⟩⁰', q.r ? 0 : 1);
          else if (q.t === 'w' && (q.v2 == null || q.v2 === q.v) && q.x2 - q.x1 > 1e-9) { add(q.x1, -q.v / 2, br(q.x1) + '²', 2); add(q.x2, q.v / 2, br(q.x2) + '²', 3); }
        });
        tl.sort(function (p, q) { return p.a - q.a || p.o - q.o; });
        var terms = tl.map(function (t, i) { return (t.v < 0 ? (i ? ' − ' : '−') : (i ? ' + ' : '')) + f2(t.v) + t.txt; });
        out('f', 'M = ' + (terms.join('') || '0'));
      }
      var Mabs = Math.max(Math.abs(r.extM.max), Math.abs(r.extM.min));
      if (cfg.S) out('s', GeoWidget.fmt(Mabs * 1e6 / cfg.S, 1) + ' MPa');
      if (cfg.design) {
        var Sreq = need(r), s = GeoWidget.ISHAPES[st.sec], sig = Mabs * 1e6 / s.S, ok = sig <= cfg.design.sall;
        out('n', GeoWidget.fmt(Sreq / 1e3, 1) + '·10³ mm³ (σ_cp = ' + cfg.design.sall + ' MPa)');
        out('k', s.name + ': σ = ' + GeoWidget.fmt(sig, 1) + ' MPa ' + (ok ? '✓ đạt' : '✗ không đạt'));
      }
      if (B) B.build(draw);
    }
    if (cfg.design) { var r0 = solve(), q0 = need(r0), i0 = GeoWidget.ISHAPES.findIndex(function (s) { return s.S >= q0; }); st.sec = i0 < 0 ? 0 : i0; secSel.value = String(st.sec); }
    redraw();
    el.__debug = function () { var r = solve(); return { st: st, M: r.extM, V: r.extV }; };
  });
})();
