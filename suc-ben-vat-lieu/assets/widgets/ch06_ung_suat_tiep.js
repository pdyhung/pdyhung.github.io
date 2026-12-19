(function () {
  'use strict';
  /* Phân bố τ = VQ/(It) theo chiều cao, tính số bằng các dải mỏng. y tính từ đáy (mm). */
  var SEC = {
    rect: { name: 'Chữ nhật 100 × 300 (Ví dụ 1)', H: 300, t: function () { return 100; }, V: 60 },
    I: { name: 'Chữ I cao 300, cánh 135 × 10,2, bụng 6,5 (Ví dụ 2)', H: 300, t: function (y) { return (y < 10.2 || y > 289.8) ? 135 : 6.5; }, V: 100 },
    T: { name: 'Chữ T: cánh 120 × 20, bụng 20 × 100', H: 120, t: function (y) { return y > 100 ? 120 : 20; }, V: 30 },
    tron: { name: 'Tròn đặc d = 60', H: 60, t: function (y) { var r = 30, d = y - r; return 2 * Math.sqrt(Math.max(0, r * r - d * d)); }, V: 20 }
  };
  function build(S) {
    var N = 1200, h = S.H / N, ys = [], ts = [], A = 0, Sy = 0, I = 0, i;
    for (i = 0; i < N; i++) { var y = (i + 0.5) * h, t = S.t(y); ys.push(y); ts.push(t); A += t * h; Sy += t * h * y; }
    var yb = Sy / A;
    for (i = 0; i < N; i++) I += ts[i] * h * Math.pow(ys[i] - yb, 2) + ts[i] * h * h * h / 12;
    var Qa = new Array(N + 1); Qa[N] = 0;
    for (i = N - 1; i >= 0; i--) Qa[i] = Qa[i + 1] + ts[i] * h * (ys[i] - yb);
    return { A: A, yb: yb, I: I, Q: function (y) { var k = Math.max(0, Math.min(N, y / h)), j = Math.floor(k), f = k - j; return j >= N ? 0 : Qa[j] + (Qa[Math.min(N, j + 1)] - Qa[j]) * f; } };
  }
  GeoWidget.register('ch06_ung_suat_tiep', function (ui, el) {
    var D = { s: 'rect', V: 60, d: 50 };
    var st = Object.assign({}, D), P = build(SEC[st.s]);
    var sel = ui.select({ label: 'Mặt cắt', value: st.s, options: Object.keys(SEC).map(function (k) { return [k, SEC[k].name]; }), onChange: function (v) { st.s = v; P = build(SEC[v]); st.V = SEC[v].V; sV.set(st.V); st.d = Math.min(st.d, SEC[v].H); sd.set(st.d / SEC[v].H * 100); redraw(); } });
    var sV = ui.slider({ label: 'Lực cắt V', min: 1, max: 200, step: 1, value: st.V, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    var sd = ui.slider({ label: 'Điểm xét cách thớ trên (% chiều cao)', min: 0, max: 100, step: 0.5, value: st.d / 3, decimals: 1, unit: '%', onInput: function (v) { st.d = v / 100 * SEC[st.s].H; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Tại trục trung hòa', function () { var S = SEC[st.s]; st.d = S.H - P.yb; sd.set(st.d / S.H * 100); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sel.value = st.s; P = build(SEC[st.s]); sV.set(st.V); sd.set(st.d / 3); redraw(); }, 'btn secondary');
    var out = ui.readout([['I', 'Trọng tâm cách đáy; I'], ['p', 'Tại điểm xét: Q; bề rộng t'], ['t', 'τ tại điểm xét'], ['m', 'τ lớn nhất; V/A']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.6, 3.1, 5.6, -3.1], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 380,
      hint: 'Trái: mặt cắt, phần bị tách tô cam. Phải: τ theo chiều cao', aria: 'Phân bố ứng suất tiếp trên mặt cắt dầm' });
    function tau(y) { var S = SEC[st.s], t = S.t(Math.min(S.H - 1e-6, Math.max(1e-6, y))); return t > 1e-6 ? st.V * 1e3 * P.Q(y) / (P.I * t) : 0; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), S = SEC[st.s], H = S.H, k = 4.6 / H, Y = function (y) { return (y - H / 2) * k; };
      var wmax = 0, i, yy; for (i = 0; i <= 100; i++) wmax = Math.max(wmax, S.t(H * i / 100));
      var kx = Math.min(k, 3.6 / wmax), xs = -3.1;
      var left = [], right = [];
      for (i = 0; i <= 200; i++) { yy = H * i / 200; var hw = S.t(Math.min(H - 1e-6, Math.max(1e-6, yy))) / 2 * kx; left.push([xs - hw, Y(yy)]); right.push([xs + hw, Y(yy)]); }
      M.poly(left.concat(right.reverse()), { fill: C.fillBlue, color: C.text, width: 1.3 });
      var y0 = H - st.d, sl = [], sr = [];
      for (i = 0; i <= 80; i++) { yy = y0 + (H - y0) * i / 80; var hw2 = S.t(Math.min(H - 1e-6, Math.max(1e-6, yy))) / 2 * kx; sl.push([xs - hw2, Y(yy)]); sr.push([xs + hw2, Y(yy)]); }
      if (st.d > 0.5) M.poly(sl.concat(sr.reverse()), { fill: C.orange, opacity: 0.55, color: C.orange, width: 1 });
      M.line([xs - 2.2, Y(y0)], [4.8, Y(y0)], { color: C.red, width: 1.5, dash: 2 });
      M.line([xs - 2.2, Y(P.yb)], [xs + 2.2, Y(P.yb)], { color: C.blue, width: 1.2, dash: 2 });
      M.text([xs - 2.25, Y(P.yb) + 0.2], 'TTH', { color: C.blue, size: 11, ax: 'left' });
      var x0 = 1.2, tm = 0, pts = [[x0, Y(0)]];
      for (i = 0; i <= 400; i++) { yy = H * i / 400; tm = Math.max(tm, tau(yy)); }
      var kt = 3.4 / Math.max(tm, 1e-9);
      for (i = 0; i <= 400; i++) { yy = H * i / 400; pts.push([x0 + tau(yy) * kt, Y(yy)]); }
      pts.push([x0, Y(H)]);
      M.line([x0, Y(0) - 0.15], [x0, Y(H) + 0.15], { color: C.muted, width: 1 });
      M.poly(pts, { fill: M.heat(0.5), color: C.orange, width: 1.8 });
      M.dot([x0 + tau(y0) * kt, Y(y0)], { color: C.red, size: 4 });
      M.text([x0 + tau(y0) * kt + 0.15, Y(y0) + 0.22], GeoWidget.fmt(tau(y0), 2) + ' MPa', { color: C.red, size: 12, ax: 'left' });
    }
    function redraw() {
      var S = SEC[st.s], y0 = S.H - st.d, t0 = S.t(Math.min(S.H - 1e-6, Math.max(1e-6, y0))), tm = 0;
      for (var i = 0; i <= 600; i++) tm = Math.max(tm, tau(S.H * i / 600));
      out('I', GeoWidget.fmt(P.yb, 1) + ' mm; ' + GeoWidget.sig(P.I / 1e6, 4) + '·10⁶ mm⁴');
      out('p', 'Q = ' + GeoWidget.fmt(P.Q(y0) / 1e3, 1) + '·10³ mm³; t = ' + GeoWidget.fmt(t0, 1) + ' mm');
      out('t', GeoWidget.fmt(tau(y0), 2) + ' MPa');
      out('m', GeoWidget.fmt(tm, 2) + ' MPa; ' + GeoWidget.fmt(st.V * 1e3 / P.A, 2) + ' MPa');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
