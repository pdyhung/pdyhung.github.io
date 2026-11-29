(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var sg = function (v, d) { return (v < 0 ? ' − ' : ' + ') + f(Math.abs(v), d); };
  function poly(a, b, c) {
    var s = (a === 1 ? '' : a === -1 ? '−' : f(a)) + 'x²';
    if (b !== 0) s += (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : f(Math.abs(b))) + 'x';
    if (c !== 0) s += sg(c);
    return s;
  }

  GeoWidget.register('ch10_khai_can', function (ui, el) {
    var st = { a: 1, h: 1, k: 0, m: 9 };
    function mk(key, label, min, max, step, nz) {
      var s = ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: 1, onInput: function (v) { if (nz && v === 0) { v = 0.5; s.set(v); } st[key] = v; B.build(draw); } });
      return s;
    }
    var sa = mk('a', 'Hệ số a (a ≠ 0)', -4, 4, 0.5, true), sh = mk('h', 'Số h', -5, 5, 0.5), sk = mk('k', 'Số k', -6, 6, 0.5), sm = mk('m', 'Vế phải m (đường y = m)', -8, 16, 0.5);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 1; st.h = 1; st.k = 0; st.m = 9; sa.set(1); sh.set(1); sk.set(0); sm.set(9); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['bt', 'Sau khi chuyển vế'], ['d', 'Số vế phải (m − k)/a'], ['sn', 'Số nghiệm'], ['nghiem', 'Nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 14, 9, -10], axis: true, grid: true, keepAspect: false, aria: 'Giao điểm của parabol y = a(x − h)² + k với đường nằm ngang y = m' });
    function sol() { var d = (st.m - st.k) / st.a; return d < -1e-9 ? [] : Math.abs(d) < 1e-9 ? [st.h] : [st.h - Math.sqrt(d), st.h + Math.sqrt(d)]; }
    function refresh() {
      var d = (st.m - st.k) / st.a, s = sol();
      out('pt', f(st.a) + '(x' + sg(-st.h).replace('+ −', '− ') + ')²' + sg(st.k) + ' = ' + f(st.m));
      out('bt', '(x' + sg(-st.h).replace('+ −', '− ') + ')² = ' + f(d));
      out('d', f(d) + (d > 0 ? ' > 0: lấy hai căn ±' : d === 0 ? ' = 0: một nghiệm' : ' < 0: vô nghiệm'));
      out('sn', String(s.length));
      out('nghiem', s.length ? s.map(function (x) { return f(x); }).join(' hoặc ') : 'không có số thực nào');
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return st.a * (x - st.h) * (x - st.h) + st.k; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.m], [1, st.m]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      sol().forEach(function (x) {
        board.create('point', [x, st.m], { name: '', size: 6, color: C.orange, fixed: true, highlight: false });
        board.create('text', [x + 0.3, st.m + 0.8, 'x = ' + f(x)], { color: C.text, fixed: true });
      });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
