/* ch03_goc.js — Góc giữa hai vectơ và định lý cosin trên tam giác a, b, a − b. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch03_goc', function (ui, el) {
    var st = { ax: 5, ay: 1, bx: 2, by: 3 }, inp = {};
    var ga = ui.group('Vectơ a'), gb = ui.group('Vectơ b');
    [['ax', 'a₁', ga], ['ay', 'a₂', ga], ['bx', 'b₁', gb], ['by', 'b₂', gb]].forEach(function (q) {
      inp[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: -6, max: 6, step: 0.1, onChange: function (v) { st[q[0]] = v; B.build(draw); } }, q[2]);
    });
    var row = ui.row('Góc mẫu');
    [['45°', 4, 0, 3, 3], ['90°', 4, 1, -1, 4], ['135°', 4, 0, -3, 3], ['180°', 4, 2, -2, -1]].forEach(function (s) {
      ui.button(row, s[0], function () { st.ax = s[1]; st.ay = s[2]; st.bx = s[3]; st.by = s[4]; B.build(draw); }, 'chip');
    });
    var out = ui.readout([['c', 'cos θ'], ['th', 'Góc θ'], ['l', '‖a − b‖²'], ['r', '‖a‖² + ‖b‖² − 2‖a‖‖b‖cos θ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Góc giữa hai vectơ a và b' });
    function refresh() {
      Object.keys(inp).forEach(function (k) { if (document.activeElement !== inp[k]) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); } });
      var na = Math.hypot(st.ax, st.ay), nb = Math.hypot(st.bx, st.by), l = Math.pow(st.ax - st.bx, 2) + Math.pow(st.ay - st.by, 2);
      if (!na || !nb) { out('c', 'không xác định'); out('th', 'không xác định (có vectơ 0)'); out('l', f(l)); out('r', '—'); return; }
      var c = Math.max(-1, Math.min(1, (st.ax * st.bx + st.ay * st.by) / (na * nb))), th = Math.acos(c) * 180 / Math.PI;
      out('c', f(c, 3)); out('th', f(th, 1) + '°'); out('l', f(l)); out('r', f(na * na + nb * nb - 2 * na * nb * c));
    }
    function draw(board, C) {
      function hid(x, y) { return board.create('point', [x, y], { visible: false, withLabel: false }); }
      var O = hid(0, 0);
      var A = board.create('point', [st.ax, st.ay], { name: 'a', size: 5, color: C.blue });
      var Bp = board.create('point', [st.bx, st.by], { name: 'b', size: 5, color: C.orange });
      LA.arrow(board, O, A, C.blue); LA.arrow(board, O, Bp, C.orange); LA.arrow(board, Bp, A, C.green, { dash: 2, strokeWidth: 2 });
      board.create('text', [function () { return (st.ax + st.bx) / 2 + 0.25; }, function () { return (st.ay + st.by) / 2 + 0.35; }, 'a − b'], { color: C.green, fixed: true });
      /* cung góc nhỏ hơn 180° */
      var arc = board.create('curve', [[], []], { strokeColor: C.purple, highlightStrokeColor: C.purple, strokeWidth: 2.5 });
      arc.updateDataArray = function () {
        var t0 = Math.atan2(st.ay, st.ax), d = Math.atan2(st.by, st.bx) - t0;
        while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        var rad = Math.min(1.1, 0.4 * Math.min(Math.hypot(st.ax, st.ay), Math.hypot(st.bx, st.by)));
        this.dataX = []; this.dataY = [];
        for (var i = 0; i <= 40; i++) { this.dataX.push(rad * Math.cos(t0 + d * i / 40)); this.dataY.push(rad * Math.sin(t0 + d * i / 40)); }
      };
      [[A, 'ax', 'ay'], [Bp, 'bx', 'by']].forEach(function (q) {
        q[0].on('drag', function () { st[q[1]] = r1(q[0].X()); st[q[2]] = r1(q[0].Y()); q[0].setPosition(JXG.COORDS_BY_USER, [st[q[1]], st[q[2]]]); board.update(); refresh(); });
      });
      board.fullUpdate();
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
