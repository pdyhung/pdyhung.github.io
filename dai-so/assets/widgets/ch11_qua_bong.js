(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch11_qua_bong', function (ui, el) {
    var D = { v: 20, h0: 2, t: 1 }, st = { v: 20, h0: 2, t: 1 }, S = {};
    function mk(k, l, mn, mx, stp, dec, re) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; re ? B.build(draw) : refresh(); } }); }
    mk('v', 'Vận tốc ném lên v (m/s)', 0, 30, 1, 0, 1); mk('h0', 'Độ cao ban đầu h₀ (m)', 0, 20, 0.5, 1, 1); mk('t', 'Thời điểm t (giây)', 0, 8, 0.1, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Mô hình h(t)'], ['now', 'Tại thời điểm t'], ['tm', 'Thời điểm cao nhất t = v/10'], ['hm', 'Độ cao lớn nhất'], ['tl', 'Thời điểm chạm đất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.8, 75, 8.5, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị độ cao của quả bóng theo thời gian' });
    function H(t) { return st.h0 + st.v * t - 5 * t * t; }
    function info() { return { tm: st.v / 10, hm: st.h0 + st.v * st.v / 20, tl: (st.v + Math.sqrt(st.v * st.v + 20 * st.h0)) / 10 }; }
    function refresh() {
      var i = info(), h = H(st.t);
      out('pt', 'h(t) = −5t² + ' + f(st.v, 0) + 't + ' + f(st.h0, 1));
      out('now', st.t > i.tl + 1e-9 ? 'đã chạm đất' : 't = ' + f(st.t, 1) + ' s: h = ' + f(h) + ' m');
      out('tm', f(i.tm) + ' s'); out('hm', f(i.hm) + ' m'); out('tl', f(i.tl) + ' s');
    }
    function draw(board, C) {
      var i = info();
      board.create('functiongraph', [H, 0, i.tl], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [i.tm, i.hm], { name: '', size: 5, color: C.red, fixed: true });
      board.create('text', [i.tm + 0.2, i.hm + 3, 'Cao nhất ' + f(i.hm) + ' m'], { color: C.text, fixed: true });
      board.create('point', [i.tl, 0], { name: '', size: 5, color: C.green, fixed: true });
      board.create('point', [0, st.h0], { name: '', size: 4, color: C.orange, fixed: true });
      var tt = Math.min(st.t, i.tl);
      board.create('segment', [[tt, 0], [tt, H(tt)]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [tt, H(tt)], { name: '', size: 7, color: C.orange, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
