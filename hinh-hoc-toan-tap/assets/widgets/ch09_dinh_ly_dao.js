(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch09_dinh_ly_dao', function (ui, el) {
    var D = { a: 6, b: 8, c: 10 };
    var st = { a: D.a, b: D.b, c: D.c };
    var mk = function (k, label) { return ui.slider({ label: label, min: 1, max: 14, step: 0.1, value: st[k], decimals: 1, onInput: function (v) { st[k] = v; refresh(); } }); };
    var sa = mk('a', 'Cạnh a = BC'), sb = mk('b', 'Cạnh b = CA'), sc = mk('c', 'Cạnh c = AB');
    var row = ui.row();
    ui.button(row, '6 - 8 - 10', function () { setS(6, 8, 10); }, 'chip');
    ui.button(row, '5 - 7 - 8', function () { setS(5, 7, 8); }, 'chip');
    ui.button(row, '4 - 6 - 8', function () { setS(4, 6, 8); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { setS(D.a, D.b, D.c); }, 'btn secondary');
    var out = ui.readout([['big', 'Cạnh lớn nhất'], ['l', 'Bình phương cạnh lớn nhất'], ['r', 'Tổng bình phương hai cạnh còn lại'], ['kind', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 14, 16, -3], axis: false, grid: false, aria: 'Tam giác với ba cạnh a, b, c cho trước' });
    function setS(a, b, c) { st.a = a; st.b = b; st.c = c; sa.set(a); sb.set(b); sc.set(c); refresh(); }
    function info() {
      var s = [st.a, st.b, st.c].slice().sort(function (x, y) { return x - y; });
      var ok = s[0] + s[1] > s[2] + 1e-9;
      var l = s[2] * s[2], r = s[0] * s[0] + s[1] * s[1];
      var kind = !ok ? 'không tạo thành tam giác' : (Math.abs(l - r) < 1e-6 ? 'tam giác vuông (c² = a² + b²)' : (l < r ? 'tam giác nhọn (cạnh lớn² < tổng)' : 'tam giác tù (cạnh lớn² > tổng)'));
      return { ok: ok, big: s[2], l: l, r: r, kind: kind };
    }
    function refresh() {
      var i = info();
      out('big', f(i.big)); out('l', f(i.l)); out('r', f(i.r)); out('kind', i.kind);
      if (B && B.board) B.board.update();
    }
    function coords() {
      var a = st.a, b = st.b, c = st.c, x = (b * b + c * c - a * a) / (2 * c), y2 = b * b - x * x;
      return y2 > 1e-9 ? [x, Math.sqrt(y2)] : null;
    }
    function draw(board, C) {
      var P = function (k) { return function () { var q = coords(); return q ? q[k] : 0; }; };
      var vis = function () { return !!coords(); };
      var A = board.create('point', [0, 0], { name: 'A', size: 3, color: C.text, fixed: true, label: { offset: [-14, -14] } });
      var Bp = board.create('point', [function () { return st.c; }, 0], { name: 'B', size: 3, color: C.text, fixed: true, label: { offset: [6, -14] } });
      var Cp = board.create('point', [P(0), P(1)], { name: 'C', size: 3, color: C.text, fixed: true, label: { offset: [6, 8] } });
      var tri = board.create('polygon', [A, Bp, Cp], { vertices: { visible: false }, borders: { strokeColor: C.blue, strokeWidth: 3 }, fillColor: C.fillBlue, highlight: false, hasInnerPoints: false });
      board.create('text', [function () { return st.c / 2; }, -0.9, function () { return 'c = ' + f(st.c); }], { anchorX: 'middle', fontSize: 14, color: C.text, fixed: true });
      board.create('text', [function () { var q = coords() || [0, 0]; return q[0] / 2 - 0.6; }, function () { var q = coords() || [0, 0]; return q[1] / 2 + 0.3; }, function () { return 'b = ' + f(st.b); }], { anchorX: 'middle', fontSize: 14, color: C.text, fixed: true });
      board.create('text', [function () { var q = coords() || [0, 0]; return (q[0] + st.c) / 2 + 0.6; }, function () { var q = coords() || [0, 0]; return q[1] / 2 + 0.3; }, function () { return 'a = ' + f(st.a); }], { anchorX: 'middle', fontSize: 14, color: C.text, fixed: true });
      board.create('text', [0, 13, function () { return coords() ? '' : 'Ba độ dài này không tạo thành tam giác'; }], { fontSize: 14, color: C.red, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
