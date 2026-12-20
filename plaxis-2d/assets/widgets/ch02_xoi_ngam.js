/* ch02_xoi_ngam.js — Xói ngầm: gradien ra sát tường từ bộ giải sai phân PK.seep so với gradien tới hạn i_c = γ′/γw. Mặc định là DA1 */
(function () {
  'use strict';
  GeoWidget.register('ch02_xoi_ngam', function (ui, el) {
    var st = { B: 32, H: 13, L: 30, gwl: 3, T: 32, gs: 19.5, k: 2 }, cache = null;
    var g = ui.group('Hố, tường và nước');
    [['B', 'Bề rộng hố B (m)', 4, 80, 1], ['H', 'Độ sâu đào H (m)', 2, 30, 0.5], ['L', 'Chiều dài tường L (m)', 4, 50, 0.5], ['gwl', 'Mực nước ngoài, độ sâu (m)', 0, 10, 0.5], ['T', 'Độ sâu đáy lớp thấm T (m)', 5, 60, 1], ['gs', 'γsat của đất đáy hố (kN/m³)', 15, 23, 0.1], ['k', 'Hệ số thấm k (m/ngày)', 0.001, 100, 0.1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['dh', 'Chênh cột nước Δh'], ['ia', 'Gradien trung bình Δh / đường thấm'], ['ie', 'Gradien ra sát tường (bộ giải)'], ['ic', 'Gradien tới hạn i_c = γ′/γw'], ['fs', 'FS = i_c / i_ra'], ['q', 'Lưu lượng vào hố (cả hai bên)'], ['kl', 'Kết luận']]);
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(); K.clear(); var dh = st.H - st.gwl, toe = st.L - st.gwl, Tw = st.T - st.gwl, why = null;
      if (dh <= 0.5) why = 'Cần đáy hố sâu hơn mực nước ngoài ít nhất 0,5 m (H − mực nước)'; else if (toe <= dh + 0.5) why = 'Chân tường phải sâu hơn đáy hố ít nhất 0,5 m (L > H)'; else if (Tw <= toe + 0.5) why = 'Đáy lớp thấm T phải sâu hơn chân tường ít nhất 0,5 m';
      if (why) { K.text(300, 200, why, { 'text-anchor': 'middle', 'font-size': 20, fill: C.red }); ['dh', 'ia', 'ie', 'ic', 'fs', 'q'].forEach(function (k) { out(k, '—'); }); out('kl', why); return; }
      var d = 1, R = 40, sol = PK.seep({ B2: st.B / 2, R: R, toe: toe, dh: dh, T: Tw, d: d }), nx = sol.xs.length, nz = sol.zs.length, x0 = 30, sc = Math.min(540 / (nx * d), 330 / (nz * d)), y0 = 40, i, j;
      for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { var h = sol.h[j][i]; if (h === null) continue; var t = Math.max(0, Math.min(1, (h + dh) / dh)); K.el('rect', { x: x0 + i * d * sc, y: y0 + j * d * sc, width: d * sc + 0.6, height: d * sc + 0.6, fill: 'hsl(' + (215 - 190 * t) + ',70%,' + (C.dark ? 40 : 62) + '%)', stroke: 'none' }); }
      var xw = x0 + sol.iw * d * sc;
      K.line(xw, y0, xw, y0 + toe * sc, { stroke: C.text, 'stroke-width': 6 });
      K.line(x0, y0 + Tw * sc, x0 + nx * d * sc, y0 + Tw * sc, { stroke: C.text, 'stroke-width': 3 });
      K.text(x0 + 6, y0 + dh * sc - 8, 'đáy hố', { 'font-size': 18, fill: C.text }); K.text(x0 + nx * d * sc - 4, y0 - 10, 'mực nước ngoài', { 'text-anchor': 'end', 'font-size': 18, fill: C.blue });
      K.text(x0 + nx * d * sc - 4, y0 + Tw * sc - 8, 'lớp không thấm', { 'text-anchor': 'end', 'font-size': 18 });
      K.text(xw - 8, y0 + toe * sc - 6, 'chân tường', { 'font-size': 18, 'text-anchor': 'end' });
      var ic = (st.gs - PK.GW) / PK.GW, ie = sol.iExit, ia = dh / (toe + toe - dh), fs = ie > 0 ? ic / ie : Infinity;
      out('dh', MK.f(dh, 1) + ' m'); out('ia', MK.f(ia, 3)); out('ie', MK.f(ie, 3)); out('ic', MK.f(ic, 3)); out('fs', MK.f(fs, 2)); out('q', MK.f(2 * st.k * sol.qk, 1) + ' m³/ngày trên 1 m dài hố');
      out('kl', fs >= 2 ? 'Dự trữ tốt' : (fs >= 1.5 ? 'Tạm đạt, theo dõi' : (fs >= 1 ? 'Sát nguy cơ xói ngầm' : 'Đất đáy hố bị đẩy trồi')));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
