/* ch02_tach_nut.js — Tách nút trên giàn 7 thanh. kN, m. */
(function () {
  'use strict';
  var XY = { A: [0, 0], B: [4, 0], C: [8, 0], D: [2, 1.5], E: [6, 1.5] };
  GeoWidget.register('ch02_tach_nut', function (ui, el) {
    var dau = { nut: 'A', PB: 24, PD: 12 }, st = Object.assign({}, dau), sl = {}, B, P, sel;
    function T() { return { nodes: XY, members: ['AB', 'BC', 'AD', 'BD', 'BE', 'CE', 'DE'], supports: { A: ['x', 'y'], C: ['y'] }, loads: { B: [0, -st.PB], D: [0, -st.PD] } }; }
    var kq = function () { return KC.truss(T()); };
    sel = ui.select({ label: 'Nút đang xét', value: st.nut, options: [['A', 'Nút A'], ['B', 'Nút B'], ['C', 'Nút C'], ['D', 'Nút D'], ['E', 'Nút E']], onChange: function (v) { st.nut = v; ve(); } });
    [['PB', 'Tải tại B'], ['PD', 'Tải tại D']].forEach(function (d) { sl[d[0]] = ui.slider({ label: d[1], min: -20, max: 40, step: 1, value: st[d[0]], decimals: 0, unit: 'kN', onInput: function (v) { st[d[0]] = v; ve(); } }); });
    var chips = ui.row('Đi lần lượt');
    ['A', 'C', 'D', 'E', 'B'].forEach(function (k) { ui.button(chips, k, function () { st.nut = k; if (sel && sel.set) sel.set(k); else { var s = ui.side.querySelector('select'); if (s) s.value = k; } ve(); }, 'chip'); });
    var out = ui.readout([['R', 'Phản lực'], ['T', 'Thanh tại nút'], ['K', 'Kết quả toàn giàn']]);
    B = CH02.board(ui, { bbox: [-1.8, 3.4, 9.8, -2.9], aria: 'Giàn 7 thanh, chọn nút để xem lực' }); P = CO.panel(ui);
    function noi(k) { return T().members.filter(function (m) { return m.indexOf(k) >= 0; }); }
    function khac(m, k) { return m[0] === k ? m[1] : m[0]; }
    function so(c) { return CO.n(Math.abs(c), 2); }
    function ve() {
      var r = kq(), k = st.nut, ms = noi(k), t = T();
      out('R', 'gối A: ' + CO.s(r.R.A[1], 2) + ' kN; gối C: ' + CO.s(r.R.C[1], 2) + ' kN');
      out('T', ms.map(function (m) { var v = r.N[m]; return m + ': ' + (Math.abs(v) < 1e-6 ? '0' : CO.s(Math.abs(v), 2) + (v > 0 ? ' kéo' : ' nén')); }).join('; '));
      out('K', Object.keys(r.N).map(function (m) { return m + ' = ' + CO.s(r.N[m], 1); }).join(', '));
      var eq = [0, 1].map(function (i) {
        var s = '';
        ms.forEach(function (m) { var u = CO.unit(CO.sub(XY[khac(m, k)], XY[k]))[i]; if (Math.abs(u) < 1e-9) return; s += (s ? (u < 0 ? ' - ' : ' + ') : (u < 0 ? '-' : '')) + (Math.abs(Math.abs(u) - 1) < 1e-9 ? '' : so(u) + '\\,') + 'N_{' + m + '}'; });
        var ext = ((t.loads[k] || [0, 0])[i]) + ((r.R[k] || [0, 0])[i]);
        if (Math.abs(ext) > 1e-9) s += (s ? (ext < 0 ? ' - ' : ' + ') : (ext < 0 ? '-' : '')) + so(ext);
        return '\\sum F_' + 'xy'[i] + ':\\ ' + (s || '0') + ' = 0';
      });
      P('<div>Nút ' + k + ' (giả thiết mọi thanh kéo):</div>$$' + eq[0] + '$$$$' + eq[1] + '$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CH02.ve(board, C, function () { var t = T(), r = KC.truss(t); return { T: t, N: r.N, mo: t.members.filter(function (m) { return m.indexOf(st.nut) < 0; }) }; }, {});
      CO.draw(board, function () { return CO.shape.circle(XY[st.nut], 0.3); }, { color: '#e0b020', width: 3 });
      [0, 1, 2].forEach(function (i) {
        var info = function () { var m = noi(st.nut)[i]; if (!m) return null; var v = kq().N[m], u = CO.unit(CO.sub(XY[khac(m, st.nut)], XY[st.nut])); return { m: m, v: v, u: u }; };
        ['green', 'red'].forEach(function (col) {
          var hop = function (d) { return d && Math.abs(d.v) > 1e-6 && (d.v > 0) === (col === 'green'); };
          CO.force(board, function () { var d = info(), p = XY[st.nut]; if (!hop(d)) return p; return d.v > 0 ? p : CO.add(p, CO.mul(1.1, d.u)); },
            function () { var d = info(); if (!hop(d)) return [0, 0]; return CO.mul(d.v > 0 ? 1.1 : -1.1, d.u); }, C[col], { scale: 1, width: 5 });
        });
        CO.text(board, function () { var d = info(); if (!d) return [0, -9]; var n = [-d.u[1], d.u[0]]; if (n[1] < 0 || (n[1] === 0 && n[0] < 0)) n = CO.mul(-1, n); return CO.add(XY[st.nut], CO.mul(1.3, d.u), CO.mul(0.34, n)); },
          function () { var d = info(); return d ? CO.s(Math.abs(d.v), 1) : ''; }, C.text, { fontSize: 14, cssStyle: 'font-weight:700' });
      });
      /* tải và phản lực */
      [['B', 'PB'], ['D', 'PD']].forEach(function (d) {
        var p = XY[d[0]];
        CO.force(board, [p[0], p[1]], function () { return [0, -st[d[1]]]; }, C.blue, { scale: 0.035, into: d[0] === 'D', label: function () { return CO.s(Math.abs(st[d[1]]), 0) + ' kN'; }, off: 0.3 });
      });
      ['A', 'C'].forEach(function (k) {
        CO.force(board, [XY[k][0], -0.6], function () { return [0, kq().R[k][1]]; }, C.orange, { scale: 0.035, into: true, off: 0.3 });
        CO.text(board, [XY[k][0] + (k === 'A' ? -0.9 : 0.9), -1.2], function () { return k + '_y = ' + CO.s(kq().R[k][1], 1); }, C.orange);
      });
      var hits = Object.keys(XY).map(function (k) { var p = board.create('point', XY[k], { name: '', size: 9, strokeOpacity: 0, fillOpacity: 0, fixed: true, withLabel: false, highlight: false }); p.on('down', function () { st.nut = k; var s = ui.side.querySelector('select'); if (s) s.value = k; ve(); }); return p; });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
