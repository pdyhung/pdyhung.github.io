/* ch01_bieu_do_n.js — Thanh ngàm trái chịu ba lực dọc trục; kéo mặt cắt để đọc N, biểu đồ N vẽ liền bên dưới. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* Nới khung nhìn cho khớp tỉ lệ khung hình thật (màn hình hẹp có chiều cao tối thiểu 320) để không bị cắt mép */
  function khung(ui, b, o) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(o.maxH || 520, Math.round(w * (o.ratio || 0.72)))), W = b[2] - b[0], H = b[1] - b[3], e;
    if (H / W < h / w) { e = (W * h / w - H) / 2; o.bbox = [b[0], b[1] + e, b[2], b[3] - e]; } else { e = (H * w / h - W) / 2; o.bbox = [b[0] - e, b[1], b[2] + e, b[3]]; }
    return o;
  }
  GeoWidget.register('ch01_bieu_do_n', function (ui, el) {
    var G = 1.5, X = [2, 4, 6], ten = ['B', 'C', 'D'], dau = { F1: 50, F2: -80, F3: 40, x: 3 }, st = Object.assign({}, dau), sl = {}, B, pF = [], pC, kF = 0.018, Y1 = 5.2, Y2 = 2.3, Y3 = -1.7;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('F1', 'Lực tại B', -100, 100, 1, 'kN'); truot('F2', 'Lực tại C', -100, 100, 1, 'kN'); truot('F3', 'Lực tại D', -100, 100, 1, 'kN'); truot('x', 'Vị trí mặt cắt x', 0.1, 5.9, 0.1, 'm', 1);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['N', 'N tại mặt cắt'], ['k', 'Kiểu chịu lực'], ['ab', 'N đoạn AB'], ['bc', 'N đoạn BC'], ['cd', 'N đoạn CD'], ['r', 'Phản lực tại A']]);
    B = GeoWidget.board2d(ui, khung(ui, [-2.9, 7.7, 11.2, -6.6], { ratio: 0.95, maxH: 600, aria: 'Thanh chịu ba lực dọc và biểu đồ lực dọc' })); var bang = CO.panel(ui);
    function F() { return [st.F1, st.F2, st.F3]; }
    function doan(i) { return F().slice(i).reduce(function (a, b) { return a + b; }, 0); }        // N đoạn thứ i
    function N(x) { return F().reduce(function (s, f, i) { return X[i] > x + 1e-9 ? s + f : s; }, 0); }
    function dv(v) { return CO.s(v, 0) + ' kN'; }
    function ngon(i) { return [G * X[i] + kF * F()[i], Y1]; }
    function ve() {
      var v = N(st.x), L = [], R = doan(0);
      F().forEach(function (f, i) { if (X[i] > st.x + 1e-9) L.push(CO.p(f, 0)); });
      out('N', dv(v)); out('k', v > 0 ? 'Kéo' : v < 0 ? 'Nén' : 'Không chịu lực dọc'); out('ab', dv(doan(0))); out('bc', dv(doan(1))); out('cd', dv(doan(2))); out('r', R ? CO.s(Math.abs(R), 0) + ' kN, hướng ' + (R > 0 ? 'sang trái' : 'sang phải') : '0');
      bang('$$N(' + CO.n(st.x, 1) + ') = ' + L.join(' + ') + (L.length > 1 ? ' = ' + CO.n(v, 0) : '') + '\\text{ kN}$$');
      if (B && B.board) { pF.forEach(function (p, i) { p.setPosition(JXG.COORDS_BY_USER, ngon(i)); }); pC && pC.setPosition(JXG.COORDS_BY_USER, [G * st.x, Y1 + 1.35]); B.board.update(); }
    }
    function hs() { return 1.5 / Math.max(40, Math.abs(doan(0)), Math.abs(doan(1)), Math.abs(doan(2))); }
    function draw(board, C) {
      var khoi = function (a, b, y) { return [[[a, y + 0.32], [b, y + 0.32], [b, y - 0.32], [a, y - 0.32], [a, y + 0.32]]]; };
      CO.draw(board, CO.shape.fixed([0, Y1], 1), { color: C.muted });
      CO.draw(board, khoi(0, 6 * G, Y1), { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, function () { return khoi(G * st.x, 6 * G, Y2); }, { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, function () { return [[[G * st.x, Y1 + 1.2], [G * st.x, Y1 - 0.8]], [[G * st.x, Y3 + 1.9], [G * st.x, Y3 - 1.9]]]; }, { color: C.red, dash: 2 });
      CO.text(board, [0.3, Y1 - 0.7], 'A', C.text);
      X.forEach(function (x0, i) {
        var x = G * x0;
        CO.text(board, [x, Y1 - 0.7], ten[i], C.text);
        CO.force(board, [x, Y1], function () { return [F()[i], 0]; }, C.blue, { scale: kF });
        CO.text(board, function () { return [x + kF * F()[i] / 2, Y1 + 0.68]; }, function () { return F()[i] ? CO.s(Math.abs(F()[i]), 0) + ' kN' : '0'; }, C.blue, { fontSize: 13 });
        CO.force(board, [x, Y2], function () { return X[i] > st.x + 1e-9 ? [F()[i], 0] : [0, 0]; }, C.blue, { scale: kF });
      });
      /* N đặt lên phần phải: N > 0 hướng ra khỏi mặt cắt, tức là sang trái */
      CO.force(board, function () { var v = N(st.x); return [G * st.x - (v < 0 ? 1.1 : 0), Y2]; }, function () { var v = N(st.x); return [v > 0 ? -1.1 : v < 0 ? 1.1 : 0, 0]; }, C.green, {});
      CO.text(board, function () { return [G * st.x - 1.2, Y2 + 0.68]; }, function () { return 'N = ' + CO.s(N(st.x), 0) + ' kN'; }, C.green, { cssStyle: 'font-weight:600' });
      CO.text(board, [-2.6, Y2 - 1.1], 'phần bên phải mặt cắt', C.muted, { anchorX: 'left', fontSize: 13 });
      /* biểu đồ */
      CO.draw(board, [[[0, Y3], [6 * G, Y3]]], { color: C.text, width: 1.6 });
      [0, 1, 2].forEach(function (i) {
        CO.draw(board, function () { var a = i * 2 * G, b = a + 2 * G, v = doan(i) * hs(); return Math.abs(v) < 1e-9 ? [] : [[[a, Y3], [a, Y3 + v], [b, Y3 + v], [b, Y3], [a, Y3]]]; }, { color: C.green, fill: C.green, opacity: 0.16 });
        CO.text(board, function () { var v = doan(i); return [G * (2 * i + 0.5), Y3 + v * hs() + (v >= 0 ? 0.35 : -0.35)]; }, function () { var v = doan(i); return (v > 0 ? '+' : '') + CO.s(v, 0); }, C.green, { cssStyle: 'font-weight:600' });
      });
      CO.text(board, [-0.2, Y3], 'N (kN)', C.text, { anchorX: 'right', fontSize: 13 });
      board.create('point', [function () { return G * st.x; }, function () { return Y3 + N(st.x) * hs(); }], { name: '', size: 4, fixed: true, fillColor: C.red, strokeColor: C.red, withLabel: false });
      pF = X.map(function (x, i) {
        var p = board.create('point', ngon(i), { name: '', size: 5, fillColor: C.blue, strokeColor: C.blue, withLabel: false });
        p.on('drag', function () { var k = 'F' + (i + 1); st[k] = Math.round(kep((p.X() - G * x) / kF, -100, 100)); sl[k].set(st[k]); ve(); }); return p;
      });
      pC = board.create('point', [G * st.x, Y1 + 1.35], { name: '', size: 6, fillColor: C.red, strokeColor: C.red, withLabel: false });
      pC.on('drag', function () { st.x = Math.round(kep(pC.X() / G, 0.1, 5.9) * 10) / 10; sl.x.set(st.x); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
