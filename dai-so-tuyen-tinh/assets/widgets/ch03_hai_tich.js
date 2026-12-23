/* ch03_hai_tich.js — Đồ thị a·b = |a||b|cos θ và ‖a×b‖ = |a||b|sin θ theo góc θ. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch03_hai_tich', function (ui, el) {
    var st = { a: 3, b: 2, th: 60 };
    var sa = ui.slider({ label: 'Độ dài ‖a‖', min: 0.5, max: 4, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; redraw(); } });
    var sb = ui.slider({ label: 'Độ dài ‖b‖', min: 0.5, max: 4, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; redraw(); } });
    ui.slider({ label: 'Góc θ (độ)', min: 0, max: 180, step: 1, value: st.th, unit: '°', onInput: function (v) { st.th = v; redraw(); } });
    var out = ui.readout([['d', 'a · b (xanh dương)'], ['c', '‖a × b‖ (cam)'], ['l', '(a·b)² + ‖a×b‖²'], ['r', '‖a‖²‖b‖²']]);
    var B = GeoWidget.board2d(ui, { bbox: [-20, 18, 200, -18], axis: false, keepAspect: false, hint: 'Kéo thanh trượt θ để di chuyển vạch đứng', aria: 'Đồ thị hai tích theo góc' });
    function dot() { return st.a * st.b * Math.cos(st.th * Math.PI / 180); }
    function crs() { return st.a * st.b * Math.sin(st.th * Math.PI / 180); }
    function refresh() { out('d', f(dot())); out('c', f(crs())); out('l', f(dot() * dot() + crs() * crs())); out('r', f(st.a * st.a * st.b * st.b)); }
    function draw(board, C) {
      var P = function (x, y) { return board.create('point', [x, y], { visible: false, withLabel: false }); };
      var seg = function (p, q, o) { board.create('segment', [p, q], Object.assign({ strokeColor: C.muted, highlightStrokeColor: C.muted, strokeWidth: 1, fixed: true }, o || {})); };
      var txt = function (x, y, s, o) { board.create('text', [x, y, s], Object.assign({ fontSize: 13, color: C.muted, fixed: true, anchorX: 'middle' }, o || {})); };
      seg(P(0, 0), P(190, 0)); seg(P(0, -17), P(0, 17));
      [45, 90, 135, 180].forEach(function (x) { seg(P(x, -0.4), P(x, 0.4)); txt(x, -1.6, x + '°'); });
      [-8, 8, 16].forEach(function (y) { seg(P(0, y), P(180, y), { strokeOpacity: 0.25 }); txt(-9, y, GeoWidget.fmt(y, 0)); });
      txt(190, 1.6, 'θ');
      var M = function () { return st.a * st.b; };
      board.create('functiongraph', [function (x) { return M() * Math.cos(x * Math.PI / 180); }, 0, 180], { strokeColor: C.blue, highlightStrokeColor: C.blue, strokeWidth: 3 });
      board.create('functiongraph', [function (x) { return M() * Math.sin(x * Math.PI / 180); }, 0, 180], { strokeColor: C.orange, highlightStrokeColor: C.orange, strokeWidth: 3 });
      seg(P(function () { return st.th; }, -17), P(function () { return st.th; }, 17), { strokeColor: C.purple, dash: 2, strokeWidth: 2 });
      board.create('point', [function () { return st.th; }, dot], { name: '', size: 5, color: C.blue, fixed: true });
      board.create('point', [function () { return st.th; }, crs], { name: '', size: 5, color: C.orange, fixed: true });
      refresh();
    }
    function redraw() { if (B && B.board) B.board.update(); refresh(); }
    function fit() { if (B && B.board) { B.board.setBoundingBox([-20, 18, 195, -18], false); B.board.fullUpdate(); } }
    if (B) { B.build(draw); fit(); new ResizeObserver(fit).observe(ui.stage); } else refresh();
    el.__debug = function () { return st; };
  });
})();
