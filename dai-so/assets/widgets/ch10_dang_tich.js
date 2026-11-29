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

  GeoWidget.register('ch10_dang_tich', function (ui, el) {
    var st = { a: 1, x1: -2, x2: 3 }, p1, p2;
    function F(x) { return st.a * (x - st.x1) * (x - st.x2); }
    function xv() { return (st.x1 + st.x2) / 2; }
    var sa = ui.slider({ label: 'Hệ số a (a ≠ 0)', min: -3, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { if (v === 0) { v = 0.5; sa.set(v); } st.a = v; sync(); } });
    var s1 = ui.slider({ label: 'Nghiệm x₁', min: -7, max: 7, step: 0.5, value: st.x1, decimals: 1, onInput: function (v) { st.x1 = v; sync(); } });
    var s2 = ui.slider({ label: 'Nghiệm x₂', min: -7, max: 7, step: 0.5, value: st.x2, decimals: 1, onInput: function (v) { st.x2 = v; sync(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 1; st.x1 = -2; st.x2 = 3; sa.set(1); s1.set(-2); s2.set(3); sync(); }, 'btn secondary');
    var out = ui.readout([['dang', 'Dạng tích'], ['kt', 'Dạng khai triển'], ['no', 'Giao điểm với Ox'], ['truc', 'Trục đối xứng'], ['dinh', 'Đỉnh'], ['oy', 'Giao điểm với Oy'], ['mo', 'Parabol mở']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 12, 9, -12], axis: true, grid: true, keepAspect: false, aria: 'Parabol dạng tích a(x − x1)(x − x2) với hai nghiệm kéo được trên trục hoành' });
    function refresh() {
      var a = st.a, s = st.x1 + st.x2, p = st.x1 * st.x2, xm = xv();
      out('dang', f(a) + '(x' + sg(-st.x1).replace('+ −', '− ') + ')(x' + sg(-st.x2) + ')');
      out('kt', 'y = ' + poly(a, -a * s, a * p));
      out('no', st.x1 === st.x2 ? 'một điểm (' + f(st.x1) + '; 0)' : '(' + f(st.x1) + '; 0) và (' + f(st.x2) + '; 0)');
      out('truc', 'x = ' + f(xm));
      out('dinh', '(' + f(xm) + '; ' + f(F(xm)) + ')');
      out('oy', '(0; ' + f(F(0)) + ')');
      out('mo', a > 0 ? 'lên (giá trị nhỏ nhất ' + f(F(xm)) + ')' : 'xuống (giá trị lớn nhất ' + f(F(xm)) + ')');
    }
    function sync() { if (p1) { p1.moveTo([st.x1, 0]); p2.moveTo([st.x2, 0]); B.board && B.board.update && B.board.update(); } if (cur) cur.update(); refresh(); }
    var cur = null;
    function draw(board, C) {
      cur = board;
      board.create('functiongraph', [F], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[xv, 0], [xv, 1]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [xv, function () { return F(xv()); }], { name: '', size: 5, color: C.orange, fixed: true, highlight: false });
      board.create('text', [function () { return xv() + 0.3; }, function () { return F(xv()) + (st.a > 0 ? -1.2 : 0.8); }, function () { return 'Đỉnh (' + f(xv()) + '; ' + f(F(xv())) + ')'; }], { color: C.text, fixed: true });
      board.create('point', [0, function () { return F(0); }], { name: '', size: 4, color: C.red, fixed: true, highlight: false });
      p1 = board.create('point', [st.x1, 0], { name: '', size: 7, color: C.green, face: 'o' });
      p2 = board.create('point', [st.x2, 0], { name: '', size: 7, color: C.green, face: 'o' });
      p1.on('drag', function () { st.x1 = Math.round(p1.X() * 2) / 2; p1.moveTo([st.x1, 0]); s1.set(st.x1); refresh(); });
      p2.on('drag', function () { st.x2 = Math.round(p2.X() * 2) / 2; p2.moveTo([st.x2, 0]); s2.set(st.x2); refresh(); });
      refresh();
    }
    B.build(draw);
    el.__debug = function () { return st; };
  });
})();
