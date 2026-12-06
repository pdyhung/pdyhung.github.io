/* ch03_kirchhoff_vong.js — Vòng mạch kín hai nguồn và ba điện trở: đồ thị điện thế dọc vòng. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch03_kirchhoff_vong', function (ui, el) {
    var D0 = { e1: 12, e2: 4, dir: 'nguoc', R1: 2, R2: 3, R3: 3 };
    var st = { e1: D0.e1, e2: D0.e2, dir: D0.dir, R1: D0.R1, R2: D0.R2, R3: D0.R3 };
    function sg() { return st.dir === 'cung' ? 1 : -1; }
    function I() { return (st.e1 + sg() * st.e2) / (st.R1 + st.R2 + st.R3); }
    /* bước nhảy điện thế của 5 phần tử khi đi theo chiều dòng điện giả định */
    function steps() { var i = I(); return [st.e1, -i * st.R1, sg() * st.e2, -i * st.R2, -i * st.R3]; }
    function nodes() { var v = [0], s = steps(); for (var k = 0; k < 5; k++) v.push(v[k] + s[k]); return v; }
    var s1 = ui.slider({ label: 'ε₁', min: 1, max: 24, step: 0.5, value: st.e1, decimals: 1, unit: 'V', onInput: function (v) { st.e1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'ε₂', min: 0, max: 24, step: 0.5, value: st.e2, decimals: 1, unit: 'V', onInput: function (v) { st.e2 = v; refresh(); } });
    var sel = ui.select({ label: 'Cực của ε₂ so với ε₁ (theo chiều đi vòng)', value: st.dir, options: [['cung', 'Cùng chiều (hai nguồn cùng đẩy dòng theo một chiều)'], ['nguoc', 'Ngược chiều (ε₂ chống lại ε₁)']], onChange: function (v) { st.dir = v; refresh(); } });
    var s3 = ui.slider({ label: 'R₁', min: 1, max: 10, step: 0.5, value: st.R1, decimals: 1, unit: 'Ω', onInput: function (v) { st.R1 = v; refresh(); } });
    var s4 = ui.slider({ label: 'R₂', min: 1, max: 10, step: 0.5, value: st.R2, decimals: 1, unit: 'Ω', onInput: function (v) { st.R2 = v; refresh(); } });
    var s5 = ui.slider({ label: 'R₃', min: 1, max: 10, step: 0.5, value: st.R3, decimals: 1, unit: 'Ω', onInput: function (v) { st.R3 = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e1 = D0.e1; st.e2 = D0.e2; st.dir = D0.dir; st.R1 = D0.R1; st.R2 = D0.R2; st.R3 = D0.R3; sel.value = D0.dir; s1.set(D0.e1); s2.set(D0.e2); s3.set(D0.R1); s4.set(D0.R2); s5.set(D0.R3); refresh(); }, 'btn secondary');
    var out = ui.readout([['I', 'Dòng điện I (chiều giả định)'], ['s', 'Bước nhảy: ε₁; R₁; ε₂; R₂; R₃ (V)'], ['sum', 'Tổng các bước nhảy quanh vòng'], ['dir', 'Chiều thực của dòng điện']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.3, 14, 5.3, -4], axis: false, grid: false, keepAspect: false, aria: 'Đồ thị điện thế dọc theo vòng mạch', hint: 'Đi theo chiều dòng điện giả định: qua nguồn thế tăng, qua điện trở thế giảm' });
    function view() {
      if (!B || !B.board) return;
      var v = nodes(), mx = Math.max.apply(null, v), mn = Math.min.apply(null, v), pad = Math.max(2, (mx - mn) * 0.25);
      B.board.setBoundingBox([-0.35, mx + pad, 5.35, mn - pad * 2.6], false);
    }
    function refresh() {
      var i = I(), s = steps(), v = nodes();
      out('I', f(i) + ' A'); out('s', s.map(function (x) { return f(x); }).join('; '));
      out('sum', f(v[5]) + ' V (= 0)'); out('dir', i > 0 ? 'cùng chiều giả định' : i < 0 ? 'ngược chiều giả định' : 'không có dòng điện');
      view();
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var names = ['ε₁', 'R₁', 'ε₂', 'R₂', 'R₃'];
      for (var k = 0; k < 5; k++) (function (k) {
        board.create('segment', [[k, function () { return nodes()[k]; }], [k + 1, function () { return nodes()[k + 1]; }]], { strokeColor: k === 0 || k === 2 ? C.green : C.orange, strokeWidth: 4, fixed: true, highlight: false });
        board.create('point', [k, function () { return nodes()[k]; }], { name: '', size: 3, color: C.blue, fixed: true });
        board.create('text', [k + 0.38, function () { var b = board.getBoundingBox(); return b[3] + (b[1] - b[3]) * 0.2; }, names[k]], { color: C.text, fontSize: 15, fixed: true });
        board.create('segment', [[k + 1, function () { var b = board.getBoundingBox(); return b[1]; }], [k + 1, function () { var b = board.getBoundingBox(); return b[3]; }]], { strokeColor: C.border, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      })(k);
      board.create('point', [5, function () { return nodes()[5]; }], { name: '', size: 3, color: C.blue, fixed: true });
      board.create('segment', [[-0.3, 0], [5.3, 0]], { strokeColor: C.red, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('text', [-0.3, function () { var b = board.getBoundingBox(); return (b[1] - b[3]) * 0.025; }, 'V = 0 (điểm xuất phát)'], { color: C.red, fontSize: 12, fixed: true });
      board.create('text', [-0.3, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.05; }, 'Điện thế V (V)'], { color: C.muted, fontSize: 13, fixed: true });
      view(); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { e1: st.e1, e2: st.e2, dir: st.dir, R1: st.R1, R2: st.R2, R3: st.R3, I: I(), steps: steps(), sum: nodes()[5] }; };
  });
})();
