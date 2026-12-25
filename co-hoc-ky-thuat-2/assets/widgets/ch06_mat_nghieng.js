/* ch06_mat_nghieng.js — Vật trên mặt nghiêng, lực kéo P hợp với mặt dốc góc α; nón ma sát. */
(function () {
  'use strict';
  var D = Math.PI / 180, kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch06_mat_nghieng', function (ui, el) {
    var dau = { th: 15, mu: 0.4, W: 800, P: 479, al: 21.8 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('th', 'Góc dốc θ', 0, 45, 0.5, '°', 1); truot('mu', 'Hệ số ma sát tĩnh μs', 0, 1, 0.01, '', 2); truot('W', 'Trọng lượng W', 100, 1000, 10, 'N'); truot('P', 'Lực kéo P', 0, 1000, 1, 'N'); truot('al', 'Góc α giữa P và mặt dốc', -30, 60, 0.1, '°', 1);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['ph', 'Góc ma sát φs'], ['N', 'Phản lực N'], ['F', 'Ma sát cần có'], ['min', 'P nhỏ nhất để không tụt'], ['max', 'P làm vật sắp đi lên'], ['s', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-2, 7.6, 9, -2.4], aria: 'Vật trên mặt nghiêng' }); P = CO.panel(ui);
    function R() {
      var th = st.th, al = st.al, N = st.W * Math.cos(th * D) - st.P * Math.sin(al * D), F = st.W * Math.sin(th * D) - st.P * Math.cos(al * D), tt;
      if (N <= 0) tt = 3; else if (Math.abs(F) <= st.mu * N + 0.5) tt = 0; else tt = F > 0 ? 1 : 2;
      var s = Math.sin(th * D), c = Math.cos(th * D), d1 = Math.cos(al * D) - st.mu * Math.sin(al * D), d2 = Math.cos(al * D) + st.mu * Math.sin(al * D);
      var lo = d1 > 0 ? Math.max(0, st.W * (s - st.mu * c) / d1) : 0, hi = d2 > 0 ? st.W * (s + st.mu * c) / d2 : Infinity;
      return { N: N, F: F, tt: tt, lo: lo, hi: hi, ph: Math.atan(st.mu) / D };
    }
    var TEN = ['Đứng yên', 'Trượt xuống', 'Trượt lên', 'Vật bị nhấc khỏi mặt dốc'];
    function ve() {
      var r = R();
      out('ph', CO.s(r.ph, 1) + '°'); out('N', CO.s(Math.max(0, r.N), 1) + ' N');
      out('F', r.N > 0 ? CO.s(Math.abs(r.F), 1) + ' N, ' + (r.F >= 0 ? 'hướng lên dốc' : 'hướng xuống dốc') : 'không tiếp xúc');
      out('min', CO.s(r.lo, 1) + ' N'); out('max', isFinite(r.hi) ? CO.s(r.hi, 1) + ' N' : '—'); out('s', TEN[r.tt]);
      P(r.N > 0 ? '$$N = W\\cos\\theta - P\\sin\\alpha = ' + CO.n(r.N, 1) + '\\text{ N}$$$$|W\\sin\\theta - P\\cos\\alpha| = ' + CO.n(Math.abs(r.F), 1) + (r.tt === 0 ? ' \\le ' : ' > ') + '\\mu_sN = ' + CO.n(st.mu * r.N, 1) + '$$' : '$$N \\le 0$$');
      B && B.board.update();
    }
    function u() { return [Math.cos(st.th * D), Math.sin(st.th * D)]; }
    function nv() { return [-Math.sin(st.th * D), Math.cos(st.th * D)]; }
    function at(s, m) { var a = u(), b = nv(); return [s * a[0] + m * b[0], s * a[1] + m * b[1]]; }
    function draw(board, C) {
      CO.draw(board, function () { var t = at(7.5, 0); return [[[0, 0], [t[0], 0], t, [0, 0]]]; }, { color: C.muted, fill: C.muted, opacity: 0.1 });
      CO.draw(board, function () { return CO.shape.arc([0, 0], 1.3, 0, st.th); }, { color: C.muted });
      CO.text(board, function () { return [1.75 * Math.cos(st.th * D / 2), 1.75 * Math.sin(st.th * D / 2)]; }, function () { return st.th > 4 ? 'θ' : ''; }, C.muted);
      CO.draw(board, function () { return [[at(3.1, 0), at(4.9, 0), at(4.9, 1.2), at(3.1, 1.2), at(3.1, 0)]]; }, { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, function () {
        var o = at(4, 0), ph = R().ph, a = 90 + st.th, L = 3, e = function (d) { return [o[0] + L * Math.cos(d * D), o[1] + L * Math.sin(d * D)]; };
        return [[e(a - ph), o, e(a + ph)]];
      }, { color: C.purple, width: 1.5, dash: 2 });
      var sc = 2.2 / 1000;
      CO.force(board, function () { return at(4, 0.6); }, function () { return [0, -st.W]; }, C.blue, { scale: sc, label: 'W' });
      CO.force(board, function () { return at(4.9, 0.6); }, function () { return CO.polar(st.P, st.th + st.al); }, C.blue, { scale: sc * 1.3, label: 'P' });
      CO.force(board, function () { return at(4.15, 0); }, function () { return CO.mul(Math.max(0, R().N), nv()); }, C.orange, { scale: sc, into: true, label: 'N', off: 0.3 });
      CO.force(board, function () { return at(3.85, -0.3); }, function () { var r = R(); if (r.N <= 0) return [0, 0]; var F = kep(r.F, -st.mu * r.N, st.mu * r.N); return CO.mul(F, u()); }, C.orange, { scale: sc * 1.3, label: 'F_{ms}', off: 0.55 });
      CO.text(board, [1.2, 6.6], function () { return TEN[R().tt]; }, C.green, { fontSize: 17 });
      CO.text(board, function () { var o = at(4, 0); return [o[0] - 0.3, o[1] + 3.3]; }, 'nón ma sát', C.purple, { fontSize: 13 });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
