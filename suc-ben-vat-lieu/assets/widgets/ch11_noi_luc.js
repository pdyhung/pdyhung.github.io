(function () {
  'use strict';
  /* Năng lượng biến dạng theo nội lực: thanh kéo, trục xoắn, công xôn uốn; U theo tải và chuyển vị 2U/P */
  var CASE = {
    keo: { name: 'Thanh thép kéo d = 25 mm, L = 2 m', lab: 'Lực kéo P', u: 'kN', max: 120, def: 50, U: function (P) { var A = Math.PI * 625 / 4; return Math.pow(P * 1e3, 2) * 2000 / (2 * 200000 * A); }, d: 'Độ dãn δ = 2U/P', du: 'mm', f: 'PL/(EA)', k: function (P, U) { return 2 * U / (P * 1e3); } },
    xoan: { name: 'Trục thép xoắn d = 40 mm, L = 1,5 m', lab: 'Mômen xoắn T', u: 'kN·m', max: 3, def: 1, U: function (T) { var J = Math.PI * Math.pow(40, 4) / 32; return Math.pow(T * 1e6, 2) * 1500 / (2 * 77000 * J); }, d: 'Góc xoắn φ = 2U/T', du: 'rad', f: 'TL/(GJ)', k: function (T, U) { return 2 * U / (T * 1e6); } },
    uon: { name: 'Công xôn thép L = 2 m, EI = 13 940 kN·m², lực đầu P', lab: 'Lực P', u: 'kN', max: 40, def: 10, U: function (P) { return Math.pow(P * 1e3, 2) * Math.pow(2000, 3) / (6 * 13.94e12); }, d: 'Độ võng δ = 2U/P', du: 'mm', f: 'PL³/(3EI)', k: function (P, U) { return 2 * U / (P * 1e3); } }
  };
  GeoWidget.register('ch11_noi_luc', function (ui, el) {
    var st = { c: 'uon', v: 10 }, sls = {};
    ui.select({ label: 'Kiểu chịu lực', value: st.c, options: Object.keys(CASE).map(function (k) { return [k, CASE[k].name]; }), onChange: function (v) { st.c = v; st.v = CASE[v].def; sls[v].set(st.v); show(); redraw(); } });
    Object.keys(CASE).forEach(function (k) { var c = CASE[k]; sls[k] = ui.slider({ label: c.lab, min: 0.1, max: c.max, step: c.max / 200, value: c.def, decimals: 2, unit: c.u, onInput: function (v) { st.v = v; redraw(); } }); });
    function show() { Object.keys(sls).forEach(function (k) { sls[k].input.parentNode.style.display = k === st.c ? '' : 'none'; }); }
    show();
    var out = ui.readout([['U', 'Năng lượng biến dạng U'], ['d', 'Chuyển vị từ 2U/tải'], ['f', 'Đối chiếu công thức trực tiếp']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.08, 1.15, 1.1, -0.12], axis: false, grid: false, keepAspect: false, ratio: 0.55, maxH: 320,
      hint: 'U theo tải: đường parabol; điểm đỏ là tải đang xét', aria: 'Năng lượng biến dạng theo tải' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), c = CASE[st.c], Um = c.U(c.max);
      M.line([0, 0], [1.05, 0], { color: C.muted, width: 1 }); M.line([0, 0], [0, 1.05], { color: C.muted, width: 1 });
      M.text([1.05, -0.06], c.lab.split(' ').slice(-1)[0], { color: C.muted, size: 12 }); M.text([0.02, 1.06], 'U', { color: C.muted, size: 12, ax: 'left' });
      board.create('curve', [function (t) { return t; }, function (t) { return c.U(t * c.max) / Um; }, 0, 1], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      M.dot([st.v / c.max, c.U(st.v) / Um], { color: C.red, size: 5 });
    }
    function redraw() {
      var c = CASE[st.c], U = c.U(st.v), d = c.k(st.v, U);
      out('U', GeoWidget.fmt(U / 1000, 3) + ' J');
      out('d', (c.du === 'rad' ? GeoWidget.fmt(d, 4) : GeoWidget.fmt(d, 3)) + ' ' + c.du);
      out('f', c.f + ' cho cùng kết quả');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
