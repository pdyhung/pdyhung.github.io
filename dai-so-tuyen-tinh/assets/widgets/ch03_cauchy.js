/* ch03_cauchy.js — Hai góc nhìn: parabol p(t) = ‖t·y − x‖² (Cauchy–Schwarz) và tam giác x, y, x+y. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch03_cauchy', function (ui, el) {
    var st = { x1: 3, x2: 1, y1: 1, y2: 2, mode: 'p' }, inp = {};
    ui.select({ label: 'Hình cần xem', value: st.mode, options: [['p', 'Parabol p(t) = ‖ty − x‖²'], ['t', 'Tam giác x, y, x + y']], onChange: function (v) { st.mode = v; redraw(); } });
    var gx = ui.group('Vectơ x'), gy = ui.group('Vectơ y');
    [['x1', 'x₁', gx], ['x2', 'x₂', gx], ['y1', 'y₁', gy], ['y2', 'y₂', gy]].forEach(function (q) {
      inp[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: -5, max: 5, step: 0.1, onChange: function (v) { st[q[0]] = v; redraw(); } }, q[2]);
    });
    var row = ui.row('Cặp mẫu');
    [['Thường', 3, 1, 1, 2], ['Cùng hướng', 4, 2, 2, 1], ['Ngược hướng', -4, -2, 2, 1], ['Vuông góc', 3, 0, 0, 2]].forEach(function (s) {
      ui.button(row, s[0], function () { st.x1 = s[1]; st.x2 = s[2]; st.y1 = s[3]; st.y2 = s[4]; Object.keys(inp).forEach(function (k) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); }); redraw(); }, 'chip');
    });
    var out = ui.readout([['d', '|x · y|'], ['p', '‖x‖·‖y‖'], ['s', '‖x + y‖'], ['t', '‖x‖ + ‖y‖'], ['m', 'Đỉnh parabol: t*; p(t*)']]);
    function vals() {
      var d = st.x1 * st.y1 + st.x2 * st.y2, nx = Math.hypot(st.x1, st.x2), ny = Math.hypot(st.y1, st.y2), yy = ny * ny;
      var t = yy ? d / yy : 0, m = Math.max(0, (t * st.y1 - st.x1) * (t * st.y1 - st.x1) + (t * st.y2 - st.x2) * (t * st.y2 - st.x2));
      return { d: d, nx: nx, ny: ny, t: t, m: m };
    }
    var B = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -6], axis: true, grid: true, keepAspect: false, hint: 'Đổi số trong ô hoặc bấm cặp mẫu', aria: 'Parabol p(t) hoặc tam giác tổng hai vectơ' });
    function frame() {
      var v = vals();
      if (st.mode === 'p') {
        var top = Math.max(8, v.m * 1.6, v.nx * v.nx * 1.5), c = Math.max(-6, Math.min(6, v.t));
        return [c - 4, top, c + 4, -top * 0.12];
      }
      var xs = [0, st.x1, st.x1 + st.y1], ys = [0, st.x2, st.x2 + st.y2];
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var w = ui.stage.clientWidth || 600, h = ui.stage.clientHeight || 420, half = Math.max((x1 - x0) / 2 + 1.2, ((y1 - y0) / 2 + 1.2) * w / h, 3);
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      return [cx - half, cy + half * h / w, cx + half, cy - half * h / w];
    }
    function refresh() {
      var v = vals();
      out('d', f(Math.abs(v.d))); out('p', f(v.nx * v.ny)); out('s', f(Math.hypot(st.x1 + st.y1, st.x2 + st.y2))); out('t', f(v.nx + v.ny));
      out('m', v.ny ? 't* = ' + f(v.t) + '; p = ' + f(v.m) : 'y = 0: p không đổi');
    }
    function draw(board, C) {
      var v = vals();
      if (st.mode === 'p') {
        board.create('functiongraph', [function (t) { var a = t * st.y1 - st.x1, b = t * st.y2 - st.x2; return a * a + b * b; }], { strokeColor: C.purple, highlightStrokeColor: C.purple, strokeWidth: 3 });
        if (v.ny) board.create('point', [v.t, v.m], { name: 'đỉnh (t*; p(t*))', size: 5, color: C.orange, fixed: true, label: { offset: [10, -14] } });
      } else {
        var P = function (x, y) { return board.create('point', [x, y], { visible: false, withLabel: false }); };
        var O = P(0, 0), X = P(st.x1, st.x2), S = P(st.x1 + st.y1, st.x2 + st.y2);
        LA.arrow(board, O, X, C.blue); LA.arrow(board, X, S, C.orange); LA.arrow(board, O, S, C.green);
        var lab = function (x, y, s, col) { board.create('text', [x, y, s], { color: col, anchorX: 'middle', fixed: true }); };
        var u = board.getBoundingBox(), off = (u[2] - u[0]) * 0.025;
        lab(st.x1 / 2 + off, st.x2 / 2 - off, 'x', C.blue);
        lab(st.x1 + st.y1 / 2 + off, st.x2 + st.y2 / 2, 'y', C.orange);
        lab((st.x1 + st.y1) / 2 - off, (st.x2 + st.y2) / 2 + off, 'x + y', C.green);
      }
      refresh();
    }
    function redraw() { if (!B) { refresh(); return; } if (B.board) B.board.setBoundingBox(frame(), false); B.build(draw); }
    if (B) {
      B.build(draw); redraw();
      /* đổi kích thước khung thì đặt lại khung nhìn (đăng ký sau board2d nên chạy sau) */
      new ResizeObserver(function () { if (B.board) { B.board.setBoundingBox(frame(), false); B.board.fullUpdate(); } }).observe(ui.stage);
    } else refresh();
    el.__debug = function () { return st; };
  });
})();
