/* ch03_thap_cat.js — Tháp ba tầng, mặt bằng tam giác vuông A(0;0), B(0;4), C(3;0), mỗi tầng cao 4 m; nút A0…C3.
   Mỗi tầng: ba chân, ba thanh chéo A(dưới)B(trên), C(dưới)A(trên), C(dưới)B(trên). Tải ở đỉnh: H_y chia đôi cho A3, C3; H_x chia đôi cho A3, B3; W đặt tại C3.
   Mặt cắt ngang trượt theo z; chọn thanh cần tìm thì hiện trục mômen khử năm ẩn còn lại. Lực thanh tính bằng KC.truss, phương trình ở bảng dưới lấy từ phần trên. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, LA = 0x2f9e5f, DO = 0xe04545, XAM = 0x8899aa, VANG = 0xc99a1b, h = 4, XY = { A: [0, 0], B: [0, 4], C: [3, 0] }, G = [1, 1.6, 0];
  var nodes = {}, mem = [], i;
  for (i = 0; i <= 3; i++) ['A', 'B', 'C'].forEach(function (c) { nodes[c + i] = XY[c].concat(h * i); });
  for (i = 0; i <= 3; i++) mem.push(['A' + i, 'B' + i], ['B' + i, 'C' + i], ['C' + i, 'A' + i]);
  function tang(k) { var a = k - 1; return { cA: ['A' + a, 'A' + k], cB: ['B' + a, 'B' + k], cC: ['C' + a, 'C' + k], AB: ['A' + a, 'B' + k], CA: ['C' + a, 'A' + k], CB: ['C' + a, 'B' + k] }; }
  for (i = 1; i <= 3; i++) { var t0 = tang(i); Object.keys(t0).forEach(function (k) { mem.push(t0[k]); }); }
  GeoWidget.register('ch03_thap_cat', function (ui, el) {
    var dau = { z: 6, Hy: 8, Hx: 0, W: 12, tim: 'CB', nhac: true }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('z', 'Cao độ mặt cắt', 0.5, 11.5, 0.1, 'm'); truot('Hy', 'Gió H_y (vào mặt AC)', -20, 20, 0.5, 'kN'); truot('Hx', 'Gió H_x (vào mặt AB)', -20, 20, 0.5, 'kN'); truot('W', 'Thiết bị W đặt tại C3', 0, 40, 0.5, 'kN');
    ui.select({ label: 'Thanh cần tìm', value: st.tim, options: [['CB', 'Chéo mặt BC'], ['CA', 'Chéo mặt AC'], ['AB', 'Chéo mặt AB'], ['cC', 'Chân C'], ['cB', 'Chân B'], ['cA', 'Chân A']], onChange: function (v) { st.tim = v; ve(); } });
    ui.checkbox('Nhấc phần trên lên', true, function (v) { st.nhac = v; ve(); });
    var row = ui.row();
    function dat(o) { Object.assign(st, o); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }
    ui.button(row, '↺ Đặt lại tải', function () { dat({ z: 6, Hy: 8, Hx: 0, W: 12 }); }, 'btn secondary');
    var out = ui.readout([['tg', 'Tầng bị cắt'], ['cA', 'Chân A'], ['cB', 'Chân B'], ['cC', 'Chân C'], ['AB', 'Chéo mặt AB'], ['CA', 'Chéo mặt AC'], ['CB', 'Chéo mặt BC']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Tháp tam giác bị mặt phẳng ngang cắt', cam: [3.4, 3.2, 6.6], ratio: 1.15, maxH: 640 }), P = CO.panel(ui);
    function k0() { return Math.min(3, Math.floor(st.z / h) + 1); }
    function zc() { var k = k0(); return Math.min(h * k - 0.5, Math.max(h * (k - 1) + 0.5, st.z)); }
    function tinh() { return KC.truss({ nodes: nodes, members: mem, supports: { A0: ['x', 'y', 'z'], B0: ['x', 'z'], C0: ['z'] }, loads: { A3: [st.Hx / 2, st.Hy / 2, 0], B3: [st.Hx / 2, 0, 0], C3: [0, st.Hy / 2, -st.W] } }); }
    var lai = CO.group3(S, function (g) {
      var kq = tinh(), k = k0(), z = zc(), up = st.nhac ? 1.8 : 0, tg = tang(k), g3 = function (p) { return CO.sub(p, G); }, len = function (p) { return CO.add(p, [0, 0, up]); };
      var mau = function (N) { return Math.abs(N) < 1e-6 ? XAM : N > 0 ? LA : DO; }, bang = {}; Object.keys(tg).forEach(function (q) { bang[tg[q].join('')] = q; });
      mem.forEach(function (m) {
        var p = nodes[m[0]], q = nodes[m[1]], key = m.join('');
        if (bang[key]) {
          var t = (z - p[2]) / (q[2] - p[2]), c = CO.add(p, CO.mul(t, CO.sub(q, p))), N = kq.N[key], u = CO.unit(CO.sub(p, q)), chon = bang[key] === st.tim, a = len(c);
          CO.rod3(S, g3(p), g3(c), XAM, g, 0.012, 0.3); CO.rod3(S, g3(a), g3(len(q)), chon ? VANG : XAM, g, chon ? 0.026 : 0.018);
          if (Math.abs(N) > 0.005) { var e = CO.add(a, CO.mul(1.35, u)); if (N > 0) CO.arrow3(S, g3(a), g3(e), LA, g, { r: 0.022 }); else CO.arrow3(S, g3(e), g3(a), DO, g, { r: 0.022 }); }
        } else if (p[2] >= z) CO.rod3(S, g3(len(p)), g3(len(q)), XAM, g, 0.018); else CO.rod3(S, g3(p), g3(q), XAM, g, 0.012, 0.3);
      });
      ['A', 'B', 'C'].forEach(function (c) { g.add(S.label(c, CO.p3(g3(XY[c].concat(-0.6))), 0.22)); });
      CO.plate3(S, [[-1, -1, z], [4, -1, z], [4, 5, z], [-1, 5, z]].map(g3), VANG, g, 0.16);
      function tai(p, v, ten) { var l = CO.len(v); if (l < 0.01) return; var L = Math.min(3, Math.max(1.2, l * 0.35)), a = CO.sub(len(p), CO.mul(L / l, v)); CO.arrow3(S, g3(a), g3(len(p)), XANH, g, { r: 0.028 }); g.add(S.label(ten, CO.p3(g3(CO.sub(a, CO.mul(0.5 / l, v)))), 0.19)); }
      tai(nodes.A3, [0, st.Hy / 2, 0], 'Hy/2'); tai(nodes.C3, [0, st.Hy / 2, 0], 'Hy/2'); tai(nodes.A3, [st.Hx / 2, 0, 0], 'Hx/2'); tai(nodes.B3, [st.Hx / 2, 0, 0], 'Hx/2'); tai(nodes.C3, [0, 0, -st.W], 'W');
      var zu = h * k, zl = zu - h, tr = { CB: [[0, 0, z - 1.5], [0, 0, 13.2]], CA: [[0, 4, z - 1.5], [0, 4, 13.2]], AB: [[3, 0, z - 1.5], [3, 0, 13.2]], cC: [[0, -2, zu], [0, 6, zu]], cB: [[-2, 0, zl], [5, 0, zl]] }[st.tim];
      if (tr) { CO.rod3(S, g3(len(tr[0])), g3(len(tr[1])), 0x9166e0, g, 0.016); g.add(S.label('trục', CO.p3(g3(len(CO.add(tr[1], st.tim === 'cC' ? [0, 0.7, 0] : st.tim === 'cB' ? [0.7, 0, 0] : [0, 0, 0.5])))), 0.19)); }
    });
    function ve() {
      var kq = tinh(), k = k0(), tg = tang(k), n = CO.n, p = CO.p, N = {}, zu = h * k, zl = zu - h, L = { AB: Math.sqrt(32), CA: 5, CB: Math.sqrt(41) }, q = {};
      Object.keys(tg).forEach(function (m) { N[m] = kq.N[tg[m].join('')]; out(m, Math.abs(N[m]) < 0.005 ? '0 kN' : CO.s(Math.abs(N[m]), 2) + ' kN (' + (N[m] > 0 ? 'kéo' : 'nén') + ')'); if (L[m]) q[m] = N[m] / L[m]; });
      out('tg', 'Tầng ' + k + ' (z từ ' + zl + ' đến ' + zu + ' m)');
      var hy = p(st.Hy / 2), hx = p(st.Hx / 2);
      P({
        CB: '$$\\text{Trục đứng qua } A:\\ 3\\cdot ' + hy + ' - 4\\cdot ' + hx + ' - 12q = 0$$$$q = ' + n(q.CB, 3) + ',\\quad N = q\\sqrt{41} = ' + n(N.CB) + '\\text{ kN}$$',
        CA: '$$\\text{Trục đứng qua } B:\\ 3\\cdot ' + hy + ' + 4\\cdot ' + hx + ' + 12q = 0$$$$q = ' + n(q.CA, 3) + ',\\quad N = 5q = ' + n(N.CA) + '\\text{ kN}$$',
        AB: '$$\\text{Trục đứng qua } C:\\ -3\\cdot ' + hy + ' - 4\\cdot ' + hx + ' + 12q = 0$$$$q = ' + n(q.AB, 3) + ',\\quad N = 4\\sqrt2\\,q = ' + n(N.AB) + '\\text{ kN}$$',
        cC: '$$\\text{Trục } \\parallel y,\\ z = ' + zu + ':\\ ' + (12 - zu) + '\\cdot ' + p(st.Hx) + ' + 3\\cdot ' + n(st.W) + ' + 3N = 0$$$$N = ' + n(N.cC) + '\\text{ kN}$$',
        cB: '$$\\text{Trục } \\parallel x,\\ z = ' + zl + ':\\ -' + (12 - zl) + '\\cdot ' + p(st.Hy) + ' - 4N = 0$$$$N = ' + n(N.cB) + '\\text{ kN}$$',
        cA: '$$\\sum F_z = 0:\\ -W - N_A - N_B - N_C - 4\\sum q = 0$$$$N_A = ' + n(N.cA) + '\\text{ kN}$$'
      }[st.tim]);
      lai();
    }
    if (S) S.setView(8.6, 0, { reset: true, cell: 2, targetY: 7.8 });
    ve();
    el.__debug = function () { return Object.assign({ kq: tinh() }, st); };
  });
})();
