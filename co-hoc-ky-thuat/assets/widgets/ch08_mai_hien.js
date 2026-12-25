/* ch08_mai_hien.js — Mái AB dài L, khớp A, thanh chống D(0;−h) → C(c;0), tải đều q, lực P ở B. ΣM_A → F; ΣF → A. Kéo C dọc mái, D dọc tường. Lực: 0,14 m cho 1 kN, dài nhất 2 m. */
(function () {
  'use strict';
  var KF = 0.14, MAX = 2, r2 = function (x) { return Math.round(x * 20) / 20; };
  GeoWidget.register('ch08_mai_hien', function (ui, el) {
    var dau = { L: 3, q: 2, P: 1.5, c: 2, h: 1.5 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 2, unit: dv, onInput: function (v) { st[k] = v; chan(); lai(); } }); }
    truot('L', 'Chiều dài mái L', 1.5, 4.5, 0.1, 'm'); truot('q', 'Tải đều q', 0, 5, 0.1, 'kN/m'); truot('P', 'Lực P ở đầu B', 0, 5, 0.1, 'kN');
    truot('c', 'Vị trí C (cách tường)', 0.4, 4.5, 0.05, 'm'); truot('h', 'D dưới A một đoạn h', 0.4, 3, 0.05, 'm');
    function chan() { if (st.c > st.L) { st.c = st.L; sl.c.set(st.c); } }
    ui.button(ui.row(), '↺ Đặt lại', function () { Object.assign(st, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực thanh chống F'], ['x', 'A_x'], ['y', 'A_y'], ['A', 'Độ lớn phản lực A'], ['k', 'Tường tại A']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 2.8, 6, -3.8], grid: true, aria: 'Mái hiên có thanh chống' }); P = CO.panel(ui);
    function tinh() { var d = Math.hypot(st.c, st.h), s = st.h / d, k = st.c / d, F = (st.q * st.L * st.L / 2 + st.P * st.L) / (st.c * s); return { s: s, k: k, F: F, A: [-F * k, st.q * st.L + st.P - F * s] }; }
    function so() {
      var t = tinh(), y = t.A[1];
      out('F', CO.s(t.F, 2) + ' kN (nén)'); out('x', CO.s(t.A[0], 2) + ' kN'); out('y', CO.s(y, 2) + ' kN'); out('A', CO.s(CO.len(t.A), 2) + ' kN');
      out('k', 'kéo mái vào' + (Math.abs(y) < 0.005 ? '' : y > 0 ? ', đỡ lên' : ', ghì xuống'));
      P('$$\\sum M_A = 0:\\ F\\sin\\alpha\\cdot ' + CO.n(st.c) + ' = ' + CO.n(st.q * st.L) + '\\cdot ' + CO.n(st.L / 2) + ' + ' + CO.n(st.P) + '\\cdot ' + CO.n(st.L) + '$$$$\\sin\\alpha = ' + CO.n(t.s, 3) + '\\ \\Rightarrow\\ F = ' + CO.n(t.F, 2) + '\\ \\text{kN}$$$$A_x = -F\\cos\\alpha = ' + CO.n(t.A[0], 2) + '$$$$A_y = ' + CO.n(y, 2) + '\\ \\text{(kN)}$$');
    }
    function lai() { if (B) B.build(draw); so(); }
    var ve = function (v) { var l = CO.len(v) * KF; return l > MAX ? CO.mul(MAX / CO.len(v), v) : CO.mul(KF, v); };
    function draw(board, C) {
      var Cp = function () { return [st.c, 0]; }, Dp = function () { return [0, -st.h]; };
      CO.draw(board, [[[-0.12, 2.2], [-0.12, -3.5]]], { color: C.muted, width: 7, layer: 2 });
      CO.draw(board, function () { return CO.shape.bar(Dp(), Cp(), 0.14); }, { color: C.text, width: 1.5, fill: C.muted, layer: 3 });
      CO.draw(board, function () { return CO.shape.bar([0, 0], [st.L, 0], 0.16); }, { color: C.text, width: 2, fill: C.muted, layer: 4 });
      if (st.q > 0) { CO.draw(board, CO.shape.dist(0, st.L, 0.1, [st.q, st.q], 0.25 + 0.4 / st.q, 8), { color: C.blue, width: 1.6 }); CO.text(board, [st.L / 2, 0.1 + 0.25 * st.q + 0.4 + 0.25], 'q', C.blue, { cssStyle: 'font-weight:600' }); }
      if (st.P > 0) CO.force(board, [st.L, 0.08], [0, -Math.max(0.5, Math.min(1.8, 0.45 * st.P))], C.blue, { into: true, label: 'P' });
      CO.force(board, Cp, function () { return ve(CO.mul(tinh().F, [tinh().k, tinh().s])); }, C.orange, { into: true }); CO.text(board, function () { var t = tinh(), v = ve(CO.mul(t.F, [t.k, t.s])); return [st.c - 0.6 * v[0] - 0.32 * t.s, -0.6 * v[1] + 0.32 * t.k]; }, 'F', C.orange, { fontSize: 15, cssStyle: 'font-weight:600' });
      CO.force(board, [0, 0], function () { return ve([tinh().A[0], 0]); }, C.orange, { label: 'Aₓ', off: 0.32 });
      CO.force(board, [0, 0], function () { var y = tinh().A[1]; return Math.abs(y) < 0.005 ? [0, 0] : [0, (y < 0 ? -1 : 1) * Math.max(0.55, CO.len(ve([0, y])))]; }, C.orange, {}); CO.text(board, function () { return [-0.5, tinh().A[1] >= 0 ? 0.4 : -0.4]; }, 'A_y', C.orange, { fontSize: 15, cssStyle: 'font-weight:600' });
      CO.text(board, [0.25, -0.32], 'A', C.text); CO.text(board, [st.L + 0.28, -0.05], 'B', C.text);
      CO.text(board, function () { return [st.c + 0.1, -0.42]; }, 'C', C.text); CO.text(board, function () { return [0.3, -st.h - 0.2]; }, 'D', C.text);
      board.create('point', [0, 0], { name: '', size: 4, color: C.text, fixed: true, withLabel: false, highlight: false });
      var pc = board.create('point', Cp(), { name: '', size: 7, color: C.orange, fillOpacity: 0.5, withLabel: false }), pd = board.create('point', Dp(), { name: '', size: 7, color: C.orange, fillOpacity: 0.5, withLabel: false });
      pc.on('drag', function () { st.c = Math.max(0.4, Math.min(st.L, r2(pc.X()))); pc.setPosition(JXG.COORDS_BY_USER, Cp()); sl.c.set(st.c); board.update(); so(); });
      pd.on('drag', function () { st.h = Math.max(0.4, Math.min(3, r2(-pd.Y()))); pd.setPosition(JXG.COORDS_BY_USER, Dp()); sl.h.set(st.h); board.update(); so(); });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
