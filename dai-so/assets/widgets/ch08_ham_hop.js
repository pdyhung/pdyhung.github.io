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
  GeoWidget.register('ch08_ham_hop', function (ui, el) {
    var st = { a: 'l', b: 'q', x: 2 };
    ui.select({ label: 'Hàm ngoài f', value: st.a, options: opts, onChange: function (v) { st.a = v; B.build(draw); } });
    ui.select({ label: 'Hàm trong g', value: st.b, options: opts, onChange: function (v) { st.b = v; B.build(draw); } });
    var sx = ui.number({ label: 'Giá trị x', value: st.x, min: -9, max: 9, step: 0.5, onChange: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 'l'; st.b = 'q'; st.x = 2; var s = el.querySelectorAll('select'); s[0].value = 'l'; s[1].value = 'q'; var n = el.querySelector('input[type=number]'); if (n) n.value = 2; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['g', 'Bước 1: g(x)'], ['fg', 'Bước 2: f(g(x))'], ['gf', 'Đổi thứ tự: g(f(x))'], ['cf', 'Công thức f∘g'], ['cg', 'Công thức g∘f'], ['tab', 'Bảng x → f(g(x))']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 12, 6, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hai hàm hợp f∘g và g∘f' });
    var F = function (x) { return L[st.a].f(x); }, G = function (x) { return L[st.b].f(x); };
    var fg = function (x) { return fin(F(G(x))); }, gf = function (x) { return fin(G(F(x))); };
    var fmtv = function (v) { return isFinite(v) ? f(v) : 'không xác định'; };
    function refresh() {
      var g = G(st.x), fgx = F(g), fx = F(st.x), gfx = G(fx);
      out('g', 'g(' + f(st.x) + ') = ' + fmtv(g));
      out('fg', isFinite(g) ? 'f(' + f(g) + ') = ' + fmtv(fgx) : 'không xác định (g(x) không có giá trị)');
      out('gf', isFinite(fx) ? 'g(' + f(fx) + ') = ' + fmtv(gfx) : 'không xác định');
      out('cf', '(f∘g)(x) = ' + L[st.a].s(L[st.b].s('x')));
      out('cg', '(g∘f)(x) = ' + L[st.b].s(L[st.a].s('x')));
      out('tab', [-2, -1, 0, 1, 2].map(function (x) { return x + '→' + fmtv(fg(x)); }).join('; '));
    }
    function draw(board, C) {
      board.create('functiongraph', [fg], { strokeColor: C.purple, strokeWidth: 3.5, highlight: false });
      board.create('functiongraph', [gf], { strokeColor: C.green, strokeWidth: 2.5, dash: 2, highlight: false });
      var v = fg(st.x);
      if (isFinite(v)) {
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
