(function () {
  'use strict';
  /* Kiểm tra cột ống 100/90, dài 3 m chịu nén lệch tâm: phương pháp ứng suất cho phép và phương pháp tương tác */
  GeoWidget.register('ch10_tuong_tac', function (ui, el) {
    var Do = 100, Di = 90, A = Math.PI * (Do * Do - Di * Di) / 4, I = Math.PI * (Math.pow(Do, 4) - Math.pow(Di, 4)) / 64, c = 50, Fa = 98.19, Fb = 150;
    var D = { P: 58, e: 40 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Lực nén P', min: 0, max: 160, step: 0.5, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var s2 = ui.slider({ label: 'Độ lệch tâm e', min: 0, max: 100, step: 1, value: st.e, unit: 'mm', onInput: function (v) { st.e = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.P); s2.set(st.e); redraw(); }, 'btn secondary');
    var out = ui.readout([['f', 'f_a = P/A; f_b = Pec/I'], ['a', 'Ứng suất cho phép: (f_a + f_b)/σ_cp,nén'], ['i', 'Tương tác: f_a/σ_cp,nén + f_b/σ_cp,uốn'], ['p', 'Tải cho phép: ứng suất cho phép; tương tác']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.12, 1.25, 1.75, -0.14], axis: false, grid: false, keepAspect: true, ratio: 0.68, maxH: 380,
      hint: 'Trục ngang f_b/σ_cp,uốn, trục đứng f_a/σ_cp,nén. Cam: đường tương tác; xanh: phương pháp ứng suất cho phép', aria: 'Biểu đồ tương tác cột chịu nén lệch tâm' });
    function calc() { var P = st.P * 1e3, fa = P / A, fb = P * st.e * c / I; return { fa: fa, fb: fb, ra: (fa + fb) / Fa, ri: fa / Fa + fb / Fb, Pa: Fa / (1 / A + st.e * c / I) / 1e3, Pi: 1 / ((1 / A) / Fa + (st.e * c / I) / Fb) / 1e3 }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc();
      M.line([0, 0], [1.7, 0], { color: C.muted, width: 1 }); M.line([0, 0], [0, 1.2], { color: C.muted, width: 1 });
      M.poly([[0, 0], [1, 0], [0, 1]], { fill: C.fillBlue, opacity: 0.6, color: C.orange, width: 2.5 });
      M.line([0, 1], [Fa / Fb, 0], { color: C.blue, width: 2, dash: 2 });
      M.text([1.0, -0.07], '1', { color: C.muted, size: 11 }); M.text([-0.05, 1.0], '1', { color: C.muted, size: 11, ax: 'right' });
      M.text([1.68, -0.07], 'f_b/σ_cp,uốn', { color: C.muted, size: 11, ax: 'right' }); M.text([0.03, 1.17], 'f_a/σ_cp,nén', { color: C.muted, size: 11, ax: 'left' });
      M.dot([Math.min(1.7, r.fb / Fb), Math.min(1.2, r.fa / Fa)], { color: C.red, size: 5 });
    }
    function redraw() {
      var r = calc(), f = function (v, n) { return GeoWidget.fmt(v, n); };
      out('f', f(r.fa, 1) + '; ' + f(r.fb, 1) + ' MPa');
      out('a', f(r.ra, 3) + (r.ra <= 1 ? ' ✓ đạt' : ' ✗ không đạt'));
      out('i', f(r.ri, 3) + (r.ri <= 1 ? ' ✓ đạt' : ' ✗ không đạt'));
      out('p', f(r.Pa, 1) + ' kN; ' + f(r.Pi, 1) + ' kN');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
