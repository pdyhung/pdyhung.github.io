(function () {
  'use strict';
  GeoWidget.register('ch01_ung_suat_phap', function (ui, el) {
    var D = { P: 50, d: 20, mode: 'keo' };
    var st = { P: D.P, d: D.d, mode: D.mode };
    var sP = ui.slider({ label: 'Lực P', min: 0, max: 200, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sd = ui.slider({ label: 'Đường kính d', min: 5, max: 60, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    var sel = ui.select({ label: 'Kiểu tải', value: st.mode, options: [['keo', 'Kéo (lực hướng ra)'], ['nen', 'Nén (lực hướng vào)']], onChange: function (v) { st.mode = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.P = D.P; st.d = D.d; st.mode = D.mode; sP.set(st.P); sd.set(st.d); sel.value = st.mode; redraw(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích A = πd²/4'], ['N', 'Lực dọc N'], ['s', 'Ứng suất σ = N/A'], ['r', 'So với 250 MPa (giới hạn chảy thép thường)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.2, 3, 11.5, -3], axis: false, grid: false, ratio: 0.5, maxH: 360,
      hint: 'Thanh ngàm bên trái; màu thanh cho biết độ lớn ứng suất (cam: kéo, xanh: nén)', aria: 'Thanh tròn ngàm một đầu chịu lực dọc trục' });
    function calc() {
      var A = Math.PI * st.d * st.d / 4, N = (st.mode === 'keo' ? 1 : -1) * st.P * 1000;
      return { A: A, N: N, s: N / A };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc();
      var h = 0.25 + st.d / 60 * 1.6;
      M.hatch([0, -2.4], [0, 2.4], [-1, 0], 0.5, 10);
      M.poly([[0, -h], [8, -h], [8, h], [0, h]], { fill: M.heat(r.s / 300), color: C.text });
      M.line([-0.6, 0], [9.6, 0], { color: C.muted, width: 1, dash: 3 });
      var len = st.P > 0 ? 0.6 + 1.6 * Math.min(1, st.P / 200) : 0;
      if (len > 0) {
        if (st.mode === 'keo') M.force([8, 0], [8 + len, 0], 'P = ' + GeoWidget.fmt(st.P, 0) + ' kN', { labelAt: [8 + len / 2 + 0.3, h + 0.45] });
        else M.force([8 + len + 0.05, 0], [8.05, 0], 'P = ' + GeoWidget.fmt(st.P, 0) + ' kN', { labelAt: [8 + len / 2 + 0.3, h + 0.45] });
      }
      M.dim([0, -h], [8, -h], 'L', [0, -0.55]);
      M.text([4, h + 0.45], 'd = ' + GeoWidget.fmt(st.d, 0) + ' mm', { color: C.muted, size: 13 });
      M.text([4, 0.01], 'σ = ' + GeoWidget.fmt(r.s, 1) + ' MPa', { size: 15 });
    }
    function redraw() {
      var r = calc();
      out('A', GeoWidget.fmt(r.A, 2) + ' mm²');
      out('N', (r.N >= 0 ? '+' : '−') + GeoWidget.fmt(Math.abs(r.N) / 1000, 0) + ' kN (' + (r.N >= 0 ? 'kéo' : 'nén') + ')');
      out('s', GeoWidget.fmt(r.s, 1) + ' MPa');
      var k = Math.abs(r.s) / 250;
      out('r', GeoWidget.fmt(k * 100, 0) + ' %' + (k > 1 ? ' — vượt giới hạn chảy!' : ''));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
