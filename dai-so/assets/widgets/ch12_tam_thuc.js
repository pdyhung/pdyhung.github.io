(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (c) { return SUP[+c]; }).join(''); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function mono(a, i, v) { v = v || 'x'; var m = Math.abs(a); return i === 0 ? String(m) : (m === 1 ? '' : String(m)) + v + (i > 1 ? sup(i) : ''); }
  function poly(c, v) { var s = ''; for (var i = c.length - 1; i >= 0; i--) { var a = c[i]; if (!a) continue; var b = mono(a, i, v); s += s ? (a < 0 ? ' − ' : ' + ') + b : (a < 0 ? '−' : '') + b; } return s || '0'; }
  function ev(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
  function rect(board, x0, y0, x1, y1, col, label, C) {
    board.create('polygon', [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { vertices: { visible: false }, borders: { strokeColor: C.text, strokeWidth: 1.5 }, fillColor: col, fillOpacity: 0.4, highlight: false, fixed: true });
    if (label) board.create('text', [(x0 + x1) / 2, (y0 + y1) / 2, label], { anchorX: 'middle', anchorY: 'middle', fixed: true, fontSize: 14, strokeColor: C.text });
  }

  GeoWidget.register('ch12_tam_thuc', function (ui, el) {
    var st = { b: 5, c: 6 };
    var g = ui.group('Tam thức x² + b·x + c');
    var ib = ui.number({ label: 'b', value: st.b, min: -12, max: 12, step: 1, onChange: function (v) { st.b = Math.round(v); B.build(draw); } }, g);
    var ic = ui.number({ label: 'c', value: st.c, min: -30, max: 30, step: 1, onChange: function (v) { st.c = Math.round(v); B.build(draw); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.b = 5; st.c = 6; ib.value = 5; ic.value = 6; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['e', 'Tam thức'], ['pairs', 'Các cặp (p; q) có p·q = c'], ['sol', 'Cặp có p + q = b'], ['r', 'Phân tích'], ['zero', 'Nghiệm (giao với trục Ox)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-12, 30, 12, -20], axis: true, grid: true, keepAspect: false, aria: 'Parabol y = x² + bx + c và các giao điểm với trục hoành' });
    function find() {
      var pairs = [], sol = null, c = st.c, p;
      if (c === 0) { pairs.push([0, st.b]); sol = [0, st.b]; }
      else for (p = -Math.abs(c); p <= Math.abs(c); p++) { if (p && c % p === 0 && p <= c / p) { pairs.push([p, c / p]); if (p + c / p === st.b) sol = [p, c / p]; } }
      return { pairs: pairs, sol: sol };
    }
    function sgn(n) { return n < 0 ? ' − ' + Math.abs(n) : ' + ' + n; }
    function refresh() {
      var r = find();
      out('e', poly([st.c, st.b, 1]));
      out('pairs', st.c === 0 ? 'c = 0: p = 0' : r.pairs.map(function (q) { return '(' + q[0] + '; ' + q[1] + ') tổng ' + (q[0] + q[1]); }).join(' · '));
      out('sol', r.sol ? '(' + r.sol[0] + '; ' + r.sol[1] + ')' : 'không có cặp số nguyên nào');
      out('r', r.sol ? '(x' + (r.sol[0] === 0 ? '' : sgn(r.sol[0])) + ')(x' + (r.sol[1] === 0 ? '' : sgn(r.sol[1])) + ')' : 'không phân tích được với số nguyên');
      out('zero', r.sol ? 'x = ' + (-r.sol[0]) + ' và x = ' + (-r.sol[1]) : 'không có nghiệm nguyên');
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return x * x + st.b * x + st.c; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var r = find();
      if (r.sol) {
        [r.sol[0], r.sol[1]].forEach(function (p) {
          board.create('point', [-p, 0], { name: '', size: 5, color: C.orange, fixed: true });
          board.create('text', [-p + 0.3, 1.5, 'x = ' + (-p)], { fixed: true, fontSize: 13, strokeColor: C.orange });
        });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
