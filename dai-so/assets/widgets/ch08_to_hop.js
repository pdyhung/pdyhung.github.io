(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var W = function (u) { return u === 'x' ? u : '(' + u + ')'; };
  var L = {
    l: { t: '2x + 1', f: function (x) { return 2 * x + 1; }, s: function (u) { return '2·' + W(u) + ' + 1'; }, dom: [], zero: 'x ≠ −0,5' },
    q: { t: 'x²', f: function (x) { return x * x; }, s: function (u) { return W(u) + '²'; }, dom: [], zero: 'x ≠ 0' },
    r: { t: '√x', f: function (x) { return Math.sqrt(x); }, s: function (u) { return '√' + W(u); }, dom: ['x ≥ 0'], zero: 'x > 0' },
    i: { t: '1/x', f: function (x) { return 1 / x; }, s: function (u) { return '1/' + W(u); }, dom: ['x ≠ 0'], zero: null },
    s: { t: 'x − 3', f: function (x) { return x - 3; }, s: function (u) { return u + ' − 3'; }, dom: [], zero: 'x ≠ 3' },
    v: { t: '|x|', f: function (x) { return Math.abs(x); }, s: function (u) { return '|' + u + '|'; }, dom: [], zero: 'x ≠ 0' }
  };
  var opts = Object.keys(L).map(function (k) { return [k, L[k].t]; });
  var OPS = { '+': ['f + g', function (a, b) { return a + b; }], '-': ['f − g', function (a, b) { return a - b; }], '*': ['f · g', function (a, b) { return a * b; }], '/': ['f / g', function (a, b) { return a / b; }] };
  function domText(a, b, op) {
    var c = L[a].dom.concat(L[b].dom);
    if (op === '/' && L[b].zero) c.push(L[b].zero);
    var u = [];
    c.forEach(function (s) { if (u.indexOf(s) < 0) u.push(s); });
    if (u.indexOf('x > 0') >= 0 || (u.indexOf('x ≥ 0') >= 0 && u.indexOf('x ≠ 0') >= 0)) u = u.filter(function (s) { return s !== 'x ≥ 0' && s !== 'x ≠ 0' && s !== 'x > 0'; }).concat(['x > 0']);
    return u.length ? u.join(' và ') : 'mọi số thực';
  }
  GeoWidget.register('ch08_to_hop', function (ui, el) {
    var st = { a: 'l', b: 'q', op: '+', x: 2 };
    ui.select({ label: 'Hàm f (xanh)', value: st.a, options: opts, onChange: function (v) { st.a = v; B.build(draw); } });
    ui.select({ label: 'Hàm g (cam)', value: st.b, options: opts, onChange: function (v) { st.b = v; B.build(draw); } });
    ui.select({ label: 'Phép toán (tím)', value: st.op, options: Object.keys(OPS).map(function (k) { return [k, OPS[k][0]]; }), onChange: function (v) { st.op = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Giá trị x', min: -5, max: 5, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 'l'; st.b = 'q'; st.op = '+'; st.x = 2; sx.set(2); var s = el.querySelectorAll('select'); s[0].value = 'l'; s[1].value = 'q'; s[2].value = '+'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['fx', 'f(x)'], ['gx', 'g(x)'], ['hx', 'Kết quả tại x'], ['dom', 'Tập xác định'], ['tab', 'Bảng x → kết quả']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 10, 6, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hai hàm số và hàm kết hợp' });
    var h = function (x) { return fin(OPS[st.op][1](L[st.a].f(x), L[st.b].f(x))); };
    function refresh() {
      var fx = L[st.a].f(st.x), gx = L[st.b].f(st.x), hx = h(st.x);
      out('fx', L[st.a].t.replace(/x/g, '(' + f(st.x) + ')') + ' = ' + (isFinite(fx) ? f(fx) : 'không xác định'));
      out('gx', L[st.b].t.replace(/x/g, '(' + f(st.x) + ')') + ' = ' + (isFinite(gx) ? f(gx) : 'không xác định'));
      out('hx', OPS[st.op][0] + ': ' + (isFinite(hx) ? P(fx) + ' ' + st.op.replace('-', '−').replace('*', '·') + ' ' + P(gx) + ' = ' + f(hx) : 'không xác định tại x này'));
      out('dom', domText(st.a, st.b, st.op));
      out('tab', [-2, -1, 0, 1, 2].map(function (x) { var v = h(x); return x + '→' + (isFinite(v) ? f(v) : '∅'); }).join('; '));
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return fin(L[st.a].f(x)); }], { strokeColor: C.blue, strokeWidth: 2, dash: 2, highlight: false });
      board.create('functiongraph', [function (x) { return fin(L[st.b].f(x)); }], { strokeColor: C.orange, strokeWidth: 2, dash: 2, highlight: false });
      board.create('functiongraph', [h], { strokeColor: C.purple, strokeWidth: 3.5, highlight: false });
      var v = h(st.x);
      if (isFinite(v)) {
        board.create('segment', [[st.x, 0], [st.x, v]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('point', [st.x, v], { name: '', size: 5, color: C.purple, fixed: true });
        board.create('text', [st.x + 0.3, v + 0.6, '(' + f(st.x) + '; ' + f(v) + ')'], { color: C.text, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
