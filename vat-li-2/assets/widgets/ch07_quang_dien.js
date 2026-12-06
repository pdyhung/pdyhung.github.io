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

  GeoWidget.register('ch07_quang_dien', function (ui, el) {
    var MET = { cs: ['Xesi', 2.1], na: ['Natri', 2.3], zn: ['Kẽm', 4.3], cu: ['Đồng', 4.7] };
    var D0 = { m: 'na', f: 7.0, I: 50, U: 0 };
    var st = { m: D0.m, f: D0.f, I: D0.I, U: D0.U, play: false, last: 0, ph: 0 };
    var s1, s2, s3;
    ui.select({ label: 'Kim loại tấm K', value: st.m, options: Object.keys(MET).map(function (k) { return [k, MET[k][0] + ' (A = ' + f(MET[k][1], 1) + ' eV)']; }), onChange: function (v) { st.m = v; refresh(); } });
    s1 = ui.slider({ label: 'Tần số ánh sáng f', min: 3, max: 16, step: 0.1, value: st.f, decimals: 1, unit: '×10¹⁴ Hz', onInput: function (v) { st.f = v; refresh(); } });
    s2 = ui.slider({ label: 'Cường độ sáng', min: 10, max: 100, step: 10, value: st.I, decimals: 0, unit: '%', onInput: function (v) { st.I = v; refresh(); } });
    s3 = ui.slider({ label: 'Hiệu điện thế anot so với K: U', min: -4, max: 4, step: 0.1, value: st.U, decimals: 1, unit: 'V', onInput: function (v) { st.U = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chiếu sáng', function () { st.play = !st.play; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.play = false; st.m = D0.m; st.f = D0.f; st.I = D0.I; st.U = D0.U; s1.set(D0.f); s2.set(D0.I); s3.set(D0.U); var s = ui.side.querySelector('select'); if (s) s.value = 'na'; refresh(); }, 'btn secondary');
    var out = ui.readout([['E', 'Năng lượng photon hf'], ['A', 'Công thoát A'], ['K', 'K_max = hf − A'], ['f0', 'Tần số giới hạn f₀ ; λ₀'], ['Uh', 'Hiệu điện thế hãm U_h'], ['I', 'Dòng quang điện (so với bão hòa ở 100 %)'], ['lam', 'Bước sóng ánh sáng λ'], ['st', 'Trạng thái']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 5.5, 23, -5.5], axis: false, grid: false, aria: 'Tế bào quang điện và đồ thị động năng cực đại theo tần số', hint: 'Bên trái: tế bào quang điện · Bên phải: đồ thị K_max theo f (các đường song song, hệ số góc h)' });
    function A() { return MET[st.m][1]; }
    function E() { return H * st.f * 1e14 / QE; }
    function K() { return Math.max(0, E() - A()); }
    function emit() { return E() > A(); }
    function Ires() { var k = K(); if (k <= 0) return 0; var g = st.U >= 0 ? 1 - 0.5 * Math.exp(-st.U / 0.5) : (-st.U < k ? 0.5 * Math.pow(1 - (-st.U) / k, 2) : 0); return st.I * g; }
    function lamNm() { return CL / (st.f * 1e14) * 1e9; }
    var GX = function (fv) { return 12.5 + fv * 0.6; }, GY = function (k) { return -4 + k * 1.4; };
    function turn() { var k = K(); return (k > 0 && st.U < 0 && k + st.U < 0) ? k / (-st.U) : 1; }
    function pos(i) {
      var s = ((st.ph + i / 12) % 1 + 1) % 1, t = turn(), d = 6.5;
      var p = t < 1 ? t * d * (1 - Math.pow(2 * s - 1, 2)) : d * s;
      return [1.3 + p, -2.6 + ((i * 7) % 12) * 0.47];
    }
    function nE() { return Math.round(st.I / 100 * 12); }
    function refresh() {
      var k = K(), f0 = A() * QE / H / 1e14;
      out('E', f(E(), 3) + ' eV');
      out('A', f(A(), 2) + ' eV');
      out('K', k > 0 ? f(k, 3) + ' eV' : '0 (không có quang điện)');
      out('f0', f(f0, 2) + '×10¹⁴ Hz ; ' + f(HC / A(), 0) + ' nm');
      out('Uh', k > 0 ? f(k, 3) + ' V' : '—');
      out('I', k > 0 ? f(Ires(), 1) + ' %' : '0');
      out('lam', f(lamNm(), 0) + ' nm');
      out('st', !emit() ? 'f < f₀: electron không bật ra dù sáng mạnh' : st.U < 0 && -st.U >= k ? 'U ≤ −U_h: dòng bị triệt tiêu' : 'electron bật ra, về anot');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('polygon', [[0.8, -3.2], [1.3, -3.2], [1.3, 3.2], [0.8, 3.2]], { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[8.0, -3.2], [8.5, -3.2], [8.5, 3.2], [8.0, 3.2]], { fillColor: C.fillGreen, fillOpacity: 1, borders: { strokeColor: C.green, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [0.4, 3.6, 'K (tấm kim loại)'], { color: C.blue, fontSize: 12, fixed: true });
      board.create('text', [7.5, 3.6, 'anot'], { color: C.green, fontSize: 12, fixed: true });
      board.create('text', [3.6, -4.1, function () { return 'U = ' + (st.U > 0 ? '+' : '') + f(st.U, 1) + ' V'; }], { color: C.text, fontSize: 13, fixed: true });
      for (var r = 0; r < 4; r++) {
        (function (r) {
          board.create('arrow', [[-1.8, 4.6 - r * 0.9 + 0.2], [0.7, 1.8 - r * 1.2]], { strokeColor: function () { var l = lamNm(); return spec(l); }, strokeWidth: function () { return 1 + st.I / 100 * 3; }, fixed: true, highlight: false });
        })(r);
      }
      for (var i = 0; i < 12; i++) {
        (function (i) {
          board.create('point', [function () { return pos(i)[0]; }, function () { return pos(i)[1]; }], { name: '', size: 3, color: C.blue, fillColor: C.blue, strokeColor: C.text, fixed: true, label: { visible: false }, visible: function () { return K() > 0 && i < nE(); } });
        })(i);
      }
      board.create('segment', [[12.5, -4], [22.1, -4]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[12.5, -4], [12.5, 4.6]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      [0, 4, 8, 12, 16].forEach(function (v) { board.create('text', [GX(v) - 0.2, -4.6, v + ''], { color: C.muted, fontSize: 12, fixed: true }); });
      [0, 2, 4].forEach(function (v) { board.create('text', [11.6, GY(v) - 0.1, v + ''], { color: C.muted, fontSize: 12, fixed: true }); });
      board.create('text', [16, -5.2, 'f (×10¹⁴ Hz)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [12.6, 4.9, 'K cực đại (eV)'], { color: C.muted, fontSize: 12, fixed: true });
      Object.keys(MET).forEach(function (k) {
        var a = MET[k][1];
        board.create('functiongraph', [function (x) { return GY(H * (x - 12.5) / 0.6 * 1e14 / QE - a); }, function () { return GX(a * QE / H / 1e14); }, GX(16)], { strokeColor: C.muted, strokeWidth: 1, dash: 2, highlight: false, visible: function () { return k !== st.m; } });
      });
      board.create('functiongraph', [function (x) { return GY(E0((x - 12.5) / 0.6) - A()); }, function () { return GX(A() * QE / H / 1e14); }, GX(16)], { strokeColor: C.orange, strokeWidth: 3.5, highlight: false });
      function E0(x) { return H * x * 1e14 / QE; }
      board.create('point', [function () { return GX(A() * QE / H / 1e14); }, -4], { name: '', size: 5, color: C.green, fixed: true, label: { visible: false } });
      board.create('text', [function () { return GX(A() * QE / H / 1e14) - 0.5; }, -3.5, 'f₀'], { color: C.green, fontSize: 13, fixed: true });
      board.create('point', [function () { return GX(st.f); }, function () { return GY(K()); }], { name: '', size: 6, color: C.red, fillColor: C.red, strokeColor: C.text, fixed: true, label: { visible: false } });
      fitTo(B, -3, 5.5, 23, -5.5); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.play) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = (now - st.last) / 1000; st.last = now;
        st.ph = (st.ph + dt * 0.35) % 1;
        if (B.board) B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { m: st.m, f: st.f, I: st.I, U: st.U, E: E(), A: A(), K: K(), f0: A() * QE / H, lam0: HC / A(), Uh: K() }; };
  });
})();
