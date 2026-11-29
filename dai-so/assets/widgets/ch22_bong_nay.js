(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_bong_nay', function (ui, el) {

    var D = { h: 10, r: 0.6, n: 5 };
    var st = { h: D.h, r: D.r, n: D.n };
    var sh = ui.slider({ label: 'h: độ cao thả ban đầu (m)', min: 1, max: 20, step: 1, value: st.h, decimals: 0, onInput: function (v) { st.h = v; B.build(draw); } });
    var sr = ui.slider({ label: 'r: tỉ lệ nảy', min: 0.1, max: 0.95, step: 0.05, value: st.r, decimals: 2, onInput: function (v) { st.r = Math.round(v * 100) / 100; B.build(draw); } });
    var sn = ui.slider({ label: 'n: số lần nảy', min: 0, max: 15, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.h = D.h; st.r = D.r; st.n = D.n; sh.set(D.h); sr.set(D.r); sn.set(D.n); D.h; D.r; D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['hn', 'Độ cao sau lần nảy thứ n'], ['qd', 'Quãng đường sau n lần nảy'], ['lim', 'Tổng quãng đường khi nảy mãi'], ['con', 'Còn thiếu']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 22, 17, -2], axis: true, grid: true, keepAspect: false, aria: 'Độ cao các lần nảy của quả bóng' });
    function dist(n) { var s = st.h, t = st.h * st.r; for (var k = 1; k <= n; k++) { s += 2 * t; t *= st.r; } return s; }
    function lim() { return st.h * (1 + st.r) / (1 - st.r); }
    function refresh() {
      out('hn', f(st.h * Math.pow(st.r, st.n)) + ' m');
      out('qd', f(dist(st.n)) + ' m');
      out('lim', f(lim()) + ' m');
      out('con', f(lim() - dist(st.n)) + ' m');
    }
    function draw(board, C) {
      board.setBoundingBox([-1, st.h * 1.2 + 1, 17, -st.h * 0.1], false);
      for (var k = 0; k <= 15; k++) {
        var h = st.h * Math.pow(st.r, k), on = k <= st.n;
        board.create('polygon', [[k - 0.35, 0], [k + 0.35, 0], [k + 0.35, h], [k - 0.35, h]], { vertices: { visible: false }, borders: { strokeColor: on ? C.blue : C.muted, strokeWidth: 1 }, fillColor: on ? C.fillBlue : 'none', fillOpacity: on ? 0.5 : 0, highlight: false, fixed: true });
      }
      board.create('text', [0, function () { return st.h * 1.08; }, 'Cột k: độ cao sau k lần nảy (k = 0: lúc thả)'], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
