(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  GeoWidget.register('ch07_tung_khuc', function (ui, el) {
    var st = { m: 'a', c: 2, x: 3 };
    function L(x) { return x + 2; }
    function Rt(x) { return 5 - x; }
    function fa(x) { return x < st.c ? L(x) : Rt(x); }
    function fb(x) { return 2 * Math.ceil(x); }
    function F(x) { return st.m === 'a' ? fa(x) : fb(x); }
    ui.select({ label: 'Loại hàm', value: st.m, options: [['a', 'Từng khúc: x + 2 nếu x < c; 5 − x nếu x ≥ c'], ['b', 'Bậc thang: f(x) = 2·⌈x⌉, 0 < x ≤ 6']], onChange: function (v) { st.m = v; if (v === 'b' && st.x <= 0) { st.x = 0.5; sx.set(0.5); } B.build(draw); } });
    var sc = ui.slider({ label: 'Điểm chia c (chỉ cho hàm từng khúc)', min: -3, max: 4, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { st.c = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Giá trị x', min: -4, max: 6, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.m = 'a'; st.c = 2; st.x = 3; sc.set(2); sx.set(3); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['rule', 'Công thức áp dụng'], ['v', 'f(x)'], ['tab', 'Bảng giá trị'], ['d', 'Tập xác định'], ['r', 'Tập giá trị']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 13, 8, -7], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số cho bởi nhiều công thức' });
    function refresh() {
      if (st.m === 'a') {
        out('rule', st.x < st.c ? 'x < c nên dùng f(x) = x + 2' : 'x ≥ c nên dùng f(x) = 5 − x');
        out('v', f(fa(st.x)));
        out('tab', [-2, 0, st.c, 4].map(function (x) { return 'f(' + f(x, 1) + ') = ' + f(fa(x)); }).join('; '));
        out('d', 'ℝ');
        var l = st.c + 2, r = 5 - st.c;
        out('r', l > r ? '(−∞; ' + f(l) + ')' : '(−∞; ' + f(r) + ']');
      } else {
        out('rule', st.x > 0 && st.x <= 6 ? 'm = ⌈x⌉ = ' + Math.ceil(st.x) + ', f(x) = 2m' : 'x ngoài (0; 6]: hàm chưa xác định');
        out('v', st.x > 0 && st.x <= 6 ? f(fb(st.x)) : 'không xác định');
        out('tab', [0.5, 1, 1.5, 2.5, 6].map(function (x) { return 'f(' + f(x, 1) + ') = ' + f(fb(x)); }).join('; '));
        out('d', '(0; 6]'); out('r', '{2; 4; 6; 8; 10; 12}');
      }
    }
    function draw(board, C) {
      var o = { size: 4, name: '', fixed: true, highlight: false };
      if (st.m === 'a') {
        board.create('functiongraph', [L, -6, st.c], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('functiongraph', [Rt, st.c, 8], { strokeColor: C.green, strokeWidth: 3, highlight: false });
        board.create('point', [st.c, L(st.c)], Object.assign({ color: C.blue, fillColor: C.dark ? '#111' : '#fff', strokeColor: C.blue }, o));
        board.create('point', [st.c, Rt(st.c)], Object.assign({ color: C.green }, o));
      } else {
        for (var k = 1; k <= 6; k++) {
          board.create('segment', [[k - 1, 2 * k], [k, 2 * k]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
          board.create('point', [k - 1, 2 * k], Object.assign({ color: C.blue, fillColor: C.dark ? '#111' : '#fff', strokeColor: C.blue }, o));
          board.create('point', [k, 2 * k], Object.assign({ color: C.blue }, o));
        }
      }
      if (st.m === 'a' || (st.x > 0 && st.x <= 6)) {
        board.create('point', [st.x, F(st.x)], { name: '', size: 6, color: C.orange, fixed: true });
        board.create('text', [st.x + 0.3, F(st.x) + 0.8, '(' + f(st.x) + '; ' + f(F(st.x)) + ')'], { color: C.text, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
