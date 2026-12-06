/* ch01_vecto_1d.js — Độ dịch chuyển và quãng đường trên trục Ox (vectơ một chiều).
   Ba vị trí x0 → x1 → x2 kéo được (bước 0,5 m), đồng bộ với ô nhập số. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch01_vecto_1d', function (ui, el) {
    var D0 = { x0: 2, x1: 7, x2: -1 };
    var st = { x0: D0.x0, x1: D0.x1, x2: D0.x2 };
    var g = ui.group('Vị trí trên trục Ox (m)');
    var inp = {};
    [['x0', 'Điểm xuất phát x₀'], ['x1', 'Điểm quay đầu x₁'], ['x2', 'Điểm cuối x₂']].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: -10, max: 10, onChange: function (v) { st[k[0]] = v; if (P[k[0]]) P[k[0]].moveTo([v, 0]); refresh(); } }, g);
    });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ['x0', 'x1', 'x2'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['d1', 'Độ dịch chuyển chặng 1: Δx₁ = x₁ − x₀'], ['d2', 'Độ dịch chuyển chặng 2: Δx₂ = x₂ − x₁'], ['d', 'Độ dịch chuyển cả chuyến: Δx = x₂ − x₀'], ['s', 'Quãng đường đi được: s = |Δx₁| + |Δx₂|'], ['dir', 'Hướng của Δx']]);
    var B = GeoWidget.board2d(ui, { bbox: [-11, 3.2, 11, -2.6], keepAspect: false, ratio: 0.42, maxH: 340, aria: 'Trục Ox với ba vị trí và các vectơ độ dịch chuyển', hint: 'Kéo ba điểm trên trục Ox · Cuộn để phóng to' });
    var P = {};
    function sgn(x) { return x > 0 ? '+' : ''; }
    function refresh() {
      var d1 = st.x1 - st.x0, d2 = st.x2 - st.x1, d = st.x2 - st.x0;
      out('d1', sgn(d1) + f(d1) + ' m'); out('d2', sgn(d2) + f(d2) + ' m'); out('d', sgn(d) + f(d) + ' m');
      out('s', f(Math.abs(d1) + Math.abs(d2)) + ' m');
      out('dir', d > 0 ? 'chiều dương (sang phải)' : d < 0 ? 'chiều âm (sang trái)' : 'Δx = 0 (về đúng chỗ cũ)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('axis', [[0, 0], [1, 0]], { strokeColor: C.muted, ticks: { insertTicks: false, ticksDistance: 1, minorTicks: 0, strokeColor: C.border, label: { strokeColor: C.muted, fontSize: 12, offset: [-4, -12] } } });
      board.create('text', [10.3, 0.45, 'x (m)'], { color: C.muted, fontSize: 13, fixed: true });
      var cols = { x0: C.blue, x1: C.purple, x2: C.orange }, names = { x0: 'x₀', x1: 'x₁', x2: 'x₂' };
      ['x0', 'x1', 'x2'].forEach(function (k) {
        P[k] = board.create('point', [st[k], 0], { name: names[k], size: 5, color: cols[k], label: { offset: [-6, -22] } });
        P[k].on('drag', function () { var v = Math.max(-10, Math.min(10, Math.round(P[k].X() * 2) / 2)); P[k].moveTo([v, 0]); st[k] = v; inp[k].value = v; refresh(); });
      });
      function X(k) { return function () { return st[k]; }; }
      function arr(a, b, y, col, w) { return board.create('arrow', [[X(a), y], [X(b), y]], { strokeColor: col, strokeWidth: w, fixed: true, highlight: false }); }
      arr('x0', 'x1', 1.1, C.purple, 3); arr('x1', 'x2', 2.1, C.orange, 3); arr('x0', 'x2', -1.4, C.green, 4);
      [[1.1, 'x0', 'x1', 'Δx₁'], [2.1, 'x1', 'x2', 'Δx₂'], [-1.4, 'x0', 'x2', 'Δx']].forEach(function (q) {
        board.create('text', [function () { return (st[q[1]] + st[q[2]]) / 2 - 0.6; }, q[0] + 0.45, function () { var d = st[q[2]] - st[q[1]]; return q[3] + ' = ' + sgn(d) + f(d); }], { fontSize: 13, fixed: true });
      });
      ['x0', 'x1', 'x2'].forEach(function (k) { board.create('segment', [[X(k), -1.6], [X(k), 2.3]], { strokeColor: C.border, dash: 2, strokeWidth: 1, fixed: true, highlight: false }); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
