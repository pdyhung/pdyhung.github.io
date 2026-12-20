/* ch06_phan_luc.js — Phản lực, chuyển vị và hình biến dạng của khung cổng (giải bằng MK.fem như MIDAS) */
(function () {
  'use strict';
  GeoWidget.register('ch06_phan_luc', function (ui, el) {
    var fr = MK.fr, st = { L: 4, h: 3, q: 2, P: 5, base: 'fix', col: 20, cs: 'TH', mag: 200 };
    var g = ui.group('Khung cổng (dầm 20×30 cm)');
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 2, max: 12, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao cột h (m)', value: st.h, min: 2, max: 8, step: 0.5, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'q trên dầm (kN/m)', value: st.q, min: 0, max: 50, step: 0.5, onChange: function (v) { st.q = v; draw(); } }, g);
    ui.number({ label: 'P ngang tại nút 2 (kN)', value: st.P, min: -50, max: 50, step: 1, onChange: function (v) { st.P = v; draw(); } }, g);
    ui.select({ label: 'Mặt cắt cột (cm)', value: '20', options: [['20', '20 × 20'], ['30', '20 × 30 (cao 30)']], onChange: function (v) { st.col = +v; draw(); } });
    ui.select({ label: 'Chân cột', value: st.base, options: [['fix', 'Ngàm'], ['pin', 'Gối cố định']], onChange: function (v) { st.base = v; draw(); } });
    ui.select({ label: 'Trường hợp tải / tổ hợp', value: st.cs, options: [['BT', 'BT: bản thân'], ['TT', 'TT: q và P'], ['TH', 'TH = 1,25·BT + 1,5·TT']], onChange: function (v) { st.cs = v; draw(); } });
    ui.slider({ label: 'Phóng đại biến dạng', min: 10, max: 2000, step: 10, value: st.mag, decimals: 0, onInput: function (v) { st.mag = v; draw(); } });
    var out = ui.readout([['r1', 'Chân trái (nút 1)'], ['r1m', 'Mô men chân trái'], ['r5', 'Chân phải (nút 5)'], ['r5m', 'Mô men chân phải'], ['sz', 'ΣRz so với tải đứng'], ['sx', 'ΣRx so với tải ngang'], ['ux', 'Dịch ngang nút 2'], ['uz', 'Võng giữa dầm (nút 3)']]);
    var W = 600, H = 440, K = MK.svg(ui, W, H, draw);
    function draw() {
      var C = K.C(); K.clear();
      var M = fr.kc1({ L: st.L, h: st.h, cb: 0.2, ch: st.col / 100, bb: 0.2, bh: 0.3, q: st.q, P: st.P, base: st.base }), sol = M[st.cs];
      var V = fr.draw(K, M.F, sol, { W: W, H: H, pad: 56, top: 64, bot: 96, mode: 'def', sc: st.mag });
      var qq = st.cs === 'BT' ? 0 : st.q * (st.cs === 'TH' ? 1.5 : 1), PP = st.cs === 'BT' ? 0 : st.P * (st.cs === 'TH' ? 1.5 : 1);
      if (qq > 0) fr.drawLoads(K, M.F, V, { els: [1, 2], P: PP, node: 1 }); else if (PP) fr.drawLoads(K, M.F, V, { els: [], P: PP, node: 1 });
      [0, 4].forEach(function (nd, k) {
        var p = M.F.nodes[nd], x = V.X(p[0]), y = V.Y(p[1]) + 42, R = sol.R[nd], tx = k ? { 'text-anchor': 'end' } : { 'text-anchor': 'start' }, x0 = k ? x + 30 : x - 30;
        K.text(x0, y + 12, 'Rx=' + MK.f(R[0], 2), Object.assign({ fill: C.blue, 'font-size': 19 }, tx));
        K.text(x0, y + 34, 'Rz=' + MK.f(R[1], 2), Object.assign({ fill: C.green, 'font-size': 19 }, tx));
        if (st.base === 'fix') K.text(x0, y + 56, 'M=' + MK.f(R[2], 2), Object.assign({ fill: C.purple, 'font-size': 19 }, tx));
      });
      K.text(W / 2, 28, st.cs === 'TH' ? 'Tổ hợp TH (kN, m)' : 'Trường hợp ' + st.cs + ' (kN, m)', { 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700 });
      var R1 = sol.R[0], R5 = sol.R[4];
      out('r1', 'Rx ' + MK.f(R1[0], 2) + '; Rz ' + MK.f(R1[1], 2));
      out('r1m', st.base === 'fix' ? MK.f(R1[2], 2) + ' kN·m' : '0 (gối cố định)');
      out('r5', 'Rx ' + MK.f(R5[0], 2) + '; Rz ' + MK.f(R5[1], 2));
      out('r5m', st.base === 'fix' ? MK.f(R5[2], 2) + ' kN·m' : '0 (gối cố định)');
      out('sz', MK.f(R1[1] + R5[1], 2) + ' / ' + MK.f(-sol.Wz, 2) + ' kN');
      out('sx', MK.f(R1[0] + R5[0], 2) + ' / ' + MK.f(-sol.Wx, 2) + ' kN');
      out('ux', MK.f(sol.d[1][0] * 1000, 2) + ' mm');
      out('uz', MK.f(sol.d[2][1] * 1000, 2) + ' mm');
      st.sol = { R: sol.R, d: sol.d };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
