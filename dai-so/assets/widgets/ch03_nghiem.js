(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? f(p) : f(p) + '/' + f(q); }
  function eq(a, b, c) {
    var s = '';
    if (a) s += (a === 1 ? '' : a === -1 ? '−' : f(a)) + 'x';
    if (b) s += (s ? (b > 0 ? ' + ' : ' − ') : (b < 0 ? '−' : '')) + (Math.abs(b) === 1 ? '' : f(Math.abs(b))) + 'y';
    return (s || '0') + ' = ' + f(c);
  }
  GeoWidget.register('ch03_nghiem', function (ui, el) {
    var D = { a: 2, b: 1, c: 4, u: 1, qx: 3, qy: -2 };
    var st = { a: D.a, b: D.b, c: D.c, u: D.u, qx: D.qx, qy: D.qy };
    var sa = ui.slider({ label: 'a (hệ số của x)', min: -5, max: 5, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'b (hệ số của y)', min: -5, max: 5, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; B.build(draw); } });
    var sc = ui.slider({ label: 'c (vế phải)', min: -10, max: 10, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = v; B.build(draw); } });
    var su = ui.slider({ label: 'Chọn x (hoặc y nếu b = 0)', min: -8, max: 8, step: 0.5, value: st.u, decimals: 1, onInput: function (v) { st.u = v; if (G) G.moveTo(P()); refresh(); } });
    var g = ui.group('Thử một cặp số (x; y)');
    var ix = ui.number({ label: 'x =', value: st.qx, min: -9, max: 9, step: 'any', onChange: function (v) { st.qx = v; B.build(draw); } }, g);
    var iy = ui.number({ label: 'y =', value: st.qy, min: -9, max: 9, step: 'any', onChange: function (v) { st.qy = v; B.build(draw); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.c = D.c; st.u = D.u; st.qx = D.qx; st.qy = D.qy; sa.set(D.a); sb.set(D.b); sc.set(D.c); su.set(D.u); ix.value = D.qx; iy.value = D.qy; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['P', 'Điểm P trên đường'], ['th', 'Thử lại: a·x + b·y'], ['ox', 'Giao với trục Ox (y = 0)'], ['oy', 'Giao với trục Oy (x = 0)'], ['Q', 'Cặp (x; y) bạn nhập'], ['tab', 'Bảng nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Đường thẳng ax + by = c và các nghiệm' });
    var G = null;
    function P() {
      if (st.b) return [st.u, (st.c - st.a * st.u) / st.b];
      if (st.a) return [st.c / st.a, st.u];
      return [0, 0];
    }
    function refresh() {
      var p = P(), a = st.a, b = st.b, c = st.c;
      out('pt', eq(a, b, c));
      if (!a && !b) { out('P', '—'); out('th', 'a và b đều bằng 0: không phải phương trình bậc nhất hai ẩn'); out('ox', '—'); out('oy', '—'); out('Q', '—'); out('tab', '—'); return; }
      out('P', '(' + f(p[0]) + '; ' + f(p[1]) + ')');
      out('th', f(a) + '·' + (p[0] < 0 ? '(' + f(p[0]) + ')' : f(p[0])) + ' + ' + f(b) + '·' + (p[1] < 0 ? '(' + f(p[1]) + ')' : f(p[1])) + ' = ' + f(a * p[0] + b * p[1]));
      out('ox', a ? '(' + frac(c, a) + '; 0)' : (c === 0 ? 'đường thẳng trùng trục Ox' : 'song song trục Ox, không cắt'));
      out('oy', b ? '(0; ' + frac(c, b) + ')' : (c === 0 ? 'đường thẳng trùng trục Oy' : 'song song trục Oy, không cắt'));
      var v = a * st.qx + b * st.qy, ok = Math.abs(v - c) < 1e-9;
      out('Q', '(' + f(st.qx) + '; ' + f(st.qy) + ') cho ' + f(v) + (ok ? ' = ' : ' ≠ ') + f(c) + (ok ? ' → là nghiệm' : ' → không là nghiệm'));
      var xs = [-2, 0, 2, 4];
      out('tab', b ? xs.map(function (x) { return '(' + x + '; ' + f((c - a * x) / b) + ')'; }).join(' ') : 'x = ' + frac(c, a) + ', y tùy ý');
    }
    function draw(board, C) {
      var a = st.a, b = st.b, c = st.c;
      G = null;
      if (a || b) {
        var ln = board.create('line', [-c, a, b], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        if (a) board.create('point', [c / a, 0], { name: '', size: 4, color: C.green, fixed: true, highlight: false });
        if (b) board.create('point', [0, c / b], { name: '', size: 4, color: C.purple, fixed: true, highlight: false });
        var p = P();
        G = board.create('glider', [p[0], p[1], ln], { name: '', size: 5, color: C.orange });
        G.on('drag', function () {
          var u = b ? G.X() : G.Y(); u = Math.max(-8, Math.min(8, Math.round(u * 2) / 2)); st.u = u; su.set(u); G.moveTo(P()); refresh();
        });
        board.create('text', [function () { return G.X() + 0.3; }, function () { return G.Y() + 0.5; }, function () { return 'P(' + f(G.X()) + '; ' + f(G.Y()) + ')'; }], { color: C.text, fixed: true });
        var ok = Math.abs(a * st.qx + b * st.qy - c) < 1e-9;
        board.create('point', [st.qx, st.qy], { name: '', size: 5, color: ok ? C.green : C.red, face: ok ? 'o' : 'x', fixed: true, highlight: false });
        board.create('text', [st.qx + 0.3, st.qy - 0.7, 'Q' + (ok ? ' ✓' : ' ✗')], { color: ok ? C.green : C.red, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
