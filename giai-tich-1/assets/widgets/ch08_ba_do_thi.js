/* ch08_ba_do_thi — f, f′, f″ xếp chồng trên cùng một hệ trục; đường dọc x = a kéo được */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var FN = {
    cub: { name: 'f(x) = x³/9 − x²/3 − x', f: function (x) { return x * x * x / 9 - x * x / 3 - x; }, d: function (x) { return (x * x - 2 * x - 3) / 3; }, d2: function (x) { return (2 * x - 2) / 3; }, lo: -3.4, hi: 5.4, bbox: [-5, 5, 7, -4.5], crit: [-1, 3], infl: [1] },
    sin: { name: 'f(x) = sin x', f: function (x) { return Math.sin(x); }, d: function (x) { return Math.cos(x); }, d2: function (x) { return -Math.sin(x); }, lo: -6.3, hi: 6.3, bbox: [-7, 2.2, 7, -2.2], crit: [-3 * Math.PI / 2, -Math.PI / 2, Math.PI / 2, 3 * Math.PI / 2], infl: [-Math.PI, 0, Math.PI] },
    quar: { name: 'f(x) = x⁴/12 − x²/2', f: function (x) { return x * x * x * x / 12 - x * x / 2; }, d: function (x) { return x * x * x / 3 - x; }, d2: function (x) { return x * x - 1; }, lo: -3.3, hi: 3.3, bbox: [-4.5, 5, 4.5, -3.5], crit: [-Math.sqrt(3), 0, Math.sqrt(3)], infl: [-1, 1] }
  };
  GeoWidget.register('ch08_ba_do_thi', function (ui, el) {
    var D = { fn: 'cub', a: -2, g1: true, g2: true };
    var st = { fn: D.fn, a: D.a, g1: D.g1, g2: D.g2 };
    function fn() { return FN[st.fn]; }
    var sel = ui.select({ label: 'Hàm số f', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; st.a = clamp(st.a, fn().lo, fn().hi); sa.set(st.a); view(); } });
    var sa = ui.slider({ label: 'Đường dọc x = a', min: -6.3, max: 6.3, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = clamp(v, fn().lo, fn().hi); if (st.a !== v) sa.set(st.a); place(); refresh(); } });
    var g = ui.group('Hiển thị');
    ui.checkbox('Đồ thị f′ (xanh lá)', st.g1, function (v) { st.g1 = v; view(); }, g);
    ui.checkbox('Đồ thị f″ (cam)', st.g2, function (v) { st.g2 = v; view(); }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.a = D.a; st.g1 = D.g1; st.g2 = D.g2; sel.value = st.fn; sa.set(st.a); view(); }, 'btn secondary');
    var out = ui.readout([['f', 'f(a)'], ['d', 'f′(a)'], ['d2', 'f″(a)'], ['k1', 'Dấu của f′ → f'], ['k2', 'Dấu của f″ → đồ thị f'], ['k3', 'Kết luận tại a']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.cub.bbox, axis: true, grid: true, keepAspect: false, aria: 'Ba đồ thị f, f′, f″ trên cùng hệ trục và đường dọc x = a' });
    var A;
    function place() { if (A) A.moveTo([st.a, 0]); }
    function refresh() {
      var o = fn(), a = st.a, d = o.d(a), d2 = o.d2(a);
      out('f', F(o.f(a), 3)); out('d', F(d, 3)); out('d2', F(d2, 3));
      out('k1', Math.abs(d) < 0.01 ? 'f′ = 0' : (d > 0 ? 'f′ > 0: f đồng biến' : 'f′ < 0: f nghịch biến'));
      out('k2', Math.abs(d2) < 0.01 ? 'f″ = 0' : (d2 > 0 ? 'f″ > 0: đồ thị lõm (f′ tăng)' : 'f″ < 0: đồ thị lồi (f′ giảm)'));
      var t = 'không có điểm đặc biệt';
      o.crit.forEach(function (c) { if (Math.abs(c - a) < 0.08) t = 'f′ = 0: ' + (o.d2(c) > 0 ? 'cực tiểu' : 'cực đại'); });
      o.infl.forEach(function (c) { if (Math.abs(c - a) < 0.08) t = 'f″ đổi dấu: điểm uốn'; });
      out('k3', t);
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = fn();
      board.create('functiongraph', [o.f, o.lo, o.hi], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      if (st.g1) board.create('functiongraph', [o.d, o.lo, o.hi], { strokeColor: C.green, strokeWidth: 2.5, highlight: false });
      if (st.g2) board.create('functiongraph', [o.d2, o.lo, o.hi], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      board.create('line', [[function () { return st.a; }, 0], [function () { return st.a; }, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [function () { return st.a; }, function () { return o.f(st.a); }], { name: '', size: 4, color: C.blue, fixed: true, withLabel: false, showInfobox: false });
      if (st.g1) board.create('point', [function () { return st.a; }, function () { return o.d(st.a); }], { name: '', size: 4, color: C.green, fixed: true, withLabel: false, showInfobox: false });
      if (st.g2) board.create('point', [function () { return st.a; }, function () { return o.d2(st.a); }], { name: '', size: 4, color: C.orange, fixed: true, withLabel: false, showInfobox: false });
      A = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.purple, label: { offset: [6, -16] } });
      A.on('drag', function () { st.a = clamp(+A.X().toFixed(2), o.lo, o.hi); sa.set(st.a); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
