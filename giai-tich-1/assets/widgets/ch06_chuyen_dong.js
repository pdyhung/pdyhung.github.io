/* ch06_chuyen_dong — hạt chuyển động trên trục: s(t), v(t), a(t) đồng bộ */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var FN = {
    cubic: { name: 's(t) = t³ − 6t² + 9t', s: function (t) { return t * t * t - 6 * t * t + 9 * t; }, v: function (t) { return 3 * t * t - 12 * t + 9; }, a: function (t) { return 6 * t - 12; }, T: 5, bbox: [-0.8, 27, 5.6, -14] },
    nem: { name: 'Ném bóng lên: s(t) = 20t − 5t²', s: function (t) { return 20 * t - 5 * t * t; }, v: function (t) { return 20 - 10 * t; }, a: function () { return -10; }, T: 4, bbox: [-0.5, 24, 4.4, -24] }
  };
  GeoWidget.register('ch06_chuyen_dong', function (ui, el) {
    var D = { fn: 'cubic', t: 0.5 };
    var st = { fn: D.fn, t: D.t, play: false, last: null };
    var sel = ui.select({ label: 'Chuyển động', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; st.t = Math.min(st.t, FN[v].T); st.play = false; sl.set(st.t); view(); } });
    var sl = ui.slider({ label: 'Thời gian t (s)', min: 0, max: 5, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { st.t = Math.min(v, fn().T); place(); refresh(); } });
    var row = ui.row();
    var bp = ui.button(row, '▶ Phát', function () { if (st.t >= fn().T - 1e-9) { st.t = 0; sl.set(0); } st.play = !st.play; st.last = null; bp.textContent = st.play ? '⏸ Dừng' : '▶ Phát'; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.t = D.t; st.play = false; bp.textContent = '▶ Phát'; sl.set(st.t); place(); refresh(); }, 'btn secondary');
    var out = ui.readout([['s', 'Vị trí s(t)'], ['v', "Vận tốc v(t) = s'(t)"], ['a', "Gia tốc a(t) = v'(t)"], ['sp', 'Tốc độ |v|'], ['dir', 'Chiều chuyển động'], ['acc', 'Nhanh dần / chậm dần']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.cubic.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị vị trí, vận tốc, gia tốc theo thời gian' });
    var Q;
    function fn() { return FN[st.fn]; }
    function place() { if (Q) Q.moveTo([st.t, 0]); if (B && B.board) B.board.update(); }
    function refresh() {
      var o = fn(), s = o.s(st.t), v = o.v(st.t), a = o.a(st.t);
      out('s', F(s, 3) + ' m'); out('v', F(v, 3) + ' m/s'); out('a', F(a, 3) + ' m/s²'); out('sp', F(Math.abs(v), 3) + ' m/s');
      out('dir', Math.abs(v) < 0.005 ? 'dừng tức thời (v = 0)' : v > 0 ? 'theo chiều dương' : 'theo chiều âm');
      out('acc', Math.abs(v) < 0.005 || Math.abs(a) < 0.005 ? 'không đổi tốc độ tại thời điểm này' : v * a > 0 ? 'nhanh dần (v, a cùng dấu)' : 'chậm dần (v, a trái dấu)');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } place(); refresh(); }
    function draw(board, C) {
      var o = fn();
      board.create('functiongraph', [o.s, 0, o.T], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [o.v, 0, o.T], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [o.a, 0, o.T], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('segment', [[function () { return st.t; }, -100], [function () { return st.t; }, 100]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, highlight: false, fixed: true });
      board.create('point', [function () { return st.t; }, function () { return o.s(st.t); }], { name: 's', size: 4, color: C.blue, fixed: true });
      board.create('point', [function () { return st.t; }, function () { return o.v(st.t); }], { name: 'v', size: 4, color: C.green, fixed: true });
      board.create('point', [function () { return st.t; }, function () { return o.a(st.t); }], { name: 'a', size: 4, color: C.orange, fixed: true });
      board.create('point', [0, function () { return o.s(st.t); }], { name: 'hạt', size: 7, color: C.yellow, fixed: true, label: { offset: [10, 0] } });
      Q = board.create('glider', [st.t, 0, board.defaultAxes.x], { name: 't', size: 5, color: C.text, label: { offset: [4, -18] } });
      Q.on('drag', function () { st.t = clamp(Math.round(Q.X() * 100) / 100, 0, fn().T); sl.set(st.t); refresh(); });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (ts) {
        if (!st.play) { st.last = null; return; }
        if (st.last == null) st.last = ts;
        var dt = (ts - st.last) / 1000; st.last = ts;
        st.t = Math.min(fn().T, st.t + dt * 0.8);
        if (st.t >= fn().T) { st.play = false; bp.textContent = '▶ Phát'; }
        sl.set(st.t); place(); refresh();
      });
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
