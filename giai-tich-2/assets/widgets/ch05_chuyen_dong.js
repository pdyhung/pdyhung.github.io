/* ch05_chuyen_dong — chuyển động ném xiên r(t) = <v0 cosα·t; h0 + v0 sinα·t − g t²/2>: vận tốc, gia tốc, tốc độ, quãng đường. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 800, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-9) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-9) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-4) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-9) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function setRange(sl, lo, hi) { sl.input.min = lo; sl.input.max = hi; }

  GeoWidget.register('ch05_chuyen_dong', function (ui, el) {
    var st = { v0: 20, al: 45, h0: 0, g: 9.8, t: 0, playing: false };
    function vx() { return st.v0 * Math.cos(st.al * PI / 180); }
    function vy0() { return st.v0 * Math.sin(st.al * PI / 180); }
    function Tf() { var a = vy0(); return (a + Math.sqrt(a * a + 2 * st.g * st.h0)) / st.g; }
    function px(t) { return vx() * t; }
    function py(t) { return st.h0 + vy0() * t - st.g * t * t / 2; }
    function speed(t) { return Math.hypot(vx(), vy0() - st.g * t); }
    function Hm() { return st.h0 + vy0() * vy0() / (2 * st.g); }
    function view() { var xm = Math.max(px(Tf()), 1), hm = Math.max(Hm(), 1); return [-0.12 * xm, Math.max(hm * 1.45, xm * 0.35), xm * 1.12, -0.18 * hm]; }
    var sV = ui.slider({ label: 'Tốc độ ban đầu v₀', min: 5, max: 40, step: 0.5, value: st.v0, decimals: 1, unit: 'm/s', onInput: function (v) { st.v0 = v; reflow(); } });
    var sA = ui.slider({ label: 'Góc ném α', min: 5, max: 85, step: 1, value: st.al, decimals: 0, unit: '°', onInput: function (v) { st.al = v; reflow(); } });
    var grp = ui.group('Độ cao đầu h₀ và gia tốc g (nhập số)');
    var nh = ui.number({ label: 'h₀ (m)', value: st.h0, min: 0, max: 50, step: 1, onChange: function (v) { st.h0 = Math.max(0, Math.min(50, v)); reflow(); } }, grp);
    var ng = ui.number({ label: 'g (m/s²)', value: st.g, min: 1.6, max: 25, step: 0.1, onChange: function (v) { st.g = Math.max(1.6, Math.min(25, v)); reflow(); } }, grp);
    var sT = ui.slider({ label: 'Thời gian t', min: 0, max: 15, step: 0.01, value: 0, decimals: 2, unit: 's', onInput: function (v) { st.playing = false; bp.textContent = '▶ Phát'; moveT(v); } });
    var row = ui.row();
    var bp = ui.button(row, '▶ Phát', function () { if (st.t >= Tf() - 1e-6) st.t = 0; st.playing = !st.playing; bp.textContent = st.playing ? '⏸ Dừng' : '▶ Phát'; last = 0; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.v0 = 20; st.al = 45; st.h0 = 0; st.g = 9.8; sV.set(20); sA.set(45); nh.value = 0; ng.value = 9.8; st.playing = false; bp.textContent = '▶ Phát'; reflow(); moveT(0); }, 'btn secondary');
    var out = ui.readout([['pos', 'Vị trí r(t)'], ['v', 'Vận tốc v(t) = r′(t)'], ['sp', 'Tốc độ |v(t)|'], ['a', 'Gia tốc a(t) = r″(t)'], ['s', 'Quãng đường đã đi ∫|v| dt'], ['Tf', 'Thời gian bay'], ['H', 'Độ cao cực đại'], ['R', 'Tầm xa']]);
    var B = GeoWidget.board2d(ui, { bbox: view(), axis: true, grid: true, aria: 'Quỹ đạo ném xiên với vectơ vận tốc và gia tốc' });
    var P = null, last = 0;
    function refresh() {
      var t = st.t, tf = Tf();
      out('pos', '(' + F(px(t), 2) + '; ' + F(py(t), 2) + ') m'); out('v', '⟨' + F(vx(), 2) + '; ' + F(vy0() - st.g * t, 2) + '⟩ m/s');
      out('sp', F(speed(t), 3) + ' m/s'); out('a', '⟨0; ' + F(-st.g, 2) + '⟩ m/s²'); out('s', F(simpson(speed, 0, t, 300), 3) + ' m');
      out('Tf', F(tf, 3) + ' s'); out('H', F(Hm(), 3) + ' m'); out('R', F(px(tf), 3) + ' m');
    }
    function moveT(v) {
      st.t = Math.max(0, Math.min(Tf(), v)); sT.set(st.t);
      if (P) P.moveTo([px(st.t), py(st.t)]);
      if (B.board) B.board.update();
      refresh();
    }
    function reflow() { setRange(sT, 0, Tf()); var bb = view(); B.bbox = bb; if (B.board) B.board.setBoundingBox(bb, true); st.t = Math.min(st.t, Tf()); B.build(draw); moveT(st.t); }
    function draw(board, C) {
      var sc = function () { var bb = view(); return 0.16 * (bb[2] - bb[0]) / Math.max(st.v0, 1); };
      board.create('curve', [px, py, 0, Tf], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      board.create('curve', [px, py, 0, function () { return Math.max(st.t, 1e-4); }], { strokeColor: C.blue, strokeWidth: 4, highlight: false, fixed: true });
      P = board.create('point', [px(st.t), py(st.t)], { name: 'P', size: 6, color: C.orange, fixed: true, label: { offset: [8, 8] } });
      var X0 = function () { return px(st.t); }, Y0 = function () { return py(st.t); };
      board.create('arrow', [[X0, Y0], [function () { return X0() + vx() * sc(); }, function () { return Y0() + (vy0() - st.g * st.t) * sc(); }]], { strokeColor: C.green, strokeWidth: 3, highlight: false, fixed: true });
      board.create('arrow', [[X0, Y0], [X0, function () { return Y0() - st.g * sc(); }]], { strokeColor: C.red, strokeWidth: 3, highlight: false, fixed: true });
      refresh();
    }
    ui.loop(function (ts) {
      if (st.playing) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; st.t += dt * Math.max(1, Tf() / 5); if (st.t >= Tf()) { st.t = Tf(); st.playing = false; bp.textContent = '▶ Phát'; } moveT(st.t); }
      last = ts;
    });
    setRange(sT, 0, Tf());
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, Tf: Tf(), H: Hm(), R: px(Tf()) }; };
  });
})();
