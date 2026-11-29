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

  GeoWidget.register('ch10_dang_dinh', function (ui, el) {
    var st = { a: 1, h: 2, k: -3 }, pv, cur = null;
    function F(x) { return st.a * (x - st.h) * (x - st.h) + st.k; }
    var sa = ui.slider({ label: 'Hệ số a (a ≠ 0)', min: -3, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { if (v === 0) { v = 0.5; sa.set(v); } st.a = v; sync(); } });
    var sh = ui.slider({ label: 'Hoành độ đỉnh h', min: -6, max: 6, step: 0.5, value: st.h, decimals: 1, onInput: function (v) { st.h = v; sync(); } });
    var sk = ui.slider({ label: 'Tung độ đỉnh k', min: -8, max: 8, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; sync(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 1; st.h = 2; st.k = -3; sa.set(1); sh.set(2); sk.set(-3); sync(); }, 'btn secondary');
    var out = ui.readout([['dang', 'Dạng đỉnh'], ['kt', 'Dạng khai triển'], ['dinh', 'Đỉnh'], ['truc', 'Trục đối xứng'], ['mo', 'Parabol mở'], ['oy', 'Giao điểm với Oy'], ['ox', 'Giao điểm với Ox'], ['bang', 'Bảng x → y']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 12, 9, -12], axis: true, grid: true, keepAspect: false, aria: 'Parabol dạng đỉnh a(x − h)² + k với đỉnh kéo được' });
    function refresh() {
      var a = st.a, h = st.h, k = st.k, d = -k / a;
      out('dang', 'y = ' + f(a) + '(x' + sg(-h).replace('+ −', '− ') + ')²' + sg(k));
      out('kt', 'y = ' + poly(a, -2 * a * h, a * h * h + k));
      out('dinh', '(' + f(h) + '; ' + f(k) + ')');
      out('truc', 'x = ' + f(h));
      out('mo', a > 0 ? 'lên, giá trị nhỏ nhất ' + f(k) : 'xuống, giá trị lớn nhất ' + f(k));
      out('oy', '(0; ' + f(F(0)) + ')');
      out('ox', d < 0 ? 'không có' : d === 0 ? 'một điểm (' + f(h) + '; 0)' : 'x = ' + f(h - Math.sqrt(d)) + ' và x = ' + f(h + Math.sqrt(d)));
      out('bang', [-2, -1, 0, 1, 2].map(function (t) { return f(h + t, 1) + '→' + f(F(h + t)); }).join('; '));
    }
    function sync() { if (pv) pv.moveTo([st.h, st.k]); if (cur) cur.update(); refresh(); }
    function draw(board, C) {
      cur = board;
      board.create('functiongraph', [F], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[function () { return st.h; }, 0], [function () { return st.h; }, 1]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      [-2, -1, 1, 2].forEach(function (t) { board.create('point', [function () { return st.h + t; }, function () { return F(st.h + t); }], { name: '', size: 3, color: C.orange, fixed: true, highlight: false }); });
      pv = board.create('point', [st.h, st.k], { name: '', size: 7, color: C.green });
      pv.on('drag', function () { st.h = Math.round(pv.X() * 2) / 2; st.k = Math.round(pv.Y() * 2) / 2; pv.moveTo([st.h, st.k]); sh.set(st.h); sk.set(st.k); refresh(); });
      board.create('text', [function () { return st.h + 0.3; }, function () { return st.k + (st.a > 0 ? -1.2 : 0.8); }, function () { return 'Đỉnh (' + f(st.h) + '; ' + f(st.k) + ')'; }], { color: C.text, fixed: true });
      refresh();
    }
    B.build(draw);
    el.__debug = function () { return st; };
  });
})();
