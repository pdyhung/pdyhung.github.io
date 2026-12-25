/* ch01_hinh_chieu.js — Chiếu lực F lên thanh OB trong không gian: phần song song (xanh lá), phần vuông góc (vàng). Đơn vị kN và m, vẽ 1:1. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, LA = 0x2f9e5f, VANG = 0xc99a1b, XAM = 0x8899aa;
  GeoWidget.register('ch01_hinh_chieu', function (ui, el) {
    var dau = function () { return { F: [4, -2, 5], B: [2, 3, 6] }; }, st = dau(), sl = [];
    [['F', 'Lực: F', 'kN'], ['B', 'Đầu thanh B: ', 'm']].forEach(function (q) {
      [0, 1, 2].forEach(function (i) { sl.push([q[0], i, ui.slider({ label: q[1] + 'xyz'[i], min: -6, max: 6, step: 0.1, value: st[q[0]][i], decimals: 1, unit: q[2], onInput: function (v) { st[q[0]][i] = v; ve(); } })]); });
    });
    function dat(F, B) { st.F = F; if (B) st.B = B; sl.forEach(function (s) { s[2].set(st[s[0]][s[1]]); }); ve(); }
    var row = ui.row();
    ui.button(row, 'Đổi chiều F', function () { dat(CO.mul(-1, st.F)); }, 'btn');
    ui.button(row, 'F vuông góc với thanh', function () { dat([3, -4, 1], [2, 3, 6]); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { var d = dau(); dat(d.F, d.B); }, 'btn secondary');
    var out = ui.readout([['e', 'Vectơ đơn vị của thanh'], ['t', 'Góc giữa F và thanh'], ['p', 'Phần song song'], ['q', 'Phần vuông góc'], ['w', 'Nhận xét']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Hình chiếu của lực lên một thanh trong không gian' }), P = CO.panel(ui);
    function tinh() { var e = CO.unit(st.B), p = CO.dot(st.F, e), v = CO.mul(p, e), F = CO.len(st.F); return { e: e, p: p, v: v, q: Math.sqrt(Math.max(0, F * F - p * p)), F: F, ok: CO.len(st.B) > 0.05 }; }
    var lai = CO.group3(S, function (g) {
      var q = tinh(), O = [0, 0, 0]; CO.axes3(S, 6, g);
      if (q.ok) { CO.rod3(S, O, st.B, XAM, g, 0.05, 0.55); g.add(S.line(CO.p3(CO.mul(-6, q.e)), CO.p3(CO.mul(8, q.e)), { dashed: true, color: XAM })); g.add(S.label('B', CO.p3(CO.add(st.B, [0, 0.45, 0.2])), 0.2)); }
      if (q.ok && q.q > 0.02) CO.arrow3(S, q.v, st.F, VANG, g, { r: 0.02 });
      if (q.ok) CO.arrow3(S, O, q.v, LA, g, { r: 0.044 });
      CO.arrow3(S, O, st.F, XANH, g, { r: 0.032, label: 'F' }); CO.dot3(S, O, 0xe8703a, g, 0.06);
    });
    function ve() {
      var q = tinh(), d = q.ok && q.F > 0.01, c = d ? Math.max(-1, Math.min(1, q.p / q.F)) : 0;
      out('e', q.ok ? '(' + q.e.map(function (x) { return CO.s(x, 3); }).join('; ') + ')' : '— (B trùng O)'); out('t', d ? CO.s(Math.acos(c) * 180 / Math.PI, 1) + '°' : '—');
      out('p', q.ok ? CO.s(q.p, 2) + ' kN' : '—'); out('q', q.ok ? CO.s(q.q, 2) + ' kN' : '—');
      out('w', !d ? '—' : Math.abs(q.p) < 0.005 ? 'F vuông góc với thanh' : q.p > 0 ? 'phần song song hướng từ O tới B' : 'phần song song hướng ngược, từ B về O');
      P(q.ok ? '$$F_\\parallel = \\vec F \\cdot \\vec e = \\frac{' + [0, 1, 2].map(function (i) { return CO.p(st.F[i], 1) + ' \\cdot ' + CO.p(st.B[i], 1); }).join(' + ') + '}{' + CO.n(CO.len(st.B), 2) + '} \\approx ' + CO.n(q.p, 2) + '\\text{ kN}, \\qquad F_\\perp = \\sqrt{' + CO.n(q.F, 2) + '^2 - ' + CO.p(q.p, 2) + '^2} \\approx ' + CO.n(q.q, 2) + '\\text{ kN}$$' : 'Hãy dời $B$ ra khỏi gốc $O$ để thanh có hướng xác định.');
      lai();
    }
    if (S) S.setView(7.5, 0, { reset: true, cell: 1, targetY: 2 });
    ve();
    el.__debug = function () { return st; };
  });
})();
