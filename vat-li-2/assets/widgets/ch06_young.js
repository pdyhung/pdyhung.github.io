/* ch06_young.js — Giao thoa khe Young: vân sáng d sinθ = mλ → y = m·i, vân tối y = (m + ½)i, khoảng vân i = λD/a (góc nhỏ).
   Trục ngang: vị trí y trên màn, đơn vị mm. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function rgb(w) {
    var r = 0, g = 0, b = 0;
    if (w < 440) { r = -(w - 440) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; } else if (w < 510) { g = 1; b = -(w - 510) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; } else if (w < 645) { r = 1; g = -(w - 645) / 65; } else { r = 1; }
    var k = w < 420 ? 0.35 + 0.65 * (w - 380) / 40 : w > 700 ? 0.35 + 0.65 * (780 - w) / 80 : 1;
    return 'rgb(' + Math.round(255 * r * k) + ',' + Math.round(255 * g * k) + ',' + Math.round(255 * b * k) + ')';
  }
  GeoWidget.register('ch06_young', function (ui, el) {
    var D0 = { lam: 600, a: 0.5, D: 2 };
    var st = { lam: D0.lam, a: D0.a, D: D0.D };
    function i() { return st.lam * 1e-9 * st.D / (st.a * 1e-3) * 1000; }      // mm
    function inten(y) { var c = Math.cos(Math.PI * y / i()); return c * c; }
    var s1 = ui.slider({ label: 'Bước sóng λ', min: 400, max: 700, step: 10, value: st.lam, decimals: 0, unit: 'nm', onInput: function (x) { st.lam = x; B.build(draw); refresh(); } });
    var s2 = ui.slider({ label: 'Khoảng cách hai khe a', min: 0.1, max: 2, step: 0.05, value: st.a, decimals: 2, unit: 'mm', onInput: function (x) { st.a = x; B.build(draw); refresh(); } });
    var s3 = ui.slider({ label: 'Khoảng cách tới màn D', min: 0.5, max: 4, step: 0.1, value: st.D, decimals: 1, unit: 'm', onInput: function (x) { st.D = x; B.build(draw); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.lam = D0.lam; st.a = D0.a; st.D = D0.D; s1.set(D0.lam); s2.set(D0.a); s3.set(D0.D); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['i', 'Khoảng vân i = λD/a'], ['y1', 'Vân sáng bậc 1: y₁'], ['y2', 'Vân sáng bậc 2: y₂'], ['t1', 'Vân tối thứ nhất: y = i/2'], ['n', 'Số vân sáng trong |y| ≤ 10 mm'], ['th', 'Góc ứng với vân sáng bậc 1']]);
    var B = GeoWidget.board2d(ui, { bbox: [-11, 10.5, 11, -17], axis: false, grid: false, keepAspect: false, ratio: 0.62, aria: 'Vân giao thoa khe Young và đồ thị cường độ', hint: 'Dải trên: ảnh vân trên màn (−10 … 10 mm). Dưới: đồ thị cường độ. Đổi λ, a, D để thấy khoảng vân thay đổi' });
    function refresh() {
      var ii = i();
      out('i', f(ii, 3) + ' mm');
      out('y1', f(ii, 3) + ' mm'); out('y2', f(2 * ii, 3) + ' mm'); out('t1', f(ii / 2, 3) + ' mm');
      out('n', String(2 * Math.floor(10 / ii) + 1));
      out('th', f(Math.atan(ii / 1000 / st.D) * 180 / Math.PI, 4) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      board.create('polygon', [[-10, 3], [10, 3], [10, 9], [-10, 9]], { fillColor: '#050505', fillOpacity: 1, borders: { strokeColor: C.muted, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
      var col = rgb(st.lam);
      for (var x = -9.95; x < 10; x += 0.1) board.create('segment', [[x, 3.05], [x, 8.95]], { strokeColor: col, strokeOpacity: inten(x), strokeWidth: 3.5, fixed: true, highlight: false });
      var gy = -9, gh = 7;
      board.create('segment', [[-10, gy], [10, gy]], at(C.muted, 1.5));
      board.create('curve', [function (x) { return x; }, function (x) { return gy + gh * inten(x); }, -10, 10], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false, numberPoints: 800 });
      for (var m = -Math.floor(10 / i()); m <= Math.floor(10 / i()); m++) {
        board.create('segment', [[m * i(), gy - 0.2], [m * i(), gy + 0.2]], at(C.text, 1.5));
        if (Math.abs(m) <= 6) board.create('text', [m * i() - 0.2, gy - 1.2, String(m)], { color: C.text, fontSize: 11, fixed: true });
      }
      board.create('text', [-10.4, 9.5, 'màn (dải sáng tối)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [-10.4, gy + gh + 1.3, 'cường độ I (số dưới trục là bậc m của vân sáng)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [3.2, 1.7, function () { return 'i = ' + f(i(), 3) + ' mm'; }], { color: C.red, fontSize: 13, fixed: true });
      board.create('segment', [[0, 2.2], [i(), 2.2]], { strokeColor: C.red, strokeWidth: 2, firstArrow: true, lastArrow: true, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { lam: st.lam, a: st.a, D: st.D, i: i() }; };
  });
})();
