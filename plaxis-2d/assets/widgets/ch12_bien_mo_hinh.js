/* ch12_bien_mo_hinh.js — Kích thước nửa mô hình Đồ án 1: biên phải, đáy; so với quy tắc kinh nghiệm */
(function () {
  'use strict';
  GeoWidget.register('ch12_bien_mo_hinh', function (ui, el) {
    var D = window.DA1W, st = { a: 4 * D.H, D: 50, H: D.H }, u = {}, g = ui.group('Biên mô hình');
    [['a', 'Từ tường tới biên phải a (m)', 5, 150, 1], ['D', 'Chiều sâu mô hình (m)', 20, 80, 1], ['H', 'Độ sâu đào H (m)', 3, 20, 0.5]].forEach(function (c) {
      ui.number({ label: c[1], value: st[c[0]], min: c[2], max: c[3], step: c[4], onChange: function (v) { st[c[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['w', 'Bề rộng nửa mô hình'], ['ar', 'a / H'], ['dl', 'Đáy dưới chân tường / H'], ['ar2', 'Diện tích nửa mô hình'], ['kq', 'Kết luận'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 440, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.a = D.num(st.a, 5, 150, 4 * D.H); u.D = D.num(st.D, 20, 80, 50); u.H = D.num(st.H, 3, 20, D.H);
      var B2 = D.B / 2, Wm = B2 + u.a, s = Math.min(540 / Wm, 330 / u.D), ox = 30, oy = 70, i, top = 0;
      D.layers.forEach(function (l, k) {
        var t = top, b = Math.min(u.D, top + l.h); top += l.h; if (t >= u.D) return;
        K.el('rect', { x: ox, y: oy + t * s, width: Wm * s, height: (b - t) * s, fill: PK.col(C, k), stroke: C.border });
      });
      K.el('rect', { x: ox, y: oy, width: B2 * s, height: u.H * s, fill: C.bg, stroke: 'none' });
      K.el('rect', { x: ox + B2 * s - 3, y: oy, width: 6, height: D.L * s, fill: C.concrete, stroke: C.text });
      K.line(ox, oy - 4, ox, oy + u.D * s, { stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '9 5' });
      K.line(ox + Wm * s, oy, ox + Wm * s, oy + u.D * s, { 'stroke-width': 3 }); K.line(ox, oy + u.D * s, ox + Wm * s, oy + u.D * s, { 'stroke-width': 3 });
      K.arrow(ox, oy - 22, ox + B2 * s, oy - 22, C.green, 2); K.arrow(ox + B2 * s, oy - 22, ox, oy - 22, C.green, 2);
      K.arrow(ox + B2 * s + 4, oy - 22, ox + Wm * s, oy - 22, C.blue, 2); K.arrow(ox + Wm * s, oy - 22, ox + B2 * s + 4, oy - 22, C.blue, 2);
      K.text(ox + B2 * s / 2, oy - 30, 'B/2', { 'text-anchor': 'middle', 'font-size': 18, fill: C.green });
      K.text(ox + (B2 + u.a / 2) * s, oy - 30, 'a = ' + MK.f(u.a, 0) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue });
      K.text(ox + 6, oy + u.H * s / 2 + 6, 'hố đào', { 'font-size': 18, fill: C.muted });
      K.text(ox + 6, oy + u.D * s + 28, 'trục đối xứng', { 'font-size': 18, fill: C.purple });
      K.text(ox + Wm * s - 6, oy + u.D * s + 28, 'đáy: ngàm hai phương', { 'text-anchor': 'end', 'font-size': 18, fill: C.text });
      var okA = u.a >= 3 * u.H, okD = u.D - D.L >= u.H, kq = okA && okD ? 'Đủ theo quy tắc kinh nghiệm' : (okA ? 'Đáy quá nông' : (okD ? 'Biên phải quá gần' : 'Cả biên phải và đáy chưa đủ'));
      out('w', MK.f(Wm, 0) + ' m (16 m trong hố + ' + MK.f(u.a, 0) + ' m)'); out('ar', MK.f(u.a / u.H, 1) + ' (cần ≥ 3)'); out('dl', MK.f((u.D - D.L) / u.H, 1) + ' (cần ≥ 1)');
      out('ar2', MK.f(Wm * u.D, 0) + ' m²'); out('kq', kq); out('used', 'a = ' + MK.f(u.a, 0) + ', sâu ' + MK.f(u.D, 0) + ', H = ' + MK.f(u.H, 1));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
