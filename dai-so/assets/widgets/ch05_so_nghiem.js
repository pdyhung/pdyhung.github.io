(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function term(c, v, first) { if (Math.abs(c) < 1e-12) return ''; var s = c < 0 ? '−' : (first ? '' : '+'); var a = Math.abs(c); return (first ? s : ' ' + s + ' ') + (Math.abs(a - 1) < 1e-12 ? '' : f(a)) + v; }
  function eq(a, b, c) { var s = term(a, 'x', true) + term(b, 'y', !a); if (!s) s = '0'; return s + ' = ' + f(c); }

  var PRE = { one: [1, 1, 5, 1, -1, 1], none: [2, 1, 4, 2, 1, 8], inf: [1, -1, 2, 2, -2, 4] };
  function rank(m) { var nz = m.some(function (r) { return r.some(function (v) { return Math.abs(v) > 1e-12; }); }); if (!nz) return 0; var n = m.length;
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) { var cols = m[0].length; for (var p = 0; p < cols; p++) for (var q = p + 1; q < cols; q++) if (Math.abs(m[i][p] * m[j][q] - m[i][q] * m[j][p]) > 1e-12) return 2; }
    return 1; }
  GeoWidget.register('ch05_so_nghiem', function (ui, el) {
    var K = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'];
    var st = { a1: 1, b1: 1, c1: 5, a2: 1, b2: -1, c2: 1 };
    var S = {};
    function setAll(arr) { K.forEach(function (k, i) { st[k] = arr[i]; S[k].set(arr[i]); }); }
    ui.select({ label: 'Mẫu có sẵn', value: 'one', options: [['one', 'Một nghiệm'], ['none', 'Vô nghiệm (song song)'], ['inf', 'Vô số nghiệm (trùng nhau)']], onChange: function (v) { setAll(PRE[v]); B.build(draw); } });
    var lab = { a1: 'a₁', b1: 'b₁', c1: 'c₁', a2: 'a₂', b2: 'b₂', c2: 'c₂' };
    K.forEach(function (k) { S[k] = ui.slider({ label: lab[k] + (k[0] === 'c' ? '' : ' (hệ số)'), min: k[0] === 'c' ? -20 : -6, max: k[0] === 'c' ? 20 : 6, step: 1, value: st[k], decimals: 0, onInput: function (v) { st[k] = v; B.build(draw); } }); });
    var out = ui.readout([['h', 'Hệ'], ['D', 'D = a₁b₂ − a₂b₁'], ['T', 'Phân loại'], ['n', 'Nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Vị trí hai đường thẳng' });
    function info() {
      var a1 = st.a1, b1 = st.b1, c1 = st.c1, a2 = st.a2, b2 = st.b2, c2 = st.c2, D = a1 * b2 - a2 * b1;
      var rA = rank([[a1, b1], [a2, b2]]), rB = rank([[a1, b1, c1], [a2, b2, c2]]);
      return { D: D, rA: rA, rB: rB, kind: rB > rA ? 'none' : (rA === 2 ? 'one' : 'inf') };
    }
    function refresh() {
      var i = info(), a1 = st.a1, b1 = st.b1, c1 = st.c1, a2 = st.a2, b2 = st.b2, c2 = st.c2;
      out('h', '(1) ' + eq(a1, b1, c1) + ' ;  (2) ' + eq(a2, b2, c2));
      out('D', f(i.D));
      out('T', i.kind === 'one' ? 'Hai đường cắt nhau: nhất quán, độc lập' : (i.kind === 'none' ? 'Hai đường song song (hoặc vô lý): không nhất quán (vô nghiệm)' : 'Hai đường trùng nhau (hoặc cả mặt phẳng): nhất quán, phụ thuộc'));
      out('n', i.kind === 'one' ? '(' + f((c1 * b2 - c2 * b1) / i.D) + '; ' + f((a1 * c2 - a2 * c1) / i.D) + ')' : (i.kind === 'none' ? 'không có' : 'vô số nghiệm'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      if (Math.abs(st.a1) + Math.abs(st.b1) > 0) board.create('line', [-st.c1, st.a1, st.b1], { strokeColor: C.blue, strokeWidth: 5, fixed: true, highlight: false });
      if (Math.abs(st.a2) + Math.abs(st.b2) > 0) board.create('line', [-st.c2, st.a2, st.b2], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, fixed: true, highlight: false });
      var i = info();
      if (i.kind === 'one') { var x = (st.c1 * st.b2 - st.c2 * st.b1) / i.D, y = (st.a1 * st.c2 - st.a2 * st.c1) / i.D; board.create('point', [x, y], { name: '', size: 5, color: C.green, fixed: true }); board.create('text', [x + 0.4, y + 0.6, '(' + f(x) + '; ' + f(y) + ')'], { color: C.text, fixed: true }); }
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
