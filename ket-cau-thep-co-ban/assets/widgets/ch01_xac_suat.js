/* ch01 bài 6: tải trọng và cường độ là đại lượng ngẫu nhiên — phân phối chuẩn (giả thiết để minh họa) của ứng suất do tải S
   và giới hạn chảy R. Cường độ tiêu chuẩn f_y = μ_R(1 − 1,645 v_R) (bảo đảm 95 %), f = f_y/γ_M; ứng suất tiêu chuẩn S_k = μ_S(1 + 1,645 v_S),
   ứng suất tính toán S_d = γ_Q·S_k. Chỉ số độ tin cậy β = (μ_R − μ_S)/√(σ_R² + σ_S²), xác suất phá hoại P_f = Φ(−β). */
(function () {
  'use strict';
  GeoWidget.register('ch01_xac_suat', function (ui, el) {
    var L1 = GeoWidget.ch01k, fmt = GeoWidget.fmt;
    var D = { mS: 150, vS: 0.15, mR: 270, vR: 0.065, gQ: 1.2, gM: 1.05, gc: 1.0 };
    var st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('mS', 'Ứng suất do tải: trung bình μ_S', 50, 300, 5, 0, 'MPa');
    sl('vS', 'Hệ số biến động của tải v_S', 0.05, 0.35, 0.01, 2, '');
    sl('mR', 'Giới hạn chảy: trung bình μ_R', 200, 400, 5, 0, 'MPa');
    sl('vR', 'Hệ số biến động của thép v_R', 0.03, 0.15, 0.005, 3, '');
    sl('gQ', 'Hệ số độ tin cậy về tải γ_Q', 1.0, 1.5, 0.05, 2, '');
    sl('gM', 'Hệ số độ tin cậy về vật liệu γ_M', 1.0, 1.2, 0.01, 2, '');
    sl('gc', 'Hệ số điều kiện làm việc γ_c', 0.8, 1.0, 0.05, 2, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['fy', 'f_y = μ_R(1 − 1,645v_R) ; f = f_y/γ_M'], ['Sk', 'S_k = μ_S(1 + 1,645v_S) ; S_d = γ_Q S_k'], ['u', 'Kiểm tra S_d ≤ f γ_c'], ['b', 'Chỉ số độ tin cậy β'], ['pf', 'Xác suất phá hoại P_f = Φ(−β)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-40, 0.03, 480, -0.006], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 420,
      hint: 'Cam: ứng suất do tải S · Xanh: giới hạn chảy R · Vùng đỏ: chỗ hai phân phối chồng nhau (nơi có thể S > R)', aria: 'Phân phối xác suất của tải và cường độ' });
    var cur = null;
    function calc() {
      var sS = st.vS * st.mS, sR = st.vR * st.mR, fy = st.mR * (1 - 1.645 * st.vR), f = fy / st.gM, Sk = st.mS * (1 + 1.645 * st.vS), Sd = st.gQ * Sk;
      var beta = (st.mR - st.mS) / Math.sqrt(sS * sS + sR * sR);
      return { sS: sS, sR: sR, fy: fy, f: f, Sk: Sk, Sd: Sd, u: Sd / (f * st.gc), beta: beta, pf: L1.ncdf(-beta),
        ymax: Math.max(L1.npdf(st.mS, st.mS, sS), L1.npdf(st.mR, st.mR, sR)) };
    }
    function draw(board, C) {
      var r = cur, ym = r.ymax, M = L1.axes(board, C, { x0: 0, x1: 460, y0: 0, y1: 1.12 * ym, xt: [[100, '100'], [200, '200'], [300, '300'], [400, '400']], xl: 'σ (MPa)', tick: 0.012 * ym, tickx: 3 });
      var pS = [], pR = [], pO = [];
      for (var x = 0; x <= 460; x += 1) {
        var a = L1.npdf(x, st.mS, r.sS), b = L1.npdf(x, st.mR, r.sR);
        pS.push([x, a]); pR.push([x, b]); pO.push([x, Math.min(a, b)]);
      }
      pO.unshift([0, 0]); pO.push([460, 0]);
      L1.curve(board, pO, { color: C.red, width: 0.5, fill: C.red, opacity: 0.55 });
      L1.curve(board, pS, { color: C.orange, width: 2.5, fill: C.orange, opacity: 0.12 });
      L1.curve(board, pR, { color: C.blue, width: 2.5, fill: C.blue, opacity: 0.12 });
      function mark(x, lab, col, h, dash) {
        if (x < 0 || x > 460) return;
        M.line([x, 0], [x, h * ym], { color: col, width: 1.4, dash: dash || 0 });
        M.text([x, (h + 0.06) * ym], lab, { color: col, size: 12 });
      }
      mark(st.mS, 'μ_S', C.orange, 0.98, 2); mark(r.Sk, 'S_k', C.orange, 0.72, 0); mark(r.Sd, 'S_d', C.orange, 0.48, 0);
      mark(st.mR, 'μ_R', C.blue, 1.0, 2); mark(r.fy, 'f_y', C.blue, 0.84, 0); mark(r.f * st.gc, st.gc < 1 ? 'fγ_c' : 'f', C.blue, 0.6, 0);
    }
    function redraw() {
      cur = calc();
      var r = cur;
      out('fy', fmt(r.fy, 1) + ' MPa ; ' + fmt(r.f, 1) + ' MPa');
      out('Sk', fmt(r.Sk, 1) + ' MPa ; ' + fmt(r.Sd, 1) + ' MPa');
      out('u', 'S_d/(f γ_c) = ' + fmt(r.u, 3) + ' ' + L1.verdict(r.u));
      out('b', fmt(r.beta, 2));
      out('pf', r.pf < 1e-12 ? '< 10⁻¹²' : r.pf.toExponential(1).replace('.', ',').replace('e-', '·10^−'));
      var ym = r.ymax; L1.view(ui, B, [-40, 1.3 * ym, 480, -0.17 * ym], 0.6, 420, draw, false);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
