(function () {
  'use strict';
  /* Tương tác khung – giằng: khung ba nhịp nối cứng, nhịp giữa có giằng chữ X. Lực cắt mỗi tầng tách thành phần do các cột (khung)
     và phần do thanh giằng gánh. So sánh chuyển vị đỉnh với khung riêng và giằng riêng.
     cfg: {"ns":12,"F":20,"Ic":25000,"Ad":30} */
  GeoWidget.register('ch03_khung_giang', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { ns: cfg.ns || 12, F: cfg.F != null ? cfg.F : 20, Ic: cfg.Ic || 25000, Ad: cfg.Ad || 30 };
    var st = JSON.parse(JSON.stringify(D0)), NB = 3, H1 = 3.6, B = 6, L3 = GeoWidget.ch03, sl = {};
    function S(k, label, min, max, step, unit) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('ns', 'Số tầng (cao 3,6 m mỗi tầng)', 3, 20, 1, '');
    S('F', 'Lực gió mỗi sàn F (mái F/2)', 4, 60, 2, 'kN');
    S('Ic', 'Mômen quán tính cột I_c', 8000, 60000, 1000, 'cm⁴');
    S('Ad', 'Diện tích một thanh giằng A_d', 6, 60, 2, 'cm²');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['s1', 'Tầng 1: khung / giằng gánh'], ['st', 'Tầng trên cùng: khung / giằng gánh'], ['top', 'Δ đỉnh: khung – giằng'], ['sep', 'Δ đỉnh nếu chỉ có khung / chỉ có giằng']]);
    var R = {}, RATIO = 0.8, MAXH = 560;
    function Fa() { var a = []; for (var k = 1; k <= st.ns; k++) a.push(k === st.ns ? st.F / 2 : st.F); return a; }
    function mk(beam, brace, base) { return L3.frame({ ns: st.ns, nb: NB, h: H1, b: B, F: Fa(), Ic: st.Ic * 1e-8, Ib: 2.3e-4, Ac: 0.0149, Ad: st.Ad * 1e-4, beam: beam, brace: brace, braceBays: [1], base: base }); }
    function compute() {
      var md = mk('rigid', 'X', 'fixed'), r = GeoWidget.Frame.solve(md);
      var mf = mk('rigid', 'none', 'fixed'), rf = GeoWidget.Frame.solve(mf), mb = mk('pin', 'X', 'pin'), rb = GeoWidget.Frame.solve(mb);
      R = { md: md, r: r, sh: r.ok ? L3.shares(md, r) : null, top: r.ok ? L3.drifts(md, r).u[st.ns] : NaN,
        topF: rf.ok ? L3.drifts(mf, rf).u[st.ns] : NaN, topB: rb.ok ? L3.drifts(mb, rb).u[st.ns] : NaN };
    }
    var f1 = function (x) { return GeoWidget.fmt(x, 1); };
    function pct(s) { var V = s.col + s.br; return f1(s.col) + ' / ' + f1(s.br) + ' kN (' + GeoWidget.fmt(100 * s.col / V, 0) + '% / ' + GeoWidget.fmt(100 * s.br / V, 0) + '%)'; }
    function readouts() {
      if (!R.sh) return;
      out('s1', pct(R.sh[1])); out('st', pct(R.sh[st.ns]));
      out('top', f1(R.top) + ' mm (H/' + Math.round(st.ns * H1 * 1000 / R.top) + ')');
      out('sep', f1(R.topF) + ' / ' + f1(R.topB) + ' mm');
    }
    function bbox() { var H = st.ns * H1, w = NB * B + 24; return [-4, H + 3.2, w + 1, -2.6]; }
    var Bd = GeoWidget.board2d(ui, { bbox: L3.fit(ui, bbox(), RATIO, MAXH), axis: false, grid: false, ratio: RATIO, maxH: MAXH,
      hint: 'Trái: hình biến dạng của khung – giằng. Phải: lực cắt từng tầng do khung (cam) và do giằng (tím) gánh; thanh sang trái nghĩa là đẩy ngược chiều gió.', aria: 'Phân chia lực cắt tầng giữa khung và giằng' });
    function draw(board, C) {
      if (!R.r.ok) return;
      var H = st.ns * H1, size = Math.max(NB * B, H) / 45;
      GeoWidget.drawFrame(board, C, R.md, R.r, { size: size, diagram: 'def', defScale: 1.4, values: false, showReactions: false });
      var M = GeoWidget.mech(board, C), x0 = NB * B + 13.5, mx = 0;
      for (var s = 1; s <= st.ns; s++) mx = Math.max(mx, Math.abs(R.sh[s].col), Math.abs(R.sh[s].br));
      var sc = 8.5 / (mx || 1), t = Math.min(1.1, H1 * 0.32);
      M.line([x0, 0], [x0, H], { color: C.muted, width: 1.2 });
      for (s = 1; s <= st.ns; s++) {
        var y = (s - 0.5) * H1;
        L3.hbar(M, x0, y + t * 0.55, R.sh[s].col * sc, t, { fill: C.orange, color: C.orange });
        L3.hbar(M, x0, y - t * 0.55, R.sh[s].br * sc, t, { fill: C.purple, color: C.purple });
        if (st.ns <= 12 || s === 1 || s === st.ns) M.text([x0 - 10.6, y], 'tầng ' + s, { color: C.muted, size: 11, ax: 'left' });
      }
      M.text([x0 + 0.3, H + 1.6], 'khung', { color: C.orange, size: 12, ax: 'left' });
      M.text([x0 + 4.3, H + 1.6], 'giằng', { color: C.purple, size: 12, ax: 'left' });
      M.text([x0 + 8.5, -1.2], f1(mx) + ' kN', { color: C.muted, size: 11 });
      M.line([x0 + 8.5, -0.25], [x0 + 8.5, 0.25], { color: C.muted, width: 1 });
      M.text([x0, -1.2], '0', { color: C.muted, size: 11 });
    }
    function redraw() { compute(); readouts(); if (Bd) { Bd.build(draw); if (Bd.board) Bd.board.setBoundingBox(L3.fit(ui, bbox(), RATIO, MAXH), true); } }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
