/* ch06_ve_tinh.js — Quỹ đạo vệ tinh quanh Trái Đất: tròn và elip.
   v_tròn = √(GM/r), T = 2π√(a³/GM), E = −GMm/(2a), r_xa = r₀·λ/(2−λ) với λ = (v₀/v_tròn)² ; r₁v₁ = r₂v₂ ; v² = GM(2/r − 1/a). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 6.67e-11, ME = 5.97e24, GM = G * ME, RE = 6.37e6, TSID = 86164;
  function sci(x) { var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return GeoWidget.fmt(m, 2) + '·10^' + e; }
  GeoWidget.register('ch06_ve_tinh', function (ui, el) {
    var D0 = { r0: 7.0, k: 1, m: 1000 };
    var st = { r0: D0.r0, k: D0.k, m: D0.m, M: 0, playing: true, last: 0, wedge: true, tr: 0 };
    var B;
    function geo() {
      var r0 = st.r0 * 1e6, vc = Math.sqrt(GM / r0), v0 = st.k * vc, lam = st.k * st.k, r2 = r0 * lam / (2 - lam);
      var up = st.k >= 1, rmin = up ? r0 : r2, rmax = up ? r2 : r0, a = (rmin + rmax) / 2, e = (rmax - rmin) / (rmax + rmin);
      return { r0: r0, vc: vc, v0: v0, lam: lam, rmin: rmin, rmax: rmax, a: a, e: e, b: a * Math.sqrt(1 - e * e), T: 2 * Math.PI * Math.sqrt(a * a * a / GM), up: up };
    }
    function Ean(M, e) { var E = M; for (var i = 0; i < 8; i++) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
    function posM(M) {   // đơn vị Mm; trục x qua điểm xuất phát (bên phải)
      var q = geo(), E = Ean(M, q.e), x = q.a * (Math.cos(E) - q.e) / 1e6, y = q.b * Math.sin(E) / 1e6, r = q.a * (1 - q.e * Math.cos(E));
      if (!q.up) { x = -x; y = -y; }
      return { x: x, y: y, r: r, E: E };
    }
    function M0() { return geo().up ? 0 : Math.PI; }
    function Mnow() { return M0() + st.tr * 2 * Math.PI; }
    var g = ui.group('Điểm xuất phát (gõ số rồi Enter)');
    var mIn = ui.number({ label: 'Khối lượng vệ tinh m (kg)', value: st.m, min: 1, max: 100000, step: 100, onChange: function (v) { st.m = v; refresh(); } }, g);
    var sr = ui.slider({ label: 'Bán kính r₀ từ tâm Trái Đất (10⁶ m)', min: 6.6, max: 45, step: 0.01, value: st.r0, decimals: 2, unit: '', onInput: function (v) { st.r0 = v; st.tr = 0; fit(); refresh(); } });
    var sk = ui.slider({ label: 'Tỉ số v₀/v_tròn (1 = quỹ đạo tròn)', min: 0.8, max: 1.35, step: 0.01, value: st.k, decimals: 2, unit: '', onInput: function (v) { st.k = v; st.tr = 0; fit(); refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ / ⏸', function () { st.playing = !st.playing; st.last = 0; });
    ui.button(row, 'Địa tĩnh', function () { var r = Math.cbrt(GM * TSID * TSID / (4 * Math.PI * Math.PI)) / 1e6; st.r0 = Math.round(r * 100) / 100; st.k = 1; sr.set(st.r0); sk.set(1); st.tr = 0; fit(); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.r0 = D0.r0; st.k = D0.k; st.m = D0.m; mIn.value = D0.m; sr.set(D0.r0); sk.set(D0.k); st.tr = 0; fit(); refresh(); }, 'btn secondary');
    ui.checkbox('Tô hai vùng quét diện tích trong cùng khoảng thời gian (Kepler II)', st.wedge, function (v) { st.wedge = v; if (B) B.build(draw); }, row);
    var out = ui.readout([['vc', 'Tốc độ tròn tại r₀: √(GM/r₀)'], ['v0', 'Tốc độ tại điểm xuất phát v₀'], ['ve', 'Tốc độ thoát tại r₀: √(2GM/r₀)'], ['rmin', 'Gần nhất (cận điểm) r_min'], ['rmax', 'Xa nhất (viễn điểm) r_max'], ['vp', 'Tốc độ ở cận điểm / viễn điểm'], ['a', 'Bán trục lớn a'], ['e', 'Độ lệch tâm e'], ['T', 'Chu kì T = 2π√(a³/GM)'], ['kep', 'T²/a³ (hằng số Kepler 4π²/GM)'],
      ['K0', 'Động năng ở điểm xuất phát'], ['U0', 'Thế năng ở điểm xuất phát'], ['E', 'Cơ năng E = −GMm/(2a)'], ['now', 'Lúc này: r, v, thời gian'], ['type', 'Loại quỹ đạo']]);
    B = GeoWidget.board2d(ui, { bbox: [-12, 10, 12, -10], axis: false, grid: false, aria: 'Quỹ đạo vệ tinh quanh Trái Đất, Trái Đất ở một tiêu điểm', hint: 'Đổi r₀ và v₀/v_tròn · ▶ chạy với thời gian rút ngắn (một vòng khoảng 12 s)' });
    function fit() {
      if (!B || !B.board) return;
      var q = geo(), a = q.rmax / 1e6, c = q.rmin / 1e6, xl = -(q.up ? a : c), xr = q.up ? c : a, ymax = q.b / 1e6, pad = 0.18 * Math.max(a + c, 14);
      fitBox(B.board, Math.min(xl, -RE / 1e6) - pad, -Math.max(ymax, RE / 1e6) - pad * 1.5, Math.max(xr, RE / 1e6) + pad, Math.max(ymax, RE / 1e6) + pad);
    }
    function refresh() {
      var q = geo(), m = st.m, p = posM(Mnow()), v = Math.sqrt(GM * (2 / p.r - 1 / q.a));
      out('vc', f(q.vc / 1000) + ' km/s'); out('v0', f(q.v0 / 1000) + ' km/s'); out('ve', f(Math.sqrt(2 * GM / q.r0) / 1000) + ' km/s');
      out('rmin', f(q.rmin / 1e6) + '·10⁶ m (cao ' + f((q.rmin - RE) / 1000) + ' km)'); out('rmax', f(q.rmax / 1e6) + '·10⁶ m (cao ' + f((q.rmax - RE) / 1000) + ' km)');
      out('vp', f(Math.sqrt(GM * (2 / q.rmin - 1 / q.a)) / 1000) + ' / ' + f(Math.sqrt(GM * (2 / q.rmax - 1 / q.a)) / 1000) + ' km/s');
      out('a', f(q.a / 1e6) + '·10⁶ m'); out('e', f(q.e)); out('T', f(q.T) + ' s = ' + f(q.T / 60) + ' phút = ' + f(q.T / 3600) + ' giờ');
      out('kep', f(q.T * q.T / (q.a * q.a * q.a) * 1e13) + '·10⁻¹³ s²/m³');
      out('K0', f(0.5 * m * q.v0 * q.v0 / 1e9) + ' GJ'); out('U0', f(-GM * m / q.r0 / 1e9) + ' GJ'); out('E', f(-GM * m / (2 * q.a) / 1e9) + ' GJ');
      out('now', 'r = ' + f(p.r / 1e6) + '·10⁶ m, v = ' + f(v / 1000) + ' km/s, t = ' + f(st.tr * q.T / 60) + ' phút');
      out('type', q.rmin < RE ? 'cắt Trái Đất: vệ tinh rơi xuống' : q.e < 0.005 ? 'tròn' : 'elip');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var q0 = function () { return geo(); };
      board.create('curve', [function (u) { return posM(M0() + u).x; }, function (u) { return posM(M0() + u).y; }, 0, 2 * Math.PI], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
      board.create('circle', [[0, 0], RE / 1e6], { strokeColor: C.blue, strokeWidth: 1, fillColor: C.blue, fillOpacity: 0.3, fixed: true, highlight: false });
      board.create('point', [0, 0], { name: 'Trái Đất', size: 2, color: C.text, fixed: true, label: { offset: [-20, -18], fontSize: 12 } });
      if (st.wedge) {
        [0, 1].forEach(function (w) {
          var N = 10, vs = [[0, 0]];
          for (var j = 0; j < N; j++) (function (j) {
            vs.push([function () { return posM(M0() + (w ? Math.PI : 0) + (j / (N - 1) - 0.5) * 2 * Math.PI / 12).x; }, function () { return posM(M0() + (w ? Math.PI : 0) + (j / (N - 1) - 0.5) * 2 * Math.PI / 12).y; }]);
          })(j);
          board.create('polygon', vs, { fillColor: w ? C.purple : C.orange, fillOpacity: 0.45, borders: { strokeWidth: 1, strokeColor: w ? C.purple : C.orange }, vertices: { visible: false }, fixed: true, highlight: false });
        });
      }
      var sx = function () { return posM(Mnow()).x; }, sy = function () { return posM(Mnow()).y; };
      board.create('segment', [[0, 0], [sx, sy]], { strokeColor: C.muted, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
      var vv = function () { var q = geo(), p = posM(Mnow()), M = Mnow(), d = 1e-4, p2 = posM(M + d), L = Math.hypot(p2.x - p.x, p2.y - p.y) || 1, s = Math.sqrt(GM * (2 / p.r - 1 / q.a)) / 1e4; return [(p2.x - p.x) / L * s, (p2.y - p.y) / L * s]; };
      board.create('arrow', [[sx, sy], [function () { var q = geo(), k = 0.1 * (q.rmax + q.rmin) / 1e6 / 7.5; return sx() + vv()[0] * k; }, function () { var q = geo(), k = 0.1 * (q.rmax + q.rmin) / 1e6 / 7.5; return sy() + vv()[1] * k; }]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('point', [sx, sy], { name: '', size: 6, color: C.red, fixed: true });
      board.create('text', [function () { return board.getBoundingBox()[0] + 0.3; }, function () { return board.getBoundingBox()[1] - 0.8; }, function () { var q = geo(); return 'a = ' + f(q.a / 1e6) + '·10⁶ m · e = ' + f(q.e) + ' · T = ' + f(q.T / 60) + ' phút'; }], { color: C.text, fontSize: 12, fixed: true });
      fit(); refresh();
    }
    function fitBox(board, x0, y0, x1, y1) {
      var A = board.canvasWidth / board.canvasHeight, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (w / h > A) h = w / A; else w = h * A;
      board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.1, (now - st.last) / 1000); st.last = now;
        st.tr += dt / 12;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var q = geo(); return { r0: st.r0, k: st.k, m: st.m, vc: q.vc, v0: q.v0, ve: Math.sqrt(2 * GM / q.r0), rmin: q.rmin, rmax: q.rmax, a: q.a, e: q.e, T: q.T, E: -GM * st.m / (2 * q.a), K0: 0.5 * st.m * q.v0 * q.v0 }; };
  });
})();
