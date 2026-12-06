/* ch02_dien_the.js — Bản đồ mặt đẳng thế của các điện tích điểm, điện thế tại hai điểm dò P và Q.
   V = k·q/r, trong minh họa: q (μC), r (m) ⇒ V (kV) với k = 8,99 kV·m/μC. */
(function () {
  'use strict';

  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y0 - y1, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }

  var KV = 8.99;
  var X0 = -9, X1 = 9, Y0 = -7, Y1 = 7, H = 0.2, NX = Math.round((X1 - X0) / H), NY = Math.round((Y1 - Y0) / H);
  var LEV = [0.5, 1, 2, 4, 8, 16, 32];
  GeoWidget.register('ch02_dien_the', function (ui, el) {
    var D0 = [{ q: 3, x: -2, y: 0 }, { q: -1, x: 2, y: 0 }, { q: 0, x: 0, y: -3 }];
    var st = { ch: D0.map(function (c) { return { q: c.q, x: c.x, y: c.y }; }), P: [0, 0], Q: [0, 3], q0: 10 };
    var sl = [], nP = [], nQ = [], pts = [], pP = null, pQ = null, first = true, cur = {}, G = [], cv = { pos: [[], []], neg: [[], []], zero: [[], []], p: [[], []], q: [[], []] };
    function V(x, y) { var s = 0; for (var i = 0; i < 3; i++) { var c = st.ch[i]; if (!c.q) continue; s += KV * c.q / Math.max(Math.hypot(x - c.x, y - c.y), 0.03); } return s; }
    function Ef(x, y) { var ex = 0, ey = 0; for (var i = 0; i < 3; i++) { var c = st.ch[i]; if (!c.q) continue; var dx = x - c.x, dy = y - c.y, r2 = Math.max(dx * dx + dy * dy, 1e-3), r = Math.sqrt(r2), k = KV * c.q / (r2 * r); ex += k * dx; ey += k * dy; } return [ex, ey]; }
    function grid() { G = []; for (var j = 0; j <= NY; j++) { var row = []; for (var i = 0; i <= NX; i++) row.push(V(X0 + i * H, Y0 + j * H)); G.push(row); } }
    function contour(L, X, Y) {
      for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) {
        var a = G[j][i] - L, b = G[j][i + 1] - L, c = G[j + 1][i + 1] - L, d = G[j + 1][i] - L, x0 = X0 + i * H, y0 = Y0 + j * H, p = [];
        if ((a < 0) !== (b < 0)) p.push([x0 + H * a / (a - b), y0]);
        if ((b < 0) !== (c < 0)) p.push([x0 + H, y0 + H * b / (b - c)]);
        if ((c < 0) !== (d < 0)) p.push([x0 + H * d / (d - c), y0 + H]);
        if ((d < 0) !== (a < 0)) p.push([x0, y0 + H * a / (a - d)]);
        if (p.length === 2 || p.length === 4) for (var k = 0; k < p.length; k += 2) { X.push(p[k][0], p[k + 1][0], NaN); Y.push(p[k][1], p[k + 1][1], NaN); }
      }
    }
    function build() {
      grid();
      cv.pos = [[], []]; cv.neg = [[], []]; cv.zero = [[], []];
      LEV.forEach(function (L) { contour(L, cv.pos[0], cv.pos[1]); contour(-L, cv.neg[0], cv.neg[1]); });
      contour(0, cv.zero[0], cv.zero[1]);
      probes();
    }
    function probes() {
      cv.p = [[], []]; cv.q = [[], []];
      contour(V(st.P[0], st.P[1]), cv.p[0], cv.p[1]); contour(V(st.Q[0], st.Q[1]), cv.q[0], cv.q[1]);
    }
    var names = ['q₁', 'q₂', 'q₃'];
    for (var i = 0; i < 3; i++) (function (i) {
      sl[i] = ui.slider({ label: 'Điện tích ' + names[i], min: -5, max: 5, step: 0.5, value: st.ch[i].q, decimals: 1, unit: 'μC', onInput: function (v) { st.ch[i].q = v; refresh(true); } });
    })(i);
    ui.slider({ label: 'Điện tích thử q₀ (đưa từ P đến Q)', min: -50, max: 50, step: 1, value: st.q0, decimals: 0, unit: 'nC', onInput: function (v) { st.q0 = v; refresh(false); } });
    var g = ui.group('Hai điểm dò (m)');
    function num(lab, key, idx, lo, hi) { return ui.number({ label: lab, value: st[key][idx], min: lo, max: hi, step: 0.1, onChange: function (v) { st[key][idx] = v; var pt = key === 'P' ? pP : pQ; if (pt) pt.moveTo([st[key][0], st[key][1]]); refresh(false); } }, g); }
    nP = [num('xP', 'P', 0, -6.5, 6.5), num('yP', 'P', 1, -4.5, 5.5)]; nQ = [num('xQ', 'Q', 0, -6.5, 6.5), num('yQ', 'Q', 1, -4.5, 5.5)];
    var out = ui.readout([['vp', 'Điện thế tại P'], ['vq', 'Điện thế tại Q'], ['dv', 'Hiệu điện thế V_Q − V_P'], ['ep', 'Điện trường tại P (độ lớn; hướng)'], ['gr', 'E_x tại P ≈ −ΔV/Δx (±0,1 m)'], ['w', 'Công lực điện khi q₀ đi từ P đến Q']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -5], axis: true, grid: false, aria: 'Các đường đẳng thế của hệ điện tích điểm và hai điểm dò P, Q', hint: 'Kéo P, Q và các điện tích · Đường cam/tím: mặt đẳng thế đi qua P, Q' });
    function refresh(rebuild) {
      if (rebuild) build(); else probes();
      var vp = V(st.P[0], st.P[1]), vq = V(st.Q[0], st.Q[1]), e = Ef(st.P[0], st.P[1]), em = Math.hypot(e[0], e[1]);
      var ex = -(V(st.P[0] + 0.1, st.P[1]) - V(st.P[0] - 0.1, st.P[1])) / 0.2;
      out('vp', f(vp) + ' kV'); out('vq', f(vq) + ' kV'); out('dv', f(vq - vp) + ' kV');
      out('ep', f(em) + ' kN/C; ' + (em < 1e-9 ? '–' : f(Math.atan2(e[1], e[0]) * 180 / Math.PI, 1) + '°'));
      out('gr', f(ex) + ' kN/C (công thức: ' + f(e[0]) + ')');
      out('w', f(st.q0 * (vp - vq)) + ' μJ');
      cur = { vp: vp, vq: vq, E: e, Em: em, ex: ex, W: st.q0 * (vp - vq) };
      if (document.activeElement !== nP[0]) nP[0].value = +st.P[0].toFixed(2); if (document.activeElement !== nP[1]) nP[1].value = +st.P[1].toFixed(2);
      if (document.activeElement !== nQ[0]) nQ[0].value = +st.Q[0].toFixed(2); if (document.activeElement !== nQ[1]) nQ[1].value = +st.Q[1].toFixed(2);
      if (B && B.board) {
        for (var k = 0; k < 3; k++) if (pts[k]) { var cl = st.ch[k].q > 0 ? B.C.red : st.ch[k].q < 0 ? B.C.blue : B.C.muted; pts[k].setAttribute({ fillColor: cl, strokeColor: cl }); }
        B.board.update();
      }
    }
    function line(board, key, color, w, dash) {
      var c = board.create('curve', [[NaN], [NaN]], { strokeColor: color, strokeWidth: w, dash: dash || 0, highlight: false, fixed: true });
      c.updateDataArray = function () { var d = cv[key]; if (d[0].length) { this.dataX = d[0]; this.dataY = d[1]; } else { this.dataX = [NaN]; this.dataY = [NaN]; } };
      return c;
    }
    function draw(board, C) {
      if (first) { fitTo(B, -7, 6, 7, -5); first = false; }
      line(board, 'pos', C.red, 1.2); line(board, 'neg', C.blue, 1.2); line(board, 'zero', C.muted, 2, 2);
      line(board, 'p', C.orange, 3.5); line(board, 'q', C.purple, 3.5);
      for (var k = 0; k < 3; k++) (function (k) {
        var p = board.create('point', [st.ch[k].x, st.ch[k].y], { name: names[k], size: 7, snapToGrid: true, snapSizeX: 0.1, snapSizeY: 0.1, label: { offset: [8, 8], fontSize: 14 } });
        p.on('drag', function () { st.ch[k].x = Math.round(p.X() * 10) / 10; st.ch[k].y = Math.round(p.Y() * 10) / 10; refresh(true); });
        pts[k] = p;
      })(k);
      pP = board.create('point', [st.P[0], st.P[1]], { name: 'P', size: 6, color: C.orange, fillColor: C.orange, strokeColor: C.orange, snapToGrid: true, snapSizeX: 0.1, snapSizeY: 0.1, label: { offset: [8, 8], fontSize: 14 } });
      pQ = board.create('point', [st.Q[0], st.Q[1]], { name: 'Q', size: 6, color: C.purple, fillColor: C.purple, strokeColor: C.purple, snapToGrid: true, snapSizeX: 0.1, snapSizeY: 0.1, label: { offset: [8, 8], fontSize: 14 } });
      pP.on('drag', function () { st.P = [Math.round(pP.X() * 10) / 10, Math.round(pP.Y() * 10) / 10]; refresh(false); });
      pQ.on('drag', function () { st.Q = [Math.round(pQ.X() * 10) / 10, Math.round(pQ.Y() * 10) / 10]; refresh(false); });
      board.create('arrow', [[function () { return st.P[0]; }, function () { return st.P[1]; }], [function () { return st.P[0] + 1.6 * (cur.Em ? cur.E[0] / cur.Em : 0); }, function () { return st.P[1] + 1.6 * (cur.Em ? cur.E[1] / cur.Em : 0); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return cur.Em > 1e-9; } });
      var lx = function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.02; };
      var ly = function (n) { return function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * (0.05 + 0.06 * n); }; };
      board.create('text', [lx, ly(0), 'đỏ: V > 0 · xanh: V < 0 · nét đứt: V = 0 (các mức ±0,5; 1; 2; 4; 8; 16; 32 kV)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [lx, ly(1), '→ vectơ E tại P (xanh lá), luôn vuông góc mặt đẳng thế'], { color: C.green, fontSize: 12, fixed: true });
    }
    build();
    if (B) B.build(draw);
    refresh(false);
    el.__debug = function () { return { ch: st.ch, P: st.P, Q: st.Q, vp: cur.vp, vq: cur.vq, Em: cur.Em, ex: cur.ex, W: cur.W }; };
  });
})();
