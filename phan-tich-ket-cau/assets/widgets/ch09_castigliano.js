(function () {
  'use strict';
  /* Định lý Castigliano với lực giả Q: dầm đơn giản nhịp 8 m, EI = 40 000 kN·m², lực P tại x = a.
     U(Q) là parabol theo Q; độ dốc dU/dQ tại Q = 0 là độ võng tại điểm đặt Q (khi chỉ có P). */
  var L = 8, EI = 4e4;
  GeoWidget.register('ch09_castigliano', function (ui, el) {
    var D0 = { P: 40, a: 2, xq: 4, Q: 0 }, st = Object.assign({}, D0);
    var s1 = ui.slider({ label: 'Lực thật P', min: 0, max: 80, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var s2 = ui.slider({ label: 'Vị trí P: a', min: 0.5, max: 7.5, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    var s3 = ui.slider({ label: 'Điểm cần tìm độ võng x_Q', min: 0.5, max: 7.5, step: 0.5, value: st.xq, decimals: 1, unit: 'm', onInput: function (v) { st.xq = v; redraw(); } });
    var s4 = ui.slider({ label: 'Lực giả Q đang thử', min: -60, max: 60, step: 1, value: st.Q, unit: 'kN', onInput: function (v) { st.Q = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Q = 0', function () { st.Q = 0; s4.set(0); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); s1.set(st.P); s2.set(st.a); s3.set(st.xq); s4.set(st.Q); redraw(); }, 'btn secondary');
    var out = ui.readout([['u', 'U(Q) tại Q đang thử'], ['s', 'Độ dốc ∂U/∂Q tại Q = 0'], ['ex', 'Độ võng tại x_Q (bộ giải, chỉ có P)'], ['sq', 'Độ dốc tại Q đang thử = độ võng khi có cả P và Q']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 5.6, 9.2, -4.4], axis: false, grid: false, ratio: 0.8, maxH: 470,
      hint: 'Trên: dầm với P (đỏ) và lực giả Q (cam) · Dưới: U theo Q, tiếp tuyến tại Q = 0 (tím) có độ dốc bằng độ võng', aria: 'Định lý Castigliano với lực giả' });
    var C3 = {};
    function U(Q) {
      var xs = [0, st.a, st.xq, L].sort(function (p, q) { return p - q; }).filter(function (x, i, a) { return i === 0 || x - a[i - 1] > 1e-9; });
      var nodes = xs.map(function (x) { return [x, 0]; }), mem = [];
      for (var i = 1; i < xs.length; i++) mem.push({ i: i - 1, j: i });
      var ia = xs.indexOf(st.a), iq = xs.indexOf(st.xq), loads = [];
      if (st.P) loads.push({ t: 'P', n: ia, Fy: -st.P }); if (Q) loads.push({ t: 'P', n: iq, Fy: -Q });
      var m = { nodes: nodes, members: mem, supports: [{ n: 0, type: 'pin' }, { n: xs.length - 1, type: 'roller' }], loads: loads, EI: EI };
      var r = GeoWidget.Frame.solve(m);
      return { U: PTKC9.energy(r, { skipAxialFrame: true }), r: r, iq: iq, m: m };
    }
    function calc() {
      var u0 = U(0), um = U(-1).U, up = U(1).U;
      C3.U0 = u0.U; C3.b = (up - um) / 2; C3.c = (up + um - 2 * u0.U) / 2;     // U = U0 + bQ + cQ²
      C3.ex = -u0.r.d[u0.iq][1];
      C3.cur = U(st.Q);
    }
    function Uq(Q) { return C3.U0 + C3.b * Q + C3.c * Q * Q; }
    function draw(board, C) {
      var mod = C3.cur.m, Mh = GeoWidget.mech(board, C), yb = 3.4;
      var mm = PTKC9.shift(mod, 0, yb);
      mm.loads = [];
      GeoWidget.drawFrame(board, C, mm, C3.cur.r, { size: 0.22, diagram: 'def', defScale: 0.5, showReactions: false, showLoads: false });
      if (st.P) Mh.force([st.a, yb + 1.6], [st.a, yb + 0.1], 'P', { lx: 0.3, ly: -0.2, fontSize: 13 });
      var qd = st.Q >= 0 ? 1 : -1;
      Mh.force(qd > 0 ? [st.xq, yb + 1.3] : [st.xq, yb - 1.3], [st.xq, yb + 0.1 * qd], 'Q', { color: C.orange, width: 2.5, lx: 0.3, ly: -0.2 * qd, fontSize: 13 });
      // đồ thị U(Q)
      var ox = 4, oy = -3.6, kx = 3.8 / 60, Umax = Math.max(Uq(-60), Uq(60), 1e-9), ky = 3.6 / Umax;
      Mh.line([ox - 4, oy], [ox + 4.1, oy], { color: C.muted, width: 1.3 }); Mh.line([ox, oy], [ox, oy + 3.9], { color: C.muted, width: 1.3 });
      Mh.text([ox + 4.2, oy - 0.3], 'Q (kN)', { color: C.muted, size: 12 }); Mh.text([ox + 0.2, oy + 4.05], 'U', { color: C.muted, size: 13, ax: 'left' });
      var xs = [], ys = [];
      for (var q = -60; q <= 60.01; q += 2) { xs.push(ox + q * kx); ys.push(oy + Uq(q) * ky); }
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      var t0 = function (q) { return oy + (C3.U0 + C3.b * q) * ky; };
      var q0 = C3.b > 1e-12 ? Math.max(-45, -C3.U0 / C3.b) : -45;
      Mh.line([ox + q0 * kx, t0(q0)], [ox + 45 * kx, t0(45)], { color: C.purple, width: 2 });
      Mh.dot([ox, oy + C3.U0 * ky], { size: 4, color: C.purple });
      Mh.dot([ox + st.Q * kx, oy + Uq(st.Q) * ky], { size: 4, color: C.orange });
      Mh.text([ox - 3.9, oy + 3.6], 'U(Q) = U₀ + Δ·Q + ½δ·Q²', { color: C.blue, size: 12, ax: 'left' });
      Mh.text([ox + 45 * kx + 0.1, t0(45)], 'độ dốc = Δ', { color: C.purple, size: 12, ax: 'left' });
    }
    function redraw() {
      calc();
      out('u', GeoWidget.fmt(C3.cur.U * 1000, 2) + ' J');
      out('s', GeoWidget.fmt(C3.b * 1000, 3) + ' mm');
      out('ex', GeoWidget.fmt(C3.ex * 1000, 3) + ' mm');
      out('sq', GeoWidget.fmt((C3.b + 2 * C3.c * st.Q) * 1000, 3) + ' mm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return C3; };
  });
})();
