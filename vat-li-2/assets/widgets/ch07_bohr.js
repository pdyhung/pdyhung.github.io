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

  GeoWidget.register('ch07_bohr', function (ui, el) {
    var D0 = { ni: 3, nf: 2 };
    var st = { ni: D0.ni, nf: D0.nf, s: 0, play: false, last: 0, phase: 0 };
    var A1 = 0.0529;
    function En(n) { return -13.6 / (n * n); }
    function Rd(n) { return 0.35 * n * n; }
    function Yl(n) { return 0.9 * En(n) + 5; }
    var s1, s2;
    s1 = ui.slider({ label: 'Mức đầu n (lúc đầu)', min: 1, max: 5, step: 1, value: st.ni, decimals: 0, onInput: function (v) { st.ni = Math.round(v); st.s = 0; st.play = false; refresh(); } });
    s2 = ui.slider({ label: 'Mức sau n′ (lúc sau)', min: 1, max: 5, step: 1, value: st.nf, decimals: 0, onInput: function (v) { st.nf = Math.round(v); st.s = 0; st.play = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chuyển mức', function () { st.s = 0; st.play = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.play = false; st.s = 0; st.ni = D0.ni; st.nf = D0.nf; s1.set(D0.ni); s2.set(D0.nf); refresh(); }, 'btn secondary');
    var out = ui.readout([['E', 'Năng lượng E_n → E_n′'], ['dE', 'ΔE = |E_n′ − E_n|'], ['kind', 'Quá trình'], ['lam', 'Photon: bước sóng λ ; tần số f'], ['r', 'Bán kính r_n → r_n′'], ['ion', 'Năng lượng ion hóa từ mức đầu'], ['state', 'Trạng thái mức đầu']]);
    var B = GeoWidget.board2d(ui, { bbox: [-15, 10, 15, -10], axis: false, grid: false, aria: 'Giản đồ mức năng lượng hidro và quỹ đạo Bohr với electron chuyển mức', hint: 'Chọn mức đầu và mức sau rồi bấm ▶ · Quỹ đạo vẽ đúng tỉ lệ r_n = n²·r₁ (đến n = 5)' });
    function refresh() {
      var ei = En(st.ni), ef = En(st.nf), dE = Math.abs(ef - ei);
      out('E', f(ei, 2) + ' eV → ' + f(ef, 2) + ' eV');
      out('dE', f(dE, 3) + ' eV');
      out('kind', st.nf < st.ni ? 'phát xạ: phát photon' : st.nf > st.ni ? 'hấp thụ: cần photon / va chạm' : 'không chuyển mức');
      out('lam', dE > 0 ? f(HC / dE, 1) + ' nm ; ' + f(dE * QE / H / 1e14, 3) + '×10¹⁴ Hz' : '—');
      out('r', f(A1 * st.ni * st.ni, 4) + ' nm → ' + f(A1 * st.nf * st.nf, 4) + ' nm');
      out('ion', f(13.6 / (st.ni * st.ni), 2) + ' eV');
      out('state', st.ni === 1 ? 'cơ bản (n = 1)' : 'kích thích (n = ' + st.ni + ')');
      if (B && B.board) B.board.update();
    }
    function ease(s) { return s * s * (3 - 2 * s); }
    function rEl() { return Rd(st.ni) + (Rd(st.nf) - Rd(st.ni)) * ease(st.s); }
    function rho() { var emit = st.nf < st.ni; if (emit) return st.s > 0.3 ? 4 + (st.s - 0.3) / 0.7 * 8 : null; return st.s < 0.7 ? 12 - st.s / 0.7 * 8 : null; }
    function draw(board, C) {
      var cx = 6, cy = 0;
      board.create('segment', [[-14, Yl(1000)], [-8, Yl(1000)]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('text', [-14.6, Yl(1000) + 0.3, 'n = ∞ (E = 0)'], { color: C.muted, fontSize: 12, fixed: true });
      for (var n = 1; n <= 5; n++) {
        (function (n) {
          board.create('segment', [[-14, Yl(n)], [-8, Yl(n)]], { strokeColor: C.text, strokeWidth: 2.5, fixed: true, highlight: false });
          board.create('text', [n >= 4 ? -7.8 : -14.6, Yl(n) + (n === 4 ? -0.6 : n === 5 ? 0.35 : 0.3), 'n = ' + n + '   ' + f(En(n), 2) + ' eV'], { color: C.text, fontSize: 12, fixed: true });
          board.create('circle', [[cx, cy], Rd(n)], { strokeColor: C.muted, strokeWidth: 1.2, dash: 2, fillColor: 'none', fixed: true, highlight: false });
          board.create('text', [cx + Rd(n) * 0.707 + 0.1, cy - Rd(n) * 0.707 - 0.2, 'n=' + n], { color: C.muted, fontSize: 11, fixed: true });
        })(n);
      }
      board.create('arrow', [[-8.6, function () { return Yl(st.ni); }], [-8.6, function () { return Yl(st.nf); }]], { strokeColor: function () { return st.nf < st.ni ? C.orange : C.blue; }, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return st.nf !== st.ni; } });
      board.create('point', [-8.6, function () { return Yl(st.ni); }], { name: '', size: 5, color: C.green, fixed: true, label: { visible: false } });
      board.create('point', [cx, cy], { name: '', size: 6, color: C.red, fixed: true, label: { visible: false } });
      board.create('text', [cx + 0.4, cy + 0.3, '+'], { color: C.red, fontSize: 14, fixed: true });
      board.create('point', [function () { return cx + rEl() * Math.cos(st.phase); }, function () { return cy + rEl() * Math.sin(st.phase); }], { name: '', size: 5, color: C.blue, fillColor: C.blue, strokeColor: C.text, fixed: true, label: { visible: false } });
      board.create('point', [function () { var p = rho(); return p == null ? 100 : cx + p * Math.cos(2.27); }, function () { var p = rho(); return p == null ? 100 : cy + p * Math.sin(2.27); }], { name: '', size: 5, color: C.orange, fillColor: C.red, strokeColor: C.text, fixed: true, label: { visible: false } });
      board.create('text', [function () { var p = rho(); return p == null ? 100 : cx + p * Math.cos(2.27) + 0.4; }, function () { var p = rho(); return p == null ? 100 : cy + p * Math.sin(2.27); }, 'photon'], { color: C.red, fontSize: 12, fixed: true });
      fitTo(B, -15, 10, 15, -10); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.play) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = (now - st.last) / 1000; st.last = now;
        st.s = Math.min(1, st.s + dt / 2.5); st.phase += dt * 3;
        if (st.s >= 1) st.play = false;
        if (B.board) B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { ni: st.ni, nf: st.nf, Ei: En(st.ni), Ef: En(st.nf), dE: Math.abs(En(st.nf) - En(st.ni)), lam: HC / Math.abs(En(st.nf) - En(st.ni)), s: st.s }; };
  });
})();
