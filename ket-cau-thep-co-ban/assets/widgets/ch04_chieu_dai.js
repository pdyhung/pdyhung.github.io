/* ch04 bài 1: liên kết hai đầu cột, hệ số μ, chiều dài tính toán, độ mảnh và dạng mất ổn định.
   Mặc định: Ví dụ 1 (I30 cao 6 m, hai đầu khớp, có giằng giữa chiều cao theo phương yếu). */
(function () {
  'use strict';
  var END = {
    kk: ['Hai đầu khớp (μ = 1)', 1], nk: ['Chân ngàm, đầu khớp (μ = 0,7)', 0.7], nn: ['Hai đầu ngàm (μ = 0,5)', 0.5],
    nt: ['Chân ngàm, đầu tự do (μ = 2)', 2], ng: ['Chân ngàm, đầu ngàm trượt ngang (μ = 1)', 1]
  };
  function shape(k, s) {
    if (k === 'kk') return Math.sin(Math.PI * s);
    if (k === 'nt') return 1 - Math.cos(Math.PI * s / 2);
    if (k === 'nn') return (1 - Math.cos(2 * Math.PI * s)) / 2;
    if (k === 'ng') return (1 - Math.cos(Math.PI * s)) / 2;
    var q = 4.4934; return (Math.sin(q * s) - q * Math.cos(q * s) - q * s + q) / 6.283;
  }
  GeoWidget.register('ch04_chieu_dai', function (ui, el) {
    var S = GeoWidget.Steel, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var SECS = S.IBEAMS.map(function (n) { return [n, 'I cán ' + n.slice(1)]; }).concat([['T1', 'I tổ hợp 300×8 + 2(250×12)'], ['T2', 'I tổ hợp 300×8 + 2(300×14)']]);
    function sec(n) {
      if (n === 'T1' || n === 'T2') {
        var d = n === 'T1' ? [300, 8, 250, 12] : [300, 8, 300, 14], g = S.builtI(d[0], d[1], d[2], d[3]);
        return { h: g.h, b: d[2], tw: d[1], tf: d[3], A: g.A / 100, Ix: g.Ix / 1e4, Iy: g.Iy / 1e4, ix: g.ix / 10, iy: g.iy / 10 };
      }
      return S.I(n);
    }
    var D = { e: 'kk', s: 'I30', L: 6, br: true, g: 'CCT38' };
    var st = Object.assign({}, D);
    var sE = ui.select({ label: 'Liên kết hai đầu', value: st.e, options: Object.keys(END).map(function (k) { return [k, END[k][0]]; }), onChange: function (v) { st.e = v; redraw(); } });
    var sS = ui.select({ label: 'Tiết diện', value: st.s, options: SECS, onChange: function (v) { st.s = v; redraw(); } });
    var sL = ui.slider({ label: 'Chiều cao cột L', min: 2, max: 12, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var cB = ui.checkbox(' Giằng giữa chiều cao theo phương yếu (trục y)', st.br, function (v) { st.br = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sE.value = st.e; sS.value = st.s; sL.set(st.L); cB.checked = st.br; redraw(); }, 'btn secondary');
    var out = ui.readout([['l0', 'μ; l₀x; l₀y'], ['i', 'ix; iy (cm)'], ['lam', 'λx; λy'], ['chk', 'λ_max so với [λ] = 120'], ['lb', 'λ̄ = λ_max √(f/E); φ'], ['cr', 'N_cr Euler (phương quyết định); σ_cr']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4.4, 4.2, 6.2, -3.6], axis: false, grid: false, keepAspect: true, ratio: 0.62, maxH: 420,
      hint: 'Trái: dạng mất ổn định (nét xanh: quanh trục x, nét cam: quanh trục y). Phải: tiết diện và hai trục quán tính', aria: 'Cột với liên kết hai đầu, dạng mất ổn định và tiết diện' });
    function calc() {
      var g = sec(st.s), mu = END[st.e][1], br = st.br && st.e !== 'nt';
      var l0x = mu * st.L, l0y = br ? st.L / 2 : mu * st.L;
      var lx = l0x * 100 / g.ix, ly = l0y * 100 / g.iy, lm = Math.max(lx, ly), f = S.grade(st.g).f, fy = S.grade(st.g).fy;
      var gov = ly >= lx ? 'y' : 'x', I = gov === 'y' ? g.Iy : g.Ix, l0 = gov === 'y' ? l0y : l0x;
      var Ncr = Math.PI * Math.PI * S.E * I * 1e4 / Math.pow(l0 * 1000, 2) / 1000;
      return { g: g, mu: mu, br: br, l0x: l0x, l0y: l0y, lx: lx, ly: ly, lm: lm, gov: gov, lb: S.lamBar(lm, f), phi: S.phi(lm, f), Ncr: Ncr, scr: Ncr * 1000 / (g.A * 100), f: f, fy: fy };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), x0 = -2.4, y0 = -2.6, H = 5.6, i, px = [], py = [], qx = [], qy = [];
      M.line([x0, y0], [x0, y0 + H], { color: C.border, width: 1, dash: 2 });
      for (i = 0; i <= 60; i++) {
        var s = i / 60; px.push(x0 + 0.9 * shape(st.e, s)); py.push(y0 + H * s);
        var wy = r.br ? 0.6 * Math.sin(2 * Math.PI * s) : 0.9 * shape(st.e, s);
        qx.push(x0 - wy); qy.push(y0 + H * s);
      }
      board.create('curve', [qx, qy], { strokeColor: C.orange, strokeWidth: 3, dash: 2, fixed: true, highlight: false });
      board.create('curve', [px, py], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false });
      var e = st.e, bot = e === 'kk' ? 'pin' : 'fix', top = e === 'nt' ? 'free' : (e === 'nn' || e === 'ng') ? 'fix' : 'pin';
      if (bot === 'pin') M.pin([x0, y0], 0.3); else M.hatch([x0 - 0.6, y0], [x0 + 0.6, y0], [0, -1], 0.25, 6);
      var tx = px[60], ty = y0 + H;
      if (top === 'pin') { M.dot([tx, ty], { color: C.text, size: 4, fill: C.bg }); M.hatch([tx + 0.35, ty + 0.3], [tx + 0.35, ty - 0.3], [1, 0], 0.2, 4); }
      else if (top === 'fix') M.hatch([tx - 0.6, ty + 0.05], [tx + 0.6, ty + 0.05], [0, 1], 0.2, 6);
      if (e === 'ng') M.text([tx + 0.75, ty + 0.25], '↔', { color: C.muted, size: 16 });
      M.force([tx, ty + 1.0], [tx, ty + 0.1], 'N', { lx: 0.3, ly: -0.1 });
      if (r.br) { M.dot([x0, y0 + H / 2], { color: C.orange, size: 4 }); M.text([x0 - 1.05, y0 + H / 2], 'giằng', { color: C.orange, size: 12 }); }
      M.text([x0 + 1.3, y0 + 0.4], 'l₀x = ' + fmt(r.l0x, 2) + ' m', { color: C.blue, size: 13, ax: 'left' });
      M.text([x0 + 1.3, y0 - 0.15], 'l₀y = ' + fmt(r.l0y, 2) + ' m', { color: C.orange, size: 13, ax: 'left' });
      /* tiết diện */
      var g = r.g, sc = 2.6 / Math.max(g.h, g.b), cx = 3.6, cy = 0.6;
      L4.drawI(M, C, cx, cy, sc, g);
      M.line([cx - 1.9, cy], [cx + 1.9, cy], { color: C.blue, width: 1.2, dash: 3 }); M.text([cx + 2.05, cy], 'x', { color: C.blue, size: 14 });
      M.line([cx, cy - 1.8], [cx, cy + 1.8], { color: C.orange, width: 1.2, dash: 3 }); M.text([cx, cy + 2.0], 'y', { color: C.orange, size: 14 });
      M.text([cx, cy - 2.25], (st.s.charAt(0) === 'I' ? st.s : 'I tổ hợp') + ': A = ' + fmt(g.A, 1) + ' cm²', { size: 13 });
      M.text([cx, cy - 2.75], 'Mất ổn định quanh trục ' + r.gov + ' trước', { size: 13, color: r.gov === 'y' ? C.orange : C.blue });
    }
    function redraw() {
      var r = calc();
      out('l0', fmt(r.mu, 1) + '; ' + fmt(r.l0x, 2) + ' m; ' + fmt(r.l0y, 2) + ' m' + (st.br && st.e === 'nt' ? ' (cột công xôn: giằng giữa không giữ được đỉnh, bỏ qua)' : ''));
      out('i', fmt(r.g.ix, 2) + '; ' + fmt(r.g.iy, 2));
      out('lam', fmt(r.lx, 1) + '; ' + fmt(r.ly, 1));
      out('chk', fmt(r.lm, 1) + (r.lm <= 120 ? ' ≤ 120 ✓' : ' > 120 ✗ cột quá mảnh'));
      out('lb', fmt(r.lb, 3) + '; ' + fmt(r.phi, 3));
      out('cr', fmt(r.Ncr, 0) + ' kN; ' + fmt(r.scr, 0) + ' MPa' + (r.scr > r.fy ? ' > f_y: Euler không còn đúng' : ' < f_y'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { var r = calc(); return { lx: r.lx, ly: r.ly, phi: r.phi, Ncr: r.Ncr }; };
  });
})();
