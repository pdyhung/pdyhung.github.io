(function () {
  'use strict';
  /* Cột Euler: liên kết, chiều dài, mặt cắt; dạng mất ổn định và đường σ_cr theo độ mảnh */
  var END = { kk: ['Hai đầu khớp (μ = 1)', 1], nt: ['Chân ngàm, đầu tự do (μ = 2)', 2], nk: ['Chân ngàm, đầu khớp (μ ≈ 0,7)', 0.699], nn: ['Hai đầu ngàm (μ = 0,5)', 0.5] };
  function shape(k, s) {
    if (k === 'kk') return Math.sin(Math.PI * s);
    if (k === 'nt') return 1 - Math.cos(Math.PI * s / 2);
    if (k === 'nn') return (1 - Math.cos(2 * Math.PI * s)) / 2;
    var q = 4.4934; return (Math.sin(q * s) - q * Math.cos(q * s) - q * s + q) / 6.283;
  }
  GeoWidget.register('ch10_euler', function (ui, el) {
    var E = 200000, sY = 250;
    var D = { e: 'kk', L: 3, sec: 'rect', b: 50, h: 100, Do: 100, Di: 90 };
    var st = Object.assign({}, D);
    var s0 = ui.select({ label: 'Liên kết hai đầu', value: st.e, options: Object.keys(END).map(function (k) { return [k, END[k][0]]; }), onChange: function (v) { st.e = v; redraw(); } });
    var s1 = ui.select({ label: 'Mặt cắt', value: st.sec, options: [['rect', 'Chữ nhật đặc 50 × 100 (Ví dụ 1)'], ['ong', 'Ống tròn 100/90 (Ví dụ 2)']], onChange: function (v) { st.sec = v; redraw(); } });
    var s2 = ui.slider({ label: 'Chiều dài cột L', min: 0.5, max: 8, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s0.value = st.e; s1.value = st.sec; s2.set(st.L); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'I_min; A; r'], ['l', 'L_e; độ mảnh L_e/r'], ['p', 'P_cr; σ_cr'], ['k', 'Phạm vi áp dụng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.4, 3.3, 6.4, -2.6], axis: false, grid: false, keepAspect: true, ratio: 0.6, maxH: 400,
      hint: 'Trái: dạng mất ổn định. Phải: σ_cr theo L_e/r (nét đứt: Euler vượt σ_Y, không còn đúng)', aria: 'Cột Euler và đường ứng suất tới hạn' });
    function geo() { if (st.sec === 'rect') { var I = Math.min(st.b * Math.pow(st.h, 3), st.h * Math.pow(st.b, 3)) / 12, A = st.b * st.h; return { I: I, A: A, r: Math.sqrt(I / A) }; } var I2 = Math.PI * (Math.pow(st.Do, 4) - Math.pow(st.Di, 4)) / 64, A2 = Math.PI * (st.Do * st.Do - st.Di * st.Di) / 4; return { I: I2, A: A2, r: Math.sqrt(I2 / A2) }; }
    function calc() { var g = geo(), Le = END[st.e][1] * st.L * 1000, P = Math.PI * Math.PI * E * g.I / (Le * Le); return { g: g, Le: Le, lam: Le / g.r, P: P, s: P / g.A }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), x0 = -2.2, y0 = -2.2, H = 5, i, pts = [];
      for (i = 0; i <= 50; i++) { var s = i / 50; pts.push([x0 + 0.8 * shape(st.e, s), y0 + H * s]); }
      M.line([x0, y0], [x0, y0 + H], { color: C.border, width: 1, dash: 2 });
      board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.blue, strokeWidth: 5, fixed: true, highlight: false });
      var bot = st.e === 'kk' ? 'pin' : 'fix', top = st.e === 'nt' ? 'free' : (st.e === 'nn' ? 'fix' : 'pin');
      if (bot === 'pin') M.dot([x0, y0], { color: C.text, size: 4, fill: C.bg }); else M.hatch([x0 - 0.5, y0], [x0 + 0.5, y0], [0, -1], 0.2, 6);
      var tx = pts[50][0];
      if (top === 'pin') M.dot([tx, y0 + H], { color: C.text, size: 4, fill: C.bg }); else if (top === 'fix') M.hatch([tx - 0.5, y0 + H], [tx + 0.5, y0 + H], [0, 1], 0.2, 6);
      M.force([tx, y0 + H + 0.9], [tx, y0 + H + 0.08], 'P', { lx: 0.25, ly: -0.2 });
      /* đường σcr theo λ */
      var ox = 0.6, oy = -2.2, sx = 5.4 / 250, sy = 4.6 / 400, X = function (l) { return ox + l * sx; }, Y = function (sv) { return oy + Math.min(sv, 400) * sy; };
      M.line([ox, oy], [X(250), oy], { color: C.muted, width: 1 }); M.line([ox, oy], [ox, Y(400) + 0.1], { color: C.muted, width: 1 });
      M.text([X(250), oy - 0.25], 'L_e/r', { color: C.muted, size: 11, ax: 'right' }); M.text([ox + 0.1, Y(400) + 0.2], 'σ_cr (MPa)', { color: C.muted, size: 11, ax: 'left' });
      var lY = Math.PI * Math.sqrt(E / sY);
      board.create('curve', [function (l) { return X(l); }, function (l) { return Y(Math.PI * Math.PI * E / (l * l)); }, lY, 250], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      board.create('curve', [function (l) { return X(l); }, function (l) { return Y(Math.PI * Math.PI * E / (l * l)); }, 70, lY], { strokeColor: C.blue, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      M.line([ox, Y(sY)], [X(lY), Y(sY)], { color: C.orange, width: 2 }); M.text([ox + 0.1, Y(sY) + 0.2], 'σ_Y = 250', { color: C.orange, size: 11, ax: 'left' });
      M.dot([X(Math.min(r.lam, 250)), Y(r.s)], { color: C.red, size: 5 });
    }
    function redraw() {
      var r = calc(), f = function (v, n) { return GeoWidget.fmt(v, n); };
      out('g', GeoWidget.sig(r.g.I / 1e6, 4) + '·10⁶ mm⁴; ' + f(r.g.A, 0) + ' mm²; ' + f(r.g.r, 1) + ' mm');
      out('l', f(r.Le / 1000, 2) + ' m; ' + f(r.lam, 1));
      out('p', f(r.P / 1e3, 1) + ' kN; ' + f(r.s, 1) + ' MPa');
      out('k', r.s < sY ? 'σ_cr < σ_Y: công thức Euler dùng được' : 'σ_cr > σ_Y: cột bị chảy trước, Euler không áp dụng');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
