/* ch05_dia_quay.js — Đĩa quay với gia tốc góc không đổi: θ = ω₀t + αt²/2, ω = ω₀ + αt.
   Ba chế độ xem: đĩa, đồ thị θ–t, đồ thị ω–t. Chiều dương: ngược chiều kim đồng hồ. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var TMAX = 10, TWO_PI = 2 * Math.PI;
  function fitBox(B, cx, cy, hw, hh) {
    var b = B && B.board; if (!b) return;
    var cw = b.canvasWidth || 600, ch = b.canvasHeight || 400, a = cw / ch;
    if (hw / hh < a) hw = hh * a; else hh = hw / a;
    b.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], false);
  }

  GeoWidget.register('ch05_dia_quay', function (ui, el) {
    var D0 = { w0: 2, al: 1.5, t: 4 };
    var st = { w0: D0.w0, al: D0.al, t: D0.t, view: 'disc', playing: false, last: 0 };
    function TH(t) { return st.w0 * t + st.al * t * t / 2; }
    function W(t) { return st.w0 + st.al * t; }
    var B;
    var s1 = ui.slider({ label: 'Tốc độ góc đầu ω₀', min: -10, max: 10, step: 0.1, value: st.w0, decimals: 1, unit: 'rad/s', onInput: function (v) { st.w0 = v; fit(); refresh(); } });
    var s2 = ui.slider({ label: 'Gia tốc góc α', min: -5, max: 5, step: 0.1, value: st.al, decimals: 1, unit: 'rad/s²', onInput: function (v) { st.al = v; fit(); refresh(); } });
    var s3 = ui.slider({ label: 'Thời điểm t', min: 0, max: TMAX, step: 0.01, value: st.t, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    ui.select({ label: 'Chế độ xem', value: 'disc', options: [['disc', 'Đĩa quay'], ['theta', 'Đồ thị θ–t'], ['omega', 'Đồ thị ω–t']], onChange: function (v) { st.view = v; if (B) B.build(draw); } });
    var row = ui.row();
    ui.button(row, '▶ Quay từ t = 0', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.w0 = D0.w0; st.al = D0.al; st.t = D0.t; s1.set(D0.w0); s2.set(D0.al); s3.set(D0.t); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['t', 'Thời điểm t'], ['th', 'Tọa độ góc θ'], ['deg', 'θ tính bằng độ'], ['turn', 'Số vòng đã quay'], ['w', 'Tốc độ góc ω(t)'], ['wtb', 'ω trung bình = Δθ / t'], ['chk', 'ω² − ω₀²  và  2αΔθ'], ['kind', 'Tính chất chuyển động']]);
    B = GeoWidget.board2d(ui, { bbox: [-2, 2, 2, -2], keepAspect: false, ratio: 0.62, maxH: 400, aria: 'Đĩa quay quanh trục, đồ thị tọa độ góc và tốc độ góc theo thời gian', hint: 'Đổi ω₀, α, t hoặc bấm ▶ · Chọn chế độ xem đồ thị' });
    function fit() {
      if (!B || !B.board) return;
      if (st.view === 'disc') { fitBox(B, 0, 0, 1.7, 1.55); return; }
      var lo = 0, hi = 0;
      for (var i = 0; i <= 100; i++) { var y = st.view === 'theta' ? TH(i * TMAX / 100) : W(i * TMAX / 100); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      var pad = Math.max((hi - lo) * 0.14, 0.6);
      B.board.setBoundingBox([-0.14 * TMAX, hi + pad, TMAX * 1.06, lo - pad], false);
    }
    function refresh() {
      var t = st.t, th = TH(t), w = W(t);
      out('t', f(t) + ' s'); out('th', f(th) + ' rad'); out('deg', f(th * 180 / Math.PI, 1) + '°'); out('turn', f(th / TWO_PI) + ' vòng');
      out('w', f(w) + ' rad/s'); out('wtb', t > 0 ? f(th / t) + ' rad/s' : '—');
      out('chk', f(w * w - st.w0 * st.w0) + '  và  ' + f(2 * st.al * th));
      var kind = st.al === 0 ? (w === 0 ? 'đứng yên' : 'quay đều') : (Math.abs(w) < 1e-9 ? 'dừng tức thời (ω = 0)' : (w * st.al > 0 ? 'quay nhanh dần (ω cùng dấu α)' : 'quay chậm dần (ω ngược dấu α)'));
      out('kind', kind + (w > 0 ? ', ngược chiều kim đồng hồ' : (w < 0 ? ', cùng chiều kim đồng hồ' : '')));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var fn = function (g) { return function () { return g(); }; };
      if (st.view === 'disc') {
        board.create('segment', [[-1.6, 0], [1.6, 0]], { strokeColor: C.border, strokeWidth: 1, fixed: true, highlight: false });
        board.create('segment', [[0, -1.5], [0, 1.5]], { strokeColor: C.border, strokeWidth: 1, fixed: true, highlight: false });
        board.create('circle', [[0, 0], 1], { strokeColor: C.blue, strokeWidth: 3, fillColor: C.fillBlue, fixed: true, highlight: false });
        board.create('segment', [[0, 0], [1.3, 0]], { strokeColor: C.muted, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
        board.create('text', [1.32, -0.02, 'θ = 0'], { color: C.muted, fontSize: 13, fixed: true });
        for (var k = 1; k < 4; k++) (function (k) {
          board.create('segment', [[0, 0], [function () { return Math.cos(TH(st.t) + k * Math.PI / 2); }, function () { return Math.sin(TH(st.t) + k * Math.PI / 2); }]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
        })(k);
        board.create('segment', [[0, 0], [function () { return Math.cos(TH(st.t)); }, function () { return Math.sin(TH(st.t)); }]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false });
        board.create('point', [function () { return Math.cos(TH(st.t)); }, function () { return Math.sin(TH(st.t)); }], { name: '', size: 6, color: C.orange, fixed: true });
        board.create('point', [0, 0], { name: '', size: 3, color: C.text, fixed: true });
        var tm = function () { var th = TH(st.t); return th - TWO_PI * Math.trunc(th / TWO_PI); };
        board.create('curve', [function (u) { return 0.4 * Math.cos(u); }, function (u) { return 0.4 * Math.sin(u); }, function () { return Math.min(0, tm()); }, function () { return Math.max(0, tm()); }], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
        board.create('text', [function () { var q = board.getBoundingBox(); return q[0] + 0.02 * (q[2] - q[0]); }, function () { var q = board.getBoundingBox(); return q[1] - 0.1 * (q[1] - q[3]); }, function () { return 'θ = ' + f(TH(st.t)) + ' rad   ω = ' + f(W(st.t)) + ' rad/s'; }], { fontSize: 14, fixed: true });
      } else {
        var isT = st.view === 'theta', Y = isT ? TH : W;
        board.create('axis', [[0, 0], [1, 0]], { strokeColor: C.muted, ticks: { strokeColor: C.border, label: { strokeColor: C.muted, fontSize: 12 } } });
        board.create('axis', [[0, 0], [0, 1]], { strokeColor: C.muted, ticks: { strokeColor: C.border, label: { strokeColor: C.muted, fontSize: 12 } } });
        board.create('functiongraph', [function (t) { return Y(t); }, 0, TMAX], { strokeColor: isT ? C.blue : C.green, strokeWidth: 3, fixed: true, highlight: false });
        if (!isT) board.create('polygon', [[0, 0], [0, function () { return st.w0; }], [function () { return st.t; }, function () { return W(st.t); }], [function () { return st.t; }, 0]], { fillColor: C.fillOrange, fillOpacity: 1, borders: { strokeColor: C.orange, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
        board.create('segment', [[function () { return st.t; }, 0], [function () { return st.t; }, function () { return Y(st.t); }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
        board.create('point', [function () { return st.t; }, function () { return Y(st.t); }], { name: '', size: 5, color: C.orange, fixed: true });
        board.create('text', [function () { return board.getBoundingBox()[0] + 0.15; }, function () { return board.getBoundingBox()[1] - 0.05 * (board.getBoundingBox()[1] - board.getBoundingBox()[3]); }, isT ? 'θ (rad) theo t (s): độ dốc = ω' : 'ω (rad/s) theo t (s): độ dốc = α, diện tích = Δθ'], { fontSize: 13, fixed: true });
      }
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(TMAX, st.t + (now - st.last) / 1000); st.last = now;
        s3.set(st.t);
        if (st.t >= TMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { w0: st.w0, al: st.al, t: st.t, th: TH(st.t), w: W(st.t), view: st.view }; };
  });
})();
