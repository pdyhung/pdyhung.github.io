(function () {
  'use strict';
  /* Cupôn sườn – vòng: n sườn giống nhau tựa khớp lên vòng chân (bán kính R) và tì vào vòng đỉnh (bán kính r0) ở cao độ f.
     Mỗi sườn như nửa vòm ba khớp: V = q·(2π/n)(R² − r0²)/2 + G0/n;
     H·f = q·(2π/n)∫(R − r) r dr + (G0/n)(R − r0)  (lấy mômen quanh khớp chân).
     Vòng chịu n lực hướng tâm H: lực vòng N = H / (2 sin(π/n)) ≈ nH/(2π); vòng đỉnh nén, vòng chân kéo. */
  GeoWidget.register('ch02_cupon', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { D: cfg.D || 60, f: cfg.f || 10, n: cfg.n || 24, q: cfg.q != null ? cfg.q : 1.2, r0: cfg.r0 != null ? cfg.r0 : 3, G0: cfg.G0 || 0 };
    var st = JSON.parse(JSON.stringify(D));
    var sD = ui.slider({ label: 'Đường kính cupôn D = 2R', min: 20, max: 120, step: 2, value: st.D, unit: 'm', onInput: function (v) { st.D = v; st.r0 = Math.min(st.r0, v / 6); sr.set(st.r0); redraw(); } });
    var sf = ui.slider({ label: 'Chiều cao cupôn f', min: 3, max: 40, step: 0.5, value: st.f, decimals: 1, unit: 'm', onInput: function (v) { st.f = v; redraw(); } });
    var sn = ui.slider({ label: 'Số sườn n', min: 8, max: 48, step: 2, value: st.n, unit: '', onInput: function (v) { st.n = v; redraw(); } });
    var sq = ui.slider({ label: 'Tải tính toán q (trên mặt bằng)', min: 0.2, max: 4, step: 0.1, value: st.q, decimals: 1, unit: 'kN/m²', onInput: function (v) { st.q = v; redraw(); } });
    var sr = ui.slider({ label: 'Bán kính vòng đỉnh r₀', min: 1, max: 20, step: 0.5, value: st.r0, decimals: 1, unit: 'm', onInput: function (v) { st.r0 = Math.min(v, st.D / 6); redraw(); } });
    var sG = ui.slider({ label: 'Tải đèn trời trên vòng đỉnh G₀ (tổng)', min: 0, max: 600, step: 10, value: st.G0, unit: 'kN', onInput: function (v) { st.G0 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sD.set(st.D); sf.set(st.f); sn.set(st.n); sq.set(st.q); sr.set(st.r0); sG.set(st.G0); redraw(); }, 'btn secondary');
    var out = ui.readout([['W', 'Tổng tải lên cupôn'], ['V', 'Phản lực đứng mỗi sườn V'], ['H', 'Lực xô ngang mỗi sườn H'], ['N0', 'Lực vòng đỉnh (nén)'], ['N1', 'Lực vòng chân (kéo)'], ['ap', 'Gần đúng nH/(2π)']]);
    var g = {};
    function solve() {
      var R = st.D / 2, r0 = st.r0, k = st.q * 2 * Math.PI / st.n;
      function I(r) { return R * r * r / 2 - r * r * r / 3; }
      g.R = R;
      g.W = st.q * Math.PI * (R * R - r0 * r0) + st.G0;
      g.V = k * (R * R - r0 * r0) / 2 + st.G0 / st.n;
      g.Mb = k * (I(R) - I(r0)) + st.G0 / st.n * (R - r0);
      g.H = g.Mb / st.f;
      g.N = g.H / (2 * Math.sin(Math.PI / st.n));
      g.ap = st.n * g.H / (2 * Math.PI);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-40, 40, 110, -35], axis: false, grid: false, ratio: 0.58, maxH: 480,
      hint: 'Trái: mặt cắt đứng qua hai sườn · Phải: mặt bằng (vùng tô: diện chịu tải của một sườn) · Xanh dương: nén · Xanh lá: kéo', aria: 'Cupôn sườn và vòng: lực xô của sườn, lực vòng đỉnh và vòng chân' });
    function rib(r) { var t = (r - st.r0) / (g.R - st.r0); return st.f * (1 - t * t); }
    function draw(board, C) {
      var R = g.R, r0 = st.r0, Mh = GeoWidget.mech(board, C), u = R / 22, i;
      // --- mặt cắt đứng ---
      [-1, 1].forEach(function (s) {
        var xs = [], ys = [];
        for (i = 0; i <= 60; i++) { var r = r0 + (R - r0) * i / 60; xs.push(s * r); ys.push(rib(r)); }
        board.create('curve', [xs, ys], { strokeColor: C.text, strokeWidth: 3.5, fixed: true, highlight: false });
        Mh.pin([s * R, 0], u * 0.9);
      });
      Mh.poly([[-r0, st.f - u * 0.5], [r0, st.f - u * 0.5], [r0, st.f + u * 0.5], [-r0, st.f + u * 0.5]], { fill: C.fillBlue, color: C.blue, width: 2 });
      Mh.line([-R, 0], [R, 0], { color: C.green, width: 2, dash: 2 });
      Mh.text([0, -u * 1.5], 'vòng chân (kéo)', { color: C.green, size: 12 });
      Mh.text([0, st.f + u * 4.6], 'vòng đỉnh (nén)', { color: C.blue, size: 12 });
      if (st.q > 0) GeoWidget.ch02.loadRow(board, C, r0, R, function (x) { return rib(x) + u * 0.4; }, u * 2.2, 'q', { gap: u * 2.4, size: 13 });
      // lực lên sườn phải: tại vòng đỉnh (vòng đẩy sườn ra ngoài) và tại chân (gối giữ sườn vào trong)
      Mh.force([r0 - u * 0.2 - u * 4, st.f], [r0 - u * 0.2, st.f], '', { color: C.blue, width: 2.5 });
      Mh.text([r0 - u * 2.6, st.f - u * 1.3], 'H', { color: C.blue, size: 13 });
      Mh.force([R + u * 4.6, u * 0.3], [R + u * 0.5, u * 0.3], 'H', { color: C.green, width: 2.5, labelAt: [R + u * 2.8, u * 1.4], fontSize: 13 });
      Mh.force([R + u * 1.2, -u * 4.6], [R + u * 1.2, -u * 1.4], 'V', { color: C.green, width: 2.5, labelAt: [R + u * 2.6, -u * 3.6], fontSize: 13 });
      Mh.dim([-R, 0], [R, 0], 'D = ' + st.D + ' m', [0, -u * 4.2], { size: 12 });
      Mh.line([-R - u * 2.5, 0], [-R - u * 2.5, st.f], { color: C.muted, width: 1, dash: 2 });
      Mh.text([-R - u * 3.8, st.f / 2], 'f', { color: C.muted, size: 13 });
      // --- mặt bằng ---
      var cx = R * 2.2 + u * 3, cy = st.f / 2 - R * 0.1;
      var a1 = -Math.PI / st.n, a2 = Math.PI / st.n, sec = [];
      for (i = 0; i <= 12; i++) { var a = a1 + (a2 - a1) * i / 12; sec.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      for (i = 12; i >= 0; i--) { var b = a1 + (a2 - a1) * i / 12; sec.push([cx + r0 * Math.cos(b), cy + r0 * Math.sin(b)]); }
      board.create('polygon', sec, { fixed: true, highlight: false, fillColor: C.fillOrange, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('circle', [[cx, cy], R], { fixed: true, highlight: false, strokeColor: C.green, strokeWidth: 3, fillOpacity: 0 });
      board.create('circle', [[cx, cy], r0], { fixed: true, highlight: false, strokeColor: C.blue, strokeWidth: 3, fillColor: C.fillBlue, fillOpacity: 1 });
      for (i = 0; i < st.n; i++) {
        var t = 2 * Math.PI * (i + 0.5) / st.n;
        Mh.line([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t)], [cx + R * Math.cos(t), cy + R * Math.sin(t)], { color: C.text, width: st.n > 30 ? 1.2 : 1.8 });
      }
      Mh.text([cx, cy + R + u * 1.6], 'mặt bằng: ' + st.n + ' sườn', { color: C.muted, size: 12 });
      Mh.text([cx, cy - R - u * 3.2], 'vòng đỉnh −' + GeoWidget.fmt(g.N, 0) + ' kN · vòng chân +' + GeoWidget.fmt(g.N, 0) + ' kN', { color: C.text, size: 12 });
    }
    var lastBB = '';
    function redraw() {
      solve();
      var f1 = function (x) { return GeoWidget.fmt(x, Math.abs(x) >= 100 ? 1 : 2); };
      out('W', f1(g.W) + ' kN'); out('V', f1(g.V) + ' kN'); out('H', f1(g.H) + ' kN');
      out('N0', '−' + f1(g.N) + ' kN'); out('N1', '+' + f1(g.N) + ' kN'); out('ap', f1(g.ap) + ' kN');
      if (B) {
        var R = st.D / 2, u = R / 22, top = Math.max(st.f + u * 6.5, st.f / 2 + R * 1.05), bot = Math.min(-u * 6.5, st.f / 2 - R * 1.1 - u * 4.5);
        var bb = [-R - u * 5, top, 3.2 * R + u * 6, bot];
        bb = GeoWidget.ch02.fit(ui, bb, 0.58, 480); var s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
        B.build(draw);
      }
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
