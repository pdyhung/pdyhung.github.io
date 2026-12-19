(function () {
  'use strict';
  /* Công thức secant cho ống thép 100/90 hai đầu khớp chịu nén lệch tâm */
  GeoWidget.register('ch10_lech_tam', function (ui, el) {
    var E = 200000, sY = 250, Do = 100, Di = 90, I = Math.PI * (Math.pow(Do, 4) - Math.pow(Di, 4)) / 64, A = Math.PI * (Do * Do - Di * Di) / 4, r = Math.sqrt(I / A), c = Do / 2;
    var D = { P: 80, e: 10, L: 3 };
    var st = Object.assign({}, D);
    var mk = function (k, lab, mn, mx, stp, dec, u) { return ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); };
    var sl = [mk('P', 'Lực nén P', 0, 400, 1, 0, 'kN'), mk('e', 'Độ lệch tâm e', 0, 50, 0.5, 1, 'mm'), mk('L', 'Chiều dài L', 1, 6, 0.1, 1, 'm')];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['P', 'e', 'L'].forEach(function (k, i) { sl[i].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['c', 'P_cr; tỉ số lệch tâm ec/r²'], ['y', 'Độ võng lớn nhất y_max'], ['s', 'σ_max (công thức secant)'], ['u', 'Tải làm σ_max = σ_Y; tải cho phép (hệ số 2)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.1, 1.15, 1.1, -0.12], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 360,
      hint: 'σ_max theo P/P_cr (thang đứng đến 300 MPa). Nét đứt: σ_Y = 250 MPa; điểm đỏ: tải đang xét', aria: 'Đường ứng suất lớn nhất theo tải của cột chịu nén lệch tâm' });
    function Pcr() { var Le = st.L * 1000; return Math.PI * Math.PI * E * I / (Le * Le); }
    function smax(P) { var pc = Pcr(); if (P >= pc) return Infinity; var sec = 1 / Math.cos(Math.PI / 2 * Math.sqrt(P / pc)); return P / A * (1 + st.e * c / (r * r) * sec); }
    function PU() { var lo = 0, hi = Pcr() * 0.999999; if (smax(hi) < sY) return hi; for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (smax(m) < sY) lo = m; else hi = m; } return lo; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), pc = Pcr(), ky = 1 / 300;
      M.line([0, 0], [1.05, 0], { color: C.muted, width: 1 }); M.line([0, 0], [0, 1.05], { color: C.muted, width: 1 });
      M.line([0, sY * ky], [1, sY * ky], { color: C.orange, width: 1.5, dash: 2 }); M.text([0.02, sY * ky + 0.04], 'σ_Y', { color: C.orange, size: 11, ax: 'left' });
      M.line([1, 0], [1, 1.05], { color: C.border, width: 1, dash: 2 }); M.text([1, -0.06], 'P = P_cr', { color: C.muted, size: 11 });
      board.create('curve', [function (u) { return u; }, function (u) { return Math.min(1.1, smax(u * pc) * ky); }, 0, 0.995], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      board.create('curve', [function (u) { return u; }, function (u) { return Math.min(1.1, u * pc / A * (1 + st.e * c / (r * r)) * ky); }, 0, 1], { strokeColor: C.muted, strokeWidth: 1.2, dash: 2, fixed: true, highlight: false });
      var P = st.P * 1e3, s = smax(P);
      if (isFinite(s) && P < pc) M.dot([P / pc, Math.min(1.1, s * ky)], { color: C.red, size: 5 });
      M.text([0.5, -0.08], 'P / P_cr', { color: C.muted, size: 11 });
      M.text([0.55, 0.95], 'nét đứt xám: bỏ qua độ võng', { color: C.muted, size: 11, ax: 'left' });
    }
    function redraw() {
      var pc = Pcr(), P = st.P * 1e3, s = smax(P), y = P < pc ? st.e * (1 / Math.cos(Math.PI / 2 * Math.sqrt(P / pc)) - 1) : Infinity, pu = PU();
      out('c', GeoWidget.fmt(pc / 1e3, 1) + ' kN; ' + GeoWidget.fmt(st.e * c / (r * r), 3));
      out('y', isFinite(y) ? GeoWidget.fmt(y, 2) + ' mm' : 'P ≥ P_cr: mất ổn định');
      out('s', isFinite(s) ? GeoWidget.fmt(s, 1) + ' MPa' : '—');
      out('u', GeoWidget.fmt(pu / 1e3, 1) + ' kN; ' + GeoWidget.fmt(pu / 2e3, 1) + ' kN');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
