(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var BASE = { q: ['x²', function (x) { return x * x; }], v: ['|x|', function (x) { return Math.abs(x); }], r: ['√x', function (x) { return Math.sqrt(x); }], c: ['x³', function (x) { return x * x * x; }] };
  GeoWidget.register('ch08_bien_doi', function (ui, el) {
    var D = { e: 'q', h: 2, k: -1, a: 1, b: 1, rx: false, ry: false };
    var st = {}; for (var k0 in D) st[k0] = D[k0];
    ui.select({ label: 'Hàm gốc f (xanh)', value: st.e, options: Object.keys(BASE).map(function (k) { return [k, 'f(x) = ' + BASE[k][0]]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var mk = function (label, key, mn, mx, stp) { return ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: 2, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    var sh = mk('Tịnh tiến ngang h (sang phải)', 'h', -5, 5, 0.5), sk = mk('Tịnh tiến dọc k (lên trên)', 'k', -5, 5, 0.5);
    var sa = mk('Hệ số giãn dọc a', 'a', 0.25, 3, 0.25), sb = mk('Hệ số b (co ngang 1/b)', 'b', 0.25, 3, 0.25);
    var cx = ui.checkbox('Phản xạ qua trục Ox', st.rx, function (v) { st.rx = v; B.build(draw); });
    var cy = ui.checkbox('Phản xạ qua trục Oy', st.ry, function (v) { st.ry = v; B.build(draw); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; sh.set(D.h); sk.set(D.k); sa.set(D.a); sb.set(D.b); el.querySelectorAll('input[type=checkbox]').forEach(function (c) { c.checked = false; }); el.querySelector('select').value = 'q'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['eq', 'Ảnh g(x)'], ['moves', 'Các phép biến đổi'], ['pt', 'Điểm (1; f(1))'], ['img', 'Ảnh của điểm đó']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Đồ thị hàm gốc và ảnh sau biến đổi' });
    var ae = function () { return st.rx ? -st.a : st.a; }, be = function () { return st.ry ? -st.b : st.b; };
    var g = function (x) { var v = ae() * BASE[st.e][1](be() * (x - st.h)) + st.k; return fin(v); };
    function refresh() {
      var n = BASE[st.e][0], base = BASE[st.e][1];
      out('eq', 'g(x) = ' + f(ae()) + '·f(' + f(be()) + '·(x ' + (st.h < 0 ? '+ ' : '− ') + f(Math.abs(st.h)) + ')) ' + (st.k < 0 ? '− ' : '+ ') + f(Math.abs(st.k)) + ', với f(x) = ' + n);
      var m = [];
      if (st.h !== 0) m.push('tịnh tiến ' + (st.h > 0 ? 'sang phải ' : 'sang trái ') + f(Math.abs(st.h)));
      if (st.k !== 0) m.push('tịnh tiến ' + (st.k > 0 ? 'lên ' : 'xuống ') + f(Math.abs(st.k)));
      if (st.a !== 1) m.push((st.a > 1 ? 'giãn dọc ' : 'co dọc ') + 'hệ số ' + f(st.a));
      if (st.b !== 1) m.push((st.b > 1 ? 'co ngang ' : 'giãn ngang ') + 'hệ số ' + f(1 / st.b));
      if (st.rx) m.push('phản xạ qua Ox');
      if (st.ry) m.push('phản xạ qua Oy');
      out('moves', m.length ? m.join('; ') : 'không có (ảnh trùng đồ thị gốc)');
      out('pt', '(1; ' + f(base(1)) + ')');
      out('img', '(' + f(st.h + 1 / be()) + '; ' + f(ae() * base(1) + st.k) + ')');
    }
    function draw(board, C) {
      var base = BASE[st.e][1];
      board.create('functiongraph', [function (x) { return fin(base(x)); }], { strokeColor: C.blue, strokeWidth: 2.5, dash: 2, highlight: false });
      board.create('functiongraph', [g], { strokeColor: C.orange, strokeWidth: 3.5, highlight: false });
      board.create('point', [1, base(1)], { name: '', size: 4, color: C.blue, fixed: true });
      var ix = st.h + 1 / be(), iy = ae() * base(1) + st.k;
      board.create('point', [ix, iy], { name: '', size: 5, color: C.red, fixed: true });
      board.create('text', [ix + 0.3, iy + 0.5, '(' + f(ix) + '; ' + f(iy) + ')'], { color: C.red, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
