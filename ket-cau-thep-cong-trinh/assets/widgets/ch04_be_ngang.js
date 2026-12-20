(function () {
  'use strict';
  /* Bể trụ nằm trên hai gối yên ngựa: dầm ống mỏng hai đầu thừa chịu tải đều q.
     q = 1,1·(γl·πr² + trọng lượng thân); M_gối = −q a²/2, M_giữa = q l²/8 − q a²/2; W = π r² t.
     Màng: σ2 = p_b r/t (đường sinh dưới), σ1 = p_c r/(2t) + |M|max/W (p_c ở cao độ trục). p tính toán = 1,2 p0 + 1,1 γl·độ sâu. */
  GeoWidget.register('ch04_be_ngang', function (ui, el) {
    var L4 = GeoWidget.ch04, f = L4.f;
    var D = L4.cfg(el, { L: 12, D: 3, a: 0.207, g: 5.5, t: 7, p0: 0.5 });
    var AOPT = 1 / (2 + 2 * Math.SQRT2);
    if (Math.abs(D.a - AOPT) < 0.001) D.a = AOPT;                  // 0,207 trong cấu hình hiểu là giá trị tối ưu chính xác
    var st = JSON.parse(JSON.stringify(D)), GC = 0.8, FY = 210;
    var sL = ui.slider({ label: 'Chiều dài bể L', min: 4, max: 30, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var sD = ui.slider({ label: 'Đường kính D', min: 1, max: 4, step: 0.1, value: st.D, decimals: 1, unit: 'm', onInput: function (v) { st.D = v; redraw(); } });
    var sa = ui.slider({ label: 'Vị trí gối a/L', min: 0.05, max: 0.4, step: 0.001, value: st.a, decimals: 3, unit: '', onInput: function (v) { st.a = v; redraw(); } });
    var sg = ui.slider({ label: 'Trọng lượng riêng chất lỏng γ_l', min: 4, max: 10, step: 0.5, value: st.g, decimals: 1, unit: 'kN/m³', onInput: function (v) { st.g = v; redraw(); } });
    var st_ = ui.slider({ label: 'Chiều dày thân t', min: 4, max: 20, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var sp = ui.slider({ label: 'Áp lực dư tiêu chuẩn p₀', min: 0, max: 2, step: 0.05, value: st.p0, decimals: 2, unit: 'MPa', onInput: function (v) { st.p0 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sL.set(st.L); sD.set(st.D); sa.set(st.a); sg.set(st.g); st_.set(st.t); sp.set(st.p0); redraw(); }, 'btn secondary');
    ui.button(row, 'a = 0,207L', function () { st.a = AOPT; sa.set(st.a); redraw(); }, 'chip');
    var out = ui.readout([['q', 'Tải tính toán q'], ['M', 'M trên gối ; M giữa nhịp'], ['u', 'σ uốn = |M|max/W'], ['s', 'σ₁ (dọc) ; σ₂ (vòng)'], ['td', 'σ_td (γc·f = 168 MPa)']]);
    var g = {};
    function solve() {
      var r = st.D / 2, a = st.a * st.L, l = st.L - 2 * a;
      g.qs = Math.PI * st.D * st.t / 1000 * 78.5;
      g.q = 1.1 * (st.g * Math.PI * r * r + g.qs);
      g.a = a; g.l = l; g.Ms = -g.q * a * a / 2; g.Mm = g.q * l * l / 8 - g.q * a * a / 2;
      g.W = Math.PI * Math.pow(r * 1000, 2) * st.t;
      g.Mx = Math.max(Math.abs(g.Ms), Math.abs(g.Mm));
      g.su = g.Mx * 1e6 / g.W;
      var pb = 1200 * st.p0 + 1.1 * st.g * st.D, pc = 1200 * st.p0 + 1.1 * st.g * r;
      g.s2 = pb * r / st.t; g.s1 = pc * r / (2 * st.t) + g.su;
      g.td = Math.sqrt(g.s1 * g.s1 - g.s1 * g.s2 + g.s2 * g.s2);
    }
    function Mx(x) { var R = g.q * st.L / 2, m = -g.q * x * x / 2; if (x > g.a) m += R * (x - g.a); if (x > st.L - g.a) m += R * (x - st.L + g.a); return m; }
    var B = GeoWidget.board2d(ui, { bbox: [-7.2, 4.6, 7.2, -4.6], axis: false, grid: false, ratio: 0.62, maxH: 440,
      hint: 'Trên: bể và hai gối yên ngựa (chiều cao không theo tỉ lệ) · Dưới: biểu đồ mômen vẽ về phía thớ căng', aria: 'Bể trụ nằm trên hai gối yên ngựa' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), s = 11 / st.L, X = function (x) { return -5.5 + x * s; }, i;
      var H = Math.max(1.1, Math.min(2.4, st.D * s)), yb = 0.9, yt = yb + H, yc = (yb + yt) / 2, cap = Math.min(0.5, H * 0.3);
      M.line([X(0), yt], [X(st.L), yt], { color: C.text, width: 3 }); M.line([X(0), yb], [X(st.L), yb], { color: C.text, width: 3 });
      var ex = [], ey = [], fx = [], fy = [];
      for (i = 0; i <= 30; i++) { var th = Math.PI / 2 + Math.PI * i / 30; ex.push(X(0) + cap * Math.cos(th)); ey.push(yc + H / 2 * Math.sin(th)); fx.push(X(st.L) - cap * Math.cos(th)); fy.push(yc + H / 2 * Math.sin(th)); }
      board.create('curve', [ex, ey], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false });
      board.create('curve', [fx, fy], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false });
      M.poly([[X(0), yb + 0.05], [X(st.L), yb + 0.05], [X(st.L), yt - 0.05], [X(0), yt - 0.05]], { fill: C.fillBlue, color: C.fillBlue, width: 0 });
      // gối yên ngựa
      [g.a, st.L - g.a].forEach(function (xa) {
        var x = X(xa);
        M.poly([[x - 0.35, yb], [x + 0.35, yb], [x + 0.55, -0.1], [x - 0.55, -0.1]], { fill: C.bg, color: C.text, width: 1.5 });
        M.hatch([x - 0.8, -0.1], [x + 0.8, -0.1], [0, -1], 0.2, 6);
      });
      // tải q
      for (i = 0; i <= 12; i++) { var xq = X(st.L * i / 12); L4.arrow(board, C, [xq, yt + 0.8], [xq, yt + 0.08], { color: C.red, width: 1.4, size: 3 }); }
      M.line([X(0), yt + 0.8], [X(st.L), yt + 0.8], { color: C.red, width: 1.4 });
      M.text([X(st.L / 2), yt + 1.15], 'q = ' + f(g.q, 2) + ' kN/m', { color: C.red, size: 13 });
      M.dim([X(0), -0.1], [X(g.a), -0.1], 'a = ' + f(g.a, 2) + ' m', [0, -0.55], { size: 12, ty: -0.28 });
      M.dim([X(g.a), -0.1], [X(st.L - g.a), -0.1], 'l = ' + f(g.l, 2) + ' m', [0, -0.55], { size: 12, ty: -0.28 });
      // biểu đồ M (dương = căng thớ dưới, vẽ phía dưới trục)
      var y0 = -2.75, mm = Math.max(Math.abs(g.Ms), Math.abs(g.Mm), 1e-6), k = 1.2 / mm, xs = [], ys = [];
      for (i = 0; i <= 200; i++) { var x = st.L * i / 200; xs.push(X(x)); ys.push(y0 - k * Mx(x)); }
      xs.push(X(st.L)); ys.push(y0); xs.unshift(X(0)); ys.unshift(y0);
      board.create('curve', [xs, ys], { strokeColor: C.orange, strokeWidth: 2.5, fillColor: C.fillOrange, fillOpacity: 1, fixed: true, highlight: false });
      M.line([X(0), y0], [X(st.L), y0], { color: C.text, width: 1.2 });
      M.text([X(g.a), y0 - k * g.Ms + 0.3], f(Math.abs(g.Ms), 1), { color: C.orange, size: 12 });
      M.text([X(st.L - g.a), y0 - k * g.Ms + 0.3], f(Math.abs(g.Ms), 1), { color: C.orange, size: 12 });
      M.text([X(st.L / 2), y0 - k * g.Mm + (g.Mm >= 0 ? -0.3 : 0.3)], f(Math.abs(g.Mm), 1), { color: C.orange, size: 12 });
      M.text([X(st.L) + 0.25, y0], 'M (kN·m)', { color: C.muted, size: 12, ax: 'left' });
    }
    function redraw() {
      solve();
      out('q', f(g.q, 2) + ' kN/m');
      out('M', f(g.Ms, 1) + ' ; ' + f(g.Mm, 1) + ' kN·m');
      out('u', f(g.su, 2) + ' MPa');
      out('s', f(g.s1, 1) + ' ; ' + f(g.s2, 1) + ' MPa');
      out('td', f(g.td, 1) + ' MPa ' + (g.td <= GC * FY ? '✓' : '✗ vượt'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
