(function () {
  'use strict';
  /* Thanh kéo ứng suất trước: ống thép A_s luồn dây căng A_d (cáp Ø12,7 mm), neo vào nhau ở hai đầu.
     Giai đoạn căng: σ_s1 = −X/A_s, σ_d1 = X/A_d. Giai đoạn sử dụng (lực ngoài N chia theo độ cứng):
     ρ_s = E A_s/(E A_s + E_d A_d), σ_s2 = (−X + ρ_s N)/A_s, σ_d2 = (X + ρ_d N)/A_d.
     Đồ thị: mức sử dụng σ/f của ống và σ_d/f_d của dây theo lực ngoài P từ 0 đến N. */
  var E = 2.1e5, ED = 1.95e5, F = 210, FD = 1100, A1 = 98.7;
  GeoWidget.register('ch06_thanh_keo', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { N: cfg.N || 900, X: cfg.X != null ? cfg.X : 340, As: cfg.As || 20, n: cfg.n || 5 };
    var st = Object.assign({}, D0), ctl = {};
    function S(k, label, min, max, step, unit, dec) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('N', 'Lực kéo tính toán N', 0, 1500, 10, 'kN');
    S('X', 'Lực căng X (sau mất mát)', 0, 800, 5, 'kN');
    S('As', 'Diện tích ống thép A_s', 10, 40, 0.5, 'cm²', 1);
    S('n', 'Số cáp Ø12,7 mm (98,7 mm²/cáp)', 1, 10, 1, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['rho', 'Phần lực ngoài ống nhận ρ_s'], ['s1', 'Giai đoạn căng: σ_s1 ; σ_d1'], ['s2', 'Giai đoạn sử dụng: σ_s2 ; σ_d2'], ['rg', 'Khoảng lực căng hợp lệ'], ['Nm', 'N_max = f·A_s + f_d·A_d'], ['w', 'Thép dùng so với thanh thép thường N/f'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.3, 2.75, 1.27, -1.62], axis: false, grid: false, keepAspect: false, ratio: 0.66, maxH: 460,
      hint: 'Trục ngang: lực ngoài P từ 0 tới N. Trục đứng: mức sử dụng σ/f (ống, xanh) và σ_d/f_d (dây, cam); vạch ±1 là giới hạn. Nét gạch xám: chỉ có ống, không dây.', aria: 'Đồ thị ứng suất trong ống thép và dây căng theo lực kéo ngoài' });
    var R = {};
    function calc() {
      var As = st.As * 100, Ad = st.n * A1, ks = E * As, kd = ED * Ad, rs = ks / (ks + kd), rd = 1 - rs, X = st.X * 1000, N = st.N * 1000;
      var lo = Math.max(0, rs * N - F * As), hi = Math.min(F * As, FD * Ad - rd * N, rs * N + F * As);
      R = { As: As, Ad: Ad, rs: rs, rd: rd, s1: -X / As, d1: X / Ad, s2: (-X + rs * N) / As, d2: (X + rd * N) / Ad, lo: lo / 1000, hi: hi / 1000,
        Nm: (F * As + FD * Ad) / 1000, w: (As + Ad) / Math.max(N / F, 1) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), f = KCT6.f;
      // sơ đồ thanh
      var yT = 2.2;
      M.poly([[0.05, yT - 0.16], [0.95, yT - 0.16], [0.95, yT + 0.16], [0.05, yT + 0.16]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.line([0.03, yT], [0.97, yT], { color: C.orange, width: 2.5, dash: 3 });
      M.line([0.03, yT - 0.24], [0.03, yT + 0.24], { color: C.text, width: 4 }); M.line([0.97, yT - 0.24], [0.97, yT + 0.24], { color: C.text, width: 4 });
      M.force([0.02, yT], [-0.2, yT], 'N', { color: C.red, width: 2.5, lx: -0.08, ly: 0.22 });
      M.force([0.98, yT], [1.2, yT], 'N', { color: C.red, width: 2.5, lx: 0.08, ly: 0.22 });
      M.text([0.5, yT + 0.36], 'ống thép A_s = ' + f(st.As, 1) + ' cm²  ·  dây ' + st.n + ' cáp, A_d = ' + f(R.Ad / 100, 3) + ' cm²', { size: 12, color: C.muted });
      // đồ thị
      var x0 = 0, x1 = 1, yc = 0, sy = 1.05, Pax = Math.max(st.N, 1) * 1000;
      function Y(u) { return yc + u * sy; }
      M.line([x0, Y(-1.35)], [x0, Y(1.35)], { color: C.muted, width: 1 });
      M.line([x0, Y(0)], [x1 + 0.02, Y(0)], { color: C.muted, width: 1 });
      [1, -1].forEach(function (u) { M.line([x0, Y(u)], [x1, Y(u)], { color: u > 0 ? C.red : C.blue, width: 1.3, dash: 2 }); M.text([x0 - 0.04, Y(u)], u > 0 ? '+1' : '−1', { size: 12, color: C.muted, ax: 'right' }); });
      M.text([x0 - 0.04, Y(0)], '0', { size: 12, color: C.muted, ax: 'right' });
      M.text([x1 + 0.03, Y(0) - 0.12], 'P', { size: 13, color: C.muted, ax: 'left' });
      M.text([x0 - 0.04, Y(1.33)], 'σ/f', { size: 12, color: C.muted, ax: 'right' });
      var us0 = R.s1 / F, us1 = (-st.X * 1000 + R.rs * Pax) / R.As / F, ud0 = R.d1 / FD, ud1 = (st.X * 1000 + R.rd * Pax) / R.Ad / FD;
      function clip(u) { return Math.max(-1.35, Math.min(1.35, u)); }
      M.line([x0, Y(0)], [x1, Y(clip(Pax / R.As / F))], { color: C.muted, width: 1.5, dash: 3 });
      M.line([x0, Y(clip(us0))], [x1, Y(clip(us1))], { color: C.blue, width: 3 });
      M.line([x0, Y(clip(ud0))], [x1, Y(clip(ud1))], { color: C.orange, width: 3 });
      M.dot([x0, Y(clip(us0))], { color: C.blue, size: 4 }); M.dot([x1, Y(clip(us1))], { color: C.blue, size: 4 });
      M.dot([x0, Y(clip(ud0))], { color: C.orange, size: 4 }); M.dot([x1, Y(clip(ud1))], { color: C.orange, size: 4 });
      M.text([x0 + 0.03, Y(clip(us0)) - 0.13], 'ống ' + f(R.s1, 0), { size: 12, color: C.blue, ax: 'left' });
      M.text([x0 + 0.03, Y(clip(ud0)) + 0.13], 'dây ' + f(R.d1, 0), { size: 12, color: C.orange, ax: 'left' });
      M.text([x1 + 0.02, Y(clip(us1)) + (us1 > ud1 ? 0.12 : -0.12)], f(R.s2, 0) + ' MPa', { size: 12, color: C.blue, ax: 'left' });
      M.text([x1 + 0.02, Y(clip(ud1)) + (us1 > ud1 ? -0.12 : 0.12)], f(R.d2, 0) + ' MPa', { size: 12, color: C.orange, ax: 'left' });
      M.text([x0 + 0.02, Y(-1.5)], 'giai đoạn căng (P = 0)', { size: 12, color: C.muted, ax: 'left' });
      M.text([x1, Y(-1.5)], 'sử dụng (P = N = ' + f(st.N, 0) + ' kN)', { size: 12, color: C.muted, ax: 'right' });
    }
    function redraw() {
      calc();
      var f = KCT6.f, ok1 = Math.abs(R.s1) <= F + 1e-9 && R.d1 <= FD + 1e-9, ok2 = Math.abs(R.s2) <= F + 1e-9 && R.d2 <= FD + 1e-9;
      out('rho', f(R.rs, 4) + ' (dây nhận ρ_d = ' + f(R.rd, 4) + ')');
      out('s1', f(R.s1, 1) + ' ; ' + f(R.d1, 1) + ' MPa');
      out('s2', f(R.s2, 1) + ' ; ' + f(R.d2, 1) + ' MPa');
      out('rg', R.lo <= R.hi ? f(R.lo, 1) + ' ≤ X ≤ ' + f(R.hi, 1) + ' kN' : 'không có (N > N_max hoặc tiết diện chưa hợp lý)');
      out('Nm', f(R.Nm, 1) + ' kN');
      out('w', f(R.w * 100, 0) + '% (thép thường cần ' + f(st.N * 1000 / F / 100, 2) + ' cm²)');
      out('k', ok1 && ok2 ? 'Đạt cả hai giai đoạn ✓' : !ok1 ? 'Không đạt ở giai đoạn căng ✗' : 'Không đạt ở giai đoạn sử dụng ✗');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
