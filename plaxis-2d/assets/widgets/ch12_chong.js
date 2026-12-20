/* ch12_chong.js — Thanh chống Đồ án 1: EA, độ cứng trên mỗi mét tường (PK.strutK), lực một thanh và ứng suất */
(function () {
  'use strict';
  GeoWidget.register('ch12_chong', function (ui, el) {
    var D = window.DA1W, st = { thep: 'H400', Ls: D.Ls, B: D.B, N: 380 }, u = {}, g = ui.group('Thanh chống');
    ui.select({ label: 'Tiết diện thép', value: st.thep, options: [['H300', 'H300×300×10×15'], ['H350', 'H350×350×12×19'], ['H400', 'H400×400×13×21']], onChange: function (v) { st.thep = v; draw(); } });
    [['Ls', 'Bước thanh dọc tường Ls (m)', 1, 12, 0.5], ['B', 'Bề rộng hố B (m)', 8, 60, 1], ['N', 'Lực N trong mô hình (kN/m)', 0, 1500, 10]].forEach(function (c) {
      ui.number({ label: c[1], value: st[c[0]], min: c[2], max: c[3], step: c[4], onChange: function (v) { st[c[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['EA', 'EA một thanh'], ['k', 'Độ cứng k trên 1 m tường'], ['P', 'Lực một thanh P = N·Ls'], ['sg', 'Ứng suất nén P/A'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 340, draw);
    function draw() {
      var C = K.C(); K.clear(); var T = D.thep[st.thep] || D.thep.H400;
      u.Ls = D.num(st.Ls, 1, 12, D.Ls); u.B = D.num(st.B, 8, 60, D.B); u.N = D.num(st.N, 0, 1500, 380);
      var EA = D.Es * T.A, k = PK.strutK(D.Es, T.A, u.Ls, u.B / 2), P = u.N * u.Ls, sg = P / T.A / 1000;
      var xl = 70, xr = 530, y0 = 50, len = 240, n = Math.floor(len / u.Ls), s = 200 / Math.max(len, 1), i;
      K.el('rect', { x: xl - 14, y: y0 - 20, width: 14, height: 222, fill: C.concrete, stroke: C.text }); K.el('rect', { x: xr, y: y0 - 20, width: 14, height: 222, fill: C.concrete, stroke: C.text });
      K.text(xl - 7, y0 + 240, 'tường', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(xr + 7, y0 + 240, 'tường', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var pitch = 200 / Math.max(u.Ls, 1) * 0 + Math.max(14, 200 * u.Ls / 12), cnt = Math.floor(190 / pitch) + 1;
      for (i = 0; i < cnt; i++) K.line(xl, y0 + 10 + i * pitch, xr, y0 + 10 + i * pitch, { stroke: C.orange, 'stroke-width': 7 });
      var ys = y0 + 10 + pitch * Math.min(1, cnt - 1) * 0.5 - 14;
      K.el('rect', { x: xl, y: ys, width: xr - xl, height: 28, fill: C.fillBlue, stroke: C.blue, 'stroke-dasharray': '6 4' });
      K.text(300, ys + 50 > y0 + 200 ? ys - 6 : ys + 50, 'dải 1 m của mô hình PLAXIS', { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue });
      K.arrow(xl + 14, y0 + 208, xr, y0 + 208, C.green, 2); K.arrow(xr, y0 + 208, xl + 14, y0 + 208, C.green, 2);
      K.text(300, y0 + 202, 'B = ' + MK.f(u.B, 0) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.green });
      K.text(300, 24, 'Mặt bằng: một thanh cứ mỗi ' + MK.f(u.Ls, 1) + ' m dọc tường', { 'text-anchor': 'middle', 'font-size': 20 });
      out('EA', MK.f(EA, 0) + ' kN'); out('k', MK.f(k, 0) + ' kN/m/m'); out('P', MK.f(P, 0) + ' kN'); out('sg', MK.f(sg, 1) + ' MPa');
      out('used', T.ten + ', Ls = ' + MK.f(u.Ls, 1) + ', B = ' + MK.f(u.B, 0) + ', N = ' + MK.f(u.N, 0));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
