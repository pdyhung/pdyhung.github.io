/* ch05_ham_vecto — hàm vectơ r(t) = <x(t); y(t)>: vectơ vị trí, đạo hàm r'(t) là giới hạn của Δr/h, vectơ tiếp tuyến đơn vị, tích phân từng thành phần. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 800, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-9) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-9) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-4) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-9) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function setRange(sl, lo, hi) { sl.input.min = lo; sl.input.max = hi; }

  var SETS = {
    par: { n: 'r(t) = ⟨t; t²⟩', x: function (t) { return t; }, y: function (t) { return t * t; }, dx: function (t) { return 1; }, dy: function (t) { return 2 * t; }, t0: -2, t1: 2, bbox: [-3, 5, 3.6, -1.6], t: 1 },
    cir: { n: 'r(t) = ⟨2cos t; 2sin t⟩', x: function (t) { return 2 * Math.cos(t); }, y: function (t) { return 2 * Math.sin(t); }, dx: function (t) { return -2 * Math.sin(t); }, dy: function (t) { return 2 * Math.cos(t); }, t0: 0, t1: 2 * PI, bbox: [-4.2, 3.6, 4.2, -3.6], t: 1 },
    spi: { n: 'r(t) = ⟨t cos t; t sin t⟩', x: function (t) { return t * Math.cos(t); }, y: function (t) { return t * Math.sin(t); }, dx: function (t) { return Math.cos(t) - t * Math.sin(t); }, dy: function (t) { return Math.sin(t) + t * Math.cos(t); }, t0: 0, t1: 4 * PI, bbox: [-13, 13, 13, -13], t: 3 },
    lis: { n: 'r(t) = ⟨3cos t; sin 2t⟩', x: function (t) { return 3 * Math.cos(t); }, y: function (t) { return Math.sin(2 * t); }, dx: function (t) { return -3 * Math.sin(t); }, dy: function (t) { return 2 * Math.cos(2 * t); }, t0: 0, t1: 2 * PI, bbox: [-5, 3.2, 5, -3.2], t: 0.8 }
  };
  GeoWidget.register('ch05_ham_vecto', function (ui, el) {
    var st = { k: 'par', t: 1, h: 0.5 };
    var cur = function () { return SETS[st.k]; };
    var X = function (t) { return cur().x(t); }, Y = function (t) { return cur().y(t); };
    var sel = ui.select({ label: 'Hàm vectơ', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].n]; }), onChange: function (v) { st.k = v; var o = SETS[v]; st.t = o.t; setRange(sT, o.t0, o.t1); B.bbox = o.bbox; if (B.board) B.board.setBoundingBox(o.bbox, true); B.build(draw); moveT(st.t); } });
    var sT = ui.slider({ label: 'Tham số t', min: -2, max: 4 * PI, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { moveT(v); } });
    setRange(sT, -2, 2);
    var grp = ui.group('Bước h của vectơ cát tuyến (nhập số)');
    var nh = ui.number({ label: 'h', value: st.h, min: 0.001, max: 2, step: 0.05, onChange: function (v) { st.h = Math.max(0.001, Math.min(2, v)); moveT(st.t); } }, grp);
    var row = ui.row();
    ui.button(row, 'h ÷ 2', function () { st.h = Math.max(0.001, st.h / 2); nh.value = +st.h.toFixed(4); moveT(st.t); }, 'chip');
    ui.button(row, 'h = 0,5', function () { st.h = 0.5; nh.value = 0.5; moveT(st.t); }, 'chip');
    var out = ui.readout([['r', 'r(t)'], ['sec', 'Δr/h = [r(t + h) − r(t)]/h'], ['d', "r′(t)"], ['sp', "|r′(t)|"], ['T', 'T(t) = r′/|r′|'], ['I', 'Tích phân ∫ r(s) ds từ t₀ đến t']]);
    var B = GeoWidget.board2d(ui, { bbox: cur().bbox, axis: true, grid: true, aria: 'Hàm vectơ, vectơ cát tuyến, đạo hàm và vectơ tiếp tuyến đơn vị' });
    var P = null;
    function info() {
      var o = cur(), t = st.t, r = { px: o.x(t), py: o.y(t), dx: o.dx(t), dy: o.dy(t) };
      r.sx = (o.x(t + st.h) - r.px) / st.h; r.sy = (o.y(t + st.h) - r.py) / st.h; r.sp = Math.hypot(r.dx, r.dy);
      r.tx = r.sp > 1e-9 ? r.dx / r.sp : 0; r.ty = r.sp > 1e-9 ? r.dy / r.sp : 0;
      return r;
    }
    function refresh() {
      var r = info(), o = cur();
      out('r', '⟨' + F(r.px, 3) + '; ' + F(r.py, 3) + '⟩'); out('sec', '⟨' + F(r.sx, 3) + '; ' + F(r.sy, 3) + '⟩ (h = ' + F(st.h, 3) + ')');
      out('d', '⟨' + F(r.dx, 3) + '; ' + F(r.dy, 3) + '⟩'); out('sp', F(r.sp, 4)); out('T', r.sp > 1e-9 ? '⟨' + F(r.tx, 3) + '; ' + F(r.ty, 3) + '⟩' : '—');
      out('I', '⟨' + F(simpson(o.x, o.t0, st.t, 400), 3) + '; ' + F(simpson(o.y, o.t0, st.t, 400), 3) + '⟩');
    }
    function moveT(v) {
      var o = cur(); st.t = Math.max(o.t0, Math.min(o.t1, v)); sT.set(st.t);
      if (P) P.moveTo([X(st.t), Y(st.t)]);
      if (B.board) B.board.update();
      refresh();
    }
    function draw(board, C) {
      var o = cur();
      board.create('curve', [X, Y, o.t0, o.t1], { strokeColor: C.muted, strokeWidth: 2, highlight: false, fixed: true });
      var O = board.create('point', [0, 0], { name: '', size: 2, color: C.muted, fixed: true, highlight: false });
      P = board.create('point', [X(st.t), Y(st.t)], { name: 'r(t)', size: 6, color: C.blue, label: { offset: [8, 8], strokeColor: C.blue } });
      board.create('arrow', [O, P], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      var px = function () { return info().px; }, py = function () { return info().py; };
      board.create('arrow', [[px, py], [function () { return info().px + info().sx; }, function () { return info().py + info().sy; }]], { strokeColor: C.purple, strokeWidth: 3, highlight: false, fixed: true });
      board.create('arrow', [[px, py], [function () { return info().px + info().dx; }, function () { return info().py + info().dy; }]], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      board.create('arrow', [[px, py], [function () { return info().px + info().tx; }, function () { return info().py + info().ty; }]], { strokeColor: C.green, strokeWidth: 3, highlight: false, fixed: true });
      P.on('drag', function () {
        var qx = P.X(), qy = P.Y(), best = o.t0, bd = Infinity, i, t, d;
        for (i = 0; i <= 800; i++) { t = o.t0 + (o.t1 - o.t0) * i / 800; d = Math.pow(X(t) - qx, 2) + Math.pow(Y(t) - qy, 2); if (d < bd) { bd = d; best = t; } }
        moveT(best);
      });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, info: info() }; };
  });
})();
