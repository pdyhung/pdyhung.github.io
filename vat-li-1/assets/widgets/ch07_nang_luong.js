/* ch07_nang_luong.js — Năng lượng dao động điều hòa: E = ½kA², U = ½kx², K = E − U; tắt dần (định tính). */
(function () {
  'use strict';
  var PI = Math.PI;
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };

  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var bd = B.board, A = bd.canvasWidth / bd.canvasHeight, w = x1 - x0, h = y1 - y0;
    if (w / h > A) h = w / A; else w = h * A;
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    bd.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  function zig(x0, y0, x1, y1, n, amp) {   // đường lò xo từ (x0,y0) tới (x1,y1)
    return [function (s) { var dx = x1() - x0(), dy = y1() - y0(), L = Math.hypot(dx, dy) || 1, p = (s * n) % 1, z = (s < 0.08 || s > 0.92) ? 0 : (p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4);
      return x0() + dx * s - dy / L * amp * z; },
    function (s) { var dx = x1() - x0(), dy = y1() - y0(), L = Math.hypot(dx, dy) || 1, p = (s * n) % 1, z = (s < 0.08 || s > 0.92) ? 0 : (p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4);
      return y0() + dy * s + dx / L * amp * z; }, 0, 1];
  }

  GeoWidget.register('ch07_nang_luong', function (ui, el) {
    var D0 = { k: 200, m: 0.5, A: 0.1, x: 0.05, g: 0 };
    var st = { k: D0.k, m: D0.m, A: D0.A, g: D0.g, n: 0, playing: false, last: 0, showKU: true };
    var P = { W: 36, H: 14, wide: true, sp: [0, 3, 10, 11], ex: [12, 1.5, 23, 12], et: [25, 1.5, 36, 12] };
    function w() { return Math.sqrt(st.k / st.m); }
    function T() { return 2 * Math.PI / w(); }
    function env(n) { return st.A * Math.exp(-st.g * n * T()); }
    function X(n) { return env(n) * Math.cos(2 * Math.PI * n); }
    function V(n) { var t = n * T(); return -env(n) * (w() * Math.sin(2 * Math.PI * n) + st.g * Math.cos(2 * Math.PI * n)); }
    function U(n) { return 0.5 * st.k * X(n) * X(n); }
    function Kn(n) { return 0.5 * st.m * V(n) * V(n); }
    function E0() { return 0.5 * st.k * st.A * st.A; }
    function nFromX(x) {
      if (st.g === 0) return Math.acos(Math.max(-1, Math.min(1, x / st.A))) / (2 * PI);
      var best = 0, bd = 1e9;
      for (var i = 0; i <= 400; i++) { var n = i / 400, d = Math.abs(X(n) - x); if (d < bd - 1e-12) { bd = d; best = n; } }
      return best;
    }
    n0();
    function n0() { st.n = nFromX(D0.x); }
    var sk = ui.slider({ label: 'Độ cứng k', min: 50, max: 400, step: 10, value: st.k, decimals: 0, unit: 'N/m', onInput: function (v) { st.k = v; refresh(); } });
    var sm = ui.slider({ label: 'Khối lượng m', min: 0.1, max: 2, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var sA = ui.slider({ label: 'Biên độ A', min: 0.02, max: 0.2, step: 0.01, value: st.A, decimals: 2, unit: 'm', onInput: function (v) { st.A = v; refresh(); } });
    var sx = ui.slider({ label: 'Li độ x (kéo để đặt vị trí)', min: -0.2, max: 0.2, step: 0.01, value: D0.x, decimals: 2, unit: 'm', onInput: function (v) { st.playing = false; st.n = nFromX(Math.max(-st.A, Math.min(st.A, v))); refresh(); } });
    var sg = ui.slider({ label: 'Ma sát: hệ số tắt dần γ (0 = không ma sát)', min: 0, max: 1, step: 0.05, value: st.g, decimals: 2, unit: '1/s', onInput: function (v) { st.g = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy từ t = 0', function () { st.n = 0; st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.k = D0.k; st.m = D0.m; st.A = D0.A; st.g = D0.g; sk.set(D0.k); sm.set(D0.m); sA.set(D0.A); sg.set(D0.g); sx.set(D0.x); n0(); refresh(); }, 'btn secondary');
    ui.checkbox('Đánh dấu vị trí K = U', true, function (v) { st.showKU = v; if (B && B.board) B.board.update(); }, row);
    var out = ui.readout([['E', 'Cơ năng E = ½kA²'], ['x', 'Li độ x'], ['U', 'Thế năng U = ½kx²'], ['K', 'Động năng K = ½mv²'], ['sum', 'K + U'], ['v', 'Vận tốc v'], ['vf', 'v = ω√(A² − x²) (không ma sát)'], ['KU', 'Vị trí K = U: x = ±A/√2'], ['vm', 'v_max = Aω']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 15, 37, -1], axis: false, grid: false, ratio: 0.5, maxH: 480, aria: 'Con lắc lò xo, đồ thị năng lượng theo li độ và theo thời gian', hint: 'Kéo li độ x hoặc bấm ▶ · Cam: thế năng, xanh: động năng' });
    function layout() {
      var A = B.board.canvasWidth / B.board.canvasHeight;
      if (A >= 1.5) P = { W: 36, H: 14, wide: true, sp: [0, 3, 10, 11], ex: [12, 1.5, 23, 12], et: [25, 1.5, 36, 12] };
      else P = { W: 24, H: 17, wide: false, sp: [0, 11, 24, 17], ex: [0, 0.5, 11, 8.5], et: [13, 0.5, 24, 8.5] };
      fitTo(B, -1, -2.6, P.W + 1, P.H + 0.8);
    }
    function refresh() {
      var n = st.n, a = env(n), x = X(n), Ex = E0();
      out('E', f(Ex, 3) + ' J'); out('x', f(x, 3) + ' m'); out('U', f(U(n), 3) + ' J'); out('K', f(Kn(n), 3) + ' J');
      out('sum', f(U(n) + Kn(n), 3) + ' J' + (st.g > 0 ? ' (giảm dần vì ma sát)' : ''));
      out('v', f(V(n), 3) + ' m/s');
      out('vf', st.g > 0 ? '— (có ma sát)' : f(w() * Math.sqrt(Math.max(0, st.A * st.A - x * x)), 3) + ' m/s (độ lớn)');
      out('KU', '±' + f(st.A / Math.SQRT2, 3) + ' m'); out('vm', f(st.A * w(), 3) + ' m/s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
            var bsx = function () { return (P.wide ? 5.5 : 12) + X(st.n) * 17; };
      var yb = function () { return P.sp[1]; };
      var yy = function () { return P.wide ? 4.2 : 14.6; };
      board.create('segment', [[function () { return P.sp[0] + 0.5; }, function () { return yy() - 0.9; }], [function () { return P.sp[2] - 0.2; }, function () { return yy() - 0.9; }]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[function () { return P.sp[0] + 0.5; }, function () { return yy() - 0.9; }], [function () { return P.sp[0] + 0.5; }, function () { return yy() + 1.6; }]], { strokeColor: C.muted, strokeWidth: 5, fixed: true, highlight: false });
      board.create('curve', zig(function () { return P.sp[0] + 0.5; }, function () { return yy(); }, function () { return bsx() - 0.9; }, function () { return yy(); }, 9, 0.5), { strokeColor: C.text, strokeWidth: 2, highlight: false });
      board.create('polygon', [[function () { return bsx() - 0.9; }, function () { return yy() - 0.9; }], [function () { return bsx() + 0.9; }, function () { return yy() - 0.9; }], [function () { return bsx() + 0.9; }, function () { return yy() + 0.9; }], [function () { return bsx() - 0.9; }, function () { return yy() + 0.9; }]], { fillColor: C.blue, fillOpacity: 0.85, borders: { strokeColor: C.blue }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[function () { return P.wide ? 5.5 : 12; }, function () { return yy() - 1.3; }], [function () { return P.wide ? 5.5 : 12; }, function () { return yy() + 1.6; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      /* thanh năng lượng K, U ngay dưới lò xo */
      var by0 = function () { return yy() - 2.6; };
      var bw = function () { return (P.wide ? 9 : 10) / Math.max(E0(), 1e-9); };
      board.create('polygon', [[function () { return P.sp[0] + 0.5; }, function () { return by0(); }], [function () { return P.sp[0] + 0.5 + U(st.n) * bw(); }, function () { return by0(); }], [function () { return P.sp[0] + 0.5 + U(st.n) * bw(); }, function () { return by0() - 0.8; }], [function () { return P.sp[0] + 0.5; }, function () { return by0() - 0.8; }]], { fillColor: C.orange, fillOpacity: 0.85, borders: { strokeColor: C.orange }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[function () { return P.sp[0] + 0.5; }, function () { return by0() - 1; }], [function () { return P.sp[0] + 0.5 + Kn(st.n) * bw(); }, function () { return by0() - 1; }], [function () { return P.sp[0] + 0.5 + Kn(st.n) * bw(); }, function () { return by0() - 1.8; }], [function () { return P.sp[0] + 0.5; }, function () { return by0() - 1.8; }]], { fillColor: C.green, fillOpacity: 0.85, borders: { strokeColor: C.green }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [function () { return P.sp[0] + 0.5; }, function () { return by0() + 0.3; }, function () { return 'U = ' + f(U(st.n), 2) + ' J'; }], { color: C.orange, fontSize: 12, fixed: true });
      board.create('text', [function () { return P.sp[0] + 0.5; }, function () { return by0() - 2.4; }, function () { return 'K = ' + f(Kn(st.n), 2) + ' J'; }], { color: C.green, fontSize: 12, fixed: true });
      /* đồ thị năng lượng theo li độ */
      var ex = function () { return P.ex; }, xm = function () { return ex()[0] + (ex()[2] - ex()[0]) / 2; }, ys = function () { return (ex()[3] - ex()[1] - 1.8) / (E0() * 1.1 || 1); }, X0 = function (x) { return xm() + x / (st.A * 1.15) * (ex()[2] - ex()[0]) / 2; }, Y0 = function (e) { return ex()[1] + e * ys(); };
      board.create('segment', [[function () { return ex()[0]; }, function () { return Y0(0); }], [function () { return ex()[2]; }, function () { return Y0(0); }]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
      board.create('segment', [[xm, function () { return Y0(0); }], [xm, function () { return Y0(E0() * 1.1); }]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
      board.create('curve', [function (u) { return X0((2 * u - 1) * st.A); }, function (u) { var x = (2 * u - 1) * st.A; return Y0(0.5 * st.k * x * x); }, 0, 1], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      board.create('segment', [[function () { return X0(-st.A * 1.1); }, function () { return Y0(E0()); }], [function () { return X0(st.A * 1.1); }, function () { return Y0(E0()); }]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      [-1, 1].forEach(function (s) {
        board.create('segment', [[function () { return X0(s * st.A / Math.SQRT2); }, function () { return Y0(0); }], [function () { return X0(s * st.A / Math.SQRT2); }, function () { return Y0(E0()); }]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false, visible: function () { return st.showKU; } });
      });
      board.create('segment', [[function () { return X0(X(st.n)); }, function () { return Y0(0); }], [function () { return X0(X(st.n)); }, function () { return Y0(U(st.n)); }]], { strokeColor: C.orange, strokeWidth: 5, fixed: true, highlight: false });
      board.create('segment', [[function () { return X0(X(st.n)); }, function () { return Y0(U(st.n)); }], [function () { return X0(X(st.n)); }, function () { return Y0(U(st.n) + Kn(st.n)); }]], { strokeColor: C.green, strokeWidth: 5, fixed: true, highlight: false });
      board.create('point', [function () { return X0(X(st.n)); }, function () { return Y0(U(st.n)); }], { name: '', size: 5, color: C.text, fixed: true });
      board.create('text', [function () { return ex()[0]; }, function () { return ex()[3] - 0.1; }, 'Theo li độ x'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [function () { return X0(st.A * 0.0) + 0.2; }, function () { return Y0(E0()) + 0.3; }, 'E'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [function () { return X0(-st.A) - 1; }, function () { return Y0(0) - 0.7; }, '−A'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [function () { return X0(st.A) - 0.4; }, function () { return Y0(0) - 0.7; }, 'A'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [function () { return X0(st.A / Math.SQRT2) - 0.5; }, function () { return Y0(0) - 0.7; }, 'A/√2'], { color: C.purple, fontSize: 11, fixed: true, visible: function () { return st.showKU; } });
      /* đồ thị năng lượng theo thời gian */
      var et = function () { return P.et; }, tx = function (n) { return et()[0] + n / 3 * (et()[2] - et()[0]); }, ty = function (e) { return et()[1] + e * (et()[3] - et()[1] - 1.8) / (E0() * 1.1 || 1); };
      board.create('segment', [[function () { return et()[0]; }, function () { return ty(0); }], [function () { return et()[2]; }, function () { return ty(0); }]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
      board.create('segment', [[function () { return et()[0]; }, function () { return ty(0); }], [function () { return et()[0]; }, function () { return ty(E0() * 1.1); }]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
      board.create('curve', [function (u) { return tx(3 * u); }, function (u) { return ty(U(3 * u)); }, 0, 1], { strokeColor: C.orange, strokeWidth: 2, highlight: false });
      board.create('curve', [function (u) { return tx(3 * u); }, function (u) { return ty(Kn(3 * u)); }, 0, 1], { strokeColor: C.green, strokeWidth: 2, highlight: false });
      board.create('curve', [function (u) { return tx(3 * u); }, function (u) { return ty(U(3 * u) + Kn(3 * u)); }, 0, 1], { strokeColor: C.text, strokeWidth: 2, dash: 2, highlight: false });
      board.create('segment', [[function () { return tx(st.n); }, function () { return ty(0); }], [function () { return tx(st.n); }, function () { return ty(E0() * 1.1); }]], { strokeColor: C.red, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('text', [function () { return et()[0]; }, function () { return et()[3] - 0.1; }, 'Theo thời gian (3T)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [function () { return tx(0) + 0.2; }, function () { return ty(0) - 0.7; }, '0'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [function () { return tx(3) - 0.9; }, function () { return ty(0) - 0.8; }, '3T'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [function () { return et()[0] + 0.2; }, function () { return ty(0) - 1.5; }, 'K xanh · U cam · E nét đứt'], { color: C.muted, fontSize: 11, fixed: true });
      layout(); refresh();
    }
    if (B) {
      B.build(draw);
      new ResizeObserver(function () { layout(); B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.n += (now - st.last) / 1000 / T(); st.last = now;
        if (st.n >= 3) st.n = 0;
        sx.set(X(st.n)); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { k: st.k, m: st.m, A: st.A, x: X(st.n), U: U(st.n), K: Kn(st.n), E: E0(), v: V(st.n), vm: st.A * w() }; };
  });
})();
