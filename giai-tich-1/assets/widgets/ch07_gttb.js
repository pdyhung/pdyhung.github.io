/* ch07_gttb — định lý giá trị trung bình: cát tuyến AB và các điểm c có tiếp tuyến song song */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var qr = function (A, B, C) {
    if (Math.abs(A) < 1e-12) return Math.abs(B) < 1e-12 ? [] : [-C / B];
    var D = B * B - 4 * A * C;
    if (D < -1e-12) return [];
    if (D < 1e-12) return [-B / (2 * A)];
    var s = Math.sqrt(D);
    return [(-B - s) / (2 * A), (-B + s) / (2 * A)].sort(function (u, v) { return u - v; });
  };

  GeoWidget.register('ch07_gttb', function (ui, el) {
    var D = { a: 0.125, b: 0, c: -1, d: 0, p: 0, q: 4 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d, p: D.p, q: D.q };
    var grp = ui.group('Hệ số của f(x) = ax³ + bx² + cx + d');
    var inp = {};
    ['a', 'b', 'c', 'd'].forEach(function (k) { inp[k] = ui.number({ label: k, value: st[k], min: -3, max: 3, step: 0.025, onChange: function (v) { st[k] = v; view(); } }, grp); });
    var sp = ui.slider({ label: 'Đầu mút trái a', min: -4.5, max: 4.3, step: 0.01, value: st.p, decimals: 2, onInput: function (v) { st.p = Math.min(v, st.q - 0.2); sp.set(st.p); sync(); } });
    var sq = ui.slider({ label: 'Đầu mút phải b', min: -4.3, max: 4.5, step: 0.01, value: st.q, decimals: 2, onInput: function (v) { st.q = Math.max(v, st.p + 0.2); sq.set(st.q); sync(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ['a', 'b', 'c', 'd'].forEach(function (k) { st[k] = D[k]; inp[k].value = D[k]; }); st.p = D.p; st.q = D.q; sp.set(st.p); sq.set(st.q); view(); }, 'btn secondary');
    var out = ui.readout([['A', 'Điểm A (a ; f(a))'], ['B', 'Điểm B (b ; f(b))'], ['m', 'Hệ số góc cát tuyến AB'], ['c', 'Số c trong (a ; b) có f′(c) = m'], ['fc', 'f′(c) tại các số c đó']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-5, 6, 6, -4], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số, cát tuyến AB và tiếp tuyến song song' });
    var A, Bp;
    function f(x) { return ((st.a * x + st.b) * x + st.c) * x + st.d; }
    function df(x) { return (3 * st.a * x + 2 * st.b) * x + st.c; }
    function slope() { return (f(st.q) - f(st.p)) / (st.q - st.p); }
    function cs() {
      var m = slope();
      if (Math.abs(3 * st.a) < 1e-12 && Math.abs(2 * st.b) < 1e-12) return [];
      return qr(3 * st.a, 2 * st.b, st.c - m).filter(function (x) { return x > st.p + 1e-9 && x < st.q - 1e-9; });
    }
    function sync() { if (A) { A.moveTo([st.p, f(st.p)]); Bp.moveTo([st.q, f(st.q)]); } refresh(); }
    function refresh() {
      var r = cs(), m = slope();
      out('A', '(' + F(st.p, 2) + ' ; ' + F(f(st.p), 3) + ')'); out('B', '(' + F(st.q, 2) + ' ; ' + F(f(st.q), 3) + ')');
      out('m', F(m, 4));
      var lin = Math.abs(3 * st.a) < 1e-12 && Math.abs(2 * st.b) < 1e-12;
      out('c', lin ? 'f′ không đổi: mọi c đều thỏa' : r.length ? r.map(function (x) { return F(x, 3); }).join(' ; ') : 'không có (trong khoảng)');
      out('fc', lin ? F(st.c, 4) : r.length ? r.map(function (x) { return F(df(x), 4); }).join(' ; ') : '—');
      if (Bd && Bd.board) Bd.board.update();
    }
    function view() { if (Bd) Bd.build(draw); refresh(); }
    function draw(board, C) {
      var G = board.create('functiongraph', [f, -6, 6], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      A = board.create('glider', [st.p, f(st.p), G], { name: 'A', size: 5, color: C.orange, label: { offset: [-14, 10] } });
      Bp = board.create('glider', [st.q, f(st.q), G], { name: 'B', size: 5, color: C.orange, label: { offset: [8, 10] } });
      board.create('line', [A, Bp], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      [0, 1].forEach(function (i) {
        var cx = function () { var r = cs(); return r[i] === undefined ? NaN : r[i]; };
        var cy = function () { var r = cs(); return r[i] === undefined ? NaN : f(r[i]); };
        board.create('line', [[cx, cy], [function () { return cx() + 1; }, function () { return cy() + slope(); }]], { strokeColor: C.yellow, strokeWidth: 2.2, dash: 2, highlight: false, fixed: true });
        board.create('point', [cx, cy], { name: i ? 'c₂' : 'c₁', size: 5, color: C.yellow, fixed: true, label: { offset: [6, 10] } });
      });
      A.on('drag', function () { st.p = clamp(+A.X().toFixed(2), -4.5, st.q - 0.2); sp.set(st.p); sync(); });
      Bp.on('drag', function () { st.q = clamp(+Bp.X().toFixed(2), st.p + 0.2, 4.5); sq.set(st.q); sync(); });
      refresh();
    }
    if (Bd) Bd.build(draw);
    refresh();
    el.__debug = function () { return { st: st, cs: cs(), m: slope() }; };
  });
})();
