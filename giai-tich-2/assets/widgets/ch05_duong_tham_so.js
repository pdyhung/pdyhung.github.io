/* ch05_duong_tham_so — đường tham số x = x(t), y = y(t): điểm P chạy theo t, vẽ dần, bảng toạ độ. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 800, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-9) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-9) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-4) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-9) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function setRange(sl, lo, hi) { sl.input.min = lo; sl.input.max = hi; }

  var SETS = {
    par: { n: 'Parabol: x = 2t, y = t² − 1', x: function (t) { return 2 * t; }, y: function (t) { return t * t - 1; }, t0: -3, t1: 3, bbox: [-8, 9, 8, -3], eq: 'y = x²/4 − 1' },
    cir: { n: 'Đường tròn: x = 3cos t, y = 3sin t', x: function (t) { return 3 * Math.cos(t); }, y: function (t) { return 3 * Math.sin(t); }, t0: 0, t1: 2 * PI, bbox: [-5, 5, 5, -5], eq: 'x² + y² = 9' },
    ell: { n: 'Elip: x = 4cos t, y = 2sin t', x: function (t) { return 4 * Math.cos(t); }, y: function (t) { return 2 * Math.sin(t); }, t0: 0, t1: 2 * PI, bbox: [-6, 4, 6, -4], eq: 'x²/16 + y²/4 = 1' },
    cyc: { n: 'Cycloid: x = t − sin t, y = 1 − cos t', x: function (t) { return t - Math.sin(t); }, y: function (t) { return 1 - Math.cos(t); }, t0: 0, t1: 4 * PI, bbox: [-1.5, 4, 14.5, -2], eq: 'không có dạng y = f(x) đơn giản' },
    lis: { n: 'Lissajous: x = 3sin 2t, y = 3sin 3t', x: function (t) { return 3 * Math.sin(2 * t); }, y: function (t) { return 3 * Math.sin(3 * t); }, t0: 0, t1: 2 * PI, bbox: [-5, 5, 5, -5], eq: 'đường cắt chính nó (không là đồ thị hàm)' },
    ast: { n: 'Astroid: x = 3cos³t, y = 3sin³t', x: function (t) { return 3 * Math.pow(Math.cos(t), 3); }, y: function (t) { return 3 * Math.pow(Math.sin(t), 3); }, t0: 0, t1: 2 * PI, bbox: [-5, 5, 5, -5], eq: 'x^(2/3) + y^(2/3) = 3^(2/3)' }
  };
  GeoWidget.register('ch05_duong_tham_so', function (ui, el) {
    var st = { k: 'par', t: 0, s: 1, playing: false };
    var cur = function () { return SETS[st.k]; };
    var X = function (t) { return st.s * cur().x(t); }, Y = function (t) { return st.s * cur().y(t); };
    st.t = SETS.par.t0 + 0.35 * (SETS.par.t1 - SETS.par.t0);
    var sel = ui.select({ label: 'Đường tham số', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].n]; }), onChange: function (v) { st.k = v; st.playing = false; var o = SETS[v]; st.t = o.t0 + 0.35 * (o.t1 - o.t0); setRange(sT, o.t0, o.t1); sT.set(st.t); fit(); B.build(draw); refresh(); } });
    var sT = ui.slider({ label: 'Tham số t', min: -3, max: 4 * PI, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { moveT(v); } });
    setRange(sT, SETS.par.t0, SETS.par.t1);
    var grp = ui.group('Hệ số tỉ lệ (nhập số)');
    var nS = ui.number({ label: 'k (nhân cả x và y)', value: 1, min: 0.3, max: 3, step: 0.1, onChange: function (v) { st.s = Math.max(0.3, Math.min(3, v)); fit(); moveT(st.t); } }, grp);
    var row = ui.row();
    var bp = ui.button(row, '▶ Chạy t', function () { var o = cur(); if (st.t >= o.t1 - 1e-6) st.t = o.t0; st.playing = !st.playing; bp.textContent = st.playing ? '⏸ Dừng' : '▶ Chạy t'; last = 0; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { var o = cur(); st.playing = false; bp.textContent = '▶ Chạy t'; st.s = 1; nS.value = 1; st.t = o.t0; fit(); moveT(st.t); }, 'btn secondary');
    var out = ui.readout([['t', 't'], ['x', 'x(t)'], ['y', 'y(t)'], ['eq', 'Khử tham số'], ['rg', 'Khoảng của t']]);
    var B = GeoWidget.board2d(ui, { bbox: cur().bbox, axis: true, grid: true, aria: 'Đường tham số và điểm chạy P theo t' });
    var P = null, last = 0;
    function fit() { var bb = cur().bbox.map(function (v) { return v * st.s; }); if (B.board) B.board.setBoundingBox(bb, true); B.bbox = bb; }
    function refresh() {
      var o = cur();
      out('t', F(st.t, 3)); out('x', F(X(st.t), 3)); out('y', F(Y(st.t), 3)); out('eq', o.eq); out('rg', F(o.t0, 2) + ' ≤ t ≤ ' + F(o.t1, 2));
    }
    function moveT(v) {
      var o = cur(); st.t = Math.max(o.t0, Math.min(o.t1, v)); sT.set(st.t);
      if (P) P.moveTo([X(st.t), Y(st.t)]);
      if (B.board) B.board.update();
      refresh();
    }
    function draw(board, C) {
      var o = cur();
      board.create('curve', [X, Y, o.t0, o.t1], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      board.create('curve', [X, Y, function () { return o.t0; }, function () { return Math.max(st.t, o.t0 + 1e-4); }], { strokeColor: C.blue, strokeWidth: 4, highlight: false, fixed: true });
      board.create('point', [X(o.t0), Y(o.t0)], { name: 't = ' + F(o.t0, 2), size: 3, color: C.green, fixed: true, highlight: false, label: { offset: [6, -14], strokeColor: C.green } });
      P = board.create('point', [X(st.t), Y(st.t)], { name: 'P', size: 6, color: C.orange, label: { offset: [8, 8] } });
      P.on('drag', function () {
        var px = P.X(), py = P.Y(), best = o.t0, bd = Infinity, i, t, d;
        for (i = 0; i <= 800; i++) { t = o.t0 + (o.t1 - o.t0) * i / 800; d = Math.pow(X(t) - px, 2) + Math.pow(Y(t) - py, 2); if (d < bd) { bd = d; best = t; } }
        st.playing = false; moveT(best);
      });
      refresh();
    }
    ui.loop(function (ts) {
      if (st.playing) { var o = cur(), dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; st.t += dt * (o.t1 - o.t0) / 7; if (st.t >= o.t1) { st.t = o.t1; st.playing = false; bp.textContent = '▶ Chạy t'; } moveT(st.t); }
      last = ts;
    });
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, x: X(st.t), y: Y(st.t) }; };
  });
})();
