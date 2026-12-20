/* ch13_san_lo_mo.js — Sàn có lỗ mở làm hệ chống: EA tương đương = Ec·t·(1 − tỉ lệ lỗ) (gần đúng), mặt cắt yếu nhất và cột kingpost (Euler) */
(function () {
  'use strict';
  GeoWidget.register('ch13_san_lo_mo', function (ui, el) {
    var D = window.DA2W, st = { a: 9, b: 12, nx: 2, ny: 2, ts: 0.25, Ec: 3.0, I: 13600, Lk: 4 }, u = {}, g = ui.group('Lỗ mở của sàn (mặt bằng 36 × 60 m)'), g2 = ui.group('Sàn và kingpost');
    [['a', 'Cạnh lỗ theo phương 36 m, a (m)', 1, 30, 0.5], ['b', 'Cạnh lỗ theo phương 60 m, b (m)', 1, 50, 0.5], ['nx', 'Số hàng lỗ theo phương 36 m', 1, 4, 1], ['ny', 'Số lỗ mỗi hàng (phương 60 m)', 1, 5, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    [['ts', 'Bề dày sàn t (m)', 0.1, 0.6, 0.05], ['Ec', 'Ec sàn (×10⁷ kN/m²)', 1.5, 4, 0.1], ['I', 'I trục yếu của kingpost (cm⁴)', 1000, 100000, 100], ['Lk', 'Chiều dài tính toán Lk (m)', 1, 12, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g2);
    });
    var out = ui.readout([['lo', 'Tỉ lệ lỗ theo diện tích'], ['lc', 'Còn lại ở mặt cắt yếu nhất'], ['ea', 'EA tương đương (theo diện tích)'], ['ec', 'EA ở mặt cắt yếu nhất'], ['k', 'Độ cứng k = EA/(B/2)'], ['kr', 'So với chống thép (Ls = 5 m)'], ['pc', 'Pcr Euler của kingpost'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.nx = Math.round(D.num(st.nx, 1, 4, 2)); u.ny = Math.round(D.num(st.ny, 1, 5, 2)); u.a = D.num(st.a, 1, 30, 9); u.b = D.num(st.b, 1, 50, 12);
      var ca = 0.8 * D.B / u.nx, cb = 0.8 * D.Lp / u.ny, clamped = false; if (u.a > ca) { u.a = ca; clamped = true; } if (u.b > cb) { u.b = cb; clamped = true; }
      u.ts = D.num(st.ts, 0.1, 0.6, 0.25); u.Ec = D.num(st.Ec, 1.5, 4, 3) * 1e7; u.I = D.num(st.I, 1000, 100000, 13600); u.Lk = D.num(st.Lk, 1, 12, 4);
      var lo = u.nx * u.ny * u.a * u.b / (D.B * D.Lp), lc = u.ny * u.b / D.Lp, ea = D.eaSan(lo, u.ts, u.Ec), ec = D.eaSan(lc, u.ts, u.Ec), k = ea / (D.B / 2), kt = D.kThep(5);
      var pc = Math.PI * Math.PI * D.Es * u.I * 1e-8 / (u.Lk * u.Lk);
      var s = 8.2, x0 = 50, y0 = 62, W = D.Lp * s, Hh = D.B * s, gx = (D.Lp - u.ny * u.b) / (u.ny + 1), gy = (D.B - u.nx * u.a) / (u.nx + 1), i, j;
      K.el('rect', { x: x0, y: y0, width: W, height: Hh, fill: C.purple, 'fill-opacity': 0.35, stroke: C.text, 'stroke-width': 1.5 });
      K.line(x0, y0 - 3, x0 + W, y0 - 3, { stroke: C.text, 'stroke-width': 6 }); K.line(x0, y0 + Hh + 3, x0 + W, y0 + Hh + 3, { stroke: C.text, 'stroke-width': 6 });
      K.text(x0 + W / 2, y0 - 14, 'tường vây (bên trái hố)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(x0 + W / 2, y0 + Hh + 28, 'tường vây (bên phải hố)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      for (i = 0; i < u.nx; i++) for (j = 0; j < u.ny; j++) K.el('rect', { x: x0 + (gx + j * (u.b + gx)) * s, y: y0 + (gy + i * (u.a + gy)) * s, width: u.b * s, height: u.a * s, fill: C.bg, stroke: C.text, 'stroke-dasharray': '5 3' });
      var yc = y0 + (gy + u.a / 2) * s; K.line(x0, yc, x0 + W, yc, { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '8 5' });
      K.text(x0 + W + 6, yc + 6, 'yếu', { 'font-size': 18, fill: C.red });
      K.arrow(x0 - 20, y0 + 6, x0 - 20, y0 + 56, C.orange, 3); K.arrow(x0 - 20, y0 + Hh - 6, x0 - 20, y0 + Hh - 56, C.orange, 3);
      K.text(x0 + W / 2, y0 + Hh + 56, 'lực từ tường truyền vào sàn theo phương 36 m (mũi tên cam)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      out('lo', MK.f(lo * 100, 1) + ' % (' + MK.f(u.nx * u.ny * u.a * u.b, 0) + ' m² / ' + MK.f(D.B * D.Lp, 0) + ' m²)'); out('lc', MK.f((1 - lc) * 100, 0) + ' % bề rộng sàn');
      out('ea', MK.f(ea, 0) + ' kN/m'); out('ec', MK.f(ec, 0) + ' kN/m'); out('k', MK.f(k, 0) + ' kN/m/m'); out('kr', 'gấp ' + MK.f(k / kt, 1) + ' lần'); out('pc', MK.f(pc, 0) + ' kN');
      out('used', 'a = ' + MK.f(u.a, 1) + ' m, b = ' + MK.f(u.b, 1) + ' m, ' + u.nx + '×' + u.ny + ' lỗ' + (clamped ? ' (đã thu nhỏ để lỗ chiếm tối đa 80 % mỗi phương)' : ''));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
