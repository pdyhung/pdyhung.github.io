/* ch09_tham_tuong.js — Thấm ổn định quanh chân tường vây (PK.seep, lưới d = 1 m): dải cột áp, hướng dòng, gradien thoát, hệ số an toàn chống đẩy trồi */
(function () {
  'use strict';
  GeoWidget.register('ch09_tham_tuong', function (ui, el) {
    var st = { B2: 16, toe: 27, dh: 10, T: 29, k: 1, gs: 19.5 }, W = PK.GW, last = null;
    var g1 = ui.group('Hình học (số nguyên mét)');
    [['B2', 'Nửa bề rộng hố B/2 (m)', 4, 24, 1], ['toe', 'Chân tường, tính từ mực nước ngoài (m)', 3, 39, 1], ['dh', 'Mực nước trong hố thấp hơn ngoài (m)', 1, 30, 1], ['T', 'Đáy lớp thấm, từ mực nước ngoài (m)', 4, 40, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = Math.round(v); draw(); } }, g1); });
    var g2 = ui.group('Đất');
    ui.number({ label: 'Hệ số thấm k (m/ngày)', value: st.k, min: 0.001, max: 100, step: 0.1, onChange: function (v) { st.k = v; draw(); } }, g2);
    ui.number({ label: 'γsat của cát (kN/m³)', value: st.gs, min: 17, max: 23, step: 0.1, onChange: function (v) { st.gs = v; draw(); } }, g2);
    var out = ui.readout([['ck', 'Kiểm tra dữ liệu'], ['q', 'Lưu lượng một bên tường'], ['q2', 'Hai bên tường (cả hố)'], ['h', 'Cột áp tại chân tường'], ['u', 'u tại chân tường (bộ giải)'], ['ul', 'u tại chân tường (tuyến tính)'], ['ie', 'Gradien thoát trung bình'], ['ic', 'Gradien tới hạn'], ['fs', 'Hệ số an toàn chống đẩy trồi']]);
    var K = MK.svg(ui, 600, 360, draw);
    function band(t, dark) { var n = Math.min(9, Math.max(0, Math.floor(t * 10))); return dark ? 'hsl(210,55%,' + (18 + n * 5.5) + '%)' : 'hsl(210,75%,' + (92 - n * 6.5) + '%)'; }
    function draw() {
      var C = K.C(); K.clear(); var R = Math.max(30, 3 * st.B2), msg = '';
      if (st.dh >= st.toe - 1) msg = 'Chân tường phải sâu hơn đáy hố ít nhất 2 m'; else if (st.toe > st.T - 1) msg = 'Chân tường phải cách đáy lớp thấm ít nhất 1 m'; else if (st.dh >= st.T) msg = 'Mực nước trong hố phải nằm trong lớp thấm';
      if (msg) { K.text(300, 190, msg, { 'text-anchor': 'middle', 'font-size': 20, fill: C.red }); out('ck', msg); ['q', 'q2', 'h', 'u', 'ul', 'ie', 'ic', 'fs'].forEach(function (k) { out(k, '—'); }); return; }
      var r = PK.seep({ B2: st.B2, R: R, toe: st.toe, dh: st.dh, T: st.T, d: 1 }); last = r;
      var nl = r.iw, nx = r.h[0].length, nz = r.h.length, sc = Math.min(560 / (nl + (nx - nl)), 270 / nz), x0 = 20, y0 = 50, i, j;
      for (j = 0; j < nz; j++) { var i0 = 0; while (i0 < nx) { if (r.h[j][i0] === null) { i0++; continue; } var b = band(-r.h[j][i0] / st.dh, C.dark), i1 = i0; while (i1 + 1 < nx && r.h[j][i1 + 1] !== null && band(-r.h[j][i1 + 1] / st.dh, C.dark) === b) i1++; K.el('rect', { x: x0 + i0 * sc - 0.3, y: y0 + j * sc - 0.3, width: (i1 - i0 + 1) * sc + 0.6, height: sc + 0.6, fill: b }); i0 = i1 + 1; } }
      for (j = 2; j < nz - 1; j += 3) for (i = 2; i < nx - 1; i += 4) {
        var a = r.h[j][i - 1], b2 = r.h[j][i + 1], c = r.h[j - 1][i], d = r.h[j + 1][i]; if (a === null || b2 === null || c === null || d === null || r.h[j][i] === null) continue;
        if ((i === nl - 1 || i === nl) && j < r.jt) continue; var vx = -(b2 - a), vy = -(d - c), m = Math.sqrt(vx * vx + vy * vy); if (m < 1e-4) continue;
        var cx = x0 + (i + 0.5) * sc, cy = y0 + (j + 0.5) * sc, L = 11; K.arrow(cx - vx / m * L / 2, cy - vy / m * L / 2, cx + vx / m * L / 2, cy + vy / m * L / 2, C.text, 1.6);
      }
      var xw = x0 + nl * sc; K.line(xw, y0, xw, y0 + r.jt * sc, { stroke: C.text, 'stroke-width': 6 });
      K.line(x0, y0 + nz * sc, x0 + nx * sc, y0 + nz * sc, { stroke: C.text, 'stroke-width': 3 });
      K.line(xw + 6, y0 - 2, x0 + nx * sc, y0 - 2, { stroke: C.blue, 'stroke-width': 3, 'stroke-dasharray': '8 5' }); K.line(x0, y0 + r.je * sc, xw - 6, y0 + r.je * sc, { stroke: C.blue, 'stroke-width': 3, 'stroke-dasharray': '8 5' });
      K.text(x0 + nx * sc, y0 - 10, 'mực nước ngoài', { 'text-anchor': 'end', 'font-size': 16, fill: C.blue }); K.text(x0 + 6, y0 + r.je * sc - 8, 'nước trong hố', { 'font-size': 16, fill: C.blue });
      K.text(x0 + 6, y0 + r.je * sc / 2 + 6, 'hố đào', { 'font-size': 16, fill: C.muted }); K.circle(xw, y0 + r.jt * sc, 6, { fill: C.red });
      K.text(xw + 12, y0 + r.jt * sc + 5, 'chân tường', { 'font-size': 16, fill: C.red }); K.text(x0 + nx * sc, y0 + nz * sc + 24, 'đáy lớp thấm (không thấm)', { 'text-anchor': 'end', 'font-size': 16, fill: C.muted });
      K.text(x0, 18, 'Cột áp: nhạt = cao (0), đậm = thấp (−' + MK.f(st.dh, 0) + ' m), mỗi dải ' + MK.f(st.dh / 10, 2) + ' m', { 'font-size': 16, fill: C.muted }); K.text(x0, 38, 'Mũi tên chỉ hướng dòng thấm', { 'font-size': 16, fill: C.muted });
      var q = st.k * r.qk, uT = W * (st.toe + r.hToe), hb = st.toe, hf = st.toe - st.dh, ul = 2 * W * hb * hf / (hb + hf), ic = (st.gs - W) / W, fs = ic / r.iExit;
      out('ck', 'Đạt'); out('q', MK.f(q, 2) + ' m³/ngày/m'); out('q2', MK.f(2 * q, 2) + ' m³/ngày/m'); out('h', MK.f(r.hToe, 2) + ' m'); out('u', MK.f(uT, 1) + ' kN/m²'); out('ul', MK.f(ul, 1) + ' kN/m²');
      out('ie', MK.f(r.iExit, 3)); out('ic', MK.f(ic, 3)); out('fs', MK.f(fs, 2));
    }
    draw(); el.__debug = function () { return { st: st, r: last && { qk: last.qk, hToe: last.hToe, iExit: last.iExit } }; };
  });
})();
