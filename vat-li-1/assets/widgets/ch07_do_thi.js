/* ch07_do_thi.js — x = A cos(ωt + φ), v = −Aω sin(ωt + φ), a = −Aω² cos(ωt + φ); liên hệ chuyển động tròn đều. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180;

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

  GeoWidget.register('ch07_do_thi', function (ui, el) {
    var D0 = { A: 0.2, T: 2, ph: 0, n: 0.25 };
    var st = { A: D0.A, T: D0.T, ph: D0.ph, n: D0.n, playing: false, last: 0 };
    var L = { W: 34, H: 18, cx: 6.2, cy: 9, R: 4.6, px0: 14, px1: 33, c: [15, 9, 3], ph: 2.2, wide: true };
    function w() { return 2 * Math.PI / st.T; }
    function th(n) { return 2 * Math.PI * n + st.ph * RAD; }
    function X(n) { return st.A * Math.cos(th(n)); }
    function V(n) { return -st.A * w() * Math.sin(th(n)); }
    function Ac(n) { return -st.A * w() * w() * Math.cos(th(n)); }
    var sA = ui.slider({ label: 'Biên độ A', min: 0.05, max: 0.5, step: 0.01, value: st.A, decimals: 2, unit: 'm', onInput: function (v) { st.A = v; refresh(); } });
    var sT = ui.slider({ label: 'Chu kì T', min: 0.5, max: 6, step: 0.1, value: st.T, decimals: 1, unit: 's', onInput: function (v) { st.T = v; refresh(); } });
    var sp = ui.slider({ label: 'Pha ban đầu φ', min: -180, max: 180, step: 5, value: st.ph, decimals: 0, unit: '°', onInput: function (v) { st.ph = v; refresh(); } });
    var sn = ui.slider({ label: 'Thời điểm t / T (số chu kì)', min: 0, max: 2, step: 0.01, value: st.n, decimals: 2, unit: '', onInput: function (v) { st.n = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy từ t = 0', function () { st.n = 0; st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.A = D0.A; st.T = D0.T; st.ph = D0.ph; st.n = D0.n; sA.set(D0.A); sT.set(D0.T); sp.set(D0.ph); sn.set(D0.n); refresh(); }, 'btn secondary');
    var out = ui.readout([['t', 'Thời điểm t = n·T'], ['pha', 'Pha dao động ωt + φ'], ['x', 'Li độ x'], ['v', 'Vận tốc v'], ['a', 'Gia tốc a'], ['chk', 'Kiểm tra a = −ω²x'], ['w', 'Tần số góc ω = 2π/T'], ['vm', 'v_max = Aω (tại VTCB)'], ['am', 'a_max = Aω² (tại biên)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 19, 35, -1], axis: false, grid: false, ratio: 0.58, maxH: 500, aria: 'Chuyển động tròn đều và ba đồ thị x–t, v–t, a–t của dao động điều hòa', hint: 'Kéo t/T hoặc bấm ▶ · Hình chiếu của điểm quay lên trục ngang là li độ x' });
    function layout() {
      var A = B.board.canvasWidth / B.board.canvasHeight;
      if (A >= 1.4) L = { W: 34, H: 18, cx: 6.2, cy: 9, R: 4.6, px0: 14, px1: 33, c: [15, 9, 3], ph: 2.2, wide: true };
      else L = { W: 22, H: 21, cx: 6, cy: 17.2, R: 3.2, px0: 3, px1: 21, c: [11.4, 6.8, 2.2], ph: 1.8, wide: false };
      fitTo(B, -1, -2.4, L.W + 1, L.H + 1.8);
    }
    function refresh() {
      var t = st.n * st.T, d = ((th(st.n) / RAD) % 360 + 360) % 360;
      out('t', f(t, 2) + ' s'); out('pha', f(d, 0) + '° (mod 360°)');
      out('x', f(X(st.n), 3) + ' m'); out('v', f(V(st.n), 3) + ' m/s'); out('a', f(Ac(st.n), 3) + ' m/s²');
      out('chk', f(-w() * w() * X(st.n), 3) + ' m/s² (= a)');
      out('w', f(w(), 3) + ' rad/s'); out('vm', f(st.A * w(), 3) + ' m/s'); out('am', f(st.A * w() * w(), 3) + ' m/s²');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var tcx = function (n) { return L.px0 + (L.px1 - L.px0) * n / 2; };
      var cols = [C.blue, C.green, C.orange], fn = [X, V, Ac], mx = [function () { return st.A; }, function () { return st.A * w(); }, function () { return st.A * w() * w(); }];
      var nm = ['x (m)', 'v (m/s)', 'a (m/s²)'];
      board.create('circle', [board.create('point', [function () { return L.cx; }, function () { return L.cy; }], { visible: false, fixed: true }), function () { return L.R; }], { strokeColor: C.muted, strokeWidth: 2, fillColor: C.fillBlue, fillOpacity: 0.3, highlight: false });
      board.create('segment', [[function () { return L.cx - L.R * 1.15; }, function () { return L.cy; }], [function () { return L.cx + L.R * 1.15; }, function () { return L.cy; }]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
      var Px = function () { return L.cx + L.R * Math.cos(th(st.n)); }, Py = function () { return L.cy + L.R * Math.sin(th(st.n)); };
      board.create('segment', [[function () { return L.cx; }, function () { return L.cy; }], [Px, Py]], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[Px, Py], [Px, function () { return L.cy; }]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [Px, Py], { name: '', size: 6, color: C.blue, fixed: true });
      board.create('point', [Px, function () { return L.cy; }], { name: '', size: 5, color: C.green, fixed: true });
      board.create('text', [function () { return L.cx - L.R; }, function () { return L.cy + L.R + 1.1; }, 'Chuyển động tròn đều'], { color: C.muted, fontSize: 12, fixed: true });
      for (var i = 0; i < 3; i++) (function (i) {
        var cy = function () { return L.c[i]; };
        board.create('segment', [[function () { return L.px0; }, cy], [function () { return L.px1; }, cy]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
        board.create('segment', [[function () { return L.px0; }, function () { return cy() - L.ph; }], [function () { return L.px0; }, function () { return cy() + L.ph; }]], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
        board.create('segment', [[function () { return tcx(1); }, function () { return cy() - L.ph; }], [function () { return tcx(1); }, function () { return cy() + L.ph; }]], { strokeColor: C.border, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
        board.create('curve', [function (u) { return tcx(2 * u); }, function (u) { return cy() + L.ph * fn[i](2 * u) / mx[i](); }, 0, 1], { strokeColor: cols[i], strokeWidth: 2.5, highlight: false });
        board.create('point', [function () { return tcx(st.n); }, function () { return cy() + L.ph * fn[i](st.n) / mx[i](); }], { name: '', size: 5, color: cols[i], fixed: true });
        board.create('text', [function () { return L.px0 + 0.3; }, function () { return cy() + L.ph + 0.25; }, function () { return nm[i] + ': biên ±' + f(mx[i](), 2); }], { color: cols[i], fontSize: 12, fixed: true });
      })(i);
      board.create('segment', [[function () { return tcx(st.n); }, function () { return L.c[2] - L.ph; }], [function () { return tcx(st.n); }, function () { return L.c[0] + L.ph; }]], { strokeColor: C.red, strokeWidth: 1.5, fixed: true, highlight: false });
      [['0', 0], ['T', 1], ['2T', 2]].forEach(function (p) { board.create('text', [function () { return tcx(p[1]) - 0.3; }, function () { return L.c[2] - L.ph - 0.5; }, p[0]], { color: C.muted, fontSize: 12, fixed: true }); });
      layout(); refresh();
    }
    if (B) {
      B.build(draw);
      new ResizeObserver(function () { layout(); B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.n += (now - st.last) / 1000 / st.T; st.last = now;
        if (st.n >= 2) { st.n = 0; }
        sn.set(st.n); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { A: st.A, T: st.T, ph: st.ph, t: st.n * st.T, x: X(st.n), v: V(st.n), a: Ac(st.n), vm: st.A * w(), am: st.A * w() * w() }; };
  });
})();
