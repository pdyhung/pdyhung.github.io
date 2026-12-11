/* ch01_nguyen_ham — họ nguyên hàm F(x) + C: kéo C, đặt điểm đi qua để xác định C, tiếp tuyến cùng hệ số góc f(x₀). */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var FS = {
    lin: { t: 'f(x) = 2x', ft: 'x² + C', f: function (x) { return 2 * x; }, P: function (x) { return x * x; }, dom: [-6, 6] },
    cub: { t: 'f(x) = 3x² − 3', ft: 'x³ − 3x + C', f: function (x) { return 3 * x * x - 3; }, P: function (x) { return x * x * x - 3 * x; }, dom: [-6, 6] },
    cos: { t: 'f(x) = cos x', ft: 'sin x + C', f: Math.cos, P: Math.sin, dom: [-6, 6] },
    exp: { t: 'f(x) = eˣ', ft: 'eˣ + C', f: Math.exp, P: Math.exp, dom: [-6, 6] },
    inv: { t: 'f(x) = 1/x (x > 0)', ft: 'ln x + C', f: function (x) { return 1 / x; }, P: Math.log, dom: [0.01, 6] }
  };
  GeoWidget.register('ch01_nguyen_ham', function (ui, el) {
    var st = { k: 'lin', C: 0, x0: 1 };
    var cur = function () { return FS[st.k]; };
    var G = function (x) { return cur().P(x) + st.C; };
    var sel = ui.select({ label: 'Hàm f', value: st.k, options: Object.keys(FS).map(function (k) { return [k, FS[k].t]; }), onChange: function (v) { st.k = v; st.C = 0; st.x0 = 1; sync(); B.build(draw); } });
    var sC = ui.slider({ label: 'Hằng số C', min: -5, max: 5, step: 0.1, value: st.C, decimals: 1, onInput: function (v) { st.C = v; upd(); } });
    var grp = ui.group('Điểm P(x₀; y₀) trên đồ thị (kéo điểm cam)');
    var nx = ui.number({ label: 'x₀', value: st.x0, min: -5, max: 5, step: 0.1, onChange: function (v) { st.x0 = clampX(v); upd(); } }, grp);
    var ny = ui.number({ label: 'y₀', value: G(st.x0), min: -20, max: 20, step: 0.1, onChange: function (v) { st.C = v - cur().P(st.x0); upd(); } }, grp);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.C = 0; st.x0 = 1; upd(); }, 'btn secondary');
    var out = ui.readout([['F', 'Nguyên hàm đang chọn'], ['P', 'Điểm P'], ['k', 'Hệ số góc tiếp tuyến tại P = f(x₀)'], ['chk', 'F(x₀) + C']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 6, 5, -6], axis: true, grid: true, keepAspect: false, aria: 'Họ nguyên hàm F(x) + C' });
    var PP;
    function clampX(v) { var d = cur().dom; return Math.max(Math.max(d[0], -5), Math.min(5, v)); }
    function sync() { sC.set(+st.C.toFixed(2)); nx.value = +st.x0.toFixed(2); ny.value = +G(st.x0).toFixed(3); }
    function upd() { sync(); if (PP) PP.moveTo([st.x0, G(st.x0)]); refresh(); }
    function refresh() {
      out('F', 'y = ' + cur().ft.replace(' + C', ' ') + (st.C >= 0 ? '+ ' : '− ') + F(Math.abs(st.C), 2));
      out('P', '(' + F(st.x0, 2) + '; ' + F(G(st.x0)) + ')'); out('k', F(cur().f(st.x0))); out('chk', F(cur().P(st.x0)) + ' + (' + F(st.C, 2) + ') = ' + F(G(st.x0)));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var d = cur().dom, k;
      for (k = -4; k <= 4; k += 2) (function (cc) { board.create('functiongraph', [function (x) { return cur().P(x) + cc; }, d[0], d[1]], { strokeColor: C.muted, strokeWidth: 1, dash: 2, highlight: false }); })(k);
      board.create('functiongraph', [G, d[0], d[1]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [function () { return [st.x0, G(st.x0)]; }, function () { return [st.x0 + 1, G(st.x0) + cur().f(st.x0)]; }], { strokeColor: C.green, strokeWidth: 2, highlight: false, fixed: true });
      PP = board.create('point', [st.x0, G(st.x0)], { name: 'P', size: 5, color: C.orange, label: { offset: [8, 10] } });
      PP.on('drag', function () { st.x0 = clampX(Math.round(PP.X() * 100) / 100); st.C = Math.round((PP.Y() - cur().P(st.x0)) * 10) / 10; PP.moveTo([st.x0, G(st.x0)]); sync(); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return { st: st, y0: G(st.x0), slope: cur().f(st.x0) }; };
  });
})();
