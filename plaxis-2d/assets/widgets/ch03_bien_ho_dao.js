/* ch03_bien_ho_dao.js — Kích thước mô hình gợi ý cho hố đào: biên bên a·H, đáy cách đáy hố a·H hoặc ở lớp cứng; nửa mô hình khi đối xứng. Quy tắc là KINH NGHIỆM, không phải tiêu chuẩn */
(function () {
  'use strict';
  /* B bề rộng hố (m), H sâu đào, L dài tường, a hệ số, Dc độ sâu lớp cứng (0 = không có) */
  function tinh(s) {
    var side = s.a * s.H, W = s.B + 2 * side, Dg = Math.max(s.H + s.a * s.H, s.L + s.H), dungDc = s.Dc > s.L + 1, D = dungDc ? s.Dc : Dg;
    var Wm = s.sym ? s.B / 2 + side : W;
    return { side: side, W: W, Whalf: s.B / 2 + side, Dg: Dg, D: D, dungDc: dungDc, boQuaDc: s.Dc > 0 && !dungDc, Wm: Wm, area: Wm * D, le: Math.sqrt(Wm * D / 100) };
  }
  GeoWidget.register('ch03_bien_ho_dao', function (ui, el) {
    var st = { B: 32, H: 13, L: 30, a: 3, Dc: 0, sym: false };
    var g = ui.group('Hố đào và hệ số biên');
    [['B', 'Bề rộng hố B (m)', 2, 200, 1], ['H', 'Chiều sâu đào H (m)', 1, 60, 0.5], ['L', 'Chiều dài tường L (m)', 2, 80, 0.5], ['a', 'Hệ số a (biên = a·H)', 1, 6, 0.5], ['Dc', 'Độ sâu lớp cứng Dc (m, 0 = không có)', 0, 200, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    ui.checkbox('Vẽ một nửa mô hình (hố đối xứng)', st.sym, function (v) { st.sym = v; draw(); });
    var out = ui.readout([['side', 'Biên bên (mỗi phía, tính từ tường)'], ['W', 'Bề rộng mô hình đầy đủ'], ['Wh', 'Bề rộng nếu dùng đối xứng'], ['D', 'Độ sâu mô hình'], ['dc', 'Ghi chú về đáy'], ['le', 'Phần tử trung bình, Medium (n_c = 100)']]);
    var K = MK.svg(ui, 600, 390, draw);
    function draw() {
      var C = K.C(); K.clear(); var t = tinh(st), x0 = 30, wMax = 540, hMax = 270, y0 = 50, s = Math.min(wMax / t.W, hMax / t.D), mw = t.W * s, mh = t.D * s, xm = x0 + (wMax - mw) / 2, xc = xm + mw / 2;
      var px = function (v) { return xm + v * s; }, py = function (v) { return y0 + v * s; };
      K.el('rect', { x: xm, y: y0, width: mw, height: mh, fill: C.soil, stroke: C.text, 'stroke-width': 2.5 });
      if (st.sym) { K.el('rect', { x: xc, y: y0, width: mw / 2, height: mh, fill: C.bg, opacity: 0.8 }); K.text(xc + mw / 4, y0 + mh / 2, 'bỏ đi (đối xứng)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      var xb = px(t.side), xe = px(t.side + st.B), yH = py(st.H), yL = py(Math.min(st.L, t.D));
      K.el('rect', { x: xb, y: y0, width: xe - xb, height: yH - y0, fill: C.bg, stroke: 'none' });
      K.line(xb, y0, xb, yL, { stroke: C.blue, 'stroke-width': 6 }); K.line(xe, y0, xe, yL, { stroke: C.blue, 'stroke-width': 6 });
      K.line(xb, yH, xe, yH, { stroke: C.text, 'stroke-width': 2 });
      K.line(xc, y0 - 8, xc, y0, { stroke: C.red, 'stroke-width': 2 }); K.line(xc, yH, xc, y0 + mh, { stroke: C.red, 'stroke-dasharray': '8 6', 'stroke-width': 2 });
      K.text(xm, y0 - 14, 'mặt đất', { 'font-size': 18, fill: C.muted });
      if (xe - xb > 120) K.text(xc, y0 + (yH - y0) / 2 + 6, 'H = ' + MK.f(st.H, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 18 });
      K.line(xm, y0 + 34, xb, y0 + 34, { stroke: C.orange, 'stroke-width': 2.5 }); K.line(xe, y0 + 34, xm + mw, y0 + 34, { stroke: C.orange, 'stroke-width': 2.5 });
      if (xb - xm > 70) { K.text((xm + xb) / 2, y0 + 26, MK.f(t.side, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.orange }); K.text((xe + xm + mw) / 2, y0 + 26, MK.f(t.side, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.orange }); }
      K.line(xm, y0 + mh + 22, xm + mw, y0 + mh + 22, { stroke: C.muted, 'stroke-width': 2 });
      K.text(xm + mw / 2, y0 + mh + 48, 'W = ' + MK.f(t.W, 1) + ' m' + (st.sym ? ' (dùng nửa: ' + MK.f(t.Whalf, 1) + ' m)' : ''), { 'text-anchor': 'middle', 'font-size': 18 });
      K.text(xm + mw - 8, y0 + mh - 10, 'D = ' + MK.f(t.D, 1) + ' m', { 'text-anchor': 'end', 'font-size': 18 });
      if (st.L < t.D) K.text(xe + 8, yL + 20, 'chân tường −' + MK.f(st.L, 1), { 'font-size': 16, fill: C.blue, opacity: (xm + mw - xe > 140) ? 1 : 0 });
      out('side', MK.f(t.side, 1) + ' m'); out('W', MK.f(t.W, 1) + ' m'); out('Wh', MK.f(t.Whalf, 1) + ' m'); out('D', MK.f(t.D, 1) + ' m');
      out('dc', t.dungDc ? 'lớp cứng Dc' : t.boQuaDc ? 'bỏ qua Dc (cần > L + 1)' : 'quy tắc kinh nghiệm');
      out('le', MK.f(t.le, 2) + ' m' + (st.sym ? ' (mô hình nửa)' : ''));
    }
    draw(); el.__debug = function () { return { st: st, t: tinh(st) }; };
  });
})();
