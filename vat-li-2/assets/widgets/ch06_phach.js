/* ch06_phach.js — Phách: hai sóng tần số f₁ ≈ f₂ cộng lại; biên độ dao động chậm với tần số phách |f₁ − f₂|.
   Đồ thị vẽ li độ tại một điểm theo thời gian (hai sóng biên độ bằng nhau). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var TP = 2 * Math.PI;
  GeoWidget.register('ch06_phach', function (ui, el) {
    var D0 = { f1: 440, f2: 444 };
    var st = { f1: D0.f1, f2: D0.f2 };
    function fb() { return Math.abs(st.f1 - st.f2); }
    function win() { return fb() < 0.5 ? 4 : 2 / fb(); }
    var s1 = ui.slider({ label: 'Tần số f₁', min: 200, max: 1000, step: 1, value: st.f1, decimals: 0, unit: 'Hz', onInput: function (x) { st.f1 = x; refresh(); } });
    var s2 = ui.slider({ label: 'Tần số f₂', min: 200, max: 1000, step: 0.5, value: st.f2, decimals: 1, unit: 'Hz', onInput: function (x) { st.f2 = x; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.f1 = D0.f1; st.f2 = D0.f2; s1.set(D0.f1); s2.set(D0.f2); refresh(); }, 'btn secondary');
    var out = ui.readout([['fb', 'Tần số phách |f₁ − f₂|'], ['Tb', 'Chu kì phách'], ['fm', 'Tần số âm nghe được (f₁ + f₂)/2'], ['nb', 'Số lần to lên mỗi giây'], ['win', 'Khoảng thời gian vẽ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.05, 2.6, 1.05, -3.6], axis: false, grid: false, keepAspect: false, ratio: 0.5, aria: 'Phách của hai sóng gần tần số', hint: 'Đường nét đứt: đường bao biên độ 2|cos(π(f₁ − f₂)t)|. Hai sóng thành phần có biên độ bằng 1' });
    function y(u) { var t = u * win(); return Math.cos(TP * st.f1 * t) + Math.cos(TP * st.f2 * t); }
    function env(u) { return 2 * Math.abs(Math.cos(Math.PI * (st.f1 - st.f2) * u * win())); }
    function refresh() {
      out('fb', f(fb(), 2) + ' Hz');
      out('Tb', fb() === 0 ? 'vô hạn (không có phách)' : f(1000 / fb(), 1) + ' ms');
      out('fm', f((st.f1 + st.f2) / 2, 2) + ' Hz');
      out('nb', f(fb(), 2) + ' lần/s');
      out('win', f(win() * 1000, 0) + ' ms');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      board.create('segment', [[0, 0], [1, 0]], at(C.muted, 1));
      board.create('curve', [function (u) { return u; }, y, 0, 1], { strokeColor: C.blue, strokeWidth: 1.2, fixed: true, highlight: false, numberPoints: 6000 });
      board.create('curve', [function (u) { return u; }, env, 0, 1], { strokeColor: C.orange, strokeWidth: 3, dash: 2, fixed: true, highlight: false, numberPoints: 400 });
      board.create('curve', [function (u) { return u; }, function (u) { return -env(u); }, 0, 1], { strokeColor: C.orange, strokeWidth: 3, dash: 2, fixed: true, highlight: false, numberPoints: 400 });
      board.create('text', [0.01, 2.3, 'li độ y (đơn vị biên độ mỗi sóng)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [0.62, -2.3, function () { return 't: 0 → ' + f(win() * 1000, 0) + ' ms'; }], { color: C.text, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { f1: st.f1, f2: st.f2, fb: fb(), win: win() }; };
  });
})();
