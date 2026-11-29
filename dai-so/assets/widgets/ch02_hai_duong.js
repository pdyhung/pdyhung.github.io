(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch02_hai_duong', function (ui, el) {
    var D = { a: 2, b: -1, c: -1, d: 5 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d };
    var sl = {};
    function mk(key, label) { sl[key] = ui.slider({ label: label, min: -6, max: 6, step: 0.5, value: st[key], decimals: 1, onInput: function (v) { st[key] = v; refresh(); } }); }
    mk('a', 'a: hệ số x (đường xanh)'); mk('b', 'b: số hạng tự do (đường xanh)'); mk('c', 'c: hệ số x (đường cam)'); mk('d', 'd: số hạng tự do (đường cam)');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; sl[k].set(D[k]); }); refresh(); }, 'btn secondary');
    ui.button(row, 'Song song', function () { st.c = st.a; st.d = st.b + 3; sl.c.set(st.c); sl.d.set(st.d); refresh(); }, 'chip');
    ui.button(row, 'Trùng nhau', function () { st.c = st.a; st.d = st.b; sl.c.set(st.c); sl.d.set(st.d); refresh(); }, 'chip');
    var out = ui.readout([['eq', 'Phương trình'], ['red', 'Rút gọn'], ['n', 'Số nghiệm'], ['x', 'Nghiệm x'], ['y', 'Giá trị chung y']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 12, 10, -12], axis: true, grid: true, keepAspect: false, aria: 'Hai đường thẳng y = ax + b và y = cx + d' });
    function sol() {
      var A = st.a - st.c, Bc = st.d - st.b;
      if (Math.abs(A) < 1e-9) return { n: Math.abs(Bc) < 1e-9 ? 'inf' : 'none' };
      var x = Bc / A; return { n: 'one', x: x, y: st.a * x + st.b };
    }
    function sg(k) { return k < 0 ? ' − ' + f(-k) : ' + ' + f(k); }
    function refresh() {
      var s = sol();
      out('eq', f(st.a) + 'x' + sg(st.b) + ' = ' + f(st.c) + 'x' + sg(st.d));
      out('red', '(' + f(st.a - st.c) + ')x = ' + f(st.d - st.b));
      out('n', s.n === 'one' ? 'đúng một nghiệm' : (s.n === 'none' ? 'vô nghiệm (hai đường song song)' : 'vô số nghiệm (hai đường trùng nhau)'));
      out('x', s.n === 'one' ? f(s.x) : '—'); out('y', s.n === 'one' ? f(s.y) : '—');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return st.a * x + st.b; }], { strokeColor: C.blue, strokeWidth: 4, highlight: false });
      board.create('functiongraph', [function (x) { return st.c * x + st.d; }], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, highlight: false });
      board.create('point', [function () { var s = sol(); return s.n === 'one' ? s.x : 0; }, function () { var s = sol(); return s.n === 'one' ? s.y : 0; }], { name: '', size: 5, color: C.green, fixed: true, visible: function () { return sol().n === 'one'; } });
      board.create('text', [-9.5, 10.5, function () { var s = sol(); return s.n === 'one' ? 'Giao điểm: x = ' + f(s.x) + ', y = ' + f(s.y) : (s.n === 'none' ? 'Song song: không có giao điểm' : 'Hai đường trùng nhau'); }], { color: C.text, fixed: true, fontSize: 14 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
