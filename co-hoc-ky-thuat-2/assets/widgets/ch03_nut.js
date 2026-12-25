/* ch03_nut.js — Một nút D nối ba thanh DA, DB, DC. Giải ba phương trình ΣF = 0 với ẩn q = N/L.
   Hai mô hình: giá ba chân (chân trên nền) và cần gắn tường (một cần, hai dây). Có thể nối đuôi các lực để thấy đa giác lực khép kín. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, LA = 0x2f9e5f, DO = 0xe04545, XAM = 0x8899aa, VANG = 0xc99a1b;
  var MH = {
    ba: { chan: [[-2, -3, 0], [-2, 3, 0], [3, -2, 0]], dau: { x: 0, y: 0, z: 6, Px: 0, Py: 0, W: 18 }, G: [0, 0, 0] },
    tuong: { chan: [[0, 0, 0], [0, -2, 3], [0, 2, 3]], dau: { x: 6, y: 0, z: 0, Px: 0, Py: 2, W: 9 }, G: [2.5, 0, -2] }
  };
  GeoWidget.register('ch03_nut', function (ui, el) {
    var st = Object.assign({ mh: 'ba', noi: false }, MH.ba.dau), sl = {};
    var chon = ui.select({ label: 'Mô hình', value: 'ba', options: [['ba', 'Giá ba chân'], ['tuong', 'Cần gắn tường, hai dây']], onChange: function (v) { st.mh = v; dat(MH[v].dau); } });
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('x', 'Nút D: x', -3, 7, 0.1, 'm'); truot('y', 'Nút D: y', -3, 3, 0.1, 'm'); truot('z', 'Nút D: z', -1, 7, 0.1, 'm');
    truot('W', 'Tải đứng W (xuống)', 0, 30, 0.5, 'kN'); truot('Px', 'Lực ngang P_x', -10, 10, 0.5, 'kN'); truot('Py', 'Lực ngang P_y', -10, 10, 0.5, 'kN');
    ui.checkbox('Nối đuôi các lực thành đa giác', false, function (v) { st.noi = v; ve(); });
    var row = ui.row();
    function dat(o) { Object.assign(st, o); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }
    ui.button(row, '↺ Đặt lại', function () { dat(MH[st.mh].dau); }, 'btn secondary');
    var out = ui.readout([['A', 'Lực thanh DA'], ['B', 'Lực thanh DB'], ['C', 'Lực thanh DC'], ['L', 'Chiều dài DA, DB, DC'], ['S', 'Tổng các lực tại nút']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Nút không gian nối ba thanh', cam: [3.2, 2.6, 6.8], ratio: 0.95, maxH: 560 }), P = CO.panel(ui);
    function D() { return [st.x, st.y, st.z]; }
    function tinh() {
      var v = MH[st.mh].chan.map(function (c) { return CO.sub(c, D()); }), T = [st.Px, st.Py, -st.W];
      var q = KC.solve([0, 1, 2].map(function (i) { return v.map(function (u) { return u[i]; }); }), T.map(function (x) { return -x; }));
      if (!q || Math.abs(CO.dot(v[0], CO.cross(v[1], v[2]))) < 0.5) return { v: v, T: T, q: null };
      return { v: v, T: T, q: q, N: q.map(function (x, i) { return x * CO.len(v[i]); }), F: q.map(function (x, i) { return CO.mul(x, v[i]); }) };
    }
    var lai = CO.group3(S, function (g) {
      var r = tinh(), m = MH[st.mh], g3 = function (p) { return CO.sub(p, m.G); }, d = D();
      if (st.mh === 'ba') CO.plate3(S, [[-3, -4, 0], [4, -4, 0], [4, 4, 0], [-3, 4, 0]].map(g3), XAM, g, 0.12);
      else CO.plate3(S, [[0, -3, -1.5], [0, 3, -1.5], [0, 3, 4], [0, -3, 4]].map(g3), XAM, g, 0.18);
      m.chan.forEach(function (c, i) {
        var N = r.q ? r.N[i] : 0; CO.rod3(S, g3(d), g3(c), Math.abs(N) < 1e-6 ? XAM : N > 0 ? LA : DO, g, 0.022, st.noi ? 0.25 : 0.5);
        g.add(S.dot(CO.p3(g3(c)), XAM, 0.05)); g.add(S.label('ABC'[i], CO.p3(g3(CO.add(c, [0, c[1] < 0 ? -0.5 : 0.5, 0.1]))), 0.24));
      });
      g.add(S.dot(CO.p3(g3(d)), VANG, 0.055)); g.add(S.label('D', CO.p3(g3(CO.add(d, [0, -0.55, 0.15]))), 0.24));
      if (!r.q) return;
      var mx = Math.max(CO.len(r.T), Math.max.apply(null, r.N.map(Math.abs)), 1e-6), k = (st.noi ? 5 : 2.8) / mx, ten = ['P', 'NDA', 'NDB', 'NDC'], p = st.noi ? CO.add(d, st.mh === 'ba' ? [0, 3.6, 0] : [-5, 5.5, 3]) : d, tam = [0, 0, 0], u0 = p;
      if (st.noi) [r.T].concat(r.F).forEach(function (F) { tam = CO.add(tam, CO.mul(0.25, u0)); u0 = CO.add(u0, CO.mul(k, F)); });
      [r.T].concat(r.F).forEach(function (F, i) {
        if (CO.len(F) * k < 0.02) return; var c = i === 0 ? XANH : r.N[i - 1] > 0 ? LA : DO, vao = !st.noi && (i === 0 || r.N[i - 1] < 0), s = st.noi ? p : vao ? CO.sub(d, CO.mul(k, F)) : d, e = CO.add(s, CO.mul(k, F)), giua = CO.mul(0.5, CO.add(s, e));   // tải và lực nén: ngọn chạm nút
        CO.arrow3(S, g3(s), g3(e), c, g, { r: 0.03 }); g.add(S.label(ten[i], CO.p3(g3(st.noi ? CO.add(giua, CO.mul(0.7, CO.unit(CO.sub(giua, tam)))) : vao ? CO.add(CO.add(s, CO.mul(-0.35, CO.unit(F))), st.mh === 'tuong' && i === 1 ? [0, 0.8, -0.75] : [0, 0, 0]) : CO.add(e, CO.mul(0.35, CO.unit(F))))), 0.2)); p = e;
      });
    });
    function ve() {
      var r = tinh(), n = CO.n;
      out('L', r.v.map(function (u) { return CO.s(CO.len(u), 2); }).join(' · ') + ' m');
      if (!r.q) { ['A', 'B', 'C'].forEach(function (k) { out(k, '—'); }); out('S', 'Ba thanh gần đồng phẳng: nút không giữ được'); P('$$\\text{Ba thanh gần đồng phẳng: hệ ba phương trình suy biến}$$'); lai(); return; }
      ['A', 'B', 'C'].forEach(function (k, i) { var N = r.N[i]; out(k, Math.abs(N) < 0.005 ? '0 kN' : CO.s(Math.abs(N), 2) + ' kN (' + (N > 0 ? 'kéo' : 'nén') + ')'); });
      var s = CO.len(CO.add(r.T, r.F[0], r.F[1], r.F[2])); out('S', CO.s(s, 3) + ' kN');
      var pt = [0, 1, 2].map(function (i) {
        var t = ''; r.v.forEach(function (u, j) { var c = u[i]; if (Math.abs(c) < 1e-9) return; t += (t ? (c < 0 ? ' - ' : ' + ') : (c < 0 ? '-' : '')) + (Math.abs(Math.abs(c) - 1) < 1e-9 ? '' : n(Math.abs(c), 1)) + 'q_' + 'ABC'[j]; });
        var T = r.T[i]; if (Math.abs(T) > 1e-9) t += (T < 0 ? ' - ' : ' + ') + n(Math.abs(T), 1);
        return '$$\\sum F_' + 'xyz'[i] + ':\\ ' + (t || '0') + ' = 0$$';
      });
      P(pt.join('') + '$$q_A = ' + n(r.q[0], 3) + ',\\ q_B = ' + n(r.q[1], 3) + ',\\ q_C = ' + n(r.q[2], 3) + '\\ \\text{(kN/m)}$$');
      lai();
    }
    if (S) S.setView(5, null, { reset: true, noGrid: true, targetY: 3.6 });
    ve();
    el.__debug = function () { return Object.assign({ kq: tinh() }, st); };
  });
})();
