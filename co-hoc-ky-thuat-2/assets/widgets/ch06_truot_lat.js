/* ch06_truot_lat.js — Tủ chịu lực ngang: trượt hay lật. Đơn vị m, N. */
(function () {
  'use strict';
  var D = Math.PI / 180, kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch06_truot_lat', function (ui, el) {
    var dau = { b: 0.6, H: 1.8, h: 1.2, W: 883, mu: 0.35, P: 150 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('b', 'Bề rộng đáy b', 0.3, 1.6, 0.05, 'm', 2); truot('H', 'Chiều cao H', 0.6, 2.2, 0.05, 'm', 2); truot('h', 'Độ cao đẩy h (≤ H)', 0.1, 2.2, 0.05, 'm', 2); truot('W', 'Trọng lượng W', 100, 1500, 1, 'N'); truot('mu', 'Hệ số ma sát tĩnh μs', 0.1, 1, 0.01, '', 2); truot('P', 'Lực đẩy P', 0, 800, 1, 'N');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['t', 'Lực làm sắp trượt'], ['l', 'Lực làm sắp lật'], ['d', 'N cách giữa đáy'], ['k', 'Xảy ra trước'], ['s', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-2.2, 2.8, 2.2, -1.1], aria: 'Tủ bị đẩy ngang' }); P = CO.panel(ui);
    function R() {
      var h = Math.min(st.h, st.H), Pt = st.mu * st.W, Pl = st.W * st.b / (2 * h), m = Math.min(Pt, Pl), tt = st.P <= m + 0.5 ? 0 : (Pl < Pt ? 2 : 1);
      return { h: h, Pt: Pt, Pl: Pl, tt: tt, d: tt === 2 ? st.b / 2 : Math.min(st.b / 2, st.P * h / st.W) };
    }
    var TEN = ['Đứng yên', 'Trượt', 'Lật'];
    function ve() {
      var r = R();
      out('t', CO.s(r.Pt, 1) + ' N'); out('l', CO.s(r.Pl, 1) + ' N'); out('d', CO.s(r.d, 3) + ' m');
      out('k', Math.abs(r.Pt - r.Pl) < 0.5 ? 'trượt và lật cùng lúc' : r.Pt < r.Pl ? 'trượt trước' : 'lật trước'); out('s', TEN[r.tt] + (st.h > st.H ? ' (h lấy bằng H)' : ''));
      P('$$P_t = \\mu_sW = ' + CO.n(r.Pt, 1) + ',\\quad P_l = \\frac{Wb}{2h} = ' + CO.n(r.Pl, 1) + '$$' + (r.tt === 0 ? '$$\\delta = \\frac{Ph}{W} = ' + CO.n(r.d, 3) + '\\text{ m}$$' : ''));
      B && B.board.update();
    }
    function q(x, y) { var r = R(), a = r.tt === 2 ? -10 * D : 0, ox = st.b / 2 + (r.tt === 1 ? 0.2 : 0), dx = x - st.b / 2, c = Math.cos(a), s = Math.sin(a); return [ox + dx * c - y * s, dx * s + y * c]; }
    function draw(board, C) {
      CO.draw(board, CO.shape.ground(-1.6, 1.8, 0, 0.08), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { var b = st.b / 2; return [[q(-b, 0), q(b, 0), q(b, st.H), q(-b, st.H), q(-b, 0)]]; }, { color: C.text, fill: C.muted, opacity: 0.25 });
      var sc = 1 / 350;
      CO.force(board, function () { return q(-st.b / 2, R().h); }, function () { return [st.P, 0]; }, C.blue, { scale: sc, into: true, label: 'P', off: 0.12 });
      CO.force(board, function () { return q(0, st.H / 2); }, function () { return [0, -st.W]; }, C.blue, { scale: 0.7 / 1500, label: 'W', off: 0.12 });
      var xn = function () { var r = R(); return r.tt === 2 ? [st.b / 2, 0] : q(r.d, 0); };
      CO.force(board, xn, function () { return [0, st.W]; }, C.orange, { scale: 0.45 / 1500, into: true, label: 'N', off: 0.1 });
      CO.force(board, function () { var p = xn(); return [p[0], -0.14]; }, function () { var r = R(); return [-(r.tt === 1 ? Math.min(st.P, r.Pt) : Math.min(st.P, r.Pl)), 0]; }, C.orange, { scale: sc, label: 'F_{ms}', off: 0.25 });
      CO.text(board, [0, 2.5], function () { return TEN[R().tt]; }, C.green, { fontSize: 17 });
      CO.text(board, function () { return [-1.7, R().h + 0.14]; }, function () { return 'h = ' + CO.s(R().h, 2) + ' m'; }, C.muted);
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
