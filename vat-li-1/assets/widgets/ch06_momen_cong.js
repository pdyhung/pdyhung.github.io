/* ch06_momen_cong.js — Công của mômen lực W = ∫τ dθ = diện tích dưới đồ thị τ–θ; W_net = ΔK_rot; P = τω.
   τ biến thiên tuyến tính từ τ_a (θ = 0) đến τ_b (θ = Δθ). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch06_momen_cong', function (ui, el) {
    var D0 = { ta: 16, tb: 16, dth: 4, I: 2, w0: 0 };
    var st = { ta: D0.ta, tb: D0.tb, dth: D0.dth, I: D0.I, w0: D0.w0, th: D0.dth, om: 0, playing: false, last: 0 };
    function tau(th) { return st.ta + (st.tb - st.ta) * th / st.dth; }
    function Wk(th) { return st.ta * th + (st.tb - st.ta) * th * th / (2 * st.dth); }
    function K0() { return 0.5 * st.I * st.w0 * st.w0; }
    function om(th) { return Math.sqrt(Math.max(0, st.w0 * st.w0 + 2 * Wk(th) / st.I)); }
    var B;
    var g = ui.group('Động cơ kéo quay vật rắn (gõ số rồi Enter)');
    var inp = {};
    [['ta', 'Mômen lực đầu τₐ (N·m)', -100, 500, 1], ['tb', 'Mômen lực cuối τ_b (N·m)', -100, 500, 1], ['dth', 'Góc quay Δθ (rad)', 0.5, 40, 0.5], ['I', 'Mômen quán tính I (kg·m²)', 0.05, 100, 0.05], ['w0', 'Tốc độ góc đầu ω₀ (rad/s)', 0, 200, 0.5]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], step: k[4], onChange: function (v) { st[k[0]] = v; st.th = Math.min(st.th, st.dth); fit(); refresh(); } }, g);
    });
    var sp = ui.slider({ label: 'Góc đã quay θ (% của Δθ)', min: 0, max: 100, step: 1, value: 100, decimals: 0, unit: '%', onInput: function (v) { st.th = st.dth * v / 100; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.th = 1e-4; st.om = st.w0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; ['ta', 'tb', 'dth', 'I', 'w0'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); st.th = st.dth; sp.set(100); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['tau', 'Mômen lực lúc này τ(θ)'], ['W', 'Công đã thực hiện W = diện tích'], ['K', 'Động năng quay K = K₀ + W'], ['w', 'Tốc độ góc ω'], ['P', 'Công suất tức thời P = τω'], ['Wt', 'Cả quãng Δθ: công W'], ['wf', 'Cả quãng Δθ: ω cuối'], ['Pf', 'Cả quãng Δθ: P cuối']]);
    B = GeoWidget.board2d(ui, { bbox: [-0.5, 22, 5, -4], axis: true, grid: true, keepAspect: false, ratio: 0.55, maxH: 400, aria: 'Đồ thị mômen lực theo góc quay, vùng tô là công', hint: 'Đổi τ, Δθ, I rồi bấm ▶ Chạy · Vùng tô màu = công W' });
    function fit() {
      if (!B || !B.board) return;
      var hi = Math.max(st.ta, st.tb, 0), lo = Math.min(st.ta, st.tb, 0), span = Math.max(hi - lo, 1);
      B.board.setBoundingBox([-0.14 * st.dth, hi + 0.3 * span, 1.2 * st.dth, lo - 0.3 * span], false);
    }
    function refresh() {
      var th = st.th, w = om(th), Wt = Wk(st.dth), wf = om(st.dth);
      out('tau', f(tau(th)) + ' N·m'); out('W', f(Wk(th)) + ' J'); out('K', f(K0() + Wk(th)) + ' J'); out('w', f(w) + ' rad/s'); out('P', f(tau(th) * w) + ' W');
      out('Wt', f(Wt) + ' J'); out('wf', f(wf) + ' rad/s' + (K0() + Wt < 0 ? ' (vật dừng trước khi quay hết Δθ)' : '')); out('Pf', f(st.tb * wf) + ' W');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('polygon', [[0, 0], [0, function () { return tau(0); }], [function () { return st.th; }, function () { return tau(st.th); }], [function () { return st.th; }, 0]], { fillColor: C.blue, fillOpacity: 0.28, borders: { strokeColor: C.blue, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[0, function () { return st.ta; }], [function () { return st.dth; }, function () { return st.tb; }]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[function () { return st.dth; }, 0], [function () { return st.dth; }, function () { return st.tb; }]], { strokeColor: C.muted, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
      board.create('point', [function () { return st.th; }, function () { return tau(st.th); }], { name: '', size: 5, color: C.orange, fixed: true });
      var bb = function () { return board.getBoundingBox(); };
      board.create('text', [function () { return bb()[2] - (bb()[2] - bb()[0]) * 0.2; }, function () { return bb()[3] + (bb()[1] - bb()[3]) * 0.1; }, 'θ (rad)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.02; }, function () { return bb()[1] - (bb()[1] - bb()[3]) * 0.04; }, 'τ (N·m)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.36; }, function () { return bb()[1] - (bb()[1] - bb()[3]) * 0.1; }, function () { return 'W = diện tích tô = ' + f(Wk(st.th)) + ' J'; }], { color: C.text, fontSize: 13, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.1, (now - st.last) / 1000); st.last = now;
        var n = 50, h = dt / n;
        for (var i = 0; i < n; i++) {
          st.om += tau(st.th) / st.I * h; st.th += Math.max(st.om, 1e-3) * h;
          if (st.th >= st.dth) { st.th = st.dth; st.playing = false; break; }
        }
        sp.set(st.th / st.dth * 100);
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { ta: st.ta, tb: st.tb, dth: st.dth, I: st.I, w0: st.w0, th: st.th, W: Wk(st.th), w: om(st.th), Wt: Wk(st.dth), wf: om(st.dth), Pf: st.tb * om(st.dth) }; };
  });
})();
