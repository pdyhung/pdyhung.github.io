/* ch05_tiep_tuyen — tiếp tuyến của đường tham số: dy/dx = (dy/dt)/(dx/dt), d²y/dx², tiếp tuyến ngang/đứng. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 800, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-9) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-9) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-4) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-9) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function setRange(sl, lo, hi) { sl.input.min = lo; sl.input.max = hi; }

  var SETS = {
    cub: { n: 'x = t² − 1, y = t³ − 3t', x: function (t) { return t * t - 1; }, y: function (t) { return t * t * t - 3 * t; }, dx: function (t) { return 2 * t; }, dy: function (t) { return 3 * t * t - 3; }, ddx: function (t) { return 2; }, ddy: function (t) { return 6 * t; }, t0: -2.2, t1: 2.2, bbox: [-3, 8, 6, -8] },
    ell: { n: 'Elip: x = 4cos t, y = 2sin t', x: function (t) { return 4 * Math.cos(t); }, y: function (t) { return 2 * Math.sin(t); }, dx: function (t) { return -4 * Math.sin(t); }, dy: function (t) { return 2 * Math.cos(t); }, ddx: function (t) { return -4 * Math.cos(t); }, ddy: function (t) { return -2 * Math.sin(t); }, t0: 0, t1: 2 * PI, bbox: [-6.5, 4.2, 6.5, -4.2] },
    cyc: { n: 'Cycloid: x = t − sin t, y = 1 − cos t', x: function (t) { return t - Math.sin(t); }, y: function (t) { return 1 - Math.cos(t); }, dx: function (t) { return 1 - Math.cos(t); }, dy: function (t) { return Math.sin(t); }, ddx: function (t) { return Math.sin(t); }, ddy: function (t) { return Math.cos(t); }, t0: 0, t1: 4 * PI, bbox: [-1.5, 4, 14.5, -2] },
    ast: { n: 'Astroid: x = 3cos³t, y = 3sin³t', x: function (t) { return 3 * Math.pow(Math.cos(t), 3); }, y: function (t) { return 3 * Math.pow(Math.sin(t), 3); }, dx: function (t) { return -9 * Math.pow(Math.cos(t), 2) * Math.sin(t); }, dy: function (t) { return 9 * Math.pow(Math.sin(t), 2) * Math.cos(t); }, ddx: function (t) { return 9 * (2 * Math.cos(t) * Math.pow(Math.sin(t), 2) - Math.pow(Math.cos(t), 3)); }, ddy: function (t) { return 9 * (2 * Math.sin(t) * Math.pow(Math.cos(t), 2) - Math.pow(Math.sin(t), 3)); }, t0: 0, t1: 2 * PI, bbox: [-5, 5, 5, -5] }
  };
  GeoWidget.register('ch05_tiep_tuyen', function (ui, el) {
    var st = { k: 'cub', t: 2 };
    var cur = function () { return SETS[st.k]; };
    var X = function (t) { return cur().x(t); }, Y = function (t) { return cur().y(t); };
    var sel = ui.select({ label: 'Đường tham số', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].n]; }), onChange: function (v) { st.k = v; var o = SETS[v]; st.t = v === 'cub' ? 2 : o.t0 + 0.2 * (o.t1 - o.t0); setRange(sT, o.t0, o.t1); B.bbox = o.bbox; if (B.board) B.board.setBoundingBox(o.bbox, true); B.build(draw); moveT(st.t); } });
    var sT = ui.slider({ label: 'Tham số t', min: -2.2, max: 4 * PI, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { moveT(v); } });
    setRange(sT, SETS.cub.t0, SETS.cub.t1);
    var row = ui.row();
    function jump(fn) { var o = cur(), rs = roots(fn, o.t0, o.t1).filter(function (r) { return Math.abs(r - st.t) > 1e-3; }); if (!rs.length) return; var nx = rs.filter(function (r) { return r > st.t; }); moveT(nx.length ? nx[0] : rs[0]); }
    ui.button(row, 'Tới tiếp tuyến ngang', function () { jump(function (t) { return cur().dy(t); }); }, 'chip');
    ui.button(row, 'Tới tiếp tuyến đứng', function () { jump(function (t) { return cur().dx(t); }); }, 'chip');
    var out = ui.readout([['pt', 'Điểm P(x; y)'], ['dx', 'dx/dt'], ['dy', 'dy/dt'], ['m', 'Hệ số góc dy/dx'], ['d2', 'd²y/dx²'], ['tt', 'Tiếp tuyến']]);
    var B = GeoWidget.board2d(ui, { bbox: cur().bbox, axis: true, grid: true, aria: 'Đường tham số và tiếp tuyến tại P' });
    var P = null;
    function info() {
      var o = cur(), t = st.t, dx = o.dx(t), dy = o.dy(t), px = o.x(t), py = o.y(t), r = { dx: dx, dy: dy, px: px, py: py };
      r.v = Math.hypot(dx, dy) > 1e-6; r.vert = r.v && Math.abs(dx) < 1e-6; r.hor = r.v && Math.abs(dy) < 1e-6;
      r.m = r.v && !r.vert ? dy / dx : NaN;
      r.d2 = r.v && !r.vert ? (dx * o.ddy(t) - dy * o.ddx(t)) / Math.pow(dx, 3) : NaN;
      return r;
    }
    function refresh() {
      var r = info();
      out('pt', '(' + F(r.px, 3) + '; ' + F(r.py, 3) + ')'); out('dx', F(r.dx, 4)); out('dy', F(r.dy, 4));
      out('m', !r.v ? 'không xác định (v = 0)' : r.vert ? 'tiếp tuyến thẳng đứng' : F(r.m, 4));
      out('d2', !r.v || r.vert ? '—' : F(r.d2, 4));
      out('tt', !r.v ? '—' : r.vert ? 'x = ' + F(r.px, 3) : 'y = ' + F(r.m, 3) + '·(x − ' + F(r.px, 3) + ') + ' + F(r.py, 3));
    }
    function moveT(v) {
      var o = cur(); st.t = Math.max(o.t0, Math.min(o.t1, v)); sT.set(st.t);
      if (P) P.moveTo([X(st.t), Y(st.t)]);
      if (B.board) B.board.update();
      refresh();
    }
    function draw(board, C) {
      var o = cur();
      board.create('curve', [X, Y, o.t0, o.t1], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false, fixed: true });
      P = board.create('point', [X(st.t), Y(st.t)], { name: 'P', size: 6, color: C.orange, label: { offset: [8, 8] } });
      var tan = board.create('line', [function () { var r = info(); return r.dy * r.px - r.dx * r.py; }, function () { return -info().dy; }, function () { return info().dx; }], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false, fixed: true, visible: function () { return info().v; } });
      board.create('arrow', [[function () { return info().px; }, function () { return info().py; }], [function () { var r = info(), n = Math.hypot(r.dx, r.dy) || 1; return r.px + r.dx / n * 1.2; }, function () { var r = info(), n = Math.hypot(r.dx, r.dy) || 1; return r.py + r.dy / n * 1.2; }]], { strokeColor: C.green, strokeWidth: 3, highlight: false, fixed: true, visible: function () { return info().v; } });
      P.on('drag', function () {
        var px = P.X(), py = P.Y(), best = o.t0, bd = Infinity, i, t, d;
        for (i = 0; i <= 800; i++) { t = o.t0 + (o.t1 - o.t0) * i / 800; d = Math.pow(X(t) - px, 2) + Math.pow(Y(t) - py, 2); if (d < bd) { bd = d; best = t; } }
        moveT(best);
      });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, info: info() }; };
  });
})();
