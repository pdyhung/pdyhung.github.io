/* ch04_song_song.js — Bản sàn 4 m (x) × 6 m (y) chịu bốn tải thẳng đứng ở góc; dương = ấn xuống, âm = kéo lên. 1,0 đơn vị hình cho 110 kN. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, LA = 0x2f9e5f, XAM = 0x8899aa, VI = [[0, 0], [4, 0], [4, 6], [0, 6]], k = 1 / 110;
  GeoWidget.register('ch04_song_song', function (ui, el) {
    var dau = [200, 300, 250, 150], st = { P: dau.slice() }, sl = [];
    VI.forEach(function (v, i) { sl.push(ui.slider({ label: 'F' + '₁₂₃₄'[i] + ' tại (' + v[0] + '; ' + v[1] + ')', min: -200, max: 400, step: 10, value: st.P[i], decimals: 0, unit: 'kN', onInput: function (x) { st.P[i] = x; ve(); } })); });
    var row = ui.row();
    ui.button(row, 'Bốn tải bằng nhau', function () { dat([200, 200, 200, 200]); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    function dat(a) { st.P = a.slice(); sl.forEach(function (s, i) { s.set(st.P[i]); }); ve(); }
    var out = ui.readout([['F', 'Tổng lực (xuống +)'], ['x', 'x̄'], ['y', 'ȳ'], ['k', 'Kết luận']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Bản sàn chịu bốn tải thẳng đứng', cam: [6, 4.2, 4.6] }), P = CO.panel(ui);
    function tam() { var R = 0, x = 0, y = 0; VI.forEach(function (v, i) { R += st.P[i]; x += st.P[i] * v[0]; y += st.P[i] * v[1]; }); return { R: R, Sx: x, Sy: y, co: Math.abs(R) > 0.5, x: x / R, y: y / R }; }
    var lai = CO.group3(S, function (g) {
      CO.plate3(S, VI.map(function (v) { return [v[0], v[1], 0]; }), XAM, g, 0.22); CO.axes3(S, 7.4, g);
      VI.forEach(function (v, i) {
        var h = st.P[i] * k; if (Math.abs(h) < 0.05) return;
        var a = [v[0], v[1], Math.abs(h)], b = [v[0], v[1], 0];
        CO.arrow3(S, h > 0 ? a : b, h > 0 ? b : a, XANH, g, { r: 0.04 }); g.add(S.label('F' + '₁₂₃₄'[i], CO.p3([v[0], v[1], Math.abs(h) + 0.4]), 0.3));
      });
      var t = tam(); if (!t.co) return;
      if (Math.abs(t.x) > 12 || Math.abs(t.y) > 14) return;
      var H = 4.2, a = [t.x, t.y, H], b = [t.x, t.y, 0];
      CO.arrow3(S, t.R > 0 ? a : b, t.R > 0 ? b : a, LA, g, { r: 0.07 }); g.add(S.label('hợp lực', CO.p3([t.x, t.y, H + 0.5]), 0.34)); CO.dot3(S, b, LA, g, 0.09);
      g.add(S.line(CO.p3([t.x, 0, 0]), CO.p3(b), { dashed: true, color: LA })); g.add(S.line(CO.p3([0, t.y, 0]), CO.p3(b), { dashed: true, color: LA }));
    });
    function ve() {
      var t = tam();
      out('F', CO.s(t.R, 0) + ' kN'); out('x', t.co ? CO.s(t.x, 2) + ' m' : '—'); out('y', t.co ? CO.s(t.y, 2) + ' m' : '—');
      out('k', !t.co ? (Math.abs(t.Sx) + Math.abs(t.Sy) > 0.5 ? 'ngẫu lực' : 'cân bằng') : (t.x < 0 || t.x > 4 || t.y < 0 || t.y > 6 ? 'tâm ngoài sàn' : 'tâm trong sàn'));
      var tu = function (j) { return VI.map(function (v, i) { return CO.p(st.P[i], 0) + '\\cdot ' + v[j]; }).join(' + '); };
      P(t.co ? '$$\\bar x = \\frac{' + tu(0) + '}{' + CO.n(t.R, 0) + '} = ' + CO.n(t.x) + '$$$$\\bar y = \\frac{' + tu(1) + '}{' + CO.n(t.R, 0) + '} = ' + CO.n(t.y) + '$$' : 'Tổng lực bằng $0$: không có tâm hệ lực.');
      lai();
    }
    if (S) S.setView(5.6, 0, { reset: true, cell: 1, targetY: 1.4 });
    ve();
    el.__debug = function () { return st; };
  });
})();
