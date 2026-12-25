/* ch05_b5.js — Vectơ ứng suất t = [σ]n: xoay n, phương chính là khi t cùng phương với n. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch05_b5', function (ui, el) {
    var dau = { x: 70, y: 10, xy: 40, a: 0 }, st = Object.assign({}, dau), B, pn, pt, k;
    var sa = ui.slider({ label: 'Góc của pháp tuyến n', min: -180, max: 180, step: 0.1, value: st.a, decimals: 1, unit: '°', onInput: function (v) { st.a = v; ve(); } });
    var dong = CH05.truot(ui, st, function () { ve(); });
    var row = ui.row('Quay n tới');
    ui.button(row, 'phương chính 1', function () { dat(VL.chinh(st).t1); }, 'chip');
    ui.button(row, 'phương chính 2', function () { dat(VL.chinh(st).t2); }, 'chip');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); dong(); sa.set(st.a); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['n', 'n = (nx ; ny)'], ['t', 't = [σ]n (MPa)'], ['s', 'σn = n·t'], ['tau', 'τ (vuông góc n)'], ['cp', 't cùng phương n?'], ['l', 'λ1 ; λ2']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -6], ratio: 1, maxH: 560, aria: 'Vectơ pháp tuyến n và vectơ ứng suất t', hint: 'Kéo đầu vectơ n' });
    function dat(v) { st.a = v; sa.set(v); ve(); }
    function tinh() {
      var c = Math.cos(st.a * D), s = Math.sin(st.a * D), tx = st.x * c + st.xy * s, ty = st.xy * c + st.y * s;
      return { c: c, s: s, tx: tx, ty: ty, sn: tx * c + ty * s, tau: -tx * s + ty * c };
    }
    function tiLe() { var p = VL.chinh(st); return 4.6 / Math.max(20, Math.abs(p.s1), Math.abs(p.s2)); }
    function ve() {
      var q = tinh(), p = VL.chinh(st), f = function (x) { return CO.s(Math.abs(x) < 0.005 ? 0 : x, 2); };
      k = tiLe();
      out('n', f(q.c) + ' ; ' + f(q.s));
      out('t', '(' + CH05.s(q.tx) + ' ; ' + CH05.s(q.ty) + ')');
      out('s', CH05.s(q.sn) + ' MPa');
      out('tau', CH05.s(q.tau) + ' MPa');
      out('cp', Math.abs(q.tau) < 0.3 ? '✔ CÓ — phương chính, λ = ' + CH05.s(q.sn) : 'không');
      out('l', CH05.s(p.s1) + ' ; ' + CH05.s(p.s2) + ' MPa');
      if (B && B.board) { pn.dong(); pt.dong(); B.board.update(); }
    }
    function draw(board, C) {
      var L = 2.6; k = tiLe();
      CO.draw(board, [[[-5.6, 0], [5.6, 0]], [[0, -5.6], [0, 5.6]]].concat(CO.shape.head([5.6, 0], [1, 0], 0.2), CO.shape.head([0, 5.6], [0, 1], 0.2)), { color: C.muted, width: 1.2 });
      CO.text(board, [5.8, -0.35], 'x', C.muted); CO.text(board, [0.35, 5.7], 'y', C.muted);
      CO.draw(board, function () { var L2 = [], i, c, s; for (i = 0; i <= 120; i++) { c = Math.cos(i * 3 * D); s = Math.sin(i * 3 * D); L2.push([k * (st.x * c + st.xy * s), k * (st.xy * c + st.y * s)]); } return [L2]; }, { color: C.blue, width: 1.2, dash: 2 });
      CO.draw(board, function () {
        var p = VL.chinh(st); if (p.R < 1e-9) return [];
        return [p.t1, p.t2].map(function (t) { var c = Math.cos(t * D), s = Math.sin(t * D); return [[-5.2 * c, -5.2 * s], [5.2 * c, 5.2 * s]]; });
      }, { color: C.green, width: 1.3, dash: 3 });
      var N = function () { var q = tinh(); return [L * q.c, L * q.s]; }, T = function () { var q = tinh(); return [k * q.tx, k * q.ty]; };
      var SN = function () { var q = tinh(); return [k * q.sn * q.c, k * q.sn * q.s]; };
      CO.draw(board, function () { var a = SN(); return [[a, T()]]; }, { color: C.orange, width: 3 });
      CO.draw(board, function () { return [[[0, 0], SN()]]; }, { color: C.blue, width: 6, opacity: 0.6 });
      CO.force(board, [0, 0], N, C.text, { scale: 1, width: 3 });
      CO.force(board, [0, 0], T, C.red, { scale: 1, width: 3.5 });
      CO.text(board, function () { var q = tinh(); return [(L + 0.4) * q.c - 0.3 * q.s, (L + 0.4) * q.s + 0.3 * q.c]; }, 'n', C.text, { fontSize: 16 });
      CO.text(board, function () { var t = T(), l = Math.hypot(t[0], t[1]) || 1, q = tinh(); return [t[0] + 0.55 * t[0] / l + 0.35 * q.s, t[1] + 0.55 * t[1] / l - 0.35 * q.c]; }, 't', C.red, { fontSize: 16 });
      pn = CH05.diem(board, C.text, N, function (x, y) { dat(Math.round(Math.atan2(y, x) / D * 2) / 2); });
      pt = CH05.diem(board, C.red, T, null, null, { fixed: true, size: 3 });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
