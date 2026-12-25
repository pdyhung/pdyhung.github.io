/* ch01_day_neo.js — Cột cao h, dây neo AB (và AC): ba bước r → e → T. Đơn vị m, kN. Mũi tên: 0,55 m hình cho 1 kN. Khuôn widget 3D cho các chương sau. */
(function () {
  'use strict';
  var KL = 0.55, XANH = 0x3b82f6, LA = 0x2f9e5f, XAM = 0x8899aa, bo = function (v) { return '(' + v.map(function (x) { return CO.s(x, 2); }).join('; ') + ')'; };
  GeoWidget.register('ch01_day_neo', function (ui, el) {
    var dau = { h: 12, bx: 4, by: 6, T: 7, hai: false, cx: -6, cy: 4, T2: 10.5 }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, dv, buoc) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc || 0.1, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('h', 'Chiều cao cột h', 2, 15, 'm'); truot('bx', 'Neo B: x', -8, 8, 'm'); truot('by', 'Neo B: y', -8, 8, 'm'); truot('T', 'Lực căng dây AB', 0, 15, 'kN');
    var cb = ui.checkbox('Thêm dây thứ hai AC', false, function (b) { st.hai = b; ve(); });
    truot('cx', 'Neo C: x', -8, 8, 'm'); truot('cy', 'Neo C: y', -8, 8, 'm'); truot('T2', 'Lực căng dây AC', 0, 15, 'kN');
    ui.button(ui.row(), '↺ Đặt lại', function () { Object.assign(st, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); cb.checked = false; ve(); }, 'btn secondary');
    var out = ui.readout([['r', 'Vectơ AB (m)'], ['L', 'Độ dài AB'], ['e', 'Vectơ đơn vị'], ['T', 'Lực dây AB (kN)'], ['n', 'Kéo ngang / kéo xuống'], ['g', 'Góc chỉ phương α; β; γ'], ['R', 'Hợp lực (kN)'], ['l', 'Độ lớn hợp lực']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Cột và dây neo trong không gian' }), P = CO.panel(ui);
    var lai = CO.group3(S, function (g) {
      var A = [0, 0, st.h], q = tinh(); [[9, 0, 0], [0, 9, 0], [0, 0, st.h + 1.8]].forEach(function (v, i) { g.add(S.line(CO.p3([0, 0, 0]), CO.p3(v), { color: XAM })); g.add(S.label('xyz'[i], CO.p3(CO.mul(1.05, v)), 0.17)); }); CO.rod3(S, [0, 0, 0], A, XAM, g, 0.05);
      [[q.B, 'B', q.F]].concat(st.hai ? [[q.C, 'C', q.G]] : []).forEach(function (d) {
        CO.rod3(S, A, d[0], XAM, g, 0.012); CO.dot3(S, d[0], 0xe8703a, g, 0.05, d[1]);
        g.add(S.line(CO.p3([0, 0, 0]), CO.p3([d[0][0], 0, 0]), { dashed: true, color: XAM })); g.add(S.line(CO.p3([d[0][0], 0, 0]), CO.p3(d[0]), { dashed: true, color: XAM }));
        CO.arrow3(S, A, CO.add(A, CO.mul(KL, d[2])), XANH, g, { r: 0.032 });
      });
      if (st.hai) CO.arrow3(S, A, CO.add(A, CO.mul(KL, q.R)), LA, g, { r: 0.036, label: 'hợp lực' });
      CO.dot3(S, A, 0xe8703a, g, 0.05); g.add(S.label('A', CO.p3([0, -0.9, st.h]), 0.18));
    });
    function tinh() { var A = [0, 0, st.h], B = [st.bx, st.by, 0], C = [st.cx, st.cy, 0], F = CO.along(st.T, A, B), G = CO.along(st.T2, A, C); return { B: B, C: C, F: F, G: G, R: st.hai ? CO.add(F, G) : F, r: CO.sub(B, A) }; }
    function ve() {
      ['cx', 'cy', 'T2'].forEach(function (k) { sl[k].input.closest('.ctl').style.display = st.hai ? '' : 'none'; });
      var q = tinh(), L = CO.len(q.r), e = CO.unit(q.r), R = CO.len(q.R);
      out('r', bo(q.r)); out('L', CO.s(L, 2) + ' m'); out('e', '(' + e.map(function (x) { return CO.s(x, 3); }).join('; ') + ')'); out('T', bo(q.F));
      out('n', CO.s(Math.hypot(q.F[0], q.F[1]), 2) + ' / ' + CO.s(-q.F[2], 2) + ' kN'); out('g', e.map(function (x) { return CO.s(Math.acos(x) * 180 / Math.PI, 1) + '°'; }).join('; ')); out('R', bo(q.R)); out('l', CO.s(R, 2) + ' kN');
      P('$$\\vec T = ' + CO.n(st.T, 1) + ' \\cdot \\frac{' + CO.vec(q.r, 1) + '}{' + CO.n(L, 2) + '} = ' + CO.vec(q.F, 2) + '\\ \\text{(kN)}$$' + (st.hai ? '$$\\vec F_R = \\vec T + \\vec T_2 = ' + CO.vec(q.R, 2) + '\\ \\text{(kN)}$$' : ''));
      lai();
    }
    if (S) S.setView(9, 0, { reset: true, cell: 2, targetY: 5 });
    ve();
    el.__debug = function () { return st; };
  });
})();
