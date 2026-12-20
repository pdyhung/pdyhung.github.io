/* ch03 bài 3: chiều cao dầm tổ hợp — h_min theo độ võng, h_kt theo trọng lượng nhỏ nhất, h_max theo chiều cao xây dựng.
   Dầm đơn giản, tải đều. h_min = (5/24)(f L/E) n0 (q_c/q). Diện tích gần đúng A(h) = 2W/h + (2/3) h²/λ (λ = h/t_w giữ không đổi)
   → nhỏ nhất tại h_kt = (1,5 W λ)^(1/3), tương đương h_kt ≈ 1,22 √(W/t_w). */
(function () {
  'use strict';
  GeoWidget.register('ch03_chieu_cao_dam', function (ui, el) {
    var S = GeoWidget.Steel, fmt = GeoWidget.fmt, E = S.E;
    var D = { L: 12, qc: 100, n: 1.2, n0: 400, g: 'CCT38', lam: 110, hmax: 1500 };
    var st = Object.assign({}, D), ctl = {}, r = null;
    ctl.L = ui.slider({ label: 'Nhịp dầm L', min: 6, max: 24, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    ctl.qc = ui.slider({ label: 'Tải tiêu chuẩn q_c', min: 20, max: 200, step: 5, value: st.qc, unit: 'kN/m', onInput: function (v) { st.qc = v; redraw(); } });
    ctl.n = ui.slider({ label: 'Hệ số tải trung bình q/q_c', min: 1.05, max: 1.35, step: 0.01, value: st.n, decimals: 2, onInput: function (v) { st.n = v; redraw(); } });
    ctl.lam = ui.slider({ label: 'Độ mảnh bụng h/t_w', min: 80, max: 170, step: 5, value: st.lam, onInput: function (v) { st.lam = v; redraw(); } });
    ctl.hmax = ui.slider({ label: 'Chiều cao xây dựng cho phép h_max', min: 500, max: 2200, step: 10, value: st.hmax, unit: 'mm', onInput: function (v) { st.hmax = v; redraw(); } });
    var sN = ui.select({ label: 'Độ võng cho phép', value: String(st.n0), options: [['250', '1/250 (dầm phụ)'], ['400', '1/400 (dầm chính)']], onChange: function (v) { st.n0 = +v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép', value: st.g, options: S.GRADES.map(function (g) { return [g, g + ' (f = ' + S.grade(g).f + ' MPa)']; }), onChange: function (v) { st.g = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sN.value = String(st.n0); sG.value = st.g; redraw(); }, 'btn secondary');
    var out = ui.readout([['M', 'M_max ; W_yc'], ['hmin', 'h_min theo độ võng'], ['hkt', 'h_kt (trọng lượng nhỏ nhất)'], ['h', 'Chiều cao nên chọn'], ['g', 'Trọng lượng ước tính tại h chọn']]);
    var B = GeoWidget.board2d(ui, { bbox: [0, 400, 2400, 0], axis: true, grid: false, keepAspect: false, ratio: 0.62, maxH: 420,
      hint: 'Trục ngang: chiều cao dầm h (mm) · trục đứng: khối lượng ước tính (kg/m) · vùng đỏ: không dùng được (võng quá giới hạn hoặc quá chiều cao cho phép)', aria: 'Đồ thị khối lượng dầm theo chiều cao' });
    function A(h) { return 2 * r.W / h + 2 / 3 * h * h / st.lam; }
    function calc() {
      var f = S.grade(st.g).f, q = st.qc * st.n, M = q * st.L * st.L / 8, W = M * 1e6 / f;
      var hmin = 5 / 24 * f * st.L * 1000 / E * st.n0 / st.n, hkt = Math.pow(1.5 * W * st.lam, 1 / 3);
      var h = Math.min(Math.max(hkt, hmin), st.hmax);
      return { f: f, q: q, M: M, W: W, hmin: hmin, hkt: hkt, h: h, ok: hmin <= st.hmax };
    }
    var Y = 400, X = 2400;
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C);
      board.create('polygon', [[0, 0], [r.hmin, 0], [r.hmin, Y], [0, Y]], { fillColor: C.red, fillOpacity: 0.1, borders: { strokeWidth: 0 }, vertices: { visible: false }, fixed: true, highlight: false });
      if (st.hmax < X) board.create('polygon', [[st.hmax, 0], [X, 0], [X, Y], [st.hmax, Y]], { fillColor: C.red, fillOpacity: 0.1, borders: { strokeWidth: 0 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('functiongraph', [function (h) { return A(Math.max(h, 50)) * 7.85e-3; }, 150, X], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      Mh.line([r.hmin, 0], [r.hmin, Y * 0.92], { color: C.red, width: 2, dash: 2 });
      Mh.text([r.hmin, Y * 0.96], 'h_min', { color: C.red, size: 13 });
      Mh.line([st.hmax, 0], [st.hmax, Y * 0.92], { color: C.purple, width: 2, dash: 2 });
      Mh.text([st.hmax, Y * 0.96], 'h_max', { color: C.purple, size: 13 });
      Mh.line([r.hkt, 0], [r.hkt, A(r.hkt) * 7.85e-3], { color: C.green, width: 1.5, dash: 1 });
      Mh.text([r.hkt, A(r.hkt) * 7.85e-3 - Y * 0.06], 'h_kt', { color: C.green, size: 13 });
      Mh.dot([r.h, A(r.h) * 7.85e-3], { size: 5, color: C.orange });
    }
    function redraw() {
      r = calc();
      Y = Math.max(100, Math.ceil(A(r.hkt) * 7.85e-3 * 2.2 / 50) * 50);
      X = Math.max(1200, Math.ceil(Math.max(r.hkt * 2, st.hmax * 1.1, r.hmin * 1.3) / 200) * 200);
      out('M', fmt(r.M, 0) + ' kN·m ; ' + fmt(r.W / 1e3, 0) + ' cm³ (f = ' + r.f + ' MPa)');
      out('hmin', fmt(r.hmin, 0) + ' mm');
      out('hkt', fmt(r.hkt, 0) + ' mm (t_w ≈ ' + fmt(r.hkt / st.lam, 1) + ' mm)');
      out('h', r.ok ? '≈ ' + fmt(r.h, 0) + ' mm' + (r.h < r.hkt - 1 ? ' (bị h_max khống chế)' : r.h > r.hkt + 1 ? ' (bị h_min khống chế)' : '') : '✗ h_min > h_max: đổi hệ dầm hoặc thép');
      out('g', fmt(A(r.h) * 7.85e-3, 1) + ' kg/m (nhỏ nhất ' + fmt(A(r.hkt) * 7.85e-3, 1) + ')');
      if (!B) return;
      var bb = [-X * 0.06, Y * 1.05, X * 1.02, -Y * 0.08];
      if (B.board) B.board.setBoundingBox(bb, false); else B.bbox = bb;
      B.build(draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
