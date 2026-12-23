/* ch05_khong_gian_cot.js — C(A) của ma trận 3×2 trong R³ và kiểm tra b có thuộc C(A) không. */
(function () {
  'use strict';
  var PRE = [['b thuộc C(A)', [[1, 0], [0, 1], [1, 1]], [2, 1, 3]], ['b ngoài C(A)', [[1, 0], [0, 1], [1, 1]], [2, 1, 0]], ['Hai cột cùng phương', [[1, 2], [1, 2], [1, 2]], [2, 2, 2]]];
  GeoWidget.register('ch05_khong_gian_cot', function (ui, el) {
    var st = { A: PRE[0][1], b: PRE[0][2].slice() };
    var mA = LA.matrixInput(ui, { label: 'Ma trận $A$ (cột 1 xanh, cột 2 cam)', value: st.A, onChange: function (M) { st.A = LA.num(M); rebuild(); } });
    var mb = LA.matrixInput(ui, { label: 'Vectơ $\\vec b$ (tím)', value: st.b.map(function (v) { return [v]; }), onChange: function (M) { st.b = LA.num(M).map(function (r) { return r[0]; }); rebuild(); } });
    var row = ui.row('Mẫu');
    PRE.forEach(function (p) { ui.button(row, p[0], function () { st.A = p[1]; st.b = p[2].slice(); mA.set(st.A); mb.set(st.b.map(function (v) { return [v]; })); rebuild(); }, 'chip'); });
    var out = ui.readout([['r', 'C(A) là'], ['in', 'b thuộc C(A)?'], ['x', 'Một nghiệm của Ax = b']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Không gian cột của ma trận 3×2 và vectơ b' }), g = null;
    var P = LA.panel(ui);
    function rebuild() {
      var cols = LA.num(LA.cols(st.A)), a1 = cols[0], a2 = cols[1], b = st.b, sol = LA.solve(st.A, b), r = LA.rank(st.A);
      var ok = sol.type !== 'none';
      out('r', r === 2 ? 'mặt phẳng qua O' : r === 1 ? 'đường thẳng qua O' : 'chỉ điểm O');
      out('in', ok ? 'Có' : 'Không');
      out('x', ok ? '(' + sol.x.map(function (v) { return GeoWidget.fmt(LA.num(v), 2); }).join('; ') + ')' : 'vô nghiệm');
      var aug = LA.rref(LA.augment(st.A, b), { cols: 2 }).R;
      P('Khử dòng ma trận $[A \\mid \\vec b]$:$$' + LA.texM(LA.augment(st.A, b), { bar: 2 }) + ' \\to ' + LA.texM(aug, { bar: 2 }) + '$$' +
        (ok ? 'Không có dòng dạng $[0\\ 0 \\mid c]$ với $c \\ne 0$, nên $\\vec b \\in C(A)$.' : 'Có dòng $0 = c$ với $c \\ne 0$, nên $\\vec b \\notin C(A)$.'));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      var L = Math.max(4, Math.max.apply(null, a1.concat(a2, b).map(Math.abs)) + 1);
      S.setView(L * 1.15, 0, { reset: !st.seen, cell: 1 }); st.seen = true;   // trước khi tạo nhãn: cỡ nhãn theo S.K
      LA.axes3(S, L, g);
      var O = [0, 0, 0];
      if (r === 2) LA.plane3(S, O, a1, a2, L, 0x2e9e5b, 0.28, g);
      else if (r === 1) {
        var u = LA.unit(a1.some(Boolean) ? a1 : a2);
        g.add(S.line(LA.p3(u.map(function (t) { return -t * L * 1.3; })), LA.p3(u.map(function (t) { return t * L * 1.3; })), { color: 0x2e9e5b }));
      }
      [[a1, 0x1f6feb, 'a₁'], [a2, 0xe8590c, 'a₂'], [b, 0x8250df, 'b']].forEach(function (q) {
        if (!q[0].some(Boolean)) return;
        LA.arrow3(S, O, q[0], q[1], g, 0.022);
        g.add(S.label(q[2], LA.p3([q[0][0], q[0][1], q[0][2] + (q[0][2] >= 0 ? 0.5 : -0.5)]), 0.26));
      });
      if (ok) {
        var x = LA.num(sol.x), m = a1.map(function (t) { return x[0] * t; });
        if (m.some(function (t, i) { return t !== b[i]; }) && m.some(Boolean)) {
          g.add(S.line(LA.p3(O), LA.p3(m), { dashed: true, color: 0x1f6feb }));
          g.add(S.line(LA.p3(m), LA.p3(b), { dashed: true, color: 0xe8590c }));
        }
      }
    }
    if (S) S.onTheme(rebuild);
    rebuild();
    el.__debug = function () { return st; };
  });
})();
