(function () {
  'use strict';
  /* Công xôn L = 2 m, EI = 13 940 kN·m², lực P ở đầu tự do; độ võng tại điểm a (từ đầu tự do) bằng lực giả Q */
  GeoWidget.register('ch11_castigliano', function (ui, el) {
    var L = 2, EI = 13940;
    var D = { P: 10, a: 1 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Lực P ở đầu tự do', min: 0, max: 40, step: 0.5, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var s2 = ui.slider({ label: 'Điểm cần tìm, cách đầu tự do', min: 0, max: 2, step: 0.05, value: st.a, decimals: 2, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Giữa dầm', function () { st.a = 1; s2.set(1); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.P); s2.set(st.a); redraw(); }, 'btn secondary');
    var out = ui.readout([['i', 'y = (1/EI)∫ M·∂M/∂Q dx (Q = 0)'], ['k', 'Đối chiếu đường đàn hồi'], ['r', 'So với độ võng đầu tự do']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.3, 2.3, 2.6, -2.6], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 380,
      hint: 'x tính từ đầu tự do (trái); ngàm ở phải. Xanh: M/EI do P; cam: ∂M/∂Q', aria: 'Định lý Castigliano với lực giả' });
    function yCast() { var n = 800, s = 0, i; for (i = 0; i < n; i++) { var x = L * (i + 0.5) / n, M = -st.P * x, dM = x > st.a ? -(x - st.a) : 0; s += M * dM / EI * L / n; } return s; }
    function yExact() { var b = L - st.a; return st.P * b * b * (3 * L - b) / (6 * EI); }   // độ võng của công xôn tại khoảng cách b tính từ ngàm
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), i;
      M.poly([[0, 1.6], [L, 1.6], [L, 1.75], [0, 1.75]], { fill: C.fillBlue, color: C.text, width: 1.3 });
      M.line([L, 1.3], [L, 2.05], { color: C.text, width: 3 });
      M.force([0, 2.25], [0, 1.8], 'P', { lx: 0.08, ly: -0.05, fontSize: 12 });
      M.force([st.a, 2.15], [st.a, 1.8], 'Q', { color: C.orange, lx: 0.08, ly: -0.05, fontSize: 12, width: 2 });
      var y0 = 0.3, k = 1 / (st.P * L / EI + 1e-12);
      M.line([0, y0], [L, y0], { color: C.muted, width: 1 });
      M.poly([[0, y0], [L, y0 - st.P * L / EI * k * 1.1], [L, y0]], { fill: C.fillBlue, opacity: 0.7, color: C.blue, width: 1.5 });
      M.text([0.05, y0 - 0.25], 'M/EI', { color: C.blue, size: 11, ax: 'left' });
      var y1 = -1.3, kq = 1 / L;
      M.line([0, y1], [L, y1], { color: C.muted, width: 1 });
      M.poly([[st.a, y1], [L, y1 - (L - st.a) * kq * 1.1], [L, y1]], { fill: C.orange, opacity: 0.4, color: C.orange, width: 1.5 });
      M.text([0.05, y1 - 0.25], '∂M/∂Q', { color: C.orange, size: 11, ax: 'left' });
      M.line([st.a, 2.0], [st.a, -2.5], { color: C.orange, width: 1, dash: 2 });
      void i;
    }
    function redraw() {
      var y = yCast(), ye = yExact(), tip = st.P * L * L * L / (3 * EI);
      out('i', GeoWidget.fmt(y * 1000, 3) + ' mm');
      out('k', GeoWidget.fmt(ye * 1000, 3) + ' mm');
      out('r', tip > 0 ? GeoWidget.fmt(y / tip, 4) + ' lần' : '—');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, y: yCast(), ye: yExact() }; };
  });
})();
