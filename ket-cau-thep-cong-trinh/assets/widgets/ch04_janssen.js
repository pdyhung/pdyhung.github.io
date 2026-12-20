(function () {
  'use strict';
  /* Áp lực vật liệu rời trong xilô tròn theo Janssen: ρ = D/4, k = tan²(45° − φ/2), μ = tanδ.
     p_h(z) = γρ/μ·(1 − e^(−μkz/ρ)), p_v = p_h/k; so với p_h = kγz (không kể ma sát thành).
     Lực ma sát cộng dồn trên 1 m chu vi n = (γz − p_v)ρ; thành: kéo vòng N = p_h r, ổn định σ = 1,3n/t ≤ cEt/r (c = 0,1 minh họa). */
  GeoWidget.register('ch04_janssen', function (ui, el) {
    var L4 = GeoWidget.ch04, f = L4.f;
    var D0 = L4.cfg(el, { D: 6, H: 24, g: 8, phi: 30, mu: 0.4, pv: false });
    var st = JSON.parse(JSON.stringify(D0)), E = 2.1e5, CC = 0.1;
    var sD = ui.slider({ label: 'Đường kính xilô D', min: 2, max: 20, step: 0.5, value: st.D, decimals: 1, unit: 'm', onInput: function (v) { st.D = v; redraw(); } });
    var sH = ui.slider({ label: 'Chiều cao vật liệu H', min: 3, max: 50, step: 0.5, value: st.H, decimals: 1, unit: 'm', onInput: function (v) { st.H = v; redraw(); } });
    var sg = ui.slider({ label: 'Trọng lượng riêng γ', min: 5, max: 16, step: 0.5, value: st.g, decimals: 1, unit: 'kN/m³', onInput: function (v) { st.g = v; redraw(); } });
    var sp = ui.slider({ label: 'Góc ma sát trong φ', min: 20, max: 45, step: 1, value: st.phi, unit: '°', onInput: function (v) { st.phi = v; redraw(); } });
    var sm = ui.slider({ label: 'Hệ số ma sát với thành μ = tan δ', min: 0.2, max: 0.7, step: 0.01, value: st.mu, decimals: 2, unit: '', onInput: function (v) { st.mu = v; redraw(); } });
    var cv = ui.checkbox('Hiện áp lực đứng p_v và trọng lượng cột γz', st.pv, function (v) { st.pv = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D0)); sD.set(st.D); sH.set(st.H); sg.set(st.g); sp.set(st.phi); sm.set(st.mu); cv.checked = st.pv; redraw(); }, 'btn secondary');
    var out = ui.readout([['k', 'k ; ρ = D/4'], ['ph', 'p_h ở đáy: Janssen ; không kể ma sát kγH'], ['lim', 'Giới hạn γρ/μ ; tỉ số Janssen/kγH'], ['pv', 'p_v ở đáy ; γH'], ['n', 'Lực nén thành do ma sát n (tiêu chuẩn)'], ['t', 't theo kéo vòng ; theo ổn định (γQ = 1,3)']]);
    var g = {};
    function ph(z) { return st.g * g.rho / st.mu * (1 - Math.exp(-st.mu * g.k * z / g.rho)); }
    function solve() {
      g.k = Math.pow(Math.tan((45 - st.phi / 2) * Math.PI / 180), 2); g.rho = st.D / 4;
      g.ph = ph(st.H); g.pv = g.ph / g.k; g.lin = g.k * st.g * st.H; g.lim = st.g * g.rho / st.mu;
      g.n = (st.g * st.H - g.pv) * g.rho;
      var r = st.D / 2 * 1000;
      g.th = 1.3 * g.ph * st.D / 2 / 168;
      g.ts = Math.sqrt(1.3 * g.n * r / (CC * E));
    }
    var B = GeoWidget.board2d(ui, { bbox: [-7.2, 4.8, 7.2, -4.8], axis: false, grid: false, ratio: 0.66, maxH: 460,
      hint: 'Trái: xilô và áp lực ngang lên thành (Janssen), ma sát kéo thành xuống · Phải: áp lực theo độ sâu z (trục z hướng xuống)', aria: 'Áp lực trong xilô theo Janssen' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), i, yT = 3.7, yB = -3.9, s = Math.min((yT - yB) / st.H, 3.0 / st.D), cx = -4.6;
      var w = st.D * s / 2, Yz = function (z) { return yT - z * s; };
      M.poly([[cx - w, yT], [cx + w, yT], [cx + w, Yz(st.H)], [cx - w, Yz(st.H)]], { fill: C.fillOrange, color: C.fillOrange, width: 0 });
      M.line([cx - w, yT + 0.3], [cx - w, Yz(st.H)], { color: C.text, width: 3 }); M.line([cx + w, yT + 0.3], [cx + w, Yz(st.H)], { color: C.text, width: 3 });
      M.line([cx - w, Yz(st.H)], [cx - 0.15, Yz(st.H) - Math.min(0.8, w)], { color: C.text, width: 3 }); M.line([cx + w, Yz(st.H)], [cx + 0.15, Yz(st.H) - Math.min(0.8, w)], { color: C.text, width: 3 });
      var kk = 1.3 / Math.max(g.lim, g.ph, 1e-9);
      for (i = 1; i <= 6; i++) {
        var z = st.H * i / 6.3, L = Math.min(ph(z) * kk, 0.85 * w);
        L4.arrow(board, C, [cx + w - L, Yz(z)], [cx + w - 0.03, Yz(z)], { color: C.blue, width: 1.8, size: 3 });
        L4.arrow(board, C, [cx - w + L, Yz(z)], [cx - w + 0.03, Yz(z)], { color: C.blue, width: 1.8, size: 3 });
        L4.arrow(board, C, [cx + w + 0.12, Yz(z) + 0.18], [cx + w + 0.12, Yz(z) - 0.25], { color: C.green, width: 1.5, size: 3 });
      }
      M.text([cx + w + 0.3, Yz(st.H * 0.45)], 'μ·p_h', { color: C.green, size: 12, ax: 'left' });
      M.text([cx, yT + 0.5], 'D = ' + f(st.D, 1) + ' m', { size: 12 });
      // biểu đồ áp lực theo độ sâu
      var gx0 = -0.6, gx1 = 6.4, pm = Math.max(g.lin, g.lim) * 1.08;
      if (st.pv) pm = Math.max(pm, st.g * st.H * 1.05);
      var kx = (gx1 - gx0) / pm, ky = (yT - yB) / st.H, X = function (p) { return gx0 + p * kx; }, Y = function (z) { return yT - z * ky; };
      M.line([gx0, yT], [gx1, yT], { color: C.text, width: 1.2 }); M.line([gx0, yT], [gx0, yB - 0.2], { color: C.text, width: 1.2 });
      M.text([gx1, yT + 0.75], 'p (kPa)', { color: C.muted, size: 12, ax: 'right' }); M.text([gx0 - 0.15, yB], 'z = ' + f(st.H, 1) + ' m', { color: C.muted, size: 11, ax: 'right' });
      M.text([gx0 - 0.15, yT], '0', { color: C.muted, size: 11, ax: 'right' });
      var stp = pm > 200 ? 50 : pm > 80 ? 20 : 10;
      for (var pv = stp; pv < pm; pv += stp) { M.line([X(pv), yT], [X(pv), yT + 0.1], { color: C.text, width: 1 }); M.text([X(pv), yT + 0.3], String(pv), { color: C.muted, size: 10 }); }
      var xs = [], ys = [], xv = [], yv = [];
      for (i = 0; i <= 100; i++) { var zz = st.H * i / 100, q = ph(zz); xs.push(X(q)); ys.push(Y(zz)); xv.push(X(q / g.k)); yv.push(Y(zz)); }
      M.line([X(0), Y(0)], [X(g.lin), Y(st.H)], { color: C.orange, width: 2, dash: 2 });
      M.line([X(g.lim), yT], [X(g.lim), yB], { color: C.muted, width: 1.2, dash: 1 });
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      M.text([X(g.lim) + 0.08, yB + 0.3], 'γρ/μ', { color: C.muted, size: 11, ax: 'left' });
      M.text([X(g.ph) - 0.1, yB - 0.3], f(g.ph, 1), { color: C.blue, size: 12, ax: 'right' });
      M.text([Math.min(X(g.lin), gx1) + 0.05, yB + 0.05], 'kγz: ' + f(g.lin, 1), { color: C.orange, size: 12, ax: 'left' });
      M.text([X(ph(st.H * 0.55)) - 0.15, Y(st.H * 0.55)], 'p_h Janssen', { color: C.blue, size: 12, ax: 'right' });
      if (st.pv) {
        board.create('curve', [xv, yv], { strokeColor: C.green, strokeWidth: 2.5, fixed: true, highlight: false });
        M.line([X(0), Y(0)], [X(st.g * st.H), Y(st.H)], { color: C.purple, width: 1.8, dash: 2 });
        M.text([X(g.pv) + 0.1, Y(st.H * 0.85)], 'p_v', { color: C.green, size: 12, ax: 'left' });
        M.text([X(st.g * st.H) - 0.1, Y(st.H) + 0.35], 'γz', { color: C.purple, size: 12, ax: 'right' });
      }
    }
    function redraw() {
      solve();
      out('k', f(g.k, 4) + ' ; ' + f(g.rho, 2) + ' m');
      out('ph', f(g.ph, 2) + ' ; ' + f(g.lin, 2) + ' kPa');
      out('lim', f(g.lim, 2) + ' kPa ; ' + f(g.ph / g.lin, 3));
      out('pv', f(g.pv, 1) + ' ; ' + f(st.g * st.H, 1) + ' kPa');
      out('n', f(g.n, 1) + ' kN/m');
      out('t', f(g.th, 2) + ' ; ' + f(g.ts, 2) + ' mm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
