(function () {
  'use strict';
  /* Bình chịu áp suất thành mỏng: ứng suất vòng, dọc; ba vòng Mohr (σ3 = 0 ở mặt ngoài) */
  GeoWidget.register('ch07_binh_ap', function (ui, el) {
    var D = { k: 'tru', p: 1.2, r: 600, t: 8 };
    var st = Object.assign({}, D);
    var sel = ui.select({ label: 'Loại bình', value: st.k, options: [['tru', 'Bình trụ'], ['cau', 'Bình cầu']], onChange: function (v) { st.k = v; redraw(); } });
    var sp = ui.slider({ label: 'Áp suất p', min: 0.1, max: 5, step: 0.1, value: st.p, decimals: 1, unit: 'MPa', onInput: function (v) { st.p = v; redraw(); } });
    var sr = ui.slider({ label: 'Bán kính trong r', min: 100, max: 1500, step: 10, value: st.r, unit: 'mm', onInput: function (v) { st.r = v; redraw(); } });
    var stt = ui.slider({ label: 'Chiều dày t', min: 2, max: 40, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sel.value = st.k; sp.set(st.p); sr.set(st.r); stt.set(st.t); redraw(); }, 'btn secondary');
    var out = ui.readout([['s', 'σ₁ (vòng); σ₂ (dọc)'], ['i', 'τ_max trong mặt phẳng thành'], ['m', 'τ_max tuyệt đối'], ['c', 'Kiểm tra thành mỏng r/t']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 3.1, 6, -3.1], axis: false, grid: false, keepAspect: true, ratio: 0.55, maxH: 360,
      hint: 'Trái: phân tố trên thành bình. Phải: ba vòng tròn Mohr', aria: 'Ứng suất trong thành bình chịu áp' });
    function calc() { var s1 = st.p * st.r / st.t, s2 = st.k === 'tru' ? s1 / 2 : s1 / 2; if (st.k === 'cau') s1 = s2; return { s1: s1, s2: s2 }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), ex = -3.3, h = 0.8, mx = Math.max(r.s1, 1e-9), k = 1.2 / mx;
      M.poly([[ex - h, -h], [ex + h, -h], [ex + h, h], [ex - h, h]], { fill: C.fillBlue, color: C.text, width: 1.5 });
      var L1 = Math.max(0.2, r.s1 * k), L2 = Math.max(0.2, r.s2 * k);
      M.force([ex, h + 0.05], [ex, h + 0.05 + L1], '', { color: C.orange, width: 2.5 }); M.force([ex, -h - 0.05], [ex, -h - 0.05 - L1], '', { color: C.orange, width: 2.5 });
      M.force([ex + h + 0.05, 0], [ex + h + 0.05 + L2, 0], '', { color: C.blue, width: 2.5 }); M.force([ex - h - 0.05, 0], [ex - h - 0.05 - L2, 0], '', { color: C.blue, width: 2.5 });
      M.text([ex + 0.45, h + L1 + 0.2], 'σ₁ ' + (st.k === 'tru' ? '(vòng)' : ''), { color: C.orange, size: 12, ax: 'left' });
      M.text([ex + h + L2 + 0.15, 0.3], 'σ₂ ' + (st.k === 'tru' ? '(dọc)' : ''), { color: C.blue, size: 12, ax: 'left' });
      M.text([ex, -2.9], st.k === 'tru' ? 'trục bình nằm ngang' : 'bình cầu', { color: C.muted, size: 11 });
      var ox = 1.0, kk = 4.6 / mx, X = function (s) { return ox + s * kk; };
      M.line([ox - 0.3, 0], [X(mx) + 0.4, 0], { color: C.muted, width: 1 }); M.line([ox, -2.8], [ox, 2.8], { color: C.muted, width: 1 });
      var circ = function (a, b, col, w, fill) { board.create('circle', [[(X(a) + X(b)) / 2, 0], Math.max(Math.abs(X(a) - X(b)) / 2, 1e-6)], { strokeColor: col, strokeWidth: w, fillColor: fill || 'none', fillOpacity: fill ? 0.4 : 0, fixed: true, highlight: false }); };
      circ(0, r.s1, C.orange, 3, C.fillBlue); circ(r.s2, r.s1, C.blue, 2, C.bg); circ(0, r.s2, C.blue, 2, C.bg);
      M.text([X(r.s1), -0.3], GeoWidget.fmt(r.s1, 1), { color: C.red, size: 11 }); if (st.k === 'tru') M.text([X(r.s2), -0.3], GeoWidget.fmt(r.s2, 1), { color: C.red, size: 11 });
      M.text([ox - 0.05, -0.3], '0', { color: C.red, size: 11, ax: 'right' });
      M.dot([X(r.s1 / 2), -r.s1 / 2 * kk], { color: C.orange, size: 4 });
    }
    function redraw() {
      var r = calc(), f = function (v) { return GeoWidget.fmt(v, 1); }, rt = st.r / st.t;
      out('s', f(r.s1) + '; ' + f(r.s2) + ' MPa');
      out('i', f((r.s1 - r.s2) / 2) + ' MPa');
      out('m', f(r.s1 / 2) + ' MPa');
      out('c', GeoWidget.fmt(rt, 1) + (rt >= 10 ? ' ≥ 10: thành mỏng, công thức dùng được' : ' < 10: thành dày, công thức kém chính xác'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
