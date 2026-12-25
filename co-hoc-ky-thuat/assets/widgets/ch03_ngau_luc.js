/* ch03_ngau_luc.js — Ngẫu lực F tại A và −F tại B; điểm P kéo được: M_P(F) + M_P(−F) không phụ thuộc P. Đơn vị hình: 10 đơn vị = 1 m. */
(function () {
  'use strict';
  var KS = 10, KF = 0.028, D = Math.PI / 180, r2 = function (x) { return Math.round(x * 100) / 100; };
  GeoWidget.register('ch03_ngau_luc', function (ui, el) {
    var dau = { F: 100, a: 36.87, A: [0.5, 0.1], B: [0.1, 0.3], P: [-0.3, -0.2] }, st, B, P, sl = {};
    function moi() { st = { F: dau.F, a: dau.a, A: dau.A.slice(), B: dau.B.slice(), P: dau.P.slice() }; }
    moi();
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('F', 'Độ lớn F', 0, 150, 1, 'N', 0); truot('a', 'Góc của F với trục x', -180, 180, 0.01, '°', 2);
    ui.button(ui.row(), '↺ Đặt lại', function () { moi(); sl.F.set(st.F); sl.a.set(st.a); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['a', 'Mômen của F đối với P'], ['b', 'Mômen của −F đối với P'], ['M', 'Tổng M'], ['d', 'Khoảng cách d']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 7, 9, -5], grid: true, axis: false, aria: 'Ngẫu lực và điểm lấy mômen P' }); P = CO.panel(ui);
    var F = function () { return CO.polar(st.F, st.a); }, G = function () { return CO.mul(-1, F()); };
    var mA = function () { return CO.M2(CO.sub(st.A, st.P), F()); }, mB = function () { return CO.M2(CO.sub(st.B, st.P), G()); };
    var Q = function (p) { return CO.mul(KS, p); };
    function so() {
      var a = mA(), b = mB(), M = a + b;
      out('a', CO.s(a, 1) + ' N·m'); out('b', CO.s(b, 1) + ' N·m'); out('M', CO.s(M, 1) + ' N·m'); out('d', st.F > 0 ? CO.s(Math.abs(M) / st.F, 3) + ' m' : '—');
      var r = CO.sub(st.A, st.B), v = F();
      P('$$M = \\vec r_{BA}\\times\\vec F = ' + CO.p(r[0], 2) + '\\cdot ' + CO.p(v[1], 1) + ' - ' + CO.p(r[1], 2) + '\\cdot ' + CO.p(v[0], 1) + '$$$$= ' + CO.n(M, 1) + '\\ \\text{N}\\cdot\\text{m}$$');
    }
    function ve() { so(); if (B) B.board.update(); }
    function draw(board, C) {
      CO.draw(board, [[[-5.8, 0], [8.8, 0]], [[0, -4.8], [0, 6.8]]], { color: C.muted, width: 1.1, layer: 2 });
      var duong = function (k) { return function () { var u = CO.polar(1, st.a), q = Q(st[k]); return [[CO.sub(q, CO.mul(12, u)), CO.add(q, CO.mul(12, u))]]; }; };
      CO.draw(board, duong('A'), { color: C.muted, width: 1, dash: 2 }); CO.draw(board, duong('B'), { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return [[Q(st.P), Q(st.A)], [Q(st.P), Q(st.B)]]; }, { color: C.orange, width: 1, dash: 3 });
      CO.force(board, function () { return Q(st.A); }, F, C.blue, { scale: KF, label: 'F', off: 0.6 });
      CO.force(board, function () { return Q(st.B); }, G, C.blue, { scale: KF, label: '−F', off: 0.7 });
      CO.couple(board, function () { return Q(st.P); }, 0.8, function () { var M = mA() + mB(); return Math.abs(M) < 0.05 ? 0 : M; }, C.purple);
      var pts = {};
      [['A', C.blue], ['B', C.blue], ['P', C.orange]].forEach(function (d) {
        var p = board.create('point', Q(st[d[0]]), { name: d[0], size: 5, color: d[1], label: { offset: [8, 10] } });
        pts[d[0]] = p;
        p.on('drag', function () { st[d[0]] = [r2(Math.max(-0.55, Math.min(0.85, p.X() / KS))), r2(Math.max(-0.45, Math.min(0.65, p.Y() / KS)))]; p.setPosition(JXG.COORDS_BY_USER, Q(st[d[0]])); ve(); });
      });
      board.on('update', function () { if (board.mode !== board.BOARD_MODE_DRAG) ['A', 'B', 'P'].forEach(function (k) { pts[k].setPositionDirectly(JXG.COORDS_BY_USER, Q(st[k])); }); });
    }
    B.build(draw); so();
    el.__debug = function () { return st; };
  });
})();
