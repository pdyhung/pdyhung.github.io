/* ch03_do_thi_dao_ham — kéo điểm trên đồ thị f, vết hệ số góc vẽ ra đồ thị f′ */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var FN = {
    cub: { f: function (x) { return (x * x * x - 3 * x) / 6; }, d: function (x) { return (x * x - 1) / 2; }, lim: 2.8, bbox: [-5, 3.6, 5, -3.6] },
    sq: { f: function (x) { return x * x / 2; }, d: function (x) { return x; }, lim: 2.5, bbox: [-5, 3.6, 5, -3.6] },
    sin: { f: function (x) { return Math.sin(x); }, d: function (x) { return Math.cos(x); }, lim: 6.3, bbox: [-7, 4.5, 7, -4.5] }
  };
  GeoWidget.register('ch03_do_thi_dao_ham', function (ui, el) {
    var D = { fn: 'cub', a: -2, h: 0.5 };
    var st = { fn: D.fn, a: D.a, h: D.h }, playing = false, last = 0;
    var sel = ui.select({ label: 'Hàm số f', value: st.fn, options: [['cub', 'f(x) = (x³ − 3x)/6'], ['sq', 'f(x) = x²/2'], ['sin', 'f(x) = sin x']], onChange: function (v) { st.fn = v; st.a = Math.max(-fn().lim, Math.min(fn().lim, st.a)); sa.set(st.a); view(); } });
    var sa = ui.slider({ label: 'Hoành độ điểm a', min: -6.3, max: 6.3, step: 0.05, value: st.a, decimals: 2, onInput: function (v) { st.a = clamp(v, -fn().lim, fn().lim); if (st.a !== v) sa.set(st.a); sync(); } });
    var sh = ui.slider({ label: 'Bước h (ước lượng từ bảng)', min: 0.001, max: 1, step: 0.001, value: st.h, decimals: 3, onInput: function (v) { st.h = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Quét từ trái sang phải', function () { st.a = -fn().lim; playing = true; last = 0; sa.set(st.a); sync(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { playing = false; st.fn = D.fn; st.a = D.a; st.h = D.h; sel.value = st.fn; sa.set(st.a); sh.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['a', 'Điểm (a ; f(a))'], ['est', 'Ước lượng [f(a+h) − f(a−h)]/(2h)'], ['ex', 'Hệ số góc tiếp tuyến f′(a)'], ['pt', 'Điểm vết trên đồ thị f′ : (a ; f′(a))'], ['sg', 'Dấu của f′(a) và tính chất của f']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.cub.bbox, axis: true, grid: true, aria: 'Đồ thị f màu xanh, vết hệ số góc vẽ ra đồ thị f′ màu xanh lá' });
    var P, R;
    function fn() { return FN[st.fn]; }
    function sync() { place(); refresh(); }
    function place() { if (!P) return; P.moveTo([st.a, fn().f(st.a)]); }
    function refresh() {
      var f = fn(), a = st.a, h = st.h, d = f.d(a);
      out('a', '(' + F(a, 2) + ' ; ' + F(f.f(a), 3) + ')');
      out('est', F((f.f(a + h) - f.f(a - h)) / (2 * h), 4)); out('ex', F(d, 4)); out('pt', '(' + F(a, 2) + ' ; ' + F(d, 3) + ')');
      out('sg', Math.abs(d) < 0.02 ? 'f′(a) ≈ 0: tiếp tuyến nằm ngang' : (d > 0 ? 'f′(a) > 0: f đồng biến (đồ thị đi lên)' : 'f′(a) < 0: f nghịch biến (đồ thị đi xuống)'));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, true); B.build(draw); } refresh(); }
    function draw(board, C) {
      var f = fn();
      var G = board.create('functiongraph', [f.f, -f.lim, f.lim], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [f.d, -f.lim, f.lim], { strokeColor: C.green, strokeWidth: 2, strokeOpacity: 0.3, dash: 2, highlight: false });
      board.create('curve', [function (x) { return x; }, f.d, -f.lim, function () { return st.a; }], { strokeColor: C.green, strokeWidth: 3.5, highlight: false });
      board.create('line', [[function () { return st.a; }, function () { return f.f(st.a); }], [function () { return st.a + 1; }, function () { return f.f(st.a) + f.d(st.a); }]], { strokeColor: C.yellow, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[function () { return st.a; }, function () { return f.f(st.a); }], [function () { return st.a; }, function () { return f.d(st.a); }]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, highlight: false });
      board.create('point', [function () { return st.a; }, function () { return f.d(st.a); }], { name: '', size: 5, fixed: true, strokeColor: C.green, fillColor: C.green, showInfobox: false });
      P = board.create('glider', [st.a, f.f(st.a), G], { name: 'f', size: 5, color: C.blue, label: { offset: [-14, 12] } });
      board.create('text', [function () { return board.getBoundingBox()[0] * 0.97; }, function () { return board.getBoundingBox()[1] * 0.9; }, 'đồ thị f (xanh dương), f′ (xanh lá)'], { fontSize: 13, strokeColor: C.muted, fixed: true });
      P.on('drag', function () { st.a = clamp(+P.X().toFixed(2), -f.lim, f.lim); sa.set(st.a); sync(); });
      refresh();
    }
    ui.loop(function (tm) {
      if (!playing) { last = 0; return; }
      var dt = last ? tm - last : 16; last = tm;
      st.a = Math.min(fn().lim, st.a + dt / 1000 * (fn().lim * 2) / 6); sa.set(st.a); sync();
      if (st.a >= fn().lim) playing = false;
    });
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
