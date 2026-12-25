/* ch04_mat_cat.js — Cắt dầm gối đơn 6 m tại x: hai phần và nội lực N, V, M trên mỗi phần. */
(function () {
  'use strict';
  var L = 6, K = 10 / 6, D = Math.PI / 180;
  GeoWidget.register('ch04_mat_cat', function (ui, el) {
    var dau = { P: 18, a: 2, th: 90, q: 0, x: 4 }, st = Object.assign({}, dau), sl = {}, B, pan;
    function s(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: k === 'th' ? 0 : 2, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    s('x', 'Vị trí mặt cắt x', 0.1, 5.9, 0.05, 'm'); s('P', 'Lực P', 0, 24, 0.5, 'kN'); s('a', 'P cách A', 0.5, 5.5, 0.1, 'm'); s('th', 'Góc của P với phương ngang', 45, 135, 1, '°'); s('q', 'Tải đều q cả dầm', 0, 6, 0.5, 'kN/m');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['R', 'Phản lực A_x; A_y; B_y'], ['N', 'Lực dọc N'], ['V', 'Lực cắt V'], ['M', 'Mômen uốn M']]);
    function tinh() {
      var Py = st.P * Math.sin(st.th * D), Fx = -st.P * Math.cos(st.th * D); if (Math.abs(Fx) < 1e-9) Fx = 0;
      var b = KC.beam({ L: L, A: 0, B: L, P: [[st.a, Py]], q: [[0, L, st.q, st.q]] });
      var Ax = -Fx || 0, N = -(Ax + (st.x > st.a ? Fx : 0)) || 0;
      return { Py: Py, Fx: Fx, Ax: Ax, Ay: b.R[0].F, By: b.R[1].F, N: N, V: b.V(st.x), M: b.M(st.x) };
    }
    var r = tinh();
    var so = function (v) { return CO.s(Math.abs(v) < 5e-3 ? 0 : v, 2); };
    function ve() {
      r = tinh();
      out('R', so(r.Ax) + '; ' + so(r.Ay) + '; ' + so(r.By) + ' kN'); out('N', so(r.N) + ' kN' + (r.N > 1e-6 ? ' (kéo)' : r.N < -1e-6 ? ' (nén)' : '')); out('V', so(r.V) + ' kN'); out('M', so(r.M) + ' kN·m' + (r.M > 1e-6 ? ' (căng thớ dưới)' : r.M < -1e-6 ? ' (căng thớ trên)' : ''));
      pan('$$\\sum F_y = 0:\\; V = ' + CO.n(r.Ay, 2) + (st.q ? ' - ' + CO.n(st.q, 1) + '\\cdot ' + CO.n(st.x, 2) : '') + (st.x > st.a ? ' - ' + CO.n(r.Py, 2) : '') + ' = ' + CO.n(r.V, 2) + '$$$$M = ' + CO.n(r.Ay, 2) + '\\cdot ' + CO.n(st.x, 2) + (st.q ? ' - \\tfrac12\\cdot ' + CO.n(st.q, 1) + '\\cdot ' + CO.n(st.x, 2) + '^2' : '') + (st.x > st.a ? ' - ' + CO.n(r.Py, 2) + '\\cdot ' + CO.n(st.x - st.a, 2) : '') + ' = ' + CO.n(r.M, 2) + '$$');
      B && B.board.update();
    }
    B = GeoWidget.board2d(ui, { bbox: [-2.2, 3.4, 12.2, -13], ratio: 1.14, maxH: 680, aria: 'Dầm và hai phần sau khi cắt' });
    pan = CO.panel(ui);
    var X = function (x) { return x * K; };
    function draw(board, C) {
      var Y1 = -4.1, Y2 = -9;
      var luc = function (at, F, col, lab, o) { CO.force(board, at, F, col, Object.assign({ scale: 1, label: lab, off: 0.42 }, o)); };
      CH04.beam(board, C, function () { return { L: L, A: 0, B: L, q: [[0, L, st.q, st.q]] }; }, X, 0, { khongP: true });
      /* phần trái và phải */
      CO.draw(board, function () { return CO.shape.bar([0, Y1], [X(st.x), Y1], 0.18); }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, function () { return CO.shape.bar([X(st.x), Y2], [10, Y2], 0.18); }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, function () { var L1 = []; if (st.q > 0) { L1 = CO.shape.dist(0, X(st.x), Y1 + 0.09, [1, 1], 0.55, Math.max(1, Math.round(st.x * 2))).concat(CO.shape.dist(X(st.x), 10, Y2 + 0.09, [1, 1], 0.55, Math.max(1, Math.round((L - st.x) * 2)))); } return L1; }, { color: C.blue, width: 1.2 });
      var u = function () { return [r.Fx / (st.P || 1), -r.Py / (st.P || 1)]; };
      [0, Y1, Y2].forEach(function (y, i) {
        var co = function () { return i === 0 || (i === 1 ? st.a < st.x : st.a >= st.x); };
        luc(function () { return [X(st.a), y + 0.09 + (st.q > 0 ? (i ? 0.55 : 0.75) : 0)]; }, function () { return co() ? CO.mul(1.25, u()) : [0, 0]; }, C.blue, function () { return co() && st.P ? CO.s(st.P, 1) + ' kN' : ''; }, { into: true });
      });
      var cap = function (v, l) { return function () { return Math.abs(v()) < 5e-3 ? '' : l + ' = ' + so(v()); }; };
      var dau = function (v) { return v > 5e-3 ? 1 : v < -5e-3 ? -1 : 0; };
      /* phản lực */
      luc([0, Y1 - 0.1], function () { return [0, 0.95 * dau(r.Ay)]; }, C.orange, cap(function () { return r.Ay; }, 'A_y'), { into: true });
      luc([0, Y1], function () { return [0.9 * dau(r.Ax), 0]; }, C.orange, '', { into: true });
      luc([10, Y2 - 0.1], function () { return [0, 0.95 * dau(r.By)]; }, C.orange, cap(function () { return r.By; }, 'B_y'), { into: true });
      /* nội lực trên mặt cắt: vẽ theo chiều thật */
      var xl = function () { return X(st.x) + 0.14; }, xr = function () { return X(st.x) - 0.14; };
      luc(function () { return [xl(), Y1]; }, function () { return [0, -1.1 * dau(r.V)]; }, C.green, '');
      CO.text(board, function () { return [xl() + 0.15, Y1 - 1.45 * (dau(r.V) || 1)]; }, function () { return 'V = ' + so(r.V); }, C.green);
      luc(function () { return [xr(), Y2]; }, function () { return [0, 1.1 * dau(r.V)]; }, C.green, '');
      CO.text(board, function () { return [xr() - 0.15, Y2 + 1.45 * (dau(r.V) || 1)]; }, function () { return 'V = ' + so(r.V); }, C.green);
      luc(function () { return [X(st.x), Y1]; }, function () { return [1.5 * dau(r.N), 0]; }, C.green, cap(function () { return r.N; }, 'N'), { off: 0.5 });
      luc(function () { return [X(st.x), Y2]; }, function () { return [-1.5 * dau(r.N), 0]; }, C.green, '');
      CO.draw(board, function () { return dau(r.M) ? CO.shape.moment([X(st.x), Y1], 0.75, dau(r.M), -68, 68) : []; }, { color: C.purple, width: 3 });
      CO.draw(board, function () { return dau(r.M) ? CO.shape.moment([X(st.x), Y2], 0.75, -dau(r.M), 112, 248) : []; }, { color: C.purple, width: 3 });
      CO.text(board, function () { return [X(st.x) + 1.6, Y1 + (r.V >= -5e-3 ? 0.95 : -0.95)]; }, function () { return 'M = ' + so(r.M); }, C.purple);
      CO.text(board, function () { return [X(st.x) - 1.6, Y2 + (r.V >= -5e-3 ? -0.95 : 0.95)]; }, function () { return 'M = ' + so(r.M); }, C.purple);
      CO.text(board, [-1.3, Y1 + 1.3], 'Phần trái', C.muted, { anchorX: 'left' });
      CO.text(board, [-1.3, Y2 + 1.3], 'Phần phải', C.muted, { anchorX: 'left' });
      /* mặt cắt */
      CO.draw(board, function () { return [[[X(st.x), 1.2], [X(st.x), -0.9]]]; }, { color: C.red, width: 2, dash: 3 });
      var p = board.create('point', [X(st.x), -0.9], { name: '', size: 7, color: C.red, fillOpacity: 0.5, withLabel: false });
      p.on('drag', function () { st.x = +CH04.clamp(p.X() / K, 0.1, 5.9).toFixed(2); p.setPosition(JXG.COORDS_BY_USER, [X(st.x), -0.9]); sl.x.set(st.x); ve(); });
      board.on('update', function () { if (Math.abs(p.X() - X(st.x)) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, [X(st.x), -0.9]); });
    }
    B && B.build(draw); ve();
    el.__debug = function () { return Object.assign({}, st, r); };
  });
})();
