(function () {
  'use strict';
  /* Dây cáp chịu hai lực tập trung đứng. Cho độ võng d tại điểm đặt lực thứ nhất (đo từ dây cung AB) → H = M0(x1)/d,
     hình dạng y(x) = dây cung − M0(x)/H, lực căng từng đoạn T = H·√(1 + tan²). */
  GeoWidget.register('ch05_cap_tap_trung', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L = cfg.L || 15;
    var D = { P1: cfg.P1 != null ? cfg.P1 : 40, P2: cfg.P2 != null ? cfg.P2 : 20, x1: cfg.x1 || 5, x2: cfg.x2 || 10, d: cfg.d || 2.5, h: cfg.h || 0 };
    var st = JSON.parse(JSON.stringify(D));
    var s1 = ui.slider({ label: 'Lực P₁ tại C', min: 0, max: 80, step: 1, value: st.P1, unit: 'kN', onInput: function (v) { st.P1 = v; redraw(); } });
    var s2 = ui.slider({ label: 'Lực P₂ tại D', min: 0, max: 80, step: 1, value: st.P2, unit: 'kN', onInput: function (v) { st.P2 = v; redraw(); } });
    var sx1 = ui.slider({ label: 'Vị trí điểm C: x₁', min: 1, max: L - 2, step: 0.5, value: st.x1, decimals: 1, unit: 'm', onInput: function (v) { st.x1 = Math.min(v, st.x2 - 1); sx1.set(st.x1); redraw(); } });
    var sx2 = ui.slider({ label: 'Vị trí điểm D: x₂', min: 2, max: L - 1, step: 0.5, value: st.x2, decimals: 1, unit: 'm', onInput: function (v) { st.x2 = Math.max(v, st.x1 + 1); sx2.set(st.x2); redraw(); } });
    var sd = ui.slider({ label: 'Độ võng tại C (đo từ dây cung AB): d', min: 0.5, max: 6, step: 0.1, value: st.d, decimals: 1, unit: 'm', onInput: function (v) { st.d = v; redraw(); } });
    var sh = ui.slider({ label: 'Gối B cao hơn gối A: Δh', min: -4, max: 4, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); s1.set(st.P1); s2.set(st.P2); sx1.set(st.x1); sx2.set(st.x2); sd.set(st.d); sh.set(st.h); redraw(); }, 'btn secondary');
    var out = ui.readout([['H', 'Thành phần ngang H (mọi đoạn)'], ['dD', 'Độ võng tại D (từ dây cung)'], ['T', 'Lực căng T<sub>AC</sub> ; T<sub>CD</sub> ; T<sub>DB</sub>'], ['Tm', 'Lực căng lớn nhất'], ['R', 'Phản lực đứng A<sub>y</sub> ; B<sub>y</sub>']]);
    var g = {};
    function solve() {
      var P1 = st.P1, P2 = st.P2, x1 = st.x1, x2 = st.x2;
      var RA0 = (P1 * (L - x1) + P2 * (L - x2)) / L, RB0 = P1 + P2 - RA0;
      function M0(x) { return RA0 * x - (x > x1 ? P1 * (x - x1) : 0) - (x > x2 ? P2 * (x - x2) : 0); }
      g.ok = M0(x1) > 1e-9;
      g.H = g.ok ? M0(x1) / st.d : NaN;
      function yc(x) { return st.h * x / L; }
      g.pts = [[0, 0], [x1, yc(x1) - st.d], [x2, yc(x2) - (g.ok ? M0(x2) / g.H : 0)], [L, st.h]];
      g.dD = g.ok ? M0(x2) / g.H : NaN;
      g.T = []; g.slope = [];
      for (var i = 0; i < 3; i++) { var a = g.pts[i], b = g.pts[i + 1], t = (b[1] - a[1]) / (b[0] - a[0]); g.slope.push(t); g.T.push(g.H * Math.sqrt(1 + t * t)); }
      g.Ay = -g.H * g.slope[0]; g.By = g.H * g.slope[2];
      void RB0;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-2.5, 6.5, 17.5, -9.5], axis: false, grid: false, ratio: 0.7, maxH: 480,
      hint: 'Nét đứt: dây cung AB · Số xanh: lực căng từng đoạn (kN) · Mũi tên xanh lá: phản lực', aria: 'Dây cáp chịu hai lực tập trung' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), s = 0.45, p = g.pts;
      Mh.line(p[0], p[3], { color: C.muted, width: 1.2, dash: 2 });
      [0, 3].forEach(function (k) {
        var q = p[k], sd = k ? 1 : -1;
        Mh.hatch([q[0] + sd * 0.25, q[1] + 1.1], [q[0] + sd * 0.25, q[1] - 1.1], [sd, 0], 0.45, 6);
        Mh.dot(q, { size: 4, fill: C.bg });
      });
      if (!g.ok) { Mh.text([L / 2, -3], 'Cần có lực tại C để định hình dây', { color: C.red, size: 14 }); return; }
      for (var i = 0; i < 3; i++) {
        Mh.line(p[i], p[i + 1], { color: C.text, width: 3 });
        var m = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2];
        Mh.text([m[0], m[1] + 0.7], 'T = ' + GeoWidget.fmt(g.T[i], 1), { color: C.blue, size: 12 });
      }
      [[1, st.P1, 'P₁'], [2, st.P2, 'P₂']].forEach(function (a) {
        var q = p[a[0]];
        Mh.dot(q, { size: 3.5 });
        if (a[1] > 0) Mh.force([q[0], q[1] - 0.25], [q[0], q[1] - 0.25 - 1.0 - 1.6 * a[1] / 80], a[2] + ' = ' + a[1], { labelAt: [q[0] + 1.25, q[1] - 1.6], fontSize: 13 });
      });
      // độ võng d tại C
      var yc = st.h * st.x1 / L;
      Mh.line([st.x1, yc], [st.x1, p[1][1]], { color: C.purple, width: 1.3, dash: 1 });
      Mh.text([st.x1 - 0.55, (yc + p[1][1]) / 2], 'd', { color: C.purple, size: 14 });
      // phản lực
      Mh.force([p[0][0], p[0][1] - 0.15], [p[0][0] - 1.6, p[0][1] - 0.15], 'H', { color: C.green, width: 2.5, labelAt: [-1.1, p[0][1] - 0.7], fontSize: 13 });
      Mh.force([p[3][0], p[3][1] - 0.15], [p[3][0] + 1.6, p[3][1] - 0.15], 'H', { color: C.green, width: 2.5, labelAt: [L + 1.1, p[3][1] - 0.7], fontSize: 13 });
      Mh.text([0, 1.6], 'A', { size: 14 }); Mh.text([L, st.h + 1.6], 'B', { size: 14 });
      Mh.text([p[1][0] - 0.5, p[1][1] - 0.6], 'C', { size: 14 }); Mh.text([p[2][0] + 0.55, p[2][1] - 0.6], 'D', { size: 14 });
    }
    function redraw() {
      solve();
      var f = function (x) { return GeoWidget.fmt(x, 2); };
      out('H', g.ok ? f(g.H) + ' kN' : '—');
      out('dD', g.ok ? f(g.dD) + ' m' : '—');
      out('T', g.ok ? g.T.map(f).join(' ; ') + ' kN' : '—');
      out('Tm', g.ok ? f(Math.max.apply(null, g.T)) + ' kN' : '—');
      out('R', g.ok ? f(g.Ay) + ' ; ' + f(g.By) + ' kN' : '—');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
