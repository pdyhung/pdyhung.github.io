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

  GeoWidget.register('ch07_vat_den', function (ui, el) {
    var KB = 1.38e-23, SG = 5.67e-8, WB = 2.898e-3;
    var D0 = { T: 5800, A: 1.0, rj: false };
    var st = { T: D0.T, A: D0.A, rj: D0.rj, X: 2500 };
    var sT, nA, cb;
    ui.select({ label: 'Vật mẫu', value: '5800', options: [['5800', 'Mặt Trời (5800 K)'], ['3000', 'Dây tóc bóng đèn (3000 K)'], ['2000', 'Than hồng (2000 K)'], ['310', 'Cơ thể người (310 K)'], ['10000', 'Sao xanh – trắng (10000 K)']], onChange: function (v) { st.T = +v; sT.set(st.T); refresh(); } });
    sT = ui.slider({ label: 'Nhiệt độ T', min: 200, max: 10000, step: 10, value: st.T, decimals: 0, unit: 'K', onInput: function (v) { st.T = v; refresh(); } });
    var grp = ui.group('Diện tích bề mặt');
    nA = ui.number({ label: 'Diện tích A (m²)', value: st.A, min: 0.01, max: 1e6, step: 0.1, onChange: function (v) { st.A = v; refresh(); } }, grp);
    cb = ui.checkbox('Hiện đường cổ điển Rayleigh–Jeans (đứt nét đỏ)', st.rj, function (v) { st.rj = !!v; refresh(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.T = D0.T; st.A = D0.A; st.rj = D0.rj; sT.set(D0.T); if (nA && nA.set) nA.set(D0.A); var ss = ui.side.querySelector('select'); if (ss) ss.value = '5800'; var c = ui.side.querySelector('input[type=checkbox]'); if (c) c.checked = false; refresh(); }, 'btn secondary');
    var out = ui.readout([['lmax', 'λ_max = 2,898·10⁻³ / T'], ['reg', 'Đỉnh phổ nằm ở vùng'], ['pk', 'Giá trị đỉnh M_λ'], ['PA', 'P/A = σT⁴'], ['P', 'Công suất P = σAT⁴'], ['vis', 'Phần công suất ở vùng nhìn thấy']]);
    var B = GeoWidget.board2d(ui, { bbox: [0, 1.3, 2500, -0.4], axis: false, grid: false, keepAspect: false, aria: 'Phổ bức xạ vật đen theo bước sóng ứng với nhiệt độ T', hint: 'Trục dọc chuẩn hóa theo đỉnh để thấy dạng đường cong; giá trị tuyệt đối xem ở bảng số đo' });
    function Mraw(lm, T) { if (lm <= 0) return 0; var x = H * CL / (lm * KB * T); if (x > 700) return 0; return 2 * Math.PI * H * CL * CL / Math.pow(lm, 5) / (Math.exp(x) - 1); }
    function lmax() { return WB / st.T; }
    function peak() { return Mraw(lmax(), st.T); }
    function y(xnm) { return Mraw(xnm * 1e-9, st.T) / peak(); }
    function yrj(xnm) { var lm = xnm * 1e-9; return lm <= 0 ? 0 : 2 * Math.PI * CL * KB * st.T / Math.pow(lm, 4) / peak(); }
    function visFrac() { var a = 380e-9, b = 780e-9, n = 200, s = 0, h = (b - a) / n; for (var i = 0; i <= n; i++) { var w = (i === 0 || i === n) ? 0.5 : 1; s += w * Mraw(a + i * h, st.T); } return s * h / (SG * Math.pow(st.T, 4)); }
    function sci(x) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return f(m, 2) + '×10' + sup(e); }
    function nice(v) { var s = v > 5000 ? 1000 : 100; return Math.ceil(v / s) * s; }
    function refresh() {
      st.X = Math.max(1500, nice(5 * lmax() * 1e9));
      var lm = lmax() * 1e9;
      out('lmax', lm >= 1000 ? f(lm / 1000, 2) + ' μm' : f(lm, 1) + ' nm');
      out('reg', lm < 380 ? 'tử ngoại' : lm <= 780 ? 'nhìn thấy' : 'hồng ngoại');
      out('pk', sci(peak() * 1e-6) + ' W/m² trên μm');
      out('PA', sci(SG * Math.pow(st.T, 4)) + ' W/m²');
      out('P', sci(SG * st.A * Math.pow(st.T, 4)) + ' W');
      out('vis', f(visFrac() * 100, 1) + ' %');
      if (B && B.board) { B.board.setBoundingBox([0, 1.3, st.X, -0.4], false); B.board.update(); }
    }
    function draw(board, C) {
      var X = function () { return st.X; };
      for (var i = 0; i < 8; i++) {
        (function (i) {
          board.create('polygon', [[380 + 50 * i, 0], [430 + 50 * i, 0], [430 + 50 * i, 1.3], [380 + 50 * i, 1.3]], { fillColor: spec(405 + 50 * i), fillOpacity: 0.28, borders: { strokeWidth: 0, visible: false }, vertices: { visible: false }, fixed: true, highlight: false });
        })(i);
      }
      board.create('segment', [[0, 0], [X, 0]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      for (var k = 0; k <= 5; k++) {
        (function (k) {
          board.create('text', [function () { return X() * k / 5 - X() * 0.012; }, -0.1, function () { var v = X() * k / 5; return v >= 5000 ? f(v / 1000, 0) + ' μm' : f(v, 0); }], { color: C.muted, fontSize: 12, fixed: true });
        })(k);
      }
      board.create('text', [function () { return X() * 0.78; }, -0.25, 'λ (nm; μm khi lớn)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [function () { return X() * 0.012; }, 1.22, 'Mλ / Mλ,đỉnh   (dải màu = vùng nhìn thấy 380–780 nm)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('functiongraph', [function (x) { return Math.min(y(x), 1.4); }, 0, X], { strokeColor: C.orange, strokeWidth: 3.5, highlight: false });
      board.create('functiongraph', [function (x) { return Math.min(yrj(x), 3); }, 1, X], { strokeColor: C.red, strokeWidth: 2, dash: 2, highlight: false, visible: function () { return st.rj; } });
      board.create('segment', [[function () { return lmax() * 1e9; }, 0], [function () { return lmax() * 1e9; }, 1.05]], { strokeColor: C.purple, strokeWidth: 1.8, dash: 3, fixed: true, highlight: false });
      board.create('text', [function () { return lmax() * 1e9 + X() * 0.012; }, 1.08, function () { var l = lmax() * 1e9; return 'λmax = ' + (l >= 1000 ? f(l / 1000, 2) + ' μm' : f(l, 0) + ' nm'); }], { color: C.purple, fontSize: 13, fixed: true });
      board.create('text', [function () { return X() * 0.55; }, 0.55, function () { return st.rj ? 'đường đỏ: lí thuyết cổ điển → ∞ khi λ → 0' : ''; }], { color: C.red, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { T: st.T, A: st.A, lmax_nm: lmax() * 1e9, PA: SG * Math.pow(st.T, 4), P: SG * st.A * Math.pow(st.T, 4), vis: visFrac() }; };
  });
})();
