(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  GeoWidget.register('ch08_tung_khuc', function (ui, el) {
    var D = { t: 1, k: 4, x: -2 };
    var st = { t: D.t, k: D.k, x: D.x };
    var mk = function (label, key, mn, mx, stp) { return ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: 1, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    var s1 = mk('Điểm chuyển t (x < t | x ≥ t)', 't', -3, 4, 0.5), s2 = mk('Đỉnh k của nhánh phải', 'k', -3, 6, 0.5), s3 = mk('Giá trị x cần tính', 'x', -6, 6, 0.5);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.t = 1; st.k = 4; st.x = -2; s1.set(1); s2.set(4); s3.set(-2); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['piece', 'Quy tắc'], ['fx', 'f(x) tại x đã chọn'], ['cont', 'Tại x = t'], ['ran', 'Tập giá trị trên [−6; 6]']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 10, 7, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số từng khúc phi tuyến' });
    var f1 = function (x) { return x * x - 4; }, f2 = function (x) { return -(x - 3) * (x - 3) + st.k; };
    var F = function (x) { return x < st.t ? f1(x) : f2(x); };
    function refresh() {
      out('piece', 'f(x) = x² − 4 nếu x < ' + f(st.t) + '; f(x) = −(x − 3)² + ' + f(st.k) + ' nếu x ≥ ' + f(st.t));
      out('fx', 'f(' + f(st.x) + ') = ' + f(F(st.x)) + ' (dùng ' + (st.x < st.t ? 'nhánh trái' : 'nhánh phải') + ')');
      var a = f1(st.t), b = f2(st.t);
      out('cont', 'nhánh trái → ' + f(a) + ', f(t) = ' + f(b) + (Math.abs(a - b) < 1e-9 ? ': liền nét' : ': đồ thị bị đứt (nhảy ' + f(b - a) + ')'));
      var mn = Infinity, mx = -Infinity;
      for (var i = -300; i <= 300; i++) { var x = i / 50, v = F(x); mn = Math.min(mn, v); mx = Math.max(mx, v); }
      out('ran', 'từ ' + f(mn) + ' đến ' + f(mx));
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return x < st.t ? f1(x) : NaN; }], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      board.create('functiongraph', [function (x) { return x >= st.t ? f2(x) : NaN; }], { strokeColor: C.orange, strokeWidth: 3.5, highlight: false });
      board.create('point', [st.t, f1(st.t)], { name: '', size: 5, strokeColor: C.blue, fillColor: 'transparent', highlightFillColor: 'transparent', strokeWidth: 2, fixed: true });
      board.create('point', [st.t, f2(st.t)], { name: '', size: 5, color: C.orange, fixed: true });
      var y = F(st.x);
      board.create('point', [st.x, y], { name: '', size: 5, color: C.red, fixed: true });
      board.create('text', [st.x + 0.3, y + 0.6, '(' + f(st.x) + '; ' + f(y) + ')'], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
