(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var deg = function (r) { return r * 180 / Math.PI; };
  GeoWidget.register('ch04_bat_dang_thuc', function (ui, el) {
    var D = { a: 5, b: 7, c: 9 };
    var st = { a: D.a, b: D.b, c: D.c };
    var S = {};
    ['a', 'b', 'c'].forEach(function (k) {
      S[k] = ui.slider({ label: 'Cạnh ' + k, min: 0.5, max: 10, step: 0.1, value: st[k], decimals: 1, onInput: function (v) { st[k] = v; refresh(); } });
    });
    var row = ui.row();
    ui.button(row, 'Cạnh 3 · 4 · 5', function () { set(3, 4, 5); }, 'chip');
    ui.button(row, 'Suy biến 3 · 4 · 7', function () { set(3, 4, 7); }, 'chip');
    ui.button(row, 'Không tạo được 2 · 3 · 8', function () { set(2, 3, 8); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { set(D.a, D.b, D.c); }, 'btn secondary');
    var out = ui.readout([['ok', 'Có tạo được tam giác?'], ['chk', 'Tổng hai cạnh nhỏ so với cạnh lớn'], ['A', 'Góc A (đối diện a)'], ['Bg', 'Góc B (đối diện b)'], ['Cg', 'Góc C (đối diện c)'], ['big', 'Cạnh lớn nhất / góc lớn nhất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 10.5, 12, -2.5], axis: false, grid: false, aria: 'Dựng tam giác từ ba độ dài cạnh bằng hai đường tròn' });
    function set(a, b, c) { st.a = a; st.b = b; st.c = c; S.a.set(a); S.b.set(b); S.c.set(c); refresh(); }
    function geo() {
      var a = st.a, b = st.b, c = st.c, s = [a, b, c].sort(function (x, y) { return x - y; });
      var sum = s[0] + s[1], eps = 1e-9;
      var kind = sum > s[2] + eps ? 'ok' : (Math.abs(sum - s[2]) <= eps ? 'flat' : 'no');
      var x = (a * a + c * c - b * b) / (2 * a), y2 = c * c - x * x;
      var y = kind === 'ok' ? Math.sqrt(Math.max(0, y2)) : NaN;
      return { kind: kind, x: x, y: y, sum: sum, max: s[2] };
    }
    function refresh() {
      var g = geo(), a = st.a, b = st.b, c = st.c;
      var cmpTxt = f(g.sum) + (g.kind === 'ok' ? ' > ' : (g.kind === 'flat' ? ' = ' : ' < ')) + f(g.max);
      out('chk', cmpTxt);
      if (g.kind === 'ok') {
        out('ok', 'CÓ');
        var A = deg(Math.acos((b * b + c * c - a * a) / (2 * b * c))), Bg = deg(Math.acos((a * a + c * c - b * b) / (2 * a * c))), Cg = 180 - A - Bg;
        out('A', f(A) + '°'); out('Bg', f(Bg) + '°'); out('Cg', f(Cg) + '°');
        var m = Math.max(a, b, c), nm = m === a ? 'a, góc A' : (m === b ? 'b, góc B' : 'c, góc C');
        out('big', 'cạnh ' + nm + ' (cùng lớn nhất)');
      } else {
        out('ok', g.kind === 'flat' ? 'KHÔNG: ba điểm thẳng hàng (suy biến)' : 'KHÔNG: hai đường tròn không cắt nhau');
        out('A', '—'); out('Bg', '—'); out('Cg', '—'); out('big', '—');
      }
      if (B && B.board) B.build(draw);
    }
    function draw(board, C) {
      var g = geo();
      var P0 = board.create('point', [0, 0], { name: 'B', size: 3, color: C.blue, fixed: true });
      var P1 = board.create('point', [st.a, 0], { name: 'C', size: 3, color: C.blue, fixed: true });
      board.create('segment', [P0, P1], { strokeColor: C.blue, strokeWidth: 3 });
      board.create('circle', [P0, st.c], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fillColor: 'none' });
      board.create('circle', [P1, st.b], { strokeColor: C.green, dash: 2, strokeWidth: 1.5, fillColor: 'none' });
      if (g.kind === 'ok') {
        var A = board.create('point', [g.x, g.y], { name: 'A', size: 4, color: C.red, fixed: true });
        board.create('polygon', [P0, P1, A], { fillColor: C.fillBlue, fillOpacity: 0.7, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      } else if (g.kind === 'flat') {
        board.create('point', [g.x, 0], { name: 'A', size: 4, color: C.red, fixed: true });
      }
      board.create('text', [st.a / 2, -0.8, 'a = ' + f(st.a)], { anchorX: 'middle', color: C.blue, fixed: true });
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
