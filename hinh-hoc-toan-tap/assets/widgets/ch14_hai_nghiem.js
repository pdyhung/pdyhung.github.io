/* ch14_hai_nghiem.js — Bài 3: trường hợp cạnh–cạnh–góc (SSA) có thể cho 0, 1 hoặc 2 tam giác.
   A ở gốc, cạnh AB nằm trên trục hoành, C = (b·cos A, b·sin A). Đường tròn tâm C bán kính a cắt trục hoành tại các đỉnh B. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180;
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function setBB(B, bb) {
    var bd = B.board, w = bd.canvasWidth || 500, h = bd.canvasHeight || 360;
    var x0 = bb[0], y1 = bb[1], x1 = bb[2], y0 = bb[3], sx = (x1 - x0) / w, sy = (y1 - y0) / h, e;
    if (sx > sy) { e = (sx * h - (y1 - y0)) / 2; y0 -= e; y1 += e; } else { e = (sy * w - (x1 - x0)) / 2; x0 -= e; x1 += e; }
    bd.setBoundingBox([x0, y1, x1, y0], false);
  }
  GeoWidget.register('ch14_hai_nghiem', function (ui, el) {
    var D = { A: 40, b: 8, a: 6 };
    var st = { A: D.A, b: D.b, a: D.a, phi: -30 };
    var sA = ui.slider({ label: 'Góc A', min: 5, max: 175, step: 1, value: st.A, decimals: 0, unit: '°', onInput: function (v) { st.A = v; rebuild(); } });
    var sb = ui.slider({ label: 'Cạnh b = AC', min: 1, max: 10, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; rebuild(); } });
    var sa = ui.slider({ label: 'Cạnh a = BC', min: 0.5, max: 12, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; rebuild(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.A = D.A; st.b = D.b; st.a = D.a; st.phi = -30; sA.set(st.A); sb.set(st.b); sa.set(st.a); rebuild(); }, 'btn secondary');
    var out = ui.readout([['h', 'h = b·sin A'], ['n', 'Số tam giác'], ['c1', 'Nghiệm 1: c = AB₁'], ['B1', 'Góc B₁'], ['c2', 'Nghiệm 2: c = AB₂'], ['B2', 'Góc B₂']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 8, 12, -4], axis: false, grid: false, ratio: 0.8, aria: 'Đường tròn tâm C bán kính a cắt cạnh AB tại 0, 1 hoặc 2 điểm B' });
    function Cp() { return [st.b * Math.cos(st.A * RAD), st.b * Math.sin(st.A * RAD)]; }
    /* các đỉnh B hợp lệ: hoành độ dương */
    function sols() {
      var c = Cp(), h = c[1], d2 = st.a * st.a - h * h, r = [];
      if (d2 < -1e-9) return r;
      var w = Math.sqrt(Math.max(0, d2));
      var xs = w < 1e-6 ? [c[0]] : [c[0] + w, c[0] - w];
      xs.sort(function (p, q) { return q - p; });
      xs.forEach(function (x) { if (x > 1e-6) r.push({ x: x, B: 180 - Math.atan2(h, c[0] - x) / RAD }); });
      return r;
    }
    function refresh() {
      var s = sols(), h = st.b * Math.sin(st.A * RAD);
      out('h', f(h, 3));
      out('n', s.length + (s.length === 0 ? ' (không có)' : ''));
      out('c1', s[0] ? f(s[0].x, 3) : '—'); out('B1', s[0] ? f(s[0].B) + '°' : '—');
      out('c2', s[1] ? f(s[1].x, 3) : '—'); out('B2', s[1] ? f(s[1].B) + '°' : '—');
    }
    function fit() {
      if (!B || !B.board) return;
      var c = Cp(), s = sols(), xs = [0, c[0], c[0] - st.a, c[0] + st.a], ys = [0, c[1], c[1] - st.a, c[1] + st.a];
      s.forEach(function (q) { xs.push(q.x); });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), m = 0.3 * Math.max(x1 - x0, y1 - y0, 3);
      setBB(B, [x0 - m, y1 + m, x1 + m, y0 - m]);
    }
    function rebuild() { if (B) { B.build(draw); fit(); } refresh(); }
    function draw(board, C) {
      var c = Cp(), s = sols();
      var PA = board.create('point', [0, 0], { name: 'A', fixed: true, size: 3, color: C.muted, label: { offset: [-14, -14] } });
      var PC = board.create('point', c, { name: 'C', size: 5, color: C.orange, label: { offset: [-4, 10] } });
      var ang = function () { return Math.atan2(PC.Y(), PC.X()); };
      var Q = board.create('point', [c[0] + st.a * Math.cos(st.phi * RAD), c[1] + st.a * Math.sin(st.phi * RAD)], { name: '', size: 4, color: C.purple, label: { visible: false } });
      var xmax = Math.max(12, c[0] + st.a + 2);
      board.create('segment', [PA, board.create('point', [xmax, 0], { visible: false, fixed: true })], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [PA, PC], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [PC, Q], { strokeColor: C.purple, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('circle', [PC, function () { return st.a; }], { strokeColor: C.purple, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [PC, board.create('point', [function () { return PC.X(); }, 0], { visible: false, fixed: true })], { strokeColor: C.green, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('nonreflexangle', [board.create('point', [3, 0], { visible: false, fixed: true }), PA, PC], { radius: 1.1, name: function () { return f(st.A, 0) + '°'; }, fillColor: C.fillGreen, strokeColor: C.green, fixed: true, label: { strokeColor: C.green } });
      s.forEach(function (q, i) {
        var PB = board.create('point', [q.x, 0], { name: 'B' + (i + 1), size: 4, color: C.blue, fixed: true, label: { offset: [4, -16] } });
        board.create('polygon', [PA, PB, PC], { fillColor: i === 0 ? C.fillBlue : C.fillOrange, fillOpacity: 0.7, borders: { strokeColor: i === 0 ? C.blue : C.orange, strokeWidth: 3 }, vertices: { visible: false }, fixed: true, highlight: false });
      });
      board.create('text', [function () { return PC.X() / 2 - 0.5; }, function () { return PC.Y() / 2 + 0.3; }, function () { return 'b = ' + f(st.b, 1); }], { strokeColor: C.text, fixed: true });
      board.create('text', [function () { return PC.X() + st.a * Math.cos(st.phi * RAD) / 2 + 0.2; }, function () { return PC.Y() + st.a * Math.sin(st.phi * RAD) / 2; }, function () { return 'a = ' + f(st.a, 1); }], { strokeColor: C.purple, fixed: true });
      PC.on('drag', function () {
        st.b = Math.min(10, Math.max(1, r1(Math.hypot(PC.X(), PC.Y()))));
        st.A = Math.min(175, Math.max(5, Math.round(Math.atan2(PC.Y(), PC.X()) / RAD)));
        sb.set(st.b); sA.set(st.A); rebuild();
      });
      Q.on('drag', function () {
        st.a = Math.min(12, Math.max(0.5, r1(Math.hypot(Q.X() - PC.X(), Q.Y() - PC.Y()))));
        st.phi = Math.atan2(Q.Y() - PC.Y(), Q.X() - PC.X()) / RAD;
        sa.set(st.a); refresh(); board.update();
      });
      Q.on('up', function () { rebuild(); });
    }
    if (B) { B.build(draw); fit(); }
    refresh();
    el.__debug = function () { return { st: st, sols: sols() }; };
  });
})();
