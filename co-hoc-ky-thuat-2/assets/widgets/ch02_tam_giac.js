/* ch02_tam_giac.js — Giàn tam giác: đổi chiều cao, vị trí đỉnh, tải. kN, m. */
(function () {
  'use strict';
  var L = 6, S = 0.05;
  GeoWidget.register('ch02_tam_giac', function (ui, el) {
    var dau = { h: 2.25, x: 3, P: 24, Q: 0 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 2, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('h', 'Chiều cao h', 0.75, 4, 0.05, 'm'); truot('x', 'Vị trí đỉnh C', 1, 5, 0.1, 'm'); truot('P', 'Tải đứng P', 0, 30, 1, 'kN'); truot('Q', 'Tải ngang Q (sang phải)', 0, 15, 1, 'kN');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var diem = null, out = ui.readout([['AC', 'Thanh AC'], ['BC', 'Thanh BC'], ['AB', 'Thanh AB'], ['R', 'Phản lực đứng'], ['H', 'Phản lực ngang A_x']]);
    B = CH02.board(ui, { bbox: [-2, 6.4, 8, -3.2], aria: 'Giàn tam giác, kéo được đỉnh C' }); P = CO.panel(ui);
    function T() { return { nodes: { A: [0, 0], B: [L, 0], C: [st.x, st.h] }, members: ['AB', 'AC', 'BC'], supports: { A: ['x', 'y'], B: ['y'] }, loads: { C: [st.Q, -st.P] } }; }
    function giai() { return KC.truss(T()); }
    function chu(v) { return Math.abs(v) < 1e-6 ? '0' : CO.s(Math.abs(v), 2) + ' kN ' + (v > 0 ? '(kéo)' : '(nén)'); }
    function ve() {
      var r = giai(), a = Math.atan2(st.h, st.x) * 180 / Math.PI;
      ['AC', 'BC', 'AB'].forEach(function (k) { out(k, chu(r.N[k])); });
      out('R', 'gối A: ' + CO.s(r.R.A[1], 2) + ' kN; gối B: ' + CO.s(r.R.B[1], 2) + ' kN');
      out('H', CO.s(r.R.A[0], 2) + ' kN');
      var l = Math.hypot(st.x, st.h);
      P('<div>Góc của AC với phương ngang: ' + CO.s(a, 1) + '°. Nút A:</div>$$' + CO.n(r.R.A[1], 2) + ' + N_{AC}\\cdot\\frac{' + CO.n(st.h, 2) + '}{' + CO.n(l, 2) + '} = 0 \\Rightarrow N_{AC} = ' + CO.n(r.N.AC, 2) + '\\text{ kN}$$');
      if (diem) diem.setPositionDirectly(JXG.COORDS_BY_USER, [st.x, st.h]);
      B && B.board.update();
    }
    function draw(board, C) {
      CH02.ve(board, C, function () { var t = T(); return { T: t, N: KC.truss(t).N }; }, { nhanThanh: true });
      CO.force(board, function () { return [st.x, st.h]; }, function () { return [0, -st.P]; }, C.blue, { scale: S, into: true, label: function () { return CO.s(st.P, 0) + ' kN'; }, off: 0.3 });
      CO.force(board, function () { return [st.x, st.h]; }, function () { return [st.Q, 0]; }, C.blue, { scale: S * 2, label: function () { return CO.s(st.Q, 0) + ' kN'; }, off: 0.55 });
      [['A', 0, -1.9], ['B', L, 1.9]].forEach(function (d) {
        CO.force(board, function () { return [d[1], -0.8]; }, function () { return [0, giai().R[d[0]][1]]; }, C.orange, { scale: S, into: true, off: 0.3 });
        CO.text(board, [d[1] + (d[2] > 0 ? 0.95 : -0.95), -1.15], function () { return d[0] + '_y = ' + CO.s(giai().R[d[0]][1], 1); }, C.orange);
      });
      var p = diem = board.create('point', [st.x, st.h], { name: '', size: 7, color: C.blue, fillOpacity: 0.3, withLabel: false });
      p.on('drag', function () { st.x = +Math.max(1, Math.min(5, p.X())).toFixed(1); st.h = +Math.max(0.75, Math.min(4, Math.round(p.Y() * 20) / 20)).toFixed(2); p.coords.setCoordinates(JXG.COORDS_BY_USER, [st.x, st.h]); sl.x.set(st.x); sl.h.set(st.h); ve(); });
      board.on('update', function () { if (Math.abs(p.X() - st.x) > 1e-9 || Math.abs(p.Y() - st.h) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, [st.x, st.h]); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
