(function () {
  'use strict';
  /* Công ngoại lực và năng lượng biến dạng: W = ½PΔ (diện tích tam giác trên đồ thị P–Δ) bằng U = ½∫M²/EI + ½ΣN²L/EA.
     Ba kết cấu: công xôn lực đầu, dầm đơn giản lực giữa nhịp, giá hai thanh. */
  var CASES = {
    cx: { name: 'Công xôn L = 3 m, EI = 40 000 kN·m²', nodes: [[0, 1.2], [3, 1.2]], members: [{ i: 0, j: 1 }], supports: [{ n: 0, type: 'fixed', dir: [-1, 0] }], at: 1, EI: 4e4, P: 20, f: 'U = P²L³/(6EI)' },
    dd: { name: 'Dầm đơn giản L = 6 m, EI = 40 000 kN·m²', nodes: [[0, 1.2], [3, 1.2], [6, 1.2]], members: [{ i: 0, j: 1 }, { i: 1, j: 2 }], supports: [{ n: 0, type: 'pin' }, { n: 2, type: 'roller' }], at: 1, EI: 4e4, P: 40, f: 'U = P²L³/(96EI)' },
    gt: { name: 'Giá hai thanh, EA = 200 000 kN', nodes: [[0, 0], [4, 0], [0, 3]], members: [{ i: 0, j: 1, type: 'truss' }, { i: 2, j: 1, type: 'truss' }], supports: [{ n: 0, type: 'pin' }, { n: 2, type: 'pin' }], at: 1, EA: 2e5, P: 30, f: 'U = ΣN²L/(2EA)' }
  };
  GeoWidget.register('ch09_cong_nang_luong', function (ui, el) {
    var st = { c: 'cx', P: 20 };
    var sP;
    ui.select({ label: 'Kết cấu', value: st.c, options: Object.keys(CASES).map(function (k) { return [k, CASES[k].name]; }), onChange: function (v) { st.c = v; st.P = CASES[v].P; sP.set(st.P); redraw(); } });
    sP = ui.slider({ label: 'Lực P (tăng dần từ 0)', min: 0, max: 60, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.P = CASES[st.c].P; sP.set(st.P); redraw(); }, 'btn secondary');
    var out = ui.readout([['d', 'Chuyển vị Δ dưới lực (bộ giải)'], ['w', 'Công ngoại lực W = ½PΔ'], ['u', 'Năng lượng biến dạng U'], ['d2', 'Δ suy ra từ 2U/P']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.2, 4.4, 14.8, -2.3], axis: false, grid: false, ratio: 0.46, maxH: 380,
      hint: 'Trái: kết cấu và hình biến dạng (phóng đại) · Phải: đồ thị P–Δ, diện tích tô màu là công W', aria: 'Kết cấu biến dạng và đồ thị lực – chuyển vị' });
    var mod, res, U = 0, D = 0, Dmax = 1;
    function solve(c, P) {
      var m = { nodes: c.nodes, members: c.members, supports: c.supports, EI: c.EI || 4e4, EA: c.EA, loads: P ? [{ t: 'P', n: c.at, Fy: -P, label: 'P' }] : [] };
      return { m: m, r: GeoWidget.Frame.solve(m) };
    }
    function draw(board, C) {
      var c = CASES[st.c];
      GeoWidget.drawFrame(board, C, mod, res, { size: 0.3, diagram: st.P ? 'def' : 'none', defScale: 0.9 * st.P / 60 + 0.05, showReactions: false });
      var Mh = GeoWidget.mech(board, C), o = [8.4, -1.6], wx = 5.6, hy = 5.2;
      Mh.line(o, [o[0] + wx + 0.4, o[1]], { color: C.muted, width: 1.5 }); Mh.line(o, [o[0], o[1] + hy + 0.3], { color: C.muted, width: 1.5 });
      Mh.text([o[0] + wx + 0.3, o[1] - 0.35], 'Δ', { color: C.muted, size: 14 }); Mh.text([o[0] - 0.35, o[1] + hy + 0.2], 'P', { color: C.muted, size: 14 });
      var X = function (d) { return o[0] + d / Dmax * wx; }, Y = function (p) { return o[1] + p / 60 * hy; };
      Mh.line([X(0), Y(0)], [X(Dmax), Y(60)], { color: C.muted, width: 1, dash: 2 });
      if (st.P > 0) {
        Mh.poly([[X(0), Y(0)], [X(D), Y(0)], [X(D), Y(st.P)]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
        Mh.line([X(0), Y(0)], [X(D), Y(st.P)], { color: C.blue, width: 3 });
        Mh.dot([X(D), Y(st.P)], { size: 4, color: C.blue });
        Mh.text([X(D * 0.6), Y(st.P * 0.2)], 'W = ½PΔ', { color: C.orange, size: 13 });
      }
      Mh.text([X(Dmax * 0.5), Y(60) + 0.35], 'Đồ thị P – Δ (tuyến tính)', { color: C.muted, size: 12 });
      Mh.text([3, -2.0], c.f, { color: C.muted, size: 13 });
    }
    function redraw() {
      var c = CASES[st.c], s = solve(c, st.P), sm = solve(c, 60);
      mod = s.m; res = s.r;
      D = -res.d[c.at][1] * 1000; Dmax = -sm.r.d[c.at][1] * 1000;
      U = PTKC9.energy(res) * 1000;                // kN·m → J
      out('d', GeoWidget.fmt(D, 3) + ' mm');
      out('w', GeoWidget.fmt(0.5 * st.P * D, 2) + ' J');
      out('u', GeoWidget.fmt(U, 2) + ' J');
      out('d2', st.P > 0 ? GeoWidget.fmt(2 * U / st.P, 3) + ' mm' : '—');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { D: D, U: U }; };
  });
})();
