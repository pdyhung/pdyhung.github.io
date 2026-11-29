(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? f(p) : f(p) + '/' + f(q); }
  function lin(p, q, b0, b1) { return ''; }
  GeoWidget.register('ch03_viet_pt', function (ui, el) {
    var D = { mode: 'hai', x1: 1, y1: 2, x2: 3, y2: 8, p: 3, q: 1 };
    var st = { mode: D.mode, x1: D.x1, y1: D.y1, x2: D.x2, y2: D.y2, p: D.p, q: D.q };
    ui.select({ label: 'Cho biết', value: st.mode, options: [['hai', 'hai điểm A, B'], ['hsg', 'điểm A và hệ số góc m = p/q']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var g1 = ui.group('Điểm A');
    var i1 = [ui.number({ label: 'xA =', value: st.x1, min: -9, max: 9, step: 1, onChange: function (v) { st.x1 = Math.round(v); sync(); } }, g1), ui.number({ label: 'yA =', value: st.y1, min: -9, max: 9, step: 1, onChange: function (v) { st.y1 = Math.round(v); sync(); } }, g1)];
    var g2 = ui.group('Điểm B (khi chọn hai điểm)');
    var i2 = [ui.number({ label: 'xB =', value: st.x2, min: -9, max: 9, step: 1, onChange: function (v) { st.x2 = Math.round(v); sync(); } }, g2), ui.number({ label: 'yB =', value: st.y2, min: -9, max: 9, step: 1, onChange: function (v) { st.y2 = Math.round(v); sync(); } }, g2)];
    var g3 = ui.group('Hệ số góc m = p/q (khi chọn hệ số góc)');
    var i3 = [ui.number({ label: 'p =', value: st.p, min: -9, max: 9, step: 1, onChange: function (v) { st.p = Math.round(v); sync(); } }, g3), ui.number({ label: 'q =', value: st.q, min: 1, max: 9, step: 1, onChange: function (v) { st.q = Math.round(v); sync(); } }, g3)];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; var s = el.querySelector('select'); if (s) s.value = D.mode; sync(); }, 'btn secondary');
    var out = ui.readout([['m', 'Hệ số góc m'], ['sl', 'Dạng hệ số góc y = mx + b'], ['ps', 'Dạng điểm – hệ số góc'], ['std', 'Dạng tổng quát Ax + By = C'], ['chk', 'Kiểm tra điểm đã cho']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Đường thẳng và các dạng phương trình' });
    function sync() { i1[0].value = st.x1; i1[1].value = st.y1; i2[0].value = st.x2; i2[1].value = st.y2; i3[0].value = st.p; i3[1].value = st.q; B.build(draw); }
    function slope() {
      if (st.mode === 'hsg') return { p: st.p, q: st.q };
      var dx = st.x2 - st.x1, dy = st.y2 - st.y1;
      if (dx === 0 && dy === 0) return null;
      if (dx < 0) { dx = -dx; dy = -dy; }
      return { p: dy, q: dx, vert: dx === 0 };
    }
    function term2(c, v, first) { if (c === 0) return ''; var s = c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + '); var m = Math.abs(c); return s + (m === 1 ? '' : f(m)) + v; }
    function refresh() {
      var s = slope(), x1 = st.x1, y1 = st.y1;
      if (!s) { ['m', 'sl', 'ps', 'std', 'chk'].forEach(function (k) { out(k, 'A trùng B: chưa xác định'); }); return; }
      if (s.vert) { out('m', 'không xác định'); out('sl', 'không có dạng y = mx + b'); out('ps', '—'); out('std', '1x + 0y = ' + f(x1) + ', tức x = ' + f(x1)); out('chk', 'x = ' + f(x1) + ' đi qua A và B'); return; }
      var g = gcd(s.p, s.q), p = s.p / g, q = s.q / g;
      var b = y1 - p / q * x1, bn = q * y1 - p * x1;
      out('m', frac(p, q));
      var mx = p === 0 ? '' : (p === q ? '' : p === -q ? '−' : frac(p, q)) + 'x';
      out('sl', 'y = ' + (p === 0 ? f(b) : mx + (bn === 0 ? '' : (bn > 0 ? ' + ' : ' − ') + frac(Math.abs(bn), q))));
      out('ps', 'y ' + (y1 >= 0 ? '− ' + f(y1) : '+ ' + f(-y1)) + ' = ' + (p === q ? '' : p === -q ? '−' : frac(p, q)) + '(x ' + (x1 >= 0 ? '− ' + f(x1) : '+ ' + f(-x1)) + ')');
      var A = p, Bc = -q, Cc = p * x1 - q * y1;
      if (A < 0 || (A === 0 && Bc < 0)) { A = -A; Bc = -Bc; Cc = -Cc; }
      out('std', (term2(A, 'x', true) + term2(Bc, 'y', A === 0)) + ' = ' + f(Cc));
      var okB = st.mode === 'hai' ? (Math.abs(p / q * st.x2 + b - st.y2) < 1e-9 ? 'B cũng nằm trên đường' : 'lỗi') : 'A nằm trên đường';
      out('chk', okB);
    }
    function draw(board, C) {
      var s = slope();
      board.create('point', [st.x1, st.y1], { name: 'A', size: 5, color: C.blue, fixed: true });
      if (st.mode === 'hai') board.create('point', [st.x2, st.y2], { name: 'B', size: 5, color: C.orange, fixed: true });
      if (s) {
        if (s.vert) board.create('line', [[st.x1, 0], [st.x1, 1]], { strokeColor: C.text, strokeWidth: 2, highlight: false });
        else {
          var m = s.p / s.q;
          board.create('line', [[st.x1, st.y1], [st.x1 + 1, st.y1 + m]], { strokeColor: C.text, strokeWidth: 2, highlight: false });
          var yi = st.y1 - m * st.x1;
          board.create('point', [0, yi], { name: '', size: 4, color: C.purple, fixed: true });
          board.create('text', [0.3, yi + 0.5, 'b = ' + f(yi)], { color: C.purple, fixed: true });
        }
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
