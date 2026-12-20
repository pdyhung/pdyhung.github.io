/* ch04 bài 4: cột rỗng hai nhánh (chữ [ hoặc chữ I) nén đúng tâm, bản giằng — khoảng cách nhánh theo điều kiện đồng ổn định λ0x ≈ λy.
   Quy ước: y–y là trục thực (cắt qua hai nhánh), x–x là trục ảo (nằm giữa hai nhánh). Mặc định: Ví dụ 1 (2[30, N = 1500 kN, l0 = 7 m, λ1 = 30, b = 340 mm). */
(function () {
  'use strict';
  GeoWidget.register('ch04_cot_rong', function (ui, el) {
    var S = GeoWidget.Steel, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D = { t: 'C', C: 'C30', I: 'I30', N: 1500, lx: 7, ly: 7, l1: 30, b: 340, g: 'CCT38' };
    var st = Object.assign({}, D), ctl = {};
    var sT = ui.select({ label: 'Loại nhánh', value: st.t, options: [['C', 'Hai thép chữ [ (cánh quay vào trong)'], ['I', 'Hai thép chữ I cán']], onChange: function (v) { st.t = v; fill(); redraw(); } });
    var sB = ui.select({ label: 'Số hiệu nhánh', value: st.C, options: [], onChange: function (v) { st[st.t] = v; redraw(); } });
    function fill() {
      var list = st.t === 'C' ? L4.CHANNELS.map(function (n) { return [n, '[' + n.slice(1) + ' (GOST 8240-89)']; }) : S.IBEAMS.map(function (n) { return [n, 'I' + n.slice(1) + ' (GOST 8239-89)']; });
      sB.innerHTML = ''; list.forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; sB.appendChild(x); });
      sB.value = st[st.t];
    }
    fill();
    function mk(k, lab, mn, mx, stp, dec, u) { ctl[k] = ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); }
    mk('N', 'Lực nén N', 200, 5000, 10, 0, 'kN');
    mk('lx', 'l₀x (cong quanh trục ảo x)', 2, 14, 0.1, 1, 'm');
    mk('ly', 'l₀y (cong quanh trục thực y)', 2, 14, 0.1, 1, 'm');
    mk('l1', 'Độ mảnh nhánh λ₁ (giả thiết, bản giằng)', 15, 40, 1, 0, '');
    mk('b', 'Bề rộng cột b (mép ngoài hai nhánh)', 150, 900, 5, 0, 'mm');
    var row = ui.row();
    ui.button(row, '⇔ Đặt b theo đồng ổn định', function () { var r = calc(); if (isFinite(r.byc)) { st.b = Math.ceil(r.byc / 10) * 10; ctl.b.set(st.b); redraw(); } }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sT.value = st.t; fill(); redraw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Một nhánh: A₁ (cm²); iₓ₁ (thực); i₁ (riêng)'], ['y', 'Trục thực: λy = l₀y/iₓ₁; φ'], ['q', 'Đồng ổn định: λx,yc = √(λy² − λ₁²); b_yc'],
      ['x', 'Trục ảo: c (mm); iₓ (cm); λx'], ['o', 'λ₀x = √(λx² + λ₁²) so với λy'], ['s', 'φ (theo λ_max); σ = N/(φA)'], ['r', 'Tỉ số N/(φAfγ_c)'], ['k', 'Khe hở giữa hai nhánh; khoảng thông thủy bản giằng l₁ = λ₁i₁']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.2, 3.6, 5.2, -3.6], axis: false, grid: false, keepAspect: true, ratio: 0.64, maxH: 420,
      hint: 'Mặt cắt cột rỗng vẽ theo tỉ lệ · Nét đứt cam: bản giằng · y–y: trục thực · x–x: trục ảo', aria: 'Mặt cắt cột rỗng hai nhánh' });
    function br() {
      if (st.t === 'C') { var c = L4.C(st.C); return { A: c.A, ix: c.ix, i1: c.iy, I1: c.Iy, z0: c.z0 * 10, d: c, w: c.b }; }
      var s = S.I(st.I); return { A: s.A, ix: s.ix, i1: s.iy, I1: s.Iy, z0: s.b / 2, d: s, w: s.b };
    }
    function calc() {
      var n = br(), f = S.grade(st.g, n.d.tf).f, A = 2 * n.A;
      var ly = st.ly * 100 / n.ix, lxr = Math.sqrt(Math.max(0, ly * ly - st.l1 * st.l1)), ixr = st.lx * 100 / lxr;
      var cyc = 2 * Math.sqrt(Math.max(0, ixr * ixr - n.i1 * n.i1)) * 10, byc = cyc + 2 * n.z0;
      var c = st.b - 2 * n.z0, Ix = 2 * (n.I1 + n.A * Math.pow(c / 20, 2)), ix = Math.sqrt(Ix / A), lx = st.lx * 100 / ix;
      var l0 = Math.sqrt(lx * lx + st.l1 * st.l1), lm = Math.max(l0, ly), phi = S.phi(lm, f), sig = st.N * 1000 / (phi * A * 100);
      var gap = st.t === 'C' ? st.b - 2 * n.w : c - n.w;
      return { n: n, f: f, A: A, ly: ly, phiy: S.phi(ly, f), lxr: lxr, byc: byc, c: c, ix: ix, lx: lx, l0: l0, lm: lm, phi: phi, sig: sig, r: sig / f, gap: gap, l1len: st.l1 * n.i1 };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), d = r.n.d, sc = Math.min(6.4 / st.b, 4.0 / d.h), half = st.b * sc / 2, i;
      if (st.t === 'C') { L4.drawC(M, C, -half, 0, sc, d, 1); L4.drawC(M, C, half, 0, sc, d, -1); }
      else { L4.drawI(M, C, -r.c * sc / 2, 0, sc, d); L4.drawI(M, C, r.c * sc / 2, 0, sc, d); }
      var yb = d.h * sc / 2 + 0.06;
      board.create('polygon', [[-half - 0.05, yb], [half + 0.05, yb], [half + 0.05, yb + 0.12], [-half - 0.05, yb + 0.12]], { fillColor: C.fillOrange, fillOpacity: 1, borders: { strokeColor: C.orange, dash: 2, strokeWidth: 1.2, fixed: true, highlight: false }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[-half - 0.05, -yb], [half + 0.05, -yb], [half + 0.05, -yb - 0.12], [-half - 0.05, -yb - 0.12]], { fillColor: C.fillOrange, fillOpacity: 1, borders: { strokeColor: C.orange, dash: 2, strokeWidth: 1.2, fixed: true, highlight: false }, vertices: { visible: false }, fixed: true, highlight: false });
      M.line([-half - 0.6, 0], [half + 0.6, 0], { color: C.green, width: 1.2, dash: 3 }); M.text([half + 0.85, 0], 'y', { color: C.green });
      M.line([0, -yb - 0.15], [0, yb + 0.3], { color: C.purple, width: 1.2, dash: 3 }); M.text([0.28, yb + 0.42], 'x', { color: C.purple });
      [-1, 1].forEach(function (s) { var xc = s * r.c * sc / 2; M.line([xc, -yb - 0.35], [xc, yb + 0.35], { color: C.muted, width: 1, dash: 1 }); });
      M.dim([-r.c * sc / 2, -yb - 0.25], [r.c * sc / 2, -yb - 0.25], 'c = ' + fmt(r.c, 0), [0, -0.35], { size: 12 });
      M.dim([-half, yb + 0.15], [half, yb + 0.15], 'b = ' + st.b, [0, 0.8], { size: 12 });
      M.text([-half - 0.2, -yb - 1.3], (st.t === 'C' ? '2[' + st.C.slice(1) : '2I' + st.I.slice(1)) + ': A = ' + fmt(r.A, 1) + ' cm²', { size: 13, ax: 'left' });
      M.text([half + 0.2, -yb - 1.3], 'λ₀x = ' + fmt(r.l0, 1) + ' · λy = ' + fmt(r.ly, 1), { size: 13, ax: 'right', color: r.l0 <= r.ly ? C.green : C.purple });
    }
    function redraw() {
      var r = calc();
      out('n', fmt(r.n.A, 1) + '; ' + fmt(r.n.ix, 2) + '; ' + fmt(r.n.i1, 2) + ' cm');
      out('y', fmt(r.ly, 1) + '; ' + fmt(r.phiy, 3) + (r.ly > 120 ? ' (> 120 ✗)' : ''));
      out('q', fmt(r.lxr, 1) + '; ' + (isFinite(r.byc) && r.lxr > 0 ? fmt(r.byc, 0) + ' mm' : '—'));
      out('x', fmt(r.c, 0) + '; ' + fmt(r.ix, 2) + '; ' + fmt(r.lx, 1));
      out('o', fmt(r.l0, 1) + (r.l0 <= r.ly ? ' ≤ ' : ' > ') + fmt(r.ly, 1) + (r.l0 <= r.ly ? ' (trục thực quyết định)' : ' (trục ảo quyết định)'));
      out('s', fmt(r.phi, 3) + '; ' + fmt(r.sig, 1) + ' MPa');
      out('r', L4.ratio(r.r));
      out('k', fmt(r.gap, 0) + ' mm' + (r.gap < 100 ? ' (< 100 mm: khó sơn ✗)' : '') + '; ' + fmt(r.l1len, 1) + ' cm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
