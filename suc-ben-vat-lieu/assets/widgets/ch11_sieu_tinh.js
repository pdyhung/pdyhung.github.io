(function () {
  'use strict';
  /* Dầm ngàm tại A, gối tại B, nhịp L = 6 m, EI = 13 940 kN·m², tải đều w; U theo phản lực thử R_B */
  GeoWidget.register('ch11_sieu_tinh', function (ui, el) {
    var L = 6, EI = 13940;
    var D = { w: 10, R: 15 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Tải đều w', min: 1, max: 30, step: 0.5, value: st.w, decimals: 1, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var s2 = ui.slider({ label: 'Phản lực thử R_B', min: 0, max: 60, step: 0.1, value: st.R, decimals: 1, unit: 'kN', onInput: function (v) { st.R = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Đặt R_B = 3wL/8', function () { st.R = 3 * st.w * L / 8; s2.set(st.R); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.w); s2.set(st.R); redraw(); }, 'btn secondary');
    var out = ui.readout([['u', 'U (năng lượng biến dạng)'], ['d', '∂U/∂R_B = chuyển vị tại B'], ['r', 'Phản lực thật 3wL/8']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 1.15, 66, -0.2], axis: true, grid: false, keepAspect: false, ratio: 0.6, maxH: 360,
      hint: 'Trục ngang: R_B (kN). Trục đứng: U chia cho U lớn nhất trên đoạn vẽ. Đáy đường cong là phản lực thật.', aria: 'Năng lượng theo phản lực thử' });
    function U(R) { return (R * R * L * L * L / 3 - R * st.w * Math.pow(L, 4) / 4 + st.w * st.w * Math.pow(L, 5) / 20) / (2 * EI); }
    function dB(R) { return (R * L * L * L / 3 - st.w * Math.pow(L, 4) / 8) / EI; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), n = 120, i, Um = Math.max(U(0), U(60)), pts = [];
      for (i = 0; i <= n; i++) { var R = 60 * i / n; pts.push([R, U(R) / Um]); }
      for (i = 0; i < n; i++) M.line(pts[i], pts[i + 1], { color: C.blue, width: 2.5 });
      var Rt = 3 * st.w * L / 8;
      M.line([Rt, 0], [Rt, U(Rt) / Um], { color: C.green, width: 1.5, dash: 2 });
      M.dot([Rt, U(Rt) / Um], { color: C.green, size: 4 });
      M.dot([st.R, U(st.R) / Um], { color: C.orange, size: 5 });
      M.text([Rt, U(Rt) / Um - 0.07], 'cực tiểu', { color: C.green, size: 12 });
    }
    function redraw() {
      var d = dB(st.R) * 1000, f = GeoWidget.fmt;
      out('u', f(U(st.R), 4) + ' kJ');
      out('d', Math.abs(d) < 0.005 ? '0 mm (đúng điều kiện gối)' : f(Math.abs(d), 2) + ' mm ' + (d < 0 ? '(B bị võng xuống: đoán thấp)' : '(B bị đẩy lên: đoán cao)'));
      out('r', f(3 * st.w * L / 8, 2) + ' kN');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, U: U(st.R), d: dB(st.R) }; };
  });
})();
