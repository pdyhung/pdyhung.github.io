(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var sgn = function (v) { return (v < 0 ? '− ' : '+ ') + f(Math.abs(v)); };
  /* √(px+q) = mx+c  →  m²x² + (2mc − p)x + (c² − q) = 0 */
  function solve(p, q, m, c) {
    var A = m * m, Bq = 2 * m * c - p, Cq = c * c - q, roots = [];
    if (Math.abs(A) < 1e-12) {
      if (Math.abs(Bq) < 1e-12) return { roots: [], inf: Math.abs(Cq) < 1e-12 };
      roots = [-Cq / Bq];
    } else {
      var D = Bq * Bq - 4 * A * Cq;
      if (D > 1e-12) roots = [(-Bq - Math.sqrt(D)) / (2 * A), (-Bq + Math.sqrt(D)) / (2 * A)];
      else if (Math.abs(D) <= 1e-12) roots = [-Bq / (2 * A)];
    }
    return { roots: roots, inf: false };
  }
  GeoWidget.register('ch16_ngoai_lai', function (ui, el) {
    var D0 = { p: 5, q: -6, m: 1, c: 0 };
    var st = { p: 5, q: -6, m: 1, c: 0 };
    var mk = function (label, key, mn, mx, stp) { return ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: 1, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    var sl = [mk('p (hệ số x trong căn)', 'p', -4, 6, 1), mk('q (số hạng tự do trong căn)', 'q', -12, 12, 1), mk('m (hệ số góc vế phải)', 'm', -2, 2, 0.5), mk('c (số hạng tự do vế phải)', 'c', -8, 8, 0.5)];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D0) st[k] = D0[k]; sl[0].set(D0.p); sl[1].set(D0.q); sl[2].set(D0.m); sl[3].set(D0.c); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['sq', 'Sau khi bình phương'], ['cand', 'Giá trị tìm được'], ['t1', 'Thử x thứ nhất'], ['t2', 'Thử x thứ hai'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 14, -8], axis: true, grid: true, aria: 'Đồ thị căn thức và đường thẳng, các giao điểm là nghiệm thật' });
    function check(x) {
      var inside = st.p * x + st.q, rhs = st.m * x + st.c;
      var lhs = inside >= -1e-9 ? Math.sqrt(Math.max(inside, 0)) : NaN;
      var good = isFinite(lhs) && Math.abs(lhs - rhs) < 1e-6;
      return { lhs: lhs, rhs: rhs, good: good };
    }
    function refresh() {
      var s = solve(st.p, st.q, st.m, st.c);
      out('pt', '√(' + f(st.p) + 'x ' + sgn(st.q) + ') = ' + f(st.m) + 'x ' + sgn(st.c));
      out('sq', f(st.p) + 'x ' + sgn(st.q) + ' = (' + f(st.m) + 'x ' + sgn(st.c) + ')²');
      if (s.inf) { out('cand', 'mọi x'); out('t1', '—'); out('t2', '—'); out('kl', 'Hai vế trùng nhau trên miền xác định'); return; }
      out('cand', s.roots.length ? s.roots.map(function (x) { return 'x = ' + f(x); }).join(' ; ') : 'không có (phương trình bậc hai vô nghiệm)');
      var good = 0, bad = 0;
      ['t1', 't2'].forEach(function (key, i) {
        if (i >= s.roots.length) { out(key, '—'); return; }
        var x = s.roots[i], r = check(x);
        if (r.good) { good++; out(key, 'x = ' + f(x) + ': hai vế cùng bằng ' + f(r.rhs) + ' ✓ nghiệm thật'); }
        else { bad++; out(key, 'x = ' + f(x) + ': vế phải = ' + f(r.rhs) + (r.rhs < 0 ? ' < 0, trong khi căn ≥ 0' : ' ≠ ' + f(r.lhs)) + ' ✗ ngoại lai'); }
      });
      out('kl', good === 0 ? 'Vô nghiệm' + (bad ? ' (mọi giá trị tìm được đều ngoại lai)' : '') : good + ' nghiệm' + (bad ? ', loại ' + bad + ' nghiệm ngoại lai' : ''));
    }
    function draw(board, C) {
      var p = st.p, q = st.q, m = st.m, c = st.c;
      board.create('functiongraph', [function (x) { return Math.sqrt(p * x + q); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (x) { return m * x + c; }], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      var s = solve(p, q, m, c);
      s.roots.forEach(function (x) {
        var r = check(x), y = m * x + c;
        board.create('point', [x, y], { name: '', size: 5, color: r.good ? C.green : C.red, fixed: true });
        board.create('text', [x + 0.4, y + 0.6, (r.good ? 'nghiệm x = ' : 'ngoại lai x = ') + f(x)], { color: r.good ? C.green : C.red, fixed: true });
      });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
