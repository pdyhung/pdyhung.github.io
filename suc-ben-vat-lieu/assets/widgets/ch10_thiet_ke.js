(function () {
  'use strict';
  /* Đường cong thiết kế cột thép (dạng AISC, minh họa) cho ống tròn hai đầu khớp */
  GeoWidget.register('ch10_thiet_ke', function (ui, el) {
    var E = 200000;
    var D = { sY: 250, L: 3, Do: 100, t: 5 };
    var st = Object.assign({}, D);
    var mk = function (k, lab, mn, mx, stp, dec, u) { return ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); };
    var sl = [mk('sY', 'Giới hạn chảy σ_Y', 200, 450, 5, 0, 'MPa'), mk('L', 'Chiều dài L', 0.5, 10, 0.1, 1, 'm'), mk('Do', 'Đường kính ngoài', 50, 400, 5, 0, 'mm'), mk('t', 'Bề dày ống', 2, 20, 0.5, 1, 'mm')];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['sY', 'L', 'Do', 't'].forEach(function (k, i) { sl[i].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'A; r; L_e/r'], ['e', 'σ_e (Euler); giới hạn 4,71√(E/σ_Y)'], ['c', 'σ_cr; σ_cp = σ_cr/1,67'], ['p', 'Tải nén cho phép']]);
    var B = GeoWidget.board2d(ui, { bbox: [-12, 470, 215, -45], axis: false, grid: false, keepAspect: false, ratio: 0.58, maxH: 380,
      hint: 'Xanh: σ_cr thiết kế; cam: σ_cp; nét đứt: Euler. Chấm đỏ: cột đang xét', aria: 'Đường cong thiết kế cột thép theo độ mảnh' });
    function scr(l) { var se = Math.PI * Math.PI * E / (l * l), lim = 4.71 * Math.sqrt(E / st.sY); return l <= lim ? Math.pow(0.658, st.sY / se) * st.sY : 0.877 * se; }
    function calc() { var di = Math.max(0, st.Do - 2 * st.t), A = Math.PI * (st.Do * st.Do - di * di) / 4, I = Math.PI * (Math.pow(st.Do, 4) - Math.pow(di, 4)) / 64, r = Math.sqrt(I / A), l = st.L * 1000 / r; return { A: A, r: r, l: l, se: Math.PI * Math.PI * E / (l * l), sc: scr(l) }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc();
      M.line([0, 0], [205, 0], { color: C.muted, width: 1 }); M.line([0, 0], [0, 460], { color: C.muted, width: 1 });
      M.text([205, -25], 'L_e/r', { color: C.muted, size: 11, ax: 'right' }); M.text([3, 455], 'σ (MPa)', { color: C.muted, size: 11, ax: 'left' });
      board.create('curve', [function (l) { return l; }, function (l) { return Math.min(460, Math.PI * Math.PI * E / (l * l)); }, 20, 200], { strokeColor: C.muted, strokeWidth: 1.3, dash: 2, fixed: true, highlight: false });
      board.create('curve', [function (l) { return l; }, function (l) { return scr(Math.max(l, 1e-3)); }, 1, 200], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      board.create('curve', [function (l) { return l; }, function (l) { return scr(Math.max(l, 1e-3)) / 1.67; }, 1, 200], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      var lim = 4.71 * Math.sqrt(E / st.sY); M.line([lim, 0], [lim, 30], { color: C.muted, width: 1 }); M.text([lim, 40], 'giới hạn', { color: C.muted, size: 10 });
      if (r.l <= 200) { M.dot([r.l, r.sc], { color: C.red, size: 5 }); M.dot([r.l, r.sc / 1.67], { color: C.red, size: 3 }); }
      else M.text([195, 60], 'L_e/r > 200', { color: C.red, size: 12, ax: 'right' });
    }
    function redraw() {
      var r = calc(), f = function (v, n) { return GeoWidget.fmt(v, n); };
      out('g', f(r.A, 0) + ' mm²; ' + f(r.r, 1) + ' mm; ' + f(r.l, 1));
      out('e', f(r.se, 1) + ' MPa; ' + f(4.71 * Math.sqrt(E / st.sY), 1));
      out('c', f(r.sc, 1) + ' MPa; ' + f(r.sc / 1.67, 1) + ' MPa');
      out('p', f(r.sc / 1.67 * r.A / 1e3, 1) + ' kN' + (r.l > 200 ? ' (độ mảnh quá lớn)' : ''));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
