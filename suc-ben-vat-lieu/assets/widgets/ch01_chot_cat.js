(function () {
  'use strict';
  GeoWidget.register('ch01_chot_cat', function (ui, el) {
    var D = { P: 40, d: 20, t: 12, mode: 'don' };
    var st = Object.assign({}, D);
    var sP = ui.slider({ label: 'Lực P', min: 0, max: 150, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sd = ui.slider({ label: 'Đường kính bu lông d', min: 10, max: 36, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    var stt = ui.slider({ label: 'Chiều dày tấm (tấm giữa) t', min: 5, max: 30, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var sel = ui.select({ label: 'Kiểu mối nối', value: st.mode, options: [['don', 'Cắt đơn (hai tấm chồng)'], ['kep', 'Cắt kép (tấm giữa + hai bản ốp dày t/2)']], onChange: function (v) { st.mode = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sP.set(st.P); sd.set(st.d); stt.set(st.t); sel.value = st.mode; redraw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Số mặt cắt'], ['V', 'Lực cắt mỗi mặt V'], ['A', 'Diện tích một mặt cắt'], ['tau', 'Ứng suất tiếp τ = V/A'], ['sb', 'Ứng suất dập σ_b = P/(t·d)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 3.2, 7, -3.2], axis: false, grid: false, ratio: 0.55, maxH: 380,
      hint: 'Mặt cắt của bu lông tô màu vàng; mũi tên đỏ là lực truyền vào các tấm', aria: 'Mối nối bu lông nhìn từ cạnh' });
    function calc() {
      var n = st.mode === 'don' ? 1 : 2, A = Math.PI * st.d * st.d / 4, V = st.P * 1000 / n;
      return { n: n, A: A, V: V, tau: V / A, sb: st.P * 1000 / (st.t * st.d) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), k = 0.07, t = st.t * k, r = st.d * k / 2, len = 0.5 + 1.5 * Math.min(1, st.P / 150);
      var plate = function (x0, x1, y0, y1) { M.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { fill: C.fillBlue, color: C.text }); };
      var ys = [];
      if (st.mode === 'don') {
        plate(-6, 1.6, 0, t); plate(-1.6, 6, -t, 0); ys = [0];
        if (st.P > 0) { M.force([-6, t / 2], [-6 - len, t / 2], 'P', { ly: 0.45, lx: -len / 2 }); M.force([6, -t / 2], [6 + len, -t / 2], 'P', { ly: 0.45, lx: len / 2 }); }
        var top = t + 0.35, bot = -t - 0.35;
      } else {
        var to = t / 2;
        plate(-6, 1.6, t / 2, t / 2 + to); plate(-6, 1.6, -t / 2 - to, -t / 2); plate(-1.6, 6, -t / 2, t / 2); ys = [t / 2, -t / 2];
        if (st.P > 0) {
          M.force([-6, t / 2 + to / 2], [-6 - len * 0.7, t / 2 + to / 2], 'P/2', { ly: 0.4, lx: -len * 0.35 });
          M.force([-6, -t / 2 - to / 2], [-6 - len * 0.7, -t / 2 - to / 2], 'P/2', { ly: -0.4, lx: -len * 0.35 });
          M.force([6, 0], [6 + len, 0], 'P', { ly: 0.45, lx: len / 2 });
        }
        var top = t / 2 + to + 0.35, bot = -t / 2 - to - 0.35;
      }
      M.poly([[-r, bot], [r, bot], [r, top], [-r, top]], { fill: C.bg, color: C.text, width: 2 });
      M.poly([[-r * 1.7, top], [r * 1.7, top], [r * 1.7, top + 0.3], [-r * 1.7, top + 0.3]], { fill: C.bg, color: C.text });
      M.poly([[-r * 1.7, bot], [r * 1.7, bot], [r * 1.7, bot - 0.3], [-r * 1.7, bot - 0.3]], { fill: C.bg, color: C.text });
      ys.forEach(function (y) { M.line([-r - 0.5, y], [r + 0.5, y], { color: C.yellow, width: 4 }); });
      M.text([3.6, top + 0.3], st.mode === 'don' ? 'cắt đơn: 1 mặt cắt' : 'cắt kép: 2 mặt cắt', { color: C.muted, size: 13 });
      M.text([0, bot - 0.75], 'τ = ' + GeoWidget.fmt(calc().tau, 1) + ' MPa', { size: 15 });
    }
    function redraw() {
      var r = calc();
      out('n', r.n);
      out('V', GeoWidget.fmt(r.V / 1000, 1) + ' kN');
      out('A', GeoWidget.fmt(r.A, 2) + ' mm²');
      out('tau', GeoWidget.fmt(r.tau, 1) + ' MPa');
      out('sb', GeoWidget.fmt(r.sb, 1) + ' MPa' + (st.mode === 'kep' ? ' (tấm giữa; mỗi bản ốp cũng vậy)' : ''));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
