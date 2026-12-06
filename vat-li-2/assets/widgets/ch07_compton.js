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

  GeoWidget.register('ch07_compton', function (ui, el) {
    var ME = 9.11e-31, LC = H / (ME * CL) * 1e12;   /* pm */
    var D0 = { lam: 20, th: 90 };
    var st = { lam: D0.lam, th: D0.th };
    var s1, s2;
    s1 = ui.slider({ label: 'Bước sóng photon tới λ', min: 1, max: 100, step: 1, value: st.lam, decimals: 0, unit: 'pm', onInput: function (v) { st.lam = v; refresh(); } });
    s2 = ui.slider({ label: 'Góc tán xạ θ của photon', min: 0, max: 180, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.lam = D0.lam; st.th = D0.th; s1.set(D0.lam); s2.set(D0.th); refresh(); }, 'btn secondary');
    var out = ui.readout([['dl', 'Độ dịch Δλ = λ_C(1 − cosθ)'], ['l2', 'Bước sóng sau tán xạ λ′'], ['E1', 'Năng lượng photon tới E'], ['E2', 'Năng lượng photon tán xạ E′'], ['K', 'Động năng electron giật lùi K = E − E′'], ['phi', 'Góc giật lùi φ của electron'], ['pe', 'Động lượng electron p_e']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5.5, 7, -5.5], axis: false, grid: false, aria: 'Photon tán xạ trên electron: photon bị lệch góc θ, electron giật lùi góc φ', hint: 'Đổi λ và θ · sóng xanh: photon tới · sóng cam: photon tán xạ · mũi tên lục: electron' });
    function l2() { return st.lam + LC * (1 - Math.cos(st.th * RAD)); }
    var RAD = Math.PI / 180;
    function phi() { var r = l2() / st.lam; return Math.atan2(Math.sin(st.th * RAD), r - Math.cos(st.th * RAD)) / RAD; }
    function Ek(l) { return HC / l; }   /* keV khi l tính pm: 1240 eV·nm = 1240 keV·pm */
    function pe() { var p = H / (st.lam * 1e-12), q = H / (l2() * 1e-12), x = p - q * Math.cos(st.th * RAD), y = q * Math.sin(st.th * RAD); return Math.hypot(x, y); }
    function sci(x) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return f(m, 2) + '×10' + sup(e); }
    function refresh() {
      out('dl', f(l2() - st.lam, 3) + ' pm  (λ_C = ' + f(LC, 2) + ' pm)');
      out('l2', f(l2(), 2) + ' pm');
      out('E1', f(Ek(st.lam), 2) + ' keV');
      out('E2', f(Ek(l2()), 2) + ' keV');
      out('K', f(Ek(st.lam) - Ek(l2()), 2) + ' keV');
      out('phi', f(phi(), 1) + '°  (dưới trục Ox)');
      out('pe', sci(pe()) + ' kg·m/s');
      if (B && B.board) B.board.update();
    }
    function wave(board, ang, len, lamVis, amp, col, from, vis) {
      var c = Math.cos(ang), s = Math.sin(ang);
      board.create('curve', [function (t) { return from[0] + t * c - amp() * Math.sin(2 * Math.PI * t / lamVis()) * s; }, function (t) { return from[1] + t * s + amp() * Math.sin(2 * Math.PI * t / lamVis()) * c; }, 0, len], { strokeColor: col, strokeWidth: 2.5, highlight: false, visible: vis || true });
    }
    function draw(board, C) {
      var vv = function () { return 0.03 * st.lam; };
      var lv2 = function () { return 0.03 * l2(); };
      var amp = function () { return 0.28; };
      board.create('curve', [function (t) { return -6.2 + t; }, function (t) { return 0.28 * Math.sin(2 * Math.PI * t / vv()); }, 0, 6.2], { strokeColor: C.blue, strokeWidth: 2.5, highlight: false });
      board.create('arrow', [[-0.9, 0], [-0.05, 0]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('curve', [function (t) { var a = st.th * RAD; return t * Math.cos(a) - 0.28 * Math.sin(2 * Math.PI * t / lv2()) * Math.sin(a); }, function (t) { var a = st.th * RAD; return t * Math.sin(a) + 0.28 * Math.sin(2 * Math.PI * t / lv2()) * Math.cos(a); }, 0, 5], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      board.create('arrow', [[0, 0], [function () { var p = pe() / 1.2e-23; p = Math.max(0.4, Math.min(5, p * 3)); return p * Math.cos(-phi() * RAD); }, function () { var p = pe() / 1.2e-23; p = Math.max(0.4, Math.min(5, p * 3)); return p * Math.sin(-phi() * RAD); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('point', [0, 0], { name: '', size: 7, color: C.purple, fillColor: C.purple, strokeColor: C.text, fixed: true, label: { visible: false } });
      board.create('text', [-0.3, -0.7, 'e⁻ (đứng yên)'], { color: C.purple, fontSize: 12, fixed: true });
      board.create('text', [-6.5, 1.0, function () { return 'photon tới λ = ' + f(st.lam, 0) + ' pm'; }], { color: C.blue, fontSize: 13, fixed: true });
      board.create('text', [function () { return 4.6 * Math.cos(st.th * RAD) + 0.2; }, function () { return 4.6 * Math.sin(st.th * RAD) + 0.4; }, function () { return 'λ′ = ' + f(l2(), 2) + ' pm'; }], { color: C.orange, fontSize: 13, fixed: true });
      board.create('text', [function () { return 2.2 * Math.cos(-phi() * RAD) + 0.3; }, function () { return 2.2 * Math.sin(-phi() * RAD) - 0.5; }, function () { return 'φ = ' + f(phi(), 1) + '°'; }], { color: C.green, fontSize: 13, fixed: true });
      board.create('sector', [[0, 0], [1.6, 0], [function () { return 1.6 * Math.cos(st.th * RAD); }, function () { return 1.6 * Math.sin(st.th * RAD); }]], { fillColor: C.fillOrange, strokeColor: C.orange, strokeWidth: 1, highlight: false, fixed: true, visible: function () { return st.th > 1; } });
      board.create('text', [1.3, 0.35, 'θ'], { color: C.orange, fontSize: 13, fixed: true });
      fitTo(B, -7, 5.5, 7, -5.5); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { lam: st.lam, th: st.th, dl: l2() - st.lam, l2: l2(), E1: Ek(st.lam), E2: Ek(l2()), K: Ek(st.lam) - Ek(l2()), phi: phi(), LC: LC }; };
  });
})();
