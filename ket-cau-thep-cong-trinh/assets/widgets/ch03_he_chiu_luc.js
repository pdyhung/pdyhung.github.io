(function () {
  'use strict';
  /* So sánh ba hệ chịu lực ngang của nhà nhiều tầng thép: khung cứng, hệ giằng (dầm khớp + giằng chữ X ở nhịp giữa),
     khung – giằng. Giải bằng GeoWidget.Frame.solve (có biến dạng dọc cột), vẽ khung và đường chuyển vị theo chiều cao của cả ba hệ.
     cfg: {"sys":"khung","ns":6,"F":20,"Ic":25000,"Ad":30} */
  GeoWidget.register('ch03_he_chiu_luc', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { sys: cfg.sys || 'khung', ns: cfg.ns || 6, F: cfg.F != null ? cfg.F : 20, Ic: cfg.Ic || 25000, Ad: cfg.Ad || 30, diag: 'def' };
    var st = JSON.parse(JSON.stringify(D0)), NB = 3, H1 = 3.6, B = 6, L3 = GeoWidget.ch03;
    var NAME = { khung: 'Khung cứng (dầm – cột nối cứng)', giang: 'Hệ giằng (dầm khớp, giằng chữ X)', khunggiang: 'Khung – giằng (nối cứng + giằng X)' };
    var COLK = { khung: 'orange', giang: 'purple', khunggiang: 'green' };
    var selS = ui.select({ label: 'Hệ chịu lực', value: st.sys, options: [['khung', NAME.khung], ['giang', NAME.giang], ['khunggiang', NAME.khunggiang]], onChange: function (v) { st.sys = v; redraw(); } });
    var sl = {};
    function S(k, label, min, max, step, unit) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('ns', 'Số tầng (cao 3,6 m mỗi tầng)', 2, 15, 1, '');
    S('F', 'Lực gió mỗi sàn F (mái F/2)', 0, 60, 2, 'kN');
    S('Ic', 'Mômen quán tính cột I_c', 8000, 60000, 1000, 'cm⁴');
    S('Ad', 'Diện tích một thanh giằng A_d', 10, 60, 2, 'cm²');
    var selD = ui.select({ label: 'Hiển thị trên khung', value: st.diag, options: [['def', 'Hình biến dạng'], ['M', 'Mômen uốn M'], ['N', 'Lực dọc N']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.sys = D0.sys; selS.value = D0.sys; st.diag = D0.diag; selD.value = D0.diag; redraw(); }, 'btn secondary');
    var out = ui.readout([['top', 'Chuyển vị đỉnh Δ'], ['ratio', 'Tỷ số H/Δ'], ['drift', 'Lệch tầng lớn nhất δ'], ['mc', 'Mômen lớn nhất ở cột tầng 1'], ['nd', 'Lực lớn nhất trong thanh giằng'], ['share', 'Tầng 1: khung gánh / giằng gánh'], ['cmp', 'Chuyển vị đỉnh của ba hệ']]);
    var cur = {}, all = {}, RATIO = 0.78, MAXH = 540;
    function Fa() { var a = []; for (var k = 1; k <= st.ns; k++) a.push(k === st.ns ? st.F / 2 : st.F); return a; }
    function build(sys) {
      return L3.frame({ ns: st.ns, nb: NB, h: H1, b: B, F: Fa(), Ic: st.Ic * 1e-8, Ib: 2.3e-4, Ac: 0.0149, Ad: st.Ad * 1e-4,
        beam: sys === 'giang' ? 'pin' : 'rigid', brace: sys === 'khung' ? 'none' : 'X', braceBays: [1], base: sys === 'giang' ? 'pin' : 'fixed' });
    }
    function compute() {
      ['khung', 'giang', 'khunggiang'].forEach(function (s) { var md = build(s), r = GeoWidget.Frame.solve(md); all[s] = { md: md, r: r, d: r.ok ? L3.drifts(md, r) : null }; });
      cur = all[st.sys];
    }
    var f1 = function (x) { return GeoWidget.fmt(x, 1); };
    function readouts() {
      var md = cur.md, r = cur.r, H = st.ns * H1;
      if (!r.ok) { out('top', '—'); return; }
      var d = cur.d, top = d.u[st.ns], dm = Math.max.apply(null, d.d), mc = 0, nd = 0;
      md.cols.forEach(function (c) { if (c.s === 1) { var m = r.mem[c.m]; mc = Math.max(mc, Math.abs(m.M(0)), Math.abs(m.M(m.L))); } });
      md.braces.forEach(function (b) { nd = Math.max(nd, Math.abs(r.mem[b.m].N(1))); });
      out('top', f1(top) + ' mm');
      out('ratio', top > 1e-6 ? 'H/' + Math.round(H * 1000 / top) + (H * 1000 / top < 500 ? '  (vượt H/500 minh họa)' : '  (đạt H/500 minh họa)') : '—');
      out('drift', dm > 1e-6 ? f1(dm) + ' mm = h/' + Math.round(H1 * 1000 / dm) : '—');
      out('mc', f1(mc) + ' kN·m');
      out('nd', md.braces.length ? f1(nd) + ' kN' : 'không có giằng');
      var sh = L3.shares(md, r)[1], V = sh.col + sh.br;
      out('share', V > 1e-6 ? Math.round(100 * sh.col / V) + '% / ' + Math.round(100 * sh.br / V) + '%' : '—');
      out('cmp', ['khung', 'giang', 'khunggiang'].map(function (s) { var a = all[s]; return (s === 'khung' ? 'khung ' : s === 'giang' ? 'giằng ' : 'khung–giằng ') + (a.r.ok ? f1(a.d.u[st.ns]) : '—'); }).join(' · ') + ' mm');
    }
    var W = NB * B, gap = 3.5, PW = 9;
    function bbox() { var H = st.ns * H1, w = W + gap + PW, ww = Math.max(w, H * 1.05), pad = 0.08 * ww; return [-pad - 1.5, H + pad + 1.2, ww + pad, -pad - 1.4]; }
    var Bd = GeoWidget.board2d(ui, { bbox: L3.fit(ui, bbox(), RATIO, MAXH), axis: false, grid: false, ratio: RATIO, maxH: MAXH,
      hint: 'Bên trái: khung đang chọn (giằng ở nhịp giữa). Bên phải: chuyển vị các sàn theo chiều cao của cả ba hệ, cùng một tỷ lệ.', aria: 'Khung nhiều tầng chịu gió và đường chuyển vị theo chiều cao của ba hệ chịu lực' });
    function draw(board, C) {
      var md = cur.md, r = cur.r, H = st.ns * H1, size = Math.max(W, H) / 40;
      if (!r.ok) return;
      GeoWidget.drawFrame(board, C, md, r, { size: size, diagram: st.diag, scale: 0.28 * B, defScale: 1.6, values: false, showReactions: false });
      var M = GeoWidget.mech(board, C);
      M.text([-size * 3.2, H + size * 1.3], 'F = ' + GeoWidget.fmt(st.F, 0) + ' kN/sàn', { color: C.red, size: 12, ax: 'left' });
      // đồ thị chuyển vị theo chiều cao
      var x0 = W + gap, umax = 1e-9;
      ['khung', 'giang', 'khunggiang'].forEach(function (s) { if (all[s].r.ok) umax = Math.max(umax, all[s].d.u[st.ns]); });
      var sx = (PW - 0.6) / umax;
      M.line([x0, 0], [x0, H + 0.6], { color: C.muted, width: 1.2 }); M.line([x0, 0], [x0 + PW, 0], { color: C.muted, width: 1.2 });
      for (var k = 1; k <= st.ns; k++) M.line([x0 - 0.15, k * H1], [x0 + 0.15, k * H1], { color: C.muted, width: 1 });
      M.text([x0 + PW, -0.75], 'u (mm)', { color: C.muted, size: 12, ax: 'right' });
      M.text([x0 + 0.1, -0.75], '0', { color: C.muted, size: 12, ax: 'left' });
      M.text([x0 + PW - 0.6, -1.5], GeoWidget.fmt(umax, 1), { color: C.muted, size: 11 });
      M.line([x0 + PW - 0.6, -0.12], [x0 + PW - 0.6, 0.12], { color: C.muted, width: 1 });
      var order = ['khung', 'giang', 'khunggiang'].filter(function (s) { return s !== st.sys; }).concat([st.sys]);
      order.forEach(function (s) {
        var a = all[s]; if (!a.r.ok) return;
        var xs = [], ys = [];
        for (var k = 0; k <= st.ns; k++) { xs.push(x0 + a.d.u[k] * sx); ys.push(k * H1); }
        board.create('curve', [xs, ys], { strokeColor: C[COLK[s]], strokeWidth: s === st.sys ? 3.5 : 1.8, dash: s === st.sys ? 0 : 2, fixed: true, highlight: false });
        xs.forEach(function (x, i) { if (i) M.dot([x, ys[i]], { size: s === st.sys ? 2.5 : 1.5, color: C[COLK[s]] }); });
      });
      var lx = x0 + 0.42 * PW, dy = Math.max(0.55, 1.6 * size);
      [['khung', 'khung'], ['giang', 'giằng'], ['khunggiang', 'khung–giằng']].forEach(function (p, i) {
        var y = (0.06 * H + 0.3) + (2 - i) * dy;
        M.line([lx, y], [lx + 1, y], { color: C[COLK[p[0]]], width: 3 });
        M.text([lx + 1.2, y], p[1], { color: C[COLK[p[0]]], size: 12, ax: 'left' });
      });
    }
    function redraw() {
      compute(); readouts();
      if (Bd) { Bd.build(draw); if (Bd.board) Bd.board.setBoundingBox(L3.fit(ui, bbox(), RATIO, MAXH), true); }
    }
    redraw();
    el.__debug = function () { return { st: st, all: all }; };
  });
})();
