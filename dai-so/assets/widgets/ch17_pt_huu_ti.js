(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var fin = function (v) { return (isFinite(v) && Math.abs(v) < 60) ? v : NaN; };
  function fx(r) { return r === 0 ? 'x' : r > 0 ? '(x − ' + r + ')' : '(x + ' + (-r) + ')'; }
  function prod(a) { return a.length ? a.map(fx).join('') : '1'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n).replace('-', '−') : String(n).replace('-', '−') + '/' + d; }
  function lin(m, n) { var s = ''; if (m !== 0) s += (m === 1 ? '' : m === -1 ? '−' : String(m).replace('-', '−')) + 'x'; if (n !== 0) s += s ? (n < 0 ? ' − ' + (-n) : ' + ' + n) : String(n).replace('-', '−'); return s || '0'; }
  function cancel(num, den) { var n = num.slice(), d = den.slice(), c = []; for (var i = n.length - 1; i >= 0; i--) { var j = d.indexOf(n[i]); if (j >= 0) { c.push(n[i]); d.splice(j, 1); n.splice(i, 1); } } return { n: n, d: d, c: c.reverse() }; }
  function evalProd(rs, x) { var p = 1; for (var i = 0; i < rs.length; i++) p *= (x - rs[i]); return p; }

  GeoWidget.register('ch17_pt_huu_ti', function (ui, el) {
    var D = { a: 2, b: 1, p: 1, q: 3, c: 2 };
    var st = { a: D.a, b: D.b, p: D.p, q: D.q, c: D.c };
    var mk = function (label, key, lo, hi) { return ui.slider({ label: label, min: lo, max: hi, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = Math.round(v); upd(); } }); };
    var sa = mk('a', 'a', -5, 5), sb = mk('b', 'b', -5, 5), sp = mk('p', 'p', -5, 5), sq = mk('q', 'q', -5, 5), sc = mk('c (vế phải)', 'c', -10, 10);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.p = D.p; st.q = D.q; st.c = D.c; sa.set(D.a); sb.set(D.b); sp.set(D.p); sq.set(D.q); sc.set(D.c); upd(); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['dk', 'Điều kiện xác định'], ['nh', 'Sau khi nhân hai vế với MTC'], ['no', 'Nghiệm tìm được'], ['kt', 'Đối chiếu điều kiện'], ['kl', 'Kết luận'], ['vt', 'Giá trị hai vế tại nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 9, 9, -9], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hai vế của phương trình hữu tỉ' });
    function L(x) { var d1 = x - st.p, d2 = x - st.q; if (Math.abs(d1) < 1e-9 || Math.abs(d2) < 1e-9) return NaN; return fin(st.a / d1 + st.b / d2); }
    function Rv(x) { var d = (x - st.p) * (x - st.q); if (Math.abs(d) < 1e-9) return NaN; return fin(st.c / d); }
    function solve() {
      var s = st.a + st.b, rhs = st.c + st.a * st.q + st.b * st.p;
      if (s === 0) return { type: rhs === 0 ? 'all' : 'none', rhs: rhs, s: s };
      return { type: 'one', x0: rhs / s, rhs: rhs, s: s };
    }
    function refresh() {
      var S = solve(), p = st.p, q = st.q, ex = [p]; if (q !== p) ex.push(q);
      out('pt', st.a + '/' + fx(p) + ' + ' + st.b + '/' + fx(q) + ' = ' + st.c + '/(' + fx(p) + fx(q) + ')');
      out('dk', 'x ≠ ' + ex.join(', x ≠ '));
      out('nh', '(' + (st.a + st.b) + ')x ' + (S.rhs < 0 ? '= −' + (-S.rhs) : '= ' + S.rhs).replace('= -', '= −') + '   [a(x − q) + b(x − p) = c]');
      if (S.type === 'one') {
        var bad = ex.indexOf(S.x0) >= 0;
        out('no', 'x = ' + f(S.x0, 3)); out('kt', bad ? 'x = ' + f(S.x0, 3) + ' làm mẫu bằng 0: nghiệm ngoại lai, loại.' : 'x = ' + f(S.x0, 3) + ' thỏa điều kiện xác định.');
        out('kl', bad ? 'Phương trình vô nghiệm.' : 'Phương trình có nghiệm duy nhất x = ' + f(S.x0, 3));
        out('vt', bad ? 'không xác định' : f(L(S.x0), 3) + ' và ' + f(Rv(S.x0), 3));
      } else { out('no', S.type === 'all' ? 'mọi x' : 'không có'); out('kt', S.type === 'all' ? 'Mọi x thuộc ĐKXĐ đều nghiệm đúng.' : '0·x = ' + S.rhs + ' (khác 0): vô lý'); out('kl', S.type === 'all' ? 'Vô số nghiệm: mọi x thỏa ĐKXĐ.' : 'Phương trình vô nghiệm.'); out('vt', '—'); }
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      board.create('functiongraph', [L, -9, 9], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [Rv, -9, 9], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      var ex = [st.p]; if (st.q !== st.p) ex.push(st.q);
      ex.forEach(function (r) { board.create('line', [[r, 0], [r, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.2, fixed: true, highlight: false }); });
      var S = solve();
      if (S.type === 'one') {
        var bad = ex.indexOf(S.x0) >= 0;
        if (bad) board.create('text', [Math.max(-8, Math.min(5, S.x0 + 0.3)), 7, 'x = ' + f(S.x0) + ' là nghiệm ngoại lai'], { color: C.red, fixed: true });
        else { var y = L(S.x0); if (!isNaN(y)) { board.create('point', [S.x0, y], { name: '', size: 6, color: C.green, fixed: true, highlight: false }); board.create('text', [S.x0 + 0.3, y + 0.8, 'x = ' + f(S.x0, 2)], { color: C.green, fixed: true }); } }
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
