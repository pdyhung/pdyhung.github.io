/* ch15_mai_doc.js — Mái dốc: cung trượt tròn Bishop (PK.bishop, PK.bishopMin). Kéo tâm bằng chuột hoặc nhập số; chế độ tự tìm cung nguy hiểm nhất */
(function () {
  'use strict';
  GeoWidget.register('ch15_mai_doc', function (ui, el) {
    var st = { H: 6, beta: 30, c: 15, phi: 20, g: 18, ru: 0, xc: 2.2, yc: 11.8, R: 12, mode: 'tay' }, g = ui.group('Mái dốc và đất'), g2 = ui.group('Cung trượt đang xét');
    var cache = { key: '', best: null }, cu = st;
    CH15.inputs(ui, st, g, [['H', 'Chiều cao mái H (m)', 2, 20, 0.5], ['beta', 'Góc dốc β (độ)', 15, 60, 1], ['c', "Lực dính c' (kN/m²)", 0, 60, 1], ['phi', "Góc ma sát φ' (độ)", 0, 40, 1], ['g', 'Trọng lượng riêng γ (kN/m³)', 14, 24, 0.5], ['ru', 'Hệ số áp lực nước lỗ rỗng ru', 0, 0.6, 0.05]], draw);
    CH15.inputs(ui, st, g2, [['xc', 'Tâm xc (m, gốc ở chân mái)', -20, 40, 0.1], ['yc', 'Tâm yc (m, lên trên)', 1, 60, 0.1], ['R', 'Bán kính R (m)', 1, 80, 0.1]], draw);
    ui.select({ label: 'Cung trượt', value: st.mode, options: [['tay', 'Theo tâm nhập hoặc kéo tâm trên hình'], ['min', 'Tự tìm cung nguy hiểm nhất']], onChange: function (v) { st.mode = v; draw(); } });
    var out = ui.readout([['F', 'F của cung đang vẽ (Bishop)'], ['Fm', 'F nhỏ nhất (Bishop)'], ['tam', 'Cung nhỏ nhất: xc ; yc ; R'], ['chk', 'Giảm c, tanφ cho F rồi tính lại'], ['pt', 'Phi-c reduction: φ giảm còn'], ['ck', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 430, draw), view = null;
    function best() { var o = { H: st.H, beta: st.beta, c: st.c, phi: st.phi, g: st.g, ru: st.ru }, k = JSON.stringify(o); if (cache.key !== k) { cache.key = k; cache.best = PK.bishopMin(o); } return cache.best; }
    function bis(o) { return PK.bishop({ H: st.H, beta: st.beta, c: o.c, phi: o.phi, g: st.g, ru: st.ru, xc: cu.xc, yc: cu.yc, R: cu.R, n: 40 }); }
    function roots() {
      var Lm = st.H / Math.tan(st.beta * Math.PI / 180), N = 600, a = cu.xc - cu.R, b = cu.xc + cu.R, xs = [], pr = null, i;
      function ys(x) { return x <= 0 ? 0 : (x >= Lm ? st.H : x * st.H / Lm); } function yc(x) { return cu.yc - Math.sqrt(Math.max(0, cu.R * cu.R - (x - cu.xc) * (x - cu.xc))); }
      for (i = 0; i <= N; i++) { var x = a + (b - a) * i / N, gg = ys(x) - yc(x); if (pr !== null && (gg > 0) !== (pr > 0)) xs.push(x); pr = gg; }
      return { xs: xs, ys: ys, yc: yc, Lm: Lm };
    }
    function draw() {
      var C = K.C(); K.clear(); var bm = best(); cu = st.mode === 'min' && bm && bm.F < Infinity ? bm : st;
      var rt = roots(), Lm = rt.Lm, H = st.H, xmin = -1.4 * H, xmax = Lm + 1.6 * H, ymin = -0.7 * H, ymax = Math.max(cu.yc + 0.5 * H, 2.2 * H);
      var s = Math.min(560 / (xmax - xmin), 385 / (ymax - ymin)), ox = 20 - xmin * s, oy = 10 + ymax * s;
      function X(x) { return ox + x * s; } function Y(y) { return oy - y * s; }
      view = { X: X, Y: Y, s: s, ox: ox, oy: oy };
      K.poly([[X(xmin), Y(ymin)], [X(xmax), Y(ymin)], [X(xmax), Y(H)], [X(Lm), Y(H)], [X(0), Y(0)], [X(xmin), Y(0)]], { fill: C.soil, stroke: C.text, 'stroke-width': 2 });
      var F = bis({ c: st.c, phi: st.phi }), i;
      if (rt.xs.length >= 2) {
        var x0 = rt.xs[0], x1 = rt.xs[rt.xs.length - 1], P = [], A = [];
        for (i = 0; i <= 60; i++) { var x = x0 + (x1 - x0) * i / 60; P.push([X(x), Y(rt.yc(x))]); }
        A = P.slice(); A.push([X(x1), Y(rt.ys(x1))]); if (x0 < Lm && x1 > Lm) A.push([X(Lm), Y(H)]); if (x0 < 0 && x1 > 0) A.push([X(0), Y(0)]); A.push([X(x0), Y(rt.ys(x0))]);
        K.poly(A, { fill: C.fillRed, stroke: 'none' }); K.poly(P, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 });
        K.line(X(cu.xc), Y(cu.yc), X(x0), Y(rt.yc(x0)), { stroke: C.muted, 'stroke-dasharray': '5 4' }); K.line(X(cu.xc), Y(cu.yc), X(x1), Y(rt.yc(x1)), { stroke: C.muted, 'stroke-dasharray': '5 4' });
      }
      K.circle(X(cu.xc), Y(cu.yc), 8, { fill: C.blue, stroke: C.text, 'stroke-width': 2, style: 'cursor:move' }); K.text(X(cu.xc) + 14, Y(cu.yc) + 6, 'tâm O (kéo được)', { 'font-size': 18, fill: C.blue });
      K.text(X(0) - 8, Y(0) + 26, 'chân mái', { 'font-size': 18, 'text-anchor': 'end', fill: C.muted }); K.text(X(Lm) + 8, Y(H) - 10, 'đỉnh mái', { 'font-size': 18, fill: C.muted });
      if (bm && bm.F < Infinity && st.mode === 'tay') { K.circle(X(bm.xc), Y(bm.yc), 5, { fill: C.green }); K.text(X(bm.xc) - 14, Y(bm.yc) + 6, 'nguy hiểm nhất', { 'font-size': 18, fill: C.green, 'text-anchor': 'end' }); }
      K.text(20, 425, F ? 'F = ' + MK.f(F, 2) : 'Cung không cắt mái hợp lệ', { 'font-size': 22, fill: F ? (F < 1.3 ? C.red : C.green) : C.red });
      var chk = F ? bis({ c: st.c / F, phi: Math.atan(Math.tan(st.phi * Math.PI / 180) / F) * 180 / Math.PI }) : null;
      out('F', F ? MK.f(F, 3) : 'không hợp lệ'); out('Fm', bm && bm.F < Infinity ? MK.f(bm.F, 3) : '—'); out('tam', bm && bm.F < Infinity ? MK.f(bm.xc, 1) + ' ; ' + MK.f(bm.yc, 1) + ' ; ' + MK.f(bm.R, 1) + ' m' : '—');
      out('chk', chk ? 'F′ = ' + MK.f(chk, 3) : '—'); out('pt', bm && bm.F < Infinity ? MK.f(Math.atan(Math.tan(st.phi * Math.PI / 180) / bm.F) * 180 / Math.PI, 1) + '° (c còn ' + MK.f(st.c / bm.F, 1) + ')' : '—'); out('ck', CH15.clampMsg(st));
    }
    function pos(e) { var r = K.svg.getBoundingClientRect(), k = 600 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; }
    var drag = false;
    K.svg.addEventListener('pointerdown', function (e) { if (!view || st.mode !== 'tay') return; var p = pos(e); if (Math.hypot(p[0] - view.X(cu.xc), p[1] - view.Y(cu.yc)) < 24) { drag = true; K.svg.setPointerCapture(e.pointerId); e.preventDefault(); } });
    K.svg.addEventListener('pointermove', function (e) { if (!drag) return; var p = pos(e), nx = (p[0] - view.ox) / view.s, ny = (view.oy - p[1]) / view.s, d0 = st.R - st.yc; st.mode = 'tay'; st.xc = Math.min(40, Math.max(-20, +nx.toFixed(1))); st.yc = Math.min(60, Math.max(1, +ny.toFixed(1))); st.R = +Math.max(1, st.yc + d0).toFixed(1); draw(); });
    K.svg.addEventListener('pointerup', function () { drag = false; });
    draw(); el.__debug = function () { return st; };
  });
})();
