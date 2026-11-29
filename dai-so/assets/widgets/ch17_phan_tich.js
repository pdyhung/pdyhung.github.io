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

  GeoWidget.register('ch17_phan_tich', function (ui, el) {
    var D = { mode: 'two', p: 3, q: 1, a: 2, b: -1, x: 4 };
    var st = { mode: D.mode, p: D.p, q: D.q, a: D.a, b: D.b, x: D.x };
    ui.select({ label: 'Dạng mẫu', value: st.mode, options: [['two', 'Hai nhân tử khác nhau (x − a)(x − b)'], ['rep', 'Nhân tử lặp (x − a)²']], onChange: function (v) { st.mode = v; upd(); } });
    var mk = function (label, key, lo, hi) { return ui.slider({ label: label, min: lo, max: hi, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = Math.round(v); upd(); } }); };
    var sp = mk('p (tử: px + q)', 'p', -6, 6), sq = mk('q', 'q', -8, 8), sa = mk('a', 'a', -5, 5), sb = mk('b (chỉ dạng hai nhân tử)', 'b', -5, 5);
    var sx = ui.slider({ label: 'Thử x =', min: -8, max: 8, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var key in D) st[key] = D[key]; sp.set(D.p); sq.set(D.q); sa.set(D.a); sb.set(D.b); sx.set(D.x); el.querySelector('select').value = 'two'; upd(); }, 'btn secondary');
    var out = ui.readout([['bt', 'Phân thức'], ['pt', 'Dạng tách'], ['hs', 'Hệ số tìm được'], ['t1', 'Vế trái tại x thử'], ['t2', 'Vế phải tại x thử'], ['kt', 'Kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 9, 9, -9], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị phân thức và các phân thức đơn giản' });
    function ok() { return st.mode === 'rep' || st.a !== st.b; }
    function coef() {
      if (st.mode === 'rep') return { A: [st.p, 1], B: [st.p * st.a + st.q, 1] };
      var da = st.a - st.b;
      return { A: [st.p * st.a + st.q, da], B: [st.p * st.b + st.q, -da] };
    }
    function val(n, d) { return n / d; }
    function L(x) { var m = st.mode === 'rep' ? (x - st.a) * (x - st.a) : (x - st.a) * (x - st.b); if (Math.abs(m) < 1e-9) return NaN; return (st.p * x + st.q) / m; }
    function termA(x) { var c = coef(), d = x - st.a; return Math.abs(d) < 1e-9 ? NaN : val(c.A[0], c.A[1]) / d; }
    function termB(x) { var c = coef(), d = st.mode === 'rep' ? (x - st.a) * (x - st.a) : x - st.b; return Math.abs(d) < 1e-9 ? NaN : val(c.B[0], c.B[1]) / d; }
    function refresh() {
      var num = lin(st.p, st.q);
      if (!ok()) { out('bt', '—'); out('pt', 'Cần a ≠ b (hai nhân tử khác nhau)'); out('hs', '—'); out('t1', '—'); out('t2', '—'); out('kt', 'Hãy đổi a hoặc b.'); return; }
      var c = coef();
      if (st.mode === 'rep') {
        out('bt', '(' + num + ') / ' + fx(st.a) + '²'); out('pt', 'A/' + fx(st.a) + ' + B/' + fx(st.a) + '²');
        out('hs', 'A = p = ' + c.A[0] + ';  B = pa + q = ' + c.B[0]);
      } else {
        out('bt', '(' + num + ') / (' + fx(st.a) + fx(st.b) + ')'); out('pt', 'A/' + fx(st.a) + ' + B/' + fx(st.b));
        out('hs', 'A = (pa + q)/(a − b) = ' + fr(c.A[0], c.A[1]) + ';  B = (pb + q)/(b − a) = ' + fr(c.B[0], c.B[1]));
      }
      var l = L(st.x), r = termA(st.x) + termB(st.x);
      out('t1', isNaN(l) ? 'không xác định' : f(l, 4)); out('t2', isNaN(r) ? 'không xác định' : f(r, 4));
      out('kt', isNaN(l) ? 'x thử làm mẫu bằng 0.' : (Math.abs(l - r) < 1e-9 ? 'Hai vế bằng nhau: phép tách đúng.' : 'Lệch nhau.'));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      if (ok()) {
        board.create('functiongraph', [function (x) { var v = L(x); return Math.abs(v) > 30 ? NaN : v; }, -9, 9], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
        board.create('functiongraph', [function (x) { var v = termA(x); return Math.abs(v) > 30 ? NaN : v; }, -9, 9], { strokeColor: C.orange, strokeWidth: 2, dash: 2, highlight: false });
        board.create('functiongraph', [function (x) { var v = termB(x); return Math.abs(v) > 30 ? NaN : v; }, -9, 9], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false });
        board.create('line', [[st.a, 0], [st.a, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.2, fixed: true, highlight: false });
        if (st.mode === 'two') board.create('line', [[st.b, 0], [st.b, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.2, fixed: true, highlight: false });
        board.create('text', [-8.7, 8, 'xanh dương: phân thức; cam, xanh lá: các số hạng đơn giản'], { color: C.muted, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
