/* ch08_mat_cat_t.js — Đặc trưng hình học mặt cắt dầm chữ T có bầu dưới */
(function () {
  'use strict';
  GeoWidget.register('ch08_mat_cat_t', function (ui, el) {
    var st = { bf: 2.3, tf: 0.2, bw: 0.25, H: 1.65, ch: 0.2, bb: 0.7, tb: 0.3, ch2: 0.15, g: 25, E: 39944 };
    var g = ui.group('Kích thước mặt cắt (m)');
    [['bf', 'Bề rộng cánh bf', 0.5, 3, 0.05], ['tf', 'Dày cánh tf', 0.1, 0.5, 0.01], ['bw', 'Dày sườn bw', 0.15, 0.8, 0.01], ['H', 'Chiều cao H', 0.8, 3, 0.05], ['ch', 'Vát cánh–sườn', 0, 0.4, 0.01], ['bb', 'Rộng bầu bb', 0.3, 1.2, 0.05], ['tb', 'Dày bầu tb', 0.1, 0.5, 0.01], ['ch2', 'Vát sườn–bầu', 0, 0.3, 0.01], ['g', 'Trọng lượng riêng γ (kN/m³)', 20, 30, 0.5], ['E', 'Mô đun E (MPa)', 20000, 60000, 500]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['A', 'Diện tích A'], ['yb', 'Trục trung hòa cách đáy'], ['I', 'Mô men quán tính I'], ['Zb', 'Zb = I/yb'], ['Zt', 'Zt = I/yt'], ['q', 'Tải bản thân γ·A'], ['EI', 'Độ cứng uốn EI']]);
    var K = MK.svg(ui, 600, 400, draw);
    function props() {
      var d = st, hw = d.H - d.tf - d.tb;
      var P = [[d.bf * d.tf, d.H - d.tf / 2, d.bf * Math.pow(d.tf, 3) / 12], [d.bw * hw, d.tb + hw / 2, d.bw * Math.pow(hw, 3) / 12], [d.bb * d.tb, d.tb / 2, d.bb * Math.pow(d.tb, 3) / 12],
        [d.ch * d.ch, d.H - d.tf - d.ch / 3, Math.pow(d.ch, 4) / 18], [d.ch2 * d.ch2, d.tb + d.ch2 / 3, Math.pow(d.ch2, 4) / 18]];
      var A = 0, S = 0, I = 0; P.forEach(function (p) { A += p[0]; S += p[0] * p[1]; });
      var yb = S / A; P.forEach(function (p) { I += p[2] + p[0] * Math.pow(p[1] - yb, 2); });
      return { A: A, yb: yb, yt: d.H - yb, I: I };
    }
    function draw() {
      var C = K.C(); K.clear();
      var d = st, p = props(), sc = Math.min(520 / d.bf, 330 / d.H), cx = 300, yB = 370;
      var X = function (x) { return cx + x * sc; }, Y = function (y) { return yB - y * sc; };
      var h1 = d.bf / 2, h2 = d.bw / 2, h3 = d.bb / 2, yt1 = d.H - d.tf, yv = d.tb;
      var half = [[h1, d.H], [h1, yt1], [h2 + d.ch, yt1], [h2, yt1 - d.ch], [h2, yv + d.ch2], [h2 + d.ch2, yv], [h3, yv], [h3, 0]];
      var pts = half.map(function (q) { return [X(q[0]), Y(q[1])]; }).concat(half.slice().reverse().map(function (q) { return [X(-q[0]), Y(q[1])]; }));
      K.poly(pts, { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      K.line(cx - h1 * sc - 14, Y(p.yb), cx + h1 * sc + 14, Y(p.yb), { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '8 5' });
      K.text(cx + h1 * sc - 6, Y(p.yb) - 8, 'TTH', { 'text-anchor': 'end', fill: C.red, 'font-size': 18 });
      K.text(cx + h2 + 70, Y(p.yb) + 24, 'yb = ' + MK.f(p.yb, 3) + ' m', { fill: C.red, 'font-size': 20 });
      K.text(cx, 28, 'bf = ' + MK.f(d.bf, 2) + ' m', { 'text-anchor': 'middle', 'font-size': 20 });
      K.text(24, Y(d.H / 2), 'H = ' + MK.f(d.H, 2), { 'font-size': 20, fill: C.muted });
      out('A', MK.f(p.A, 4) + ' m²'); out('yb', MK.f(p.yb, 3) + ' m'); out('I', MK.f(p.I, 4) + ' m⁴');
      out('Zb', MK.f(p.I / p.yb, 4) + ' m³'); out('Zt', MK.f(p.I / p.yt, 4) + ' m³'); out('q', MK.f(d.g * p.A, 2) + ' kN/m'); out('EI', MK.f(d.E * 1000 * p.I / 1e6, 2) + ' ·10⁶ kN·m²');
      st.p = p;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
