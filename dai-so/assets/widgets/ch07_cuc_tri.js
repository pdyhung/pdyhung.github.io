(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var E = {
    a: { t: 'f(x) = x³ − 3x', f: function (x) { return x * x * x - 3 * x; } },
    b: { t: 'f(x) = −x² + 2x + 3', f: function (x) { return -x * x + 2 * x + 3; } },
    c: { t: 'f(x) = x⁴/4 − x²', f: function (x) { return x * x * x * x / 4 - x * x; } }
  };
  function refine(g, lo, hi, isMax) {
    for (var i = 0; i < 60; i++) {
      var m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
      if ((g(m1) < g(m2)) === isMax) lo = m1; else hi = m2;
    }
    return (lo + hi) / 2;
  }
  function analyse(st) {
    var g = E[st.e].f, a = Math.min(st.a, st.b), b = Math.max(st.a, st.b), N = 1200, h = (b - a) / N, i, xs = [], ys = [];
    for (i = 0; i <= N; i++) { xs.push(a + i * h); ys.push(g(a + i * h)); }
    var rmax = [], rmin = [];
    for (i = 1; i < N; i++) {
      if (ys[i] > ys[i - 1] && ys[i] >= ys[i + 1]) { var xm = refine(g, xs[i - 1], xs[i + 1], true); rmax.push([xm, g(xm)]); }
      if (ys[i] < ys[i - 1] && ys[i] <= ys[i + 1]) { var xn = refine(g, xs[i - 1], xs[i + 1], false); rmin.push([xn, g(xn)]); }
    }
    var cand = [[a, g(a)], [b, g(b)]].concat(rmax, rmin);
    var amax = cand.reduce(function (p, q) { return q[1] > p[1] ? q : p; }), amin = cand.reduce(function (p, q) { return q[1] < p[1] ? q : p; });
    var br = [a].concat(rmax.concat(rmin).map(function (p) { return p[0]; }).sort(function (u, v) { return u - v; }), [b]);
    var mono = [];
    for (i = 0; i + 1 < br.length; i++) if (br[i + 1] - br[i] > 1e-6) mono.push({ s: br[i], e: br[i + 1], inc: g(br[i + 1]) > g(br[i]) });
    var zs = [], last = 0, lastI = 0;
    for (i = 0; i <= N; i++) {
      var sg = ys[i] > 1e-9 ? 1 : ys[i] < -1e-9 ? -1 : 0;
      if (sg !== 0) { if (last !== 0 && sg !== last) { var lo = xs[lastI], hi = xs[i]; for (var k = 0; k < 50; k++) { var mid = (lo + hi) / 2; if ((g(mid) > 0) === (last > 0)) lo = mid; else hi = mid; } zs.push((lo + hi) / 2); } last = sg; lastI = i; }
    }
    var zb = [a].concat(zs, [b]), sgn = [];
    for (i = 0; i + 1 < zb.length; i++) { var mv = g((zb[i] + zb[i + 1]) / 2); if (Math.abs(mv) > 1e-9) sgn.push({ s: zb[i], e: zb[i + 1], pos: mv > 0 }); }
    return { a: a, b: b, rmax: rmax, rmin: rmin, amax: amax, amin: amin, mono: mono, sgn: sgn };
  }
  function iv(list) { return list.length ? list.map(function (q) { return '(' + f(q.s, 1) + '; ' + f(q.e, 1) + ')'; }).join(' ∪ ') : 'không có'; }
  function pts(list) { return list.length ? list.map(function (p) { return '(' + f(p[0], 1) + '; ' + f(p[1], 1) + ')'; }).join(', ') : 'không có'; }
  GeoWidget.register('ch07_cuc_tri', function (ui, el) {
    var st = { e: 'a', a: -2.5, b: 2.5 };
    ui.select({ label: 'Hàm số', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sa = ui.slider({ label: 'Đầu mút trái a', min: -4, max: 0, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'Đầu mút phải b', min: 0.5, max: 4, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'a'; st.a = -2.5; st.b = 2.5; sa.set(-2.5); sb.set(2.5); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['rmax', 'Cực đại tương đối'], ['rmin', 'Cực tiểu tương đối'], ['amax', 'Giá trị lớn nhất (tuyệt đối)'], ['amin', 'Giá trị nhỏ nhất (tuyệt đối)'], ['inc', 'Khoảng đồng biến'], ['dec', 'Khoảng nghịch biến'], ['pos', 'Khoảng f(x) > 0'], ['neg', 'Khoảng f(x) < 0']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 10, 6, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số, cực trị và các khoảng đơn điệu' });
    function refresh() {
      var A = analyse(st);
      out('rmax', pts(A.rmax)); out('rmin', pts(A.rmin));
      out('amax', 'f = ' + f(A.amax[1], 1) + ' tại x = ' + f(A.amax[0], 1));
      out('amin', 'f = ' + f(A.amin[1], 1) + ' tại x = ' + f(A.amin[0], 1));
      out('inc', iv(A.mono.filter(function (q) { return q.inc; }))); out('dec', iv(A.mono.filter(function (q) { return !q.inc; })));
      out('pos', iv(A.sgn.filter(function (q) { return q.pos; }))); out('neg', iv(A.sgn.filter(function (q) { return !q.pos; })));
    }
    function draw(board, C) {
      var g = E[st.e].f, A = analyse(st);
      board.create('functiongraph', [g], { strokeColor: C.muted, strokeWidth: 1.5, highlight: false });
      A.mono.forEach(function (q) { board.create('functiongraph', [g, q.s, q.e], { strokeColor: q.inc ? C.green : C.orange, strokeWidth: 4, highlight: false }); });
      A.rmax.forEach(function (p) { board.create('point', [p[0], p[1]], { name: '', size: 6, color: C.red, fixed: true }); board.create('text', [p[0] + 0.2, p[1] + 0.8, 'cực đại'], { color: C.red, fixed: true }); });
      A.rmin.forEach(function (p) { board.create('point', [p[0], p[1]], { name: '', size: 6, color: C.purple, fixed: true }); board.create('text', [p[0] + 0.2, p[1] - 1.2, 'cực tiểu'], { color: C.purple, fixed: true }); });
      [A.a, A.b].forEach(function (x) { board.create('point', [x, g(x)], { name: '', size: 3, color: C.text, fixed: true, highlight: false }); });
      board.create('segment', [[A.a, 0], [A.b, 0]], { strokeColor: C.blue, strokeWidth: 5, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
