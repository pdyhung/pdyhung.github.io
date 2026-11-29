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

  GeoWidget.register('ch17_do_thi', function (ui, el) {
    var D = { a: 2, b: 1, c: 1, d: -2, x: 3 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d, x: D.x };
    var mk = function (label, key) { return ui.slider({ label: label, min: -6, max: 6, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = Math.round(v); upd(); } }); };
    var sa = mk('a (hệ số x ở tử)', 'a'), sb = mk('b (hằng ở tử)', 'b'), sc = mk('c (hệ số x ở mẫu)', 'c'), sd = mk('d (hằng ở mẫu)', 'd');
    var sx = ui.slider({ label: 'Thử x =', min: -9, max: 9, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var key in D) st[key] = D[key]; sa.set(D.a); sb.set(D.b); sc.set(D.c); sd.set(D.d); sx.set(D.x); upd(); }, 'btn secondary');
    var out = ui.readout([['pt', 'Hàm số'], ['dk', 'Tập xác định'], ['va', 'Tiệm cận đứng'], ['ha', 'Tiệm cận ngang'], ['oy', 'Giao với trục Oy'], ['ox', 'Giao với trục Ox'], ['vt', 'Giá trị tại x thử'], ['ht', 'Dạng đồ thị']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = (ax + b)/(cx + d) với tiệm cận' });
    function y(x) { var m = st.c * x + st.d; if (Math.abs(m) < 1e-9) return NaN; return fin((st.a * x + st.b) / m); }
    function refresh() {
      var a = st.a, b = st.b, c = st.c, d = st.d, det = a * d - b * c;
      out('pt', 'y = (' + lin(a, b) + ') / (' + lin(c, d) + ')');
      if (c === 0) {
        out('dk', d === 0 ? 'không xác định (mẫu = 0)' : 'mọi x'); out('va', 'không có'); out('ha', 'không có (hàm bậc nhất)');
        out('oy', d === 0 ? '—' : '(0; ' + f(b / d) + ')'); out('ox', a === 0 ? (b === 0 ? 'trùng Ox' : 'không cắt') : '(' + f(-b / a) + '; 0)'); out('ht', d === 0 ? '' : 'c = 0: đường thẳng'); 
        var v0 = y(st.x); out('vt', isNaN(v0) ? 'không xác định' : f(v0, 3)); return;
      }
      var xv = -d / c;
      out('dk', 'x ≠ ' + f(xv));
      out('va', det === 0 ? 'không có (có lỗ hổng tại x = ' + f(xv) + ')' : 'x = ' + f(xv));
      out('ha', 'y = ' + f(a / c) + ' (= a/c)');
      out('oy', d === 0 ? 'không có (x = 0 bị loại)' : '(0; ' + f(b / d) + ')');
      out('ox', a === 0 ? (b === 0 ? 'trùng Ox' : 'không cắt') : (det === 0 ? 'không (điểm x = ' + f(-b / a) + ' bị loại)' : '(' + f(-b / a) + '; 0)'));
      var v = y(st.x); out('vt', isNaN(v) ? 'không xác định' : 'y(' + f(st.x) + ') = ' + f(v, 3));
      out('ht', det === 0 ? 'ad − bc = 0: đồ thị là đường ngang y = ' + f(a / c) + ' bị khoét một lỗ' : det > 0 ? 'ad − bc = ' + det + ' > 0: hàm đồng biến trên từng khoảng' : 'ad − bc = ' + det + ' < 0: hàm nghịch biến trên từng khoảng');
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      board.create('functiongraph', [y, -10, 10], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (st.c !== 0) {
        board.create('line', [[-st.d / st.c, 0], [-st.d / st.c, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('line', [[0, st.a / st.c], [1, st.a / st.c]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        if (st.d !== 0) board.create('point', [0, st.b / st.d], { name: '', size: 4, color: C.orange, fixed: true, highlight: false });
      }
      if (st.a !== 0) board.create('point', [-st.b / st.a, 0], { name: '', size: 4, color: C.green, fixed: true, highlight: false });
      var v = y(st.x);
      if (!isNaN(v)) { board.create('point', [st.x, v], { name: '', size: 4, color: C.text, fixed: true, highlight: false }); board.create('text', [st.x + 0.3, v + 0.8, '(' + f(st.x) + '; ' + f(v) + ')'], { color: C.text, fixed: true }); }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
