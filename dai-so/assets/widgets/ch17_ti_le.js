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

  GeoWidget.register('ch17_ti_le', function (ui, el) {
    var D = { mode: 'dir', x0: 2, y0: 6, x: 4 };
    var st = { mode: D.mode, x0: D.x0, y0: D.y0, x: D.x };
    ui.select({ label: 'Quan hệ', value: st.mode, options: [['dir', 'Tỉ lệ thuận y = kx'], ['inv', 'Tỉ lệ nghịch y = k/x']], onChange: function (v) { st.mode = v; upd(); } });
    var g = ui.group('Biết một cặp giá trị (x₀; y₀)');
    ui.number({ label: 'x₀ =', value: st.x0, min: 0.5, max: 20, step: 0.5, onChange: function (v) { st.x0 = v > 0 ? v : D.x0; upd(); } }, g);
    ui.number({ label: 'y₀ =', value: st.y0, min: 0.5, max: 60, step: 0.5, onChange: function (v) { st.y0 = v > 0 ? v : D.y0; upd(); } }, g);
    var sx = ui.slider({ label: 'Thử x =', min: 0.5, max: 10, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; upd(); } });
    var out = ui.readout([['rel', 'Quan hệ'], ['k', 'Hệ số tỉ lệ k'], ['ct', 'Công thức'], ['yt', 'Giá trị y tại x thử'], ['dg', 'Khi x gấp đôi thì y'], ['inv', 'Đại lượng không đổi'], ['tb', 'Bảng giá trị (x; y; y/x; x·y)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 30, 11, -3], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị tỉ lệ thuận hoặc tỉ lệ nghịch' });
    function k() { return st.mode === 'dir' ? st.y0 / st.x0 : st.x0 * st.y0; }
    function y(x) { return st.mode === 'dir' ? k() * x : k() / x; }
    function refresh() {
      var kk = k();
      out('rel', st.mode === 'dir' ? 'tỉ lệ thuận' : 'tỉ lệ nghịch');
      out('k', st.mode === 'dir' ? 'k = y₀/x₀ = ' + f(st.y0) + '/' + f(st.x0) + ' = ' + f(kk, 3) : 'k = x₀·y₀ = ' + f(st.x0) + '·' + f(st.y0) + ' = ' + f(kk, 3));
      out('ct', st.mode === 'dir' ? 'y = ' + f(kk, 3) + 'x' : 'y = ' + f(kk, 3) + '/x');
      out('yt', 'y(' + f(st.x) + ') = ' + f(y(st.x), 3));
      out('dg', st.mode === 'dir' ? 'cũng gấp đôi (y = ' + f(2 * y(st.x), 3) + ')' : 'giảm một nửa (y = ' + f(y(st.x) / 2, 3) + ')');
      out('inv', st.mode === 'dir' ? 'tỉ số y/x = ' + f(kk, 3) : 'tích x·y = ' + f(kk, 3));
      var t = []; [1, 2, 3, 4, 5, 6].forEach(function (x) { t.push('(' + x + '; ' + f(y(x), 2) + '; ' + f(y(x) / x, 2) + '; ' + f(x * y(x), 2) + ')'); });
      out('tb', t.join(' '));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return st.mode === 'inv' && x < 0.12 ? NaN : y(x); }, 0, 11], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [st.x0, st.y0], { name: '', size: 5, color: C.orange, fixed: true, highlight: false });
      board.create('text', [st.x0 + 0.3, st.y0 + 1.2, '(' + f(st.x0) + '; ' + f(st.y0) + ')'], { color: C.orange, fixed: true });
      var v = y(st.x);
      board.create('point', [st.x, Math.min(v, 29)], { name: '', size: 4, color: C.green, fixed: true, highlight: false });
      board.create('text', [st.x + 0.3, Math.min(v, 29) - 1.8, 'x = ' + f(st.x) + ', y = ' + f(v, 2)], { color: C.green, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
