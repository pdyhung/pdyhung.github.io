(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? f(p) : f(p) + '/' + f(q); }
  function lin(a, b) { var s = (a === 1 ? '' : a === -1 ? '−' : f(a)) + 'x'; if (b) s += b < 0 ? ' − ' + f(-b) : ' + ' + f(b); return s; }
  GeoWidget.register('ch09_pt', function (ui, el) {
    var D = { a: 1, b: -2, c: 3 };
    var st = { a: D.a, b: D.b, c: D.c };
    var sa = ui.slider({ label: 'a (hệ số của x)', min: -5, max: 5, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'b', min: -10, max: 10, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; B.build(draw); } });
    var sc = ui.slider({ label: 'c (vế phải)', min: -4, max: 10, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { st.c = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.c = D.c; sa.set(D.a); sb.set(D.b); sc.set(D.c); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['loai', 'Vế phải c'], ['tach', 'Tách thành'], ['nghiem', 'Nghiệm'], ['so', 'Số nghiệm'], ['thu', 'Thử lại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 12, 10, -4], axis: true, grid: true, keepAspect: false, ratio: 0.7, aria: 'Đồ thị y = |ax + b| và đường nằm ngang y = c' });
    function sols() {
      var a = st.a, b = st.b, c = st.c;
      if (a === 0) return Math.abs(b) === c ? 'all' : [];
      if (c < 0) return [];
      if (c === 0) return [-b / a];
      var s = [(c - b) / a, (-c - b) / a].sort(function (p, q) { return p - q; });
      return s;
    }
    function refresh() {
      var a = st.a, b = st.b, c = st.c, S = sols();
      out('pt', a === 0 ? '|' + f(b) + '| = ' + f(c) : '|' + lin(a, b) + '| = ' + f(c));
      if (a === 0) { out('loai', 'a = 0: vế trái là hằng số ' + f(Math.abs(b))); out('tach', '—'); out('nghiem', S === 'all' ? 'mọi x' : 'không có'); out('so', S === 'all' ? 'vô số' : '0'); out('thu', '—'); return; }
      out('loai', c < 0 ? 'c < 0: giá trị tuyệt đối không âm' : c === 0 ? 'c = 0' : 'c > 0');
      out('tach', c < 0 ? 'không tách được' : c === 0 ? lin(a, b) + ' = 0' : lin(a, b) + ' = ' + f(c) + '  hoặc  ' + lin(a, b) + ' = ' + f(-c));
      out('nghiem', S.length ? S.map(function (x) { return 'x = ' + f(x); }).join(' ; ') : 'vô nghiệm');
      out('so', String(S.length));
      out('thu', S.length ? S.map(function (x) { return '|' + f(a * x + b) + '| = ' + f(Math.abs(a * x + b)); }).join(' ; ') : '—');
    }
    function draw(board, C) {
      var a = st.a, b = st.b, c = st.c, S = sols();
      board.create('functiongraph', [function (x) { return Math.abs(a * x + b); }, -10, 10], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, c], [1, c]], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      board.create('text', [-9.6, c + 0.5, 'y = ' + f(c)], { color: C.orange, fixed: true });
      if (S !== 'all') S.forEach(function (x) {
        board.create('point', [x, c], { name: '', size: 6, color: C.green, fixed: true, highlight: false });
        board.create('text', [x + 0.2, c - 0.9, 'x = ' + f(x)], { color: C.green, fixed: true });
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
