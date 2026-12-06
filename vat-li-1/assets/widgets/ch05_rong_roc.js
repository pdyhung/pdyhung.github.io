/* ch05_rong_roc.js — Máy Atwood với ròng rọc có khối lượng: (m₁ − m₂)g = (m₁ + m₂ + kM)a, k = I/(M R²).
   T₁ = m₁(g − a), T₂ = m₂(g + a), (T₁ − T₂)R = Iα, a = Rα. m₁ ở bên trái. Quãng đường chạy tối đa 1,0 m. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var G = 9.8, SMAX = 1.0, U = 1.5;
  function fitBox(B, cx, cy, hw, hh) {
    var b = B && B.board; if (!b) return;
    var cw = b.canvasWidth || 600, ch = b.canvasHeight || 400, a = cw / ch;
    if (hw / hh < a) hw = hh * a; else hh = hw / a;
    b.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], false);
  }

  GeoWidget.register('ch05_rong_roc', function (ui, el) {
    var D0 = { m1: 3, m2: 2, M: 4, R: 0.2, kind: 'disc', t: 0 };
    var st = { m1: D0.m1, m2: D0.m2, M: D0.M, R: D0.R, kind: D0.kind, t: 0, playing: false, last: 0 };
    var B;
    function K() { return st.kind === 'disc' ? 0.5 : (st.kind === 'ring' ? 1 : 0); }
    function I() { return K() * st.M * st.R * st.R; }
    function A() { return (st.m1 - st.m2) * G / (st.m1 + st.m2 + K() * st.M); }
    function tEnd() { var a = Math.abs(A()); return a < 1e-9 ? Infinity : Math.sqrt(2 * SMAX / a); }
    function tc() { return Math.min(st.t, tEnd()); }
    function Sd() { return 0.5 * A() * tc() * tc(); }
    var s1 = ui.slider({ label: 'Khối lượng m₁ (bên trái)', min: 0.5, max: 10, step: 0.1, value: st.m1, decimals: 1, unit: 'kg', onInput: function (v) { st.m1 = v; st.t = 0; st.playing = false; refresh(); } });
    var s2 = ui.slider({ label: 'Khối lượng m₂ (bên phải)', min: 0.5, max: 10, step: 0.1, value: st.m2, decimals: 1, unit: 'kg', onInput: function (v) { st.m2 = v; st.t = 0; st.playing = false; refresh(); } });
    var s3 = ui.slider({ label: 'Khối lượng ròng rọc M', min: 0, max: 10, step: 0.1, value: st.M, decimals: 1, unit: 'kg', onInput: function (v) { st.M = v; st.t = 0; st.playing = false; refresh(); } });
    var s4 = ui.slider({ label: 'Bán kính ròng rọc R', min: 0.05, max: 0.5, step: 0.01, value: st.R, decimals: 2, unit: 'm', onInput: function (v) { st.R = v; refresh(); } });
    ui.select({ label: 'Loại ròng rọc', value: st.kind, options: [['disc', 'Đĩa đặc: I = ½MR²'], ['ring', 'Vành mỏng: I = MR²'], ['none', 'Ròng rọc nhẹ (bỏ qua khối lượng)']], onChange: function (v) { st.kind = v; st.t = 0; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Thả vật', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.t = 0; st.m1 = D0.m1; st.m2 = D0.m2; st.M = D0.M; st.R = D0.R; st.kind = D0.kind; s1.set(D0.m1); s2.set(D0.m2); s3.set(D0.M); s4.set(D0.R); refresh(); }, 'btn secondary');
    var out = ui.readout([['I', 'Mômen quán tính ròng rọc I'], ['a', 'Gia tốc của vật a'], ['al', 'Gia tốc góc α = a / R'], ['T1', 'Lực căng T₁ (phía m₁)'], ['T2', 'Lực căng T₂ (phía m₂)'], ['tau', 'Mômen tổng (T₁ − T₂)R'], ['a0', 'So sánh: ròng rọc nhẹ, a₀'], ['tt', 'Thời gian đi hết 1,0 m'], ['now', 'Tại thời điểm đang xem']]);
    B = GeoWidget.board2d(ui, { bbox: [-4, 7, 4, -1], keepAspect: false, ratio: 0.8, maxH: 460, aria: 'Máy Atwood với ròng rọc có khối lượng', hint: 'Đổi m₁, m₂, M, R rồi bấm ▶ Thả vật' });
    function fit() { fitBox(B, 0, 2.9, 3.4, 3.9); }
    function rd() { return 0.4 + 2 * st.R; }
    function y1() { return 2.6 - U * Sd(); }
    function y2() { return 2.6 + U * Sd(); }
    function hb(m) { return 0.25 + 0.08 * Math.cbrt(m); }
    function refresh() {
      var a = A(), R = st.R, T1 = st.m1 * (G - a), T2 = st.m2 * (G + a), t = tc();
      out('I', f(I(), 4) + ' kg·m²'); out('a', f(a) + ' m/s²' + (a > 0 ? ' (m₁ đi xuống)' : (a < 0 ? ' (m₁ đi lên)' : ''))); out('al', f(a / R) + ' rad/s²');
      out('T1', f(T1) + ' N'); out('T2', f(T2) + ' N'); out('tau', f((T1 - T2) * R, 3) + ' N·m');
      out('a0', f((st.m1 - st.m2) * G / (st.m1 + st.m2)) + ' m/s²');
      out('tt', isFinite(tEnd()) ? f(tEnd()) + ' s' : '—');
      out('now', 't = ' + f(t) + ' s: v = ' + f(a * t) + ' m/s, ω = ' + f(a * t / R) + ' rad/s, đã đi ' + f(Math.abs(Sd())) + ' m');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('segment', [[-4, 0.1], [4, 0.1]], { strokeColor: C.border, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[0, 5], [0, 7]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      board.create('circle', [[0, 5], rd], { strokeColor: C.purple, strokeWidth: 3, fillColor: C.fillPurple, fixed: true, highlight: false });
      var th = function () { return Sd() / st.R; };
      [0, 1, 2, 3].forEach(function (k) {
        board.create('segment', [[0, 5], [function () { return rd() * Math.cos(th() + Math.PI / 2 + k * Math.PI / 2); }, function () { return 5 + rd() * Math.sin(th() + Math.PI / 2 + k * Math.PI / 2); }]], { strokeColor: k === 0 ? C.orange : C.muted, strokeWidth: k === 0 ? 4 : 2, fixed: true, highlight: false });
      });
      board.create('point', [0, 5], { name: '', size: 3, color: C.text, fixed: true });
      board.create('segment', [[function () { return -rd(); }, 5], [function () { return -rd(); }, function () { return y1() + hb(st.m1); }]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[function () { return rd(); }, 5], [function () { return rd(); }, function () { return y2() + hb(st.m2); }]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      var blk = function (xc, yf, mf, col, name) {
        board.create('polygon', [[function () { return xc() - hb(mf()); }, function () { return yf() - hb(mf()); }], [function () { return xc() + hb(mf()); }, function () { return yf() - hb(mf()); }], [function () { return xc() + hb(mf()); }, function () { return yf() + hb(mf()); }], [function () { return xc() - hb(mf()); }, function () { return yf() + hb(mf()); }]], { fillColor: col, fillOpacity: 0.55, borders: { strokeColor: col, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
        board.create('text', [function () { return xc() - 0.18; }, function () { return yf() - 0.1; }, name], { color: C.text, fontSize: 14, fixed: true });
      };
      blk(function () { return -rd(); }, y1, function () { return st.m1; }, C.orange, 'm₁');
      blk(function () { return rd(); }, y2, function () { return st.m2; }, C.green, 'm₂');
      board.create('text', [function () { var q = board.getBoundingBox(); return q[0] + 0.02 * (q[2] - q[0]); }, function () { var q = board.getBoundingBox(); return q[1] - 0.07 * (q[1] - q[3]); }, function () { return 'a = ' + f(A()) + ' m/s²'; }], { fontSize: 15, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t += Math.min(0.05, (now - st.last) / 1000); st.last = now;
        if (st.t >= tEnd()) { st.t = tEnd(); st.playing = false; }
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var a = A(); return { m1: st.m1, m2: st.m2, M: st.M, R: st.R, I: I(), a: a, al: a / st.R, T1: st.m1 * (G - a), T2: st.m2 * (G + a), a0: (st.m1 - st.m2) * G / (st.m1 + st.m2), t: st.t }; };
  });
})();
