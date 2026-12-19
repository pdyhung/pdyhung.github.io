(function () {
  'use strict';
  /* Ứng suất chính tại một điểm trên mặt cắt dầm: σx = −My/I, τ = VQ/(It) (y tính từ đáy, mm) */
  var SEC = {
    I: { name: 'Chữ I cao 300, cánh 135 × 10,2, bụng 6,5', H: 300, t: function (y) { return (y < 10.2 - 1e-6 || y > 289.8 + 1e-6) ? 135 : 6.5; }, M: 80, V: 120, d: 289.8 },
    rect: { name: 'Chữ nhật 100 × 300', H: 300, t: function () { return 100; }, M: 40, V: 120, d: 250 }
  };
  function build(S) {
    var N = 1500, h = S.H / N, A = 0, Sy = 0, I = 0, i, ys = [], ts = [];
    for (i = 0; i < N; i++) { var y = (i + 0.5) * h, t = S.t(y); ys.push(y); ts.push(t); A += t * h; Sy += t * h * y; }
    var yb = Sy / A; for (i = 0; i < N; i++) I += ts[i] * h * (Math.pow(ys[i] - yb, 2) + h * h / 12);
    var Qa = new Array(N + 1); Qa[N] = 0; for (i = N - 1; i >= 0; i--) Qa[i] = Qa[i + 1] + ts[i] * h * (ys[i] - yb);
    return { yb: yb, I: I, Q: function (y) { var k = Math.max(0, Math.min(N, y / h)), j = Math.floor(k); return j >= N ? 0 : Qa[j] + (Qa[Math.min(N, j + 1)] - Qa[j]) * (k - j); } };
  }
  GeoWidget.register('ch08_ung_suat_trong_dam', function (ui, el) {
    var st = { s: 'I', M: 80, V: 120, d: 289.8 }, P = build(SEC.I);
    function reset(k) { var S = SEC[k]; st = { s: k, M: S.M, V: S.V, d: S.d }; P = build(S); sM.set(st.M); sV.set(st.V); sd.set(st.d); sel.value = k; }
    var sel = ui.select({ label: 'Mặt cắt', value: st.s, options: [['I', SEC.I.name], ['rect', SEC.rect.name]], onChange: function (v) { reset(v); redraw(); } });
    var sM = ui.slider({ label: 'Mômen M (căng thớ dưới)', min: 0, max: 200, step: 1, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    var sV = ui.slider({ label: 'Lực cắt V', min: 0, max: 300, step: 1, value: st.V, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    var sd = ui.slider({ label: 'Điểm xét cách thớ trên', min: 0, max: 300, step: 0.2, value: st.d, decimals: 1, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Tìm điểm nguy hiểm', function () { var b = scan(); st.d = SEC[st.s].H - b.y; sd.set(st.d); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { reset(st.s); redraw(); }, 'btn secondary');
    var out = ui.readout([['s', 'Tại điểm xét: σ_x; τ_xy'], ['p', 'σ_max; σ_min; θ_p'], ['m', 'σ_max lớn nhất trên mặt cắt (vị trí)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 3.1, 6, -3.1], axis: false, grid: false, keepAspect: true, ratio: 0.55, maxH: 380,
      hint: 'Trái: mặt cắt và điểm xét. Giữa: σ (xanh) và τ (cam) theo chiều cao. Phải: phân tố xoay theo phương chính', aria: 'Ứng suất chính trong dầm' });
    function at(y) {
      var S = SEC[st.s], yy = Math.min(S.H - 1e-6, Math.max(1e-6, y)), sx = -st.M * 1e6 * (y - P.yb) / P.I, t = st.V * 1e3 * P.Q(y) / (P.I * S.t(yy));
      var R = Math.hypot(sx / 2, t); return { sx: sx, t: t, s1: sx / 2 + R, s2: sx / 2 - R, th: 0.5 * Math.atan2(2 * t, sx) * 180 / Math.PI };
    }
    function scan() { var S = SEC[st.s], best = { v: -Infinity, y: 0 }; for (var i = 0; i <= 3000; i++) { var y = S.H * i / 3000, r = at(y); if (r.s1 > best.v) best = { v: r.s1, y: y }; } return best; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), S = SEC[st.s], H = S.H, k = 4.6 / H, Y = function (y) { return (y - H / 2) * k; }, i, yy;
      var kx = Math.min(k, 2.4 / 135), xs = -4.4, left = [], right = [];
      for (i = 0; i <= 300; i++) { yy = H * i / 300; var hw = S.t(Math.min(H - 1e-6, Math.max(1e-6, yy))) / 2 * kx; left.push([xs - hw, Y(yy)]); right.push([xs + hw, Y(yy)]); }
      M.poly(left.concat(right.reverse()), { fill: C.fillBlue, color: C.text, width: 1.2 });
      var y0 = H - st.d; M.dot([xs, Y(y0)], { color: C.red, size: 5 });
      M.line([xs - 1.6, Y(P.yb)], [xs + 1.6, Y(P.yb)], { color: C.blue, width: 1, dash: 2 });
      /* phân bố σ và τ */
      var x0 = -1.2, smx = 1e-9, tmx = 1e-9, ps = [[x0, Y(0)]], pt = [[x0, Y(0)]];
      for (i = 0; i <= 400; i++) { yy = H * i / 400; var r0 = at(yy); smx = Math.max(smx, Math.abs(r0.sx)); tmx = Math.max(tmx, r0.t); }
      for (i = 0; i <= 400; i++) { yy = H * i / 400; var r1 = at(yy); ps.push([x0 + r1.sx / smx * 1.1, Y(yy)]); pt.push([x0 + 0.2 + r1.t / tmx * 1.1, Y(yy)]); }
      ps.push([x0, Y(H)]); pt.push([x0, Y(H)]);
      M.line([x0, Y(0) - 0.1], [x0, Y(H) + 0.1], { color: C.muted, width: 1 });
      M.poly(ps, { fill: C.fillBlue, color: C.blue, width: 1.5 });
      board.create('curve', [pt.map(function (p) { return p[0]; }), pt.map(function (p) { return p[1]; })], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false });
      M.line([xs, Y(y0)], [x0 + 1.4, Y(y0)], { color: C.red, width: 1, dash: 2 });
      M.text([x0, Y(H) + 0.3], 'σ', { color: C.blue, size: 12 }); M.text([x0 + 1.1, Y(H) + 0.3], 'τ', { color: C.orange, size: 12 });
      /* phân tố chính */
      var r = at(y0), ex = 3.6, a = r.th * Math.PI / 180, h = 0.6, ca = Math.cos(a), sa = Math.sin(a);
      var Pp = function (u, v) { return [ex + u * ca - v * sa, u * sa + v * ca]; };
      M.poly([Pp(-h, -h), Pp(h, -h), Pp(h, h), Pp(-h, h)], { fill: C.fillBlue, color: C.text, width: 1.5 });
      var mx = Math.max(Math.abs(r.s1), Math.abs(r.s2), 1e-9), kk = 1.2 / mx;
      var arr = function (u, v, val, col) { if (Math.abs(val) < mx * 0.02) return; var L = Math.abs(val) * kk, o = val > 0; M.force(Pp(u * (h + (o ? 0.05 : L + 0.05)), v * (h + (o ? 0.05 : L + 0.05))), Pp(u * (h + (o ? L + 0.05 : 0.05)), v * (h + (o ? L + 0.05 : 0.05))), '', { color: col, width: 2.2 }); };
      arr(1, 0, r.s1, C.orange); arr(-1, 0, r.s1, C.orange); arr(0, 1, r.s2, C.blue); arr(0, -1, r.s2, C.blue);
      M.text([ex, -2.8], 'θ_p = ' + GeoWidget.fmt(r.th, 1) + '°', { size: 12 });
      M.line([ex - 2, 0], [ex + 2, 0], { color: C.border, width: 1, dash: 2 });
    }
    function redraw() {
      var S = SEC[st.s], r = at(S.H - st.d), b = scan(), f = function (v) { return GeoWidget.fmt(v, 1); };
      out('s', f(r.sx) + ' MPa; ' + f(r.t) + ' MPa');
      out('p', f(r.s1) + '; ' + f(r.s2) + ' MPa; θ_p = ' + GeoWidget.fmt(r.th, 1) + '°');
      out('m', f(b.v) + ' MPa, cách thớ trên ' + f(S.H - b.y) + ' mm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
