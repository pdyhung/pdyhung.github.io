/* ch08_may_thuy_luc.js — Máy nén thủy lực (nguyên lí Pascal): F1/A1 = F2/A2, d1·A1 = d2·A2. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d); };
  GeoWidget.register('ch08_may_thuy_luc', function (ui, el) {
    var D0 = { F1: 150, A1: 20, A2: 400, d1: 0.2 };
    var st = { F1: D0.F1, A1: D0.A1, A2: D0.A2, d1: D0.d1, t: 0, playing: false, last: 0 };
    var s1 = ui.slider({ label: 'Lực đẩy F₁ lên pit-tông nhỏ', min: 10, max: 500, step: 5, value: st.F1, decimals: 0, unit: 'N', onInput: function (v) { st.F1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Tiết diện pit-tông nhỏ A₁', min: 5, max: 50, step: 1, value: st.A1, decimals: 0, unit: 'cm²', onInput: function (v) { st.A1 = v; if (B) B.build(draw); refresh(); } });
    var s3 = ui.slider({ label: 'Tiết diện pit-tông lớn A₂', min: 50, max: 800, step: 10, value: st.A2, decimals: 0, unit: 'cm²', onInput: function (v) { st.A2 = v; if (B) B.build(draw); refresh(); } });
    var s4 = ui.slider({ label: 'Quãng đẩy pit-tông nhỏ d₁', min: 0.05, max: 0.5, step: 0.01, value: st.d1, decimals: 2, unit: 'm', onInput: function (v) { st.d1 = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Đẩy xuống', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.t = 0; st.F1 = D0.F1; st.A1 = D0.A1; st.A2 = D0.A2; st.d1 = D0.d1; s1.set(D0.F1); s2.set(D0.A1); s3.set(D0.A2); s4.set(D0.d1); if (B) B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['P', 'Áp suất trong chất lỏng P = F₁/A₁'], ['F2', 'Lực nâng F₂ = P·A₂'], ['k', 'Lợi về lực F₂/F₁ = A₂/A₁'], ['d2', 'Quãng nâng d₂ = d₁A₁/A₂'], ['W1', 'Công F₁·d₁'], ['W2', 'Công F₂·d₂']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 7, 12.5, -2.4], keepAspect: false, ratio: 0.65, maxH: 400, aria: 'Máy nén thủy lực với hai pit-tông', hint: 'Đổi lực và tiết diện rồi bấm ▶ Đẩy xuống' });
    function calc() {
      var A1 = st.A1 * 1e-4, A2 = st.A2 * 1e-4, P = st.F1 / A1, F2 = P * A2, d2 = st.d1 * A1 / A2;
      return { P: P, F2: F2, k: F2 / st.F1, d2: d2, W1: st.F1 * st.d1, W2: F2 * d2 };
    }
    function refresh() {
      var c = calc();
      out('P', f(c.P, 0) + ' Pa'); out('F2', f(c.F2, 1) + ' N'); out('k', f(c.k, 2) + ' lần'); out('d2', f(c.d2 * 100, 2) + ' cm'); out('W1', f(c.W1, 2) + ' J'); out('W2', f(c.W2, 2) + ' J');
      if (B && B.board) B.board.update();
    }
    function hw(A) { return 0.2 * Math.sqrt(A) / 2; }
    function draw(board, C) {
      var xl = 1.8, xr = 8.6, wl = hw(st.A1), wr = hw(st.A2), top = 5, yb = 0.7;
      var dl = function () { return 6 * st.d1 * st.t; };
      var dr = function () { return dl() * st.A1 / st.A2; };
      var yL = function () { return 4 - dl(); }, yR = function () { return 4 + dr(); };
      var wall = { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false };
      var rect = function (x0, x1, y0, y1) { board.create('polygon', [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { vertices: { visible: false }, fillColor: C.fillBlue, borders: { strokeWidth: 0 }, fixed: true, highlight: false }); };
      rect(xl - wl, xl + wl, 0, yL); rect(xr - wr, xr + wr, 0, yR); rect(xl + wl, xr - wr, 0, yb);
      board.create('curve', [[xl - wl, xl - wl, xr + wr, xr + wr], [top, 0, 0, top]], wall);
      board.create('curve', [[xl + wl, xl + wl, xr - wr, xr - wr], [top, yb, yb, top]], wall);
      var piston = function (x, w, y, col) {
        board.create('polygon', [[x - w, function () { return y() - 0.3; }], [x + w, function () { return y() - 0.3; }], [x + w, y], [x - w, y]], { vertices: { visible: false }, fillColor: col, borders: { strokeColor: col }, fixed: true, highlight: false });
      };
      piston(xl, wl, yL, C.orange); piston(xr, wr, yR, C.green);
      board.create('arrow', [[xl, function () { return yL() + 1.6; }], [xl, function () { return yL() + 0.35; }]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [xl + 0.3, function () { return yL() + 1.5; }, function () { return 'F₁ = ' + f(st.F1, 0) + ' N'; }], { fontSize: 13, color: C.orange, fixed: true });
      board.create('arrow', [[xr, function () { return yR() + 0.35; }], [xr, function () { return yR() + 0.35 + Math.min(1.6, 0.5 + 0.1 * calc().k); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [xr + 0.3, function () { return yR() + 1.5; }, function () { return 'F₂ = ' + f(calc().F2, 0) + ' N'; }], { fontSize: 13, color: C.green, fixed: true });
      board.create('text', [xl, -0.9, function () { return 'A₁ = ' + f(st.A1, 0) + ' cm²'; }], { fontSize: 12, color: C.muted, anchorX: 'middle', fixed: true });
      board.create('text', [xr, -0.9, function () { return 'A₂ = ' + f(st.A2, 0) + ' cm²'; }], { fontSize: 12, color: C.muted, anchorX: 'middle', fixed: true });
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(1, st.t + (now - st.last) / 2000); st.last = now;
        if (st.t >= 1) st.playing = false;
        B.board.update();
      });
    }
    refresh();
    el.__debug = function () { var c = calc(); return { F1: st.F1, A1: st.A1, A2: st.A2, d1: st.d1, P: c.P, F2: c.F2, d2: c.d2, W1: c.W1, W2: c.W2 }; };
  });
})();
