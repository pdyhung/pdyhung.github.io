/* ch03_gia_ba_chan.js — Giàn tứ diện A(0;0;0), B(0;4;0), C(3;3;0), đỉnh D dời được. A: khớp cầu (x,y,z); B: chặn x, z; C: đỡ z.
   Sáu phản lực và sáu lực thanh tính bằng KC.truss; bảng dưới ghi phương trình mômen quanh từng trục. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, CAM = 0xe8703a, LA = 0x2f9e5f, DO = 0xe04545, XAM = 0x8899aa, VANG = 0xc99a1b;
  var A = [0, 0, 0], B = [0, 4, 0], C = [3, 3, 0], G = [1.4, 2, 0];
  GeoWidget.register('ch03_gia_ba_chan', function (ui, el) {
    var dau = { x: 1, y: 2, h: 2, Px: 0, Py: 0, W: 12 }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('x', 'Đỉnh D: x', -1, 4, 0.1, 'm', 1); truot('y', 'Đỉnh D: y', -1, 5, 0.1, 'm', 1); truot('h', 'Đỉnh D: cao z', 0.5, 4, 0.1, 'm', 1);
    truot('W', 'Tải đứng W (xuống)', 0, 30, 0.5, 'kN', 1); truot('Px', 'Lực ngang P_x', -10, 10, 0.5, 'kN', 1); truot('Py', 'Lực ngang P_y', -10, 10, 0.5, 'kN', 1);
    var row = ui.row();
    function dat(o) { Object.assign(st, o); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }
    ui.button(row, 'Thêm lực kéo ngang', function () { dat({ x: 1, y: 2, h: 2, W: 12, Px: 3, Py: -4 }); }, 'chip');
    ui.button(row, 'Đỉnh ra ngoài chân', function () { dat({ x: 1, y: 4.6, h: 2, W: 12, Px: 0, Py: 0 }); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    var out = ui.readout([['Ax', 'A_x'], ['Ay', 'A_y'], ['Az', 'A_z'], ['Bx', 'B_x'], ['Bz', 'B_z'], ['Cz', 'C_z'], ['k', 'Kết luận']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Giàn tứ diện và sáu phản lực', cam: [3.4, 3.2, 6.4] }), P = CO.panel(ui);
    function D() { return [st.x, st.y, st.h]; }
    function tinh() { return KC.truss({ nodes: { A: A, B: B, C: C, D: D() }, members: ['AB', 'BC', 'AC', 'AD', 'BD', 'CD'], supports: { A: ['x', 'y', 'z'], B: ['x', 'z'], C: ['z'] }, loads: { D: [st.Px, st.Py, -st.W] } }); }
    var g3 = function (p) { return CO.sub(p, G); }, dai = function (F) { return Math.min(1.5, Math.max(0.7, Math.abs(F) * 0.14)); };
    var lai = CO.group3(S, function (g) {
      var q = tinh(), nut = { A: A, B: B, C: C, D: D() };
      [[1.2, 0, 0], [0, 1.2, 0], [0, 0, 1.2]].forEach(function (v, i) { var o = [0.5, -2, 0]; CO.arrow3(S, g3(o), g3(CO.add(o, v)), XAM, g, { r: 0.012 }); g.add(S.label('xyz'[i], CO.p3(g3(CO.add(o, CO.mul(1.25, v)))), 0.24)); });
      ['AB', 'BC', 'AC', 'AD', 'BD', 'CD'].forEach(function (m) { var N = q.N[m]; CO.rod3(S, g3(nut[m[0]]), g3(nut[m[1]]), Math.abs(N) < 1e-6 ? XAM : N > 0 ? LA : DO, g, 0.035); });
      Object.keys(nut).forEach(function (k) { g.add(S.dot(CO.p3(g3(nut[k])), XAM, 0.06)); g.add(S.label(k, CO.p3(g3(CO.add(nut[k], k === 'D' ? [0, 0.3, 0.12] : k === 'C' ? [0.15, -0.35, 0.1] : [0, k === 'A' ? -0.3 : 0.35, 0.25]))), 0.27)); });
      [['A', 0], ['A', 1], ['A', 2], ['B', 0], ['B', 2], ['C', 2]].forEach(function (a) {
        var F = q.R[a[0]][a[1]], p = nut[a[0]], u = [0, 0, 0]; if (Math.abs(F) < 0.005) return; u[a[1]] = F > 0 ? 1 : -1;
        var duoi = CO.sub(p, CO.mul(dai(F), u)), nhan = a[0] + 'xyz'[a[1]];
        if (a[1] === 2 && F < 0) { duoi = p; CO.arrow3(S, g3(p), g3(CO.sub(p, [0, 0, dai(F)])), DO, g, { r: 0.035 }); g.add(S.label(nhan, CO.p3(g3(CO.sub(p, [0, 0, dai(F) + 0.2]))), 0.24)); return; }
        CO.arrow3(S, g3(duoi), g3(p), CAM, g, { r: 0.035 }); g.add(S.label(nhan, CO.p3(g3(CO.sub(duoi, CO.mul(0.2, u)))), 0.24));
      });
      if (st.W > 0) { var t = CO.add(D(), [0, 0, dai(st.W)]); CO.arrow3(S, g3(t), g3(D()), XANH, g, { r: 0.04 }); g.add(S.label('W', CO.p3(g3(CO.add(t, [0, 0, 0.2]))), 0.26)); }
      [[st.Px, 0, 0], [0, st.Py, 0]].forEach(function (v, i) { var l = CO.len(v); if (l < 0.01) return; CO.arrow3(S, g3(D()), g3(CO.add(D(), CO.mul(dai(l) / l, v))), XANH, g, { r: 0.04, label: i ? 'Py' : 'Px', size: 0.24 }); });
      g.add(S.line(CO.p3(g3(D())), CO.p3(g3([st.x, st.y, 0])), { dashed: true, color: XAM })); g.add(S.dot(CO.p3(g3([st.x, st.y, 0])), VANG, 0.04));
    });
    function ve() {
      var q = tinh(), R = q.R, n = CO.n, p = CO.p, nho = [];
      [['Ax', R.A[0]], ['Ay', R.A[1]], ['Az', R.A[2]], ['Bx', R.B[0]], ['Bz', R.B[2]], ['Cz', R.C[2]]].forEach(function (a) { out(a[0], CO.s(a[1], 2) + ' kN'); if (a[0][1] === 'z' && a[1] < -0.005) nho.push(a[0][0]); });
      out('k', nho.length ? '✘ Chân ' + nho.join(', ') + ' bị nhổ: phải neo xuống' : '✔ Ba chân đều tì xuống nền');
      P('$$\\text{Trục } AB:\\ 3C_z = ' + n(st.x) + '\\cdot ' + n(st.W) + ' + ' + n(st.h) + '\\cdot ' + p(st.Px) + ' \\Rightarrow C_z = ' + n(R.C[2]) + '$$' +
        '$$\\text{Trục } x:\\ 4B_z + 3C_z = ' + p(st.y) + '\\cdot ' + n(st.W) + ' + ' + n(st.h) + '\\cdot ' + p(st.Py) + ' \\Rightarrow B_z = ' + n(R.B[2]) + '$$' +
        '$$\\text{Trục } z:\\ 4B_x = ' + p(st.x) + '\\cdot ' + p(st.Py) + ' - ' + p(st.y) + '\\cdot ' + p(st.Px) + ' \\Rightarrow B_x = ' + n(R.B[0]) + '$$');
      lai();
    }
    if (S) S.setView(2.75, 0, { reset: true, cell: 1, targetY: 1 });
    ve();
    el.__debug = function () { return Object.assign({ kq: tinh() }, st); };
  });
})();
