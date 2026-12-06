(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var H = 6.63e-34, CL = 3.00e8, QE = 1.60e-19, HC = 1240;
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function spec(l) {
    var r = 0, g = 0, b = 0, k = 1;
    if (l < 380) return '#8a5cf6';
    if (l > 780) return '#b0413e';
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else { r = 1; }
    if (l < 420) k = 0.4 + 0.6 * (l - 380) / 40; else if (l > 700) k = 0.4 + 0.6 * (780 - l) / 80;
    var c = function (v) { return Math.round(255 * Math.pow(v * k, 0.8)); };
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }

  GeoWidget.register('ch07_photon', function (ui, el) {
    var TY = { photon: ['Photon (ánh sáng)', 0], electron: ['Electron', 9.11e-31], proton: ['Proton', 1.67e-27], ball: ['Quả bóng tennis 0,057 kg', 0.057] };
    var D0 = { type: 'photon', lam: 500, v: 1.0, vb: 30 };
    var st = { type: D0.type, lam: D0.lam, v: D0.v, vb: D0.vb };
    var s1, s2, s3;
    ui.select({ label: 'Đối tượng', value: st.type, options: Object.keys(TY).map(function (k) { return [k, TY[k][0]]; }), onChange: function (v) { st.type = v; refresh(); } });
    s1 = ui.slider({ label: 'Photon: bước sóng λ', min: 100, max: 1500, step: 10, value: st.lam, decimals: 0, unit: 'nm', onInput: function (v) { st.lam = v; refresh(); } });
    s2 = ui.slider({ label: 'Electron / proton: tốc độ v', min: 0.1, max: 30, step: 0.1, value: st.v, decimals: 1, unit: '×10⁶ m/s', onInput: function (v) { st.v = v; refresh(); } });
    s3 = ui.slider({ label: 'Quả bóng: tốc độ v', min: 1, max: 60, step: 1, value: st.vb, decimals: 0, unit: 'm/s', onInput: function (v) { st.vb = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.type = D0.type; st.lam = D0.lam; st.v = D0.v; st.vb = D0.vb; s1.set(D0.lam); s2.set(D0.v); s3.set(D0.vb); var s = ui.side.querySelector('select'); if (s) s.value = 'photon'; refresh(); }, 'btn secondary');
    var out = ui.readout([['f', 'Tần số f = c/λ (photon)'], ['E', 'Năng lượng (photon hf; hạt: động năng)'], ['p', 'Động lượng p'], ['lam', 'Bước sóng λ'], ['cmp', 'So với nguyên tử (≈ 0,1 nm)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-38, 4.6, -2, -2.4], axis: false, grid: false, keepAspect: false, aria: 'Thang lôgarit của bước sóng từ hạt nhân đến ánh sáng nhìn thấy và bước sóng của hạt', hint: 'Trục là log10(λ / 1 m). Mũi tên đỏ chỉ bước sóng của đối tượng đang chọn' });
    function calc() {
      var o = {};
      if (st.type === 'photon') { o.lam = st.lam * 1e-9; o.p = H / o.lam; o.E = HC / st.lam; o.f = CL / o.lam; }
      else { var m = TY[st.type][1], v = st.type === 'ball' ? st.vb : st.v * 1e6; o.p = m * v; o.lam = H / o.p; o.E = 0.5 * m * v * v / QE; o.f = null; }
      return o;
    }
    function sci(x) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return f(m, 2) + '×10' + sup(e); }
    function refresh() {
      var o = calc();
      out('f', o.f == null ? '—' : f(o.f / 1e14, 3) + '×10¹⁴ Hz');
      out('E', st.type === 'ball' ? sci(o.E * QE) + ' J' : (o.E >= 1e4 ? f(o.E / 1e3, 2) + ' keV' : f(o.E, 3) + ' eV'));
      out('p', sci(o.p) + ' kg·m/s');
      out('lam', o.lam >= 1e-7 ? f(o.lam * 1e9, 1) + ' nm' : (o.lam >= 1e-12 ? f(o.lam * 1e9, 4) + ' nm' : sci(o.lam) + ' m'));
      out('cmp', f(o.lam / 1e-10, 3) + ' lần' + (o.lam < 1e-12 ? ' (không thể quan sát)' : ''));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[-37, 0], [-3, 0]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      for (var e = -35; e <= -5; e += 5) {
        board.create('segment', [[e, -0.15], [e, 0.15]], { strokeColor: C.text, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('text', [e - 1.3, -0.6, '10' + sup(e)], { color: C.muted, fontSize: 12, fixed: true });
      }
      board.create('text', [-37, -1.6, 'λ (m)'], { color: C.muted, fontSize: 13, fixed: true });
      board.create('polygon', [[Math.log10(380e-9), -0.5], [Math.log10(780e-9), -0.5], [Math.log10(780e-9), 0.5], [Math.log10(380e-9), 0.5]], { fillColor: C.fillOrange, fillOpacity: 1, borders: { strokeColor: C.orange, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [-9.5, -1.4, 'ánh sáng nhìn thấy'], { color: C.orange, fontSize: 12, fixed: true });
      board.create('segment', [[-10, -0.4], [-10, 0.9]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('text', [-15.5, 1.9, 'nguyên tử 10⁻¹⁰ m'], { color: C.green, fontSize: 12, fixed: true });
      board.create('segment', [[-15, -0.4], [-15, 0.9]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      board.create('text', [-23.5, 1.9, 'hạt nhân 10⁻¹⁵ m'], { color: C.purple, fontSize: 12, fixed: true });
      var L = function () { return Math.max(-36, Math.min(-3.6, Math.log10(calc().lam))); };
      board.create('arrow', [[L, 3.2], [L, 0.1]], { strokeColor: C.red, strokeWidth: 3.5, fixed: true, highlight: false });
      board.create('text', [function () { return Math.min(L() - 1, -12); }, 4.0, function () { var o = calc(); return 'λ = ' + (o.lam >= 1e-9 ? f(o.lam * 1e9, 1) + ' nm' : sci(o.lam) + ' m'); }], { color: C.red, fontSize: 14, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { var o = calc(); return { type: st.type, lam: o.lam, p: o.p, E: o.E, f: o.f }; };
  });
})();
