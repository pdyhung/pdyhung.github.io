
/* ch07_dam.js — Dầm 6 m: gối cố định A ở x = 0, gối di động B dời được; tải P, tải đều q, ngẫu lực M. kN, m. */
(function () {
  'use strict';
  var L = 6, S = 0.11;                                              // S: đơn vị hình cho 1 kN
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch07_dam', function (ui, el) {
    var dau = { P: 12, x: 2, q: 0, M: 0, b: 6 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('P', 'Tải tập trung P', 0, 20, 0.5, 'kN'); truot('x', 'Vị trí của P', 0, 6, 0.1, 'm'); truot('q', 'Tải đều q trên cả dầm', 0, 5, 0.1, 'kN/m');
    truot('M', 'Ngẫu lực M (dương: ngược kim)', -18, 18, 1, 'kN·m'); truot('b', 'Vị trí gối B', 3, 6, 0.1, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['A', 'Phản lực A_y'], ['B', 'Phản lực B_y'], ['S', 'Tổng tải đứng'], ['n', 'Nhận xét']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.6, 3.4, 7.6, -3.6], aria: 'Dầm hai gối, kéo được tải và gối B' }); P = CO.panel(ui);
    function R() { return CO.beam({ a: 0, b: st.b, P: [{ x: st.x, F: [0, -st.P] }], q: [{ x1: 0, x2: L, w1: st.q, w2: st.q }], M: [st.M] }); }
    function ve() {
      var r = R(), tong = st.P + st.q * L;
      out('A', CO.s(r.Ay, 2) + ' kN ' + (r.Ay < -1e-6 ? '(kéo xuống)' : '(đỡ lên)')); out('B', CO.s(r.By, 2) + ' kN ' + (r.By < -1e-6 ? '(kéo xuống)' : '(đỡ lên)'));
      out('S', CO.s(tong, 2) + ' kN'); out('n', r.Ay < -1e-6 ? 'Gối A phải được neo!' : r.By < -1e-6 ? 'Gối B phải được neo!' : 'Cả hai gối chỉ đỡ.');
      var vP = st.P * st.x, vq = st.q * L * L / 2;
      P('$$\\sum M_A = 0:$$$$' + CO.n(st.b, 1) + '\\,B_y - ' + CO.n(vP, 1) + ' - ' + CO.n(vq, 1) + ' + ' + CO.p(st.M, 0) + ' = 0$$' +
        '$$B_y = ' + CO.n(r.By, 2) + ',\\quad A_y = ' + CO.n(tong, 1) + ' - ' + CO.p(r.By, 2) + ' = ' + CO.n(r.Ay, 2) + '\\text{ kN}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.bar([0, 0], [L, 0], 0.18), { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, CO.shape.pin([0, -0.09], 0.5), { color: C.muted });
      CO.draw(board, function () { return CO.shape.roller([st.b, -0.09], 0.5); }, { color: C.muted });
      CO.draw(board, function () { return st.q > 0 ? CO.shape.dist(0, L, 0.1, [st.q, st.q], 0.15, 12) : []; }, { color: C.blue, width: 1.5 });
      CO.text(board, function () { return [5.2, 0.1 + 0.15 * st.q + 0.3]; }, function () { return st.q > 0 ? 'q = ' + CO.s(st.q, 1) + ' kN/m' : ''; }, C.blue);
      CO.couple(board, [3, 0], 0.5, function () { return st.M; }, C.purple);
      CO.text(board, [3, -0.85], function () { return st.M ? 'M = ' + CO.s(Math.abs(st.M), 0) + ' kN·m' : ''; }, C.purple);
      var dinh = function () { return 0.1 + 0.15 * st.q; };
      CO.force(board, function () { return [st.x, dinh()]; }, function () { return [0, -st.P]; }, C.blue, { scale: S * 0.8, into: true, label: function () { return CO.s(st.P, 1) + ' kN'; }, off: 0.3 });
      [['Ay', function () { return 0; }, 'A'], ['By', function () { return st.b; }, 'B']].forEach(function (d) {
        var x = d[1], v = function () { return R()[d[0]]; };
        var lab = function () { return d[2] + '_y = ' + CO.s(v(), 1); };
        CO.force(board, function () { return [x(), -0.6]; }, function () { return [0, Math.max(0, v())]; }, C.orange, { scale: S, into: true, label: lab, off: 0.3 });
        CO.force(board, function () { return [x(), -0.6]; }, function () { return [0, Math.min(0, v())]; }, C.orange, { scale: S, label: lab, off: 0.3 });
        CO.text(board, function () { return [x() + (d[2] === 'A' ? -0.45 : 0.45), 0.02]; }, d[2], C.text);
      });
      var p = board.create('point', [st.x, 0], { name: '', size: 7, color: C.blue, fillOpacity: 0.4, withLabel: false });
      var b = board.create('point', [st.b, -0.32], { name: '', size: 7, color: C.orange, fillOpacity: 0.4, withLabel: false });
      p.on('drag', function () { st.x = +kep(p.X(), 0, L).toFixed(1); p.setPosition(JXG.COORDS_BY_USER, [st.x, 0]); sl.x.set(st.x); ve(); });
      b.on('drag', function () { st.b = +kep(b.X(), 3, L).toFixed(1); b.setPosition(JXG.COORDS_BY_USER, [st.b, -0.32]); sl.b.set(st.b); ve(); });
      var h = board.create('point', [0, 0], { visible: false, withLabel: false });
      board.on('update', function () { if (Math.abs(p.X() - st.x) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, [st.x, 0]); if (Math.abs(b.X() - st.b) > 1e-9) b.coords.setCoordinates(JXG.COORDS_BY_USER, [st.b, -0.32]); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
