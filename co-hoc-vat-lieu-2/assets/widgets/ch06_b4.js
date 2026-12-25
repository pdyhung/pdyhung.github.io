/* ch06_b4.js — Ống thành mỏng chịu áp suất và xoắn: phân tố trên vỏ + vòng tròn Mohr. */
(function () {
  'use strict';
  GeoWidget.register('ch06_b4', function (ui, el) {
    var dau = { p: 2, T: 15, D: 200, t: 5, sch: 250 }, st = Object.assign({}, dau), B, r, F = CH06.f, num = {};
    var sp = ui.slider({ label: 'Áp suất p', min: 0, max: 6, step: 0.05, value: st.p, decimals: 2, unit: 'MPa', onInput: function (v) { st.p = v; ve(); } });
    var sT = ui.slider({ label: 'Mômen xoắn T (kN·m)', min: -40, max: 40, step: 0.5, value: st.T, decimals: 1, onInput: function (v) { st.T = v; ve(); } });
    var g = ui.group('Ống');
    [['D', 'Đường kính D (mm)', 50, 2000], ['t', 'Chiều dày t (mm)', 1, 40], ['sch', 'σ chảy (MPa)', 50, 1500]].forEach(function (q) {
      num[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], onChange: function (v) {
        var o = Object.assign({}, st); o[q[0]] = v;
        if (o.D / o.t < 20) { num[q[0]].classList.add('invalid'); num[q[0]].title = 'Cần D/t ≥ 20 (thành mỏng)'; return; }
        num[q[0]].classList.remove('invalid'); st = o; ve(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sp.set(st.p); sT.set(st.T); Object.keys(num).forEach(function (k) { num[k].value = st[k]; num[k].classList.remove('invalid'); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'σ_d ; σ_v (MPa)'], ['tau', 'τ_xy (MPa)'], ['pr', 'σ1 ; σ2 (MPa)'], ['tp', 'Góc mặt chính θ1'], ['tm', 'τ max trong mặt phẳng ; tuyệt đối'], ['n', 'Hệ số an toàn (Tresca)']]);
    function tinh() {
      var b = XO.binhTru(st.p, st.D, st.t), R = st.D / 2, tau = st.T * 1e6 / (2 * Math.PI * R * R * st.t), s = { x: b.sd, y: b.sv, xy: tau }, q = VL.chinh(s);
      return { b: b, s: s, q: q, tau: tau, n: q.tabs > 1e-9 ? st.sch / (2 * q.tabs) : Infinity };
    }
    function ve() {
      r = tinh();
      out('s', F(r.b.sd, 1) + ' ; ' + F(r.b.sv, 1)); out('tau', F(r.tau, 1)); out('pr', F(r.q.s1, 1) + ' ; ' + F(r.q.s2, 1));
      out('tp', r.q.R < 1e-9 ? 'mọi phương' : F(r.q.t1, 1) + '°'); out('tm', F(r.q.R, 1) + ' ; ' + F(r.q.tabs, 1)); out('n', isFinite(r.n) ? F(r.n, 2) + (r.n < 1 ? ' (chảy!)' : '') : '—');
      if (B && B.board) B.board.update();
    }
    var c = [3.6, 3.4], a = 0.9, cy = -3, W = 3.2;
    function draw(board, C) {
      r = tinh();
      var G = function () { return VL.shape.phanTo(c, a, 0, r.s, { L: 1.1 }); };
      CO.draw(board, function () { return G().box; }, { color: C.text, width: 2, fill: C.muted, opacity: 0.15 });
      CO.draw(board, function () { return G().sig; }, { color: C.blue, width: 3 });
      CO.draw(board, function () { return G().tau; }, { color: C.orange, width: 3 });
      CO.text(board, [c[0], 6.35], 'phân tố trên vỏ: x dọc trục, y theo chu vi', C.muted, { fontSize: 13 });
      CO.text(board, [c[0] + 2.55, c[1] + 0.45], function () { return 'σ_d = ' + F(r.b.sd, 1); }, C.blue, { fontSize: 13, anchorX: 'left' });
      CO.text(board, [c[0] + 0.3, c[1] + 2.35], function () { return 'σ_v = ' + F(r.b.sv, 1); }, C.blue, { fontSize: 13, anchorX: 'left' });
      CO.text(board, [c[0] - 1.6, c[1] - 1.35], function () { return 'τ = ' + F(Math.abs(r.tau), 1); }, C.orange, { fontSize: 13, anchorX: 'right' });
      /* vòng tròn Mohr */
      var lim = function () { var lo = Math.min(0, r.q.s2), hi = Math.max(1, r.q.s1); return { lo: lo, hi: hi, k: Math.min(2 * W * 1.1 / (hi - lo), 2.4 / Math.max(r.q.tabs, 1)) }; };
      var X = function (s) { var v = lim(); return c[0] + v.k * (s - (v.lo + v.hi) / 2); }, Y = function (t) { return cy - lim().k * t; };
      CO.draw(board, function () { return [[[c[0] - 4.3, cy], [c[0] + 4.3, cy]], [[X(0), cy + 2.7], [X(0), cy - 2.7]]]; }, { color: C.text, width: 1.2 });
      CO.draw(board, function () { return r.q.s2 > 1e-9 ? [CO.shape.circle([X(r.q.s1 / 2), cy], lim().k * r.q.s1 / 2)[0]] : []; }, { color: C.purple, width: 1.6, dash: 2 });
      CO.draw(board, function () { return r.q.R > 1e-9 ? [CO.shape.circle([X(r.q.C), cy], lim().k * r.q.R)[0]] : []; }, { color: C.green, width: 2.6 });
      CO.draw(board, function () { return [[[X(r.s.x), Y(r.s.xy)], [X(r.s.y), Y(-r.s.xy)]]]; }, { color: C.muted, width: 1.4, dash: 2 });
      [['X', function () { return [X(r.s.x), Y(r.s.xy)]; }, C.blue], ['Y', function () { return [X(r.s.y), Y(-r.s.xy)]; }, C.orange]].forEach(function (q) {
        CO.draw(board, function () { return [CO.shape.circle(q[1](), 0.1)[0]]; }, { color: q[2], fill: q[2], opacity: 1 });
        CO.text(board, function () { var p = q[1](); return [p[0] + (q[0] === 'X' ? -0.35 : 0.35), p[1] + (p[1] >= cy ? 0.3 : -0.3)]; }, q[0], q[2], { fontSize: 14 });
      });
      CO.text(board, function () { return [X(r.q.s1) + 0.15, cy + 0.35]; }, 'σ1', C.green, { fontSize: 13, anchorX: 'left' });
      CO.text(board, function () { return [X(r.q.s2) - 0.15, cy + 0.35]; }, 'σ2', C.green, { fontSize: 13, anchorX: 'right' });
      CO.text(board, [c[0] + 4.4, cy - 0.35], 'σ', C.muted, { fontSize: 14 });
      CO.text(board, function () { return [X(0) + 0.3, cy - 2.75]; }, 'τ', C.muted, { fontSize: 14 });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.4, 6.7, 8.6, -7.2], 1.15, 660), ratio: 1.15, maxH: 660, aria: 'Phân tố và vòng tròn Mohr', hint: 'Trục τ dương hướng xuống; dùng thanh trượt p và T' });
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
