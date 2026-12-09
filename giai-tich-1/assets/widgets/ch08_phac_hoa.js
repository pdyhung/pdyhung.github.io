/* ch08_phac_hoa — phác họa đồ thị: điểm P chạy trên đồ thị, bảng f, f', f'', dấu và cực trị/điểm uốn */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var s3 = Math.sqrt(3);
  var FN = {
    a: { name: 'f(x) = x³/3 − 2x² + 3x', f: function (x) { return x * x * x / 3 - 2 * x * x + 3 * x; }, d: function (x) { return x * x - 4 * x + 3; }, d2: function (x) { return 2 * x - 4; },
      lo: -0.6, hi: 4.6, crit: [1, 3], infl: [2], bbox: [-1.5, 4.2, 5.5, -3.2] },
    b: { name: 'f(x) = x⁴/4 − 2x²', f: function (x) { return x * x * x * x / 4 - 2 * x * x; }, d: function (x) { return x * x * x - 4 * x; }, d2: function (x) { return 3 * x * x - 4; },
      lo: -3.1, hi: 3.1, crit: [-2, 0, 2], infl: [-2 / s3, 2 / s3], bbox: [-4.5, 3.5, 4.5, -5.5] },
    c: { name: 'f(x) = x³ − 3x', f: function (x) { return x * x * x - 3 * x; }, d: function (x) { return 3 * x * x - 3; }, d2: function (x) { return 6 * x; },
      lo: -2.3, hi: 2.3, crit: [-1, 1], infl: [0], bbox: [-3.5, 4.5, 3.5, -4.5] }
  };
  GeoWidget.register('ch08_phac_hoa', function (ui, el) {
    var D = { fn: 'a', x: 0.5, cr: true, inf: true };
    var st = { fn: D.fn, x: D.x, cr: D.cr, inf: D.inf };
    function fn() { return FN[st.fn]; }
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; st.x = clamp(st.x, fn().lo, fn().hi); sx.set(st.x); view(); } });
    var sx = ui.slider({ label: 'Hoành độ x của điểm P', min: -3.1, max: 4.6, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = clamp(v, fn().lo, fn().hi); if (st.x !== v) sx.set(st.x); place(); refresh(); } });
    var g = ui.group('Hiển thị');
    ui.checkbox('Điểm tới hạn (đỏ: f′ = 0)', st.cr, function (v) { st.cr = v; view(); }, g);
    ui.checkbox('Điểm uốn (tím: f″ đổi dấu)', st.inf, function (v) { st.inf = v; view(); }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.x = D.x; st.cr = D.cr; st.inf = D.inf; sel.value = st.fn; sx.set(st.x); view(); }, 'btn secondary');
    var out = ui.readout([['p', 'Điểm P (x ; f(x))'], ['d', 'f′(x) — hệ số góc tiếp tuyến'], ['d2', 'f″(x)'], ['m', 'Đơn điệu'], ['c', 'Độ cong'], ['sp', 'Điểm đặc biệt gần P nhất']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.a.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số, điểm P chạy trên đồ thị với tiếp tuyến' });
    var P;
    function place() { if (P) P.moveTo([st.x, fn().f(st.x)]); }
    function refresh() {
      var o = fn(), x = st.x, d = o.d(x), d2 = o.d2(x);
      out('p', '(' + F(x, 2) + ' ; ' + F(o.f(x), 3) + ')');
      out('d', F(d, 3)); out('d2', F(d2, 3));
      out('m', Math.abs(d) < 0.02 ? 'f′ ≈ 0: tiếp tuyến nằm ngang' : (d > 0 ? 'f′ > 0: hàm số đồng biến' : 'f′ < 0: hàm số nghịch biến'));
      out('c', Math.abs(d2) < 0.02 ? 'f″ ≈ 0: gần điểm uốn' : (d2 > 0 ? 'f″ > 0: đồ thị lõm (hướng lên)' : 'f″ < 0: đồ thị lồi (hướng xuống)'));
      var best = null, bd = 1e9;
      o.crit.forEach(function (c) { if (Math.abs(c - x) < bd) { bd = Math.abs(c - x); best = ['Điểm tới hạn', c, o.d2(c) > 0 ? 'cực tiểu' : (o.d2(c) < 0 ? 'cực đại' : 'f″ = 0, cần xét thêm')]; } });
      o.infl.forEach(function (c) { if (Math.abs(c - x) < bd) { bd = Math.abs(c - x); best = ['Điểm uốn', c, 'f″ đổi dấu']; } });
      out('sp', best[0] + ' tại (' + F(best[1], 2) + ' ; ' + F(o.f(best[1]), 2) + '): ' + best[2]);
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = fn();
      var G = board.create('functiongraph', [o.f, o.lo, o.hi], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (st.cr) o.crit.forEach(function (c) { board.create('point', [c, o.f(c)], { name: '', size: 4, fixed: true, color: C.red, withLabel: false, showInfobox: false }); });
      if (st.inf) o.infl.forEach(function (c) { board.create('point', [c, o.f(c)], { name: '', size: 4, fixed: true, color: C.purple, withLabel: false, showInfobox: false }); });
      board.create('line', [[function () { return st.x; }, function () { return o.f(st.x); }], [function () { return st.x + 1; }, function () { return o.f(st.x) + o.d(st.x); }]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      P = board.create('glider', [st.x, o.f(st.x), G], { name: 'P', size: 5, color: C.orange, label: { offset: [8, 10] } });
      P.on('drag', function () { st.x = clamp(+P.X().toFixed(2), o.lo, o.hi); sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
