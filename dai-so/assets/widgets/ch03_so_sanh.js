(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? f(p) : f(p) + '/' + f(q); }
  GeoWidget.register('ch03_so_sanh', function (ui, el) {
    var D = { a1: 2, b1: 1, a2: -1, b2: 7, x0: 1 };
    var st = { a1: D.a1, b1: D.b1, a2: D.a2, b2: D.b2, x0: D.x0 };
    var mk = function (label, k, mn, mx, stp, dec) { return ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); };
    var s1 = mk('a₁ (đường xanh)', 'a1', -5, 5, 0.5, 1), s2 = mk('b₁ (đường xanh)', 'b1', -8, 8, 1, 0);
    var s3 = mk('a₂ (đường cam)', 'a2', -5, 5, 0.5, 1), s4 = mk('b₂ (đường cam)', 'b2', -8, 8, 1, 0);
    var s5 = mk('Giá trị x để so sánh', 'x0', -6, 6, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; s1.set(D.a1); s2.set(D.b1); s3.set(D.a2); s4.set(D.b2); s5.set(D.x0); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['e1', 'Đường xanh'], ['e2', 'Đường cam'], ['rate', 'Tốc độ thay đổi'], ['at', 'Tại x đã chọn'], ['cut', 'Giao điểm'], ['tab', 'Bảng (x: xanh | cam)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 12, 8, -12], axis: true, grid: true, keepAspect: false, aria: 'So sánh hai hàm số bậc nhất' });
    function eq(a, b) { return 'y = ' + (a === 0 ? f(b) : (a === 1 ? '' : a === -1 ? '−' : f(a)) + 'x' + (b === 0 ? '' : (b > 0 ? ' + ' : ' − ') + f(Math.abs(b)))); }
    function refresh() {
      var a1 = st.a1, b1 = st.b1, a2 = st.a2, b2 = st.b2, x = st.x0;
      out('e1', eq(a1, b1)); out('e2', eq(a2, b2));
      out('rate', Math.abs(a1) === Math.abs(a2) ? (a1 === a2 ? 'cùng hệ số góc ' + f(a1) : 'cùng độ dốc, ngược chiều') : (Math.abs(a1) > Math.abs(a2) ? 'đường xanh thay đổi nhanh hơn' : 'đường cam thay đổi nhanh hơn'));
      var y1 = a1 * x + b1, y2 = a2 * x + b2;
      out('at', 'xanh ' + f(y1) + ', cam ' + f(y2) + (y1 === y2 ? ': bằng nhau' : y1 > y2 ? ': xanh lớn hơn' : ': cam lớn hơn'));
      if (a1 === a2) out('cut', b1 === b2 ? 'hai đường trùng nhau' : 'song song, không cắt nhau');
      else { var xi = (b2 - b1) / (a1 - a2); out('cut', '(' + f(xi) + '; ' + f(a1 * xi + b1) + ')'); }
      out('tab', [0, 1, 2, 3].map(function (t) { return t + ': ' + f(a1 * t + b1) + ' | ' + f(a2 * t + b2); }).join('  ·  '));
    }
    function draw(board, C) {
      board.create('functiongraph', [function (t) { return st.a1 * t + st.b1; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (t) { return st.a2 * t + st.b2; }], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      if (st.a1 !== st.a2) {
        var xi = (st.b2 - st.b1) / (st.a1 - st.a2), yi = st.a1 * xi + st.b1;
        board.create('point', [xi, yi], { name: '', size: 5, color: C.red, fixed: true });
        board.create('text', [xi + 0.3, yi + 0.8, '(' + f(xi) + '; ' + f(yi) + ')'], { color: C.red, fixed: true });
      }
      board.create('segment', [[st.x0, st.a1 * st.x0 + st.b1], [st.x0, st.a2 * st.x0 + st.b2]], { strokeColor: C.muted, dash: 2, strokeWidth: 2, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
