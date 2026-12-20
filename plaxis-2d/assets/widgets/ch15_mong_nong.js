/* ch15_mong_nong.js — Sức chịu tải móng nông: qu = c·Nc·sc + q·Nq + ½·γ·B·Nγ·sγ (CH15.qu: Terzaghi dạng tổng quát, Nq, Nc kiểu Prandtl–Reissner, Nγ Vesic) */
(function () {
  'use strict';
  GeoWidget.register('ch15_mong_nong', function (ui, el) {
    var st = { B: 2, Df: 1, c: 10, phi: 25, g: 18, p: 200, FS: 3, shape: 'bang' }, g = ui.group('Móng và đất nền');
    CH15.inputs(ui, st, g, [['B', 'Bề rộng B (m)', 0.5, 10, 0.5], ['Df', 'Chiều sâu chôn Df (m)', 0, 5, 0.5], ['c', 'Lực dính c (kN/m²)', 0, 100, 1], ['phi', 'Góc ma sát φ (độ)', 0, 40, 1], ['g', 'Trọng lượng riêng γ (kN/m³)', 10, 24, 0.5], ['p', 'Áp lực đáy móng thực tế p (kN/m²)', 0, 2000, 10], ['FS', 'Hệ số an toàn yêu cầu', 1, 5, 0.5]], draw);
    ui.select({ label: 'Hình dạng móng', value: st.shape, options: [['bang', 'Băng (plane strain)'], ['vuong', 'Vuông'], ['tron', 'Tròn (B = đường kính)']], onChange: function (v) { st.shape = v; draw(); } });
    var out = ui.readout([['N', 'Nq, Nc, Nγ'], ['tc', 'Số hạng dính c·Nc'], ['tq', 'Số hạng chôn q·Nq'], ['tg', 'Số hạng trọng lượng ½γBNγ'], ['qu', 'Sức chịu tải giới hạn qu'], ['qa', 'Cho phép qa = qu / FS'], ['F', 'Hệ số an toàn thực tế qu / p'], ['ck', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear(); var r = CH15.qu(st), sc = Math.min(40, 200 / st.B, 200 / (st.Df + st.B / 2 * Math.tan(st.phi * Math.PI / 180) + 1)), x0 = 300, y0 = 50, yb = y0 + st.Df * sc, hw = st.B / 2 * sc, ph = st.phi * Math.PI / 180, ya = yb + hw * Math.tan(ph);
      K.el('rect', { x: 20, y: y0, width: 560, height: 250, fill: C.soil, stroke: C.border });
      K.line(20, y0, 580, y0, { 'stroke-width': 2 });
      K.poly([[x0 - hw, yb], [x0 + hw, yb], [x0, ya]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 2 });
      var ang = (45 - st.phi / 2) * Math.PI / 180, ext = Math.min(270, (ya - y0) / Math.tan(ang));
      K.poly([[x0 - hw, yb], [x0 - hw - ext * 0.45, ya + 20], [x0 - hw - ext, y0]], { open: true, fill: 'none', stroke: C.muted, 'stroke-dasharray': '6 5', 'stroke-width': 2 });
      K.poly([[x0 + hw, yb], [x0 + hw + ext * 0.45, ya + 20], [x0 + hw + ext, y0]], { open: true, fill: 'none', stroke: C.muted, 'stroke-dasharray': '6 5', 'stroke-width': 2 });
      K.el('rect', { x: x0 - hw, y: yb - 12, width: 2 * hw, height: 12, fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      K.arrow(x0, y0 - 40, x0, Math.max(y0 - 2, yb - 14), C.red, 3); K.text(x0 + 12, y0 - 24, 'p = ' + MK.f(st.p, 0) + ' kN/m²', { fill: C.red, 'font-size': 18 });
      K.text(x0, ya + 40 > 290 ? 290 : ya + 40, 'nêm chủ động', { 'text-anchor': 'middle', 'font-size': 18, fill: C.orange });
      K.text(30, y0 + 236, 'vùng bị động (nét đứt)', { 'font-size': 18, fill: C.muted });
      var mx = Math.max(r.qu, st.p, 1), bx = 190, bw = 380, rows = [['c·Nc', r.tc, C.green], ['q·Nq', r.tq, C.blue], ['½γBNγ', r.tg, C.purple], ['qu', r.qu, C.orange]];
      rows.forEach(function (a, i) { var y = 322 + i * 36; K.text(20, y + 18, a[0], { 'font-size': 18, fill: a[2] }); K.el('rect', { x: bx, y: y, width: Math.max(1, bw * a[1] / mx * 0.8), height: 24, fill: a[2] }); K.text(bx + Math.max(1, bw * a[1] / mx * 0.8) + 8, y + 19, MK.f(a[1], 0), { 'font-size': 18 }); });
      var xp = bx + bw * st.p / mx * 0.8; K.line(xp, 312, xp, 466, { stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': '5 4' }); K.text(Math.min(xp + 6, 480), 306, 'p', { fill: C.red, 'font-size': 18 });
      out('N', MK.f(r.N.Nq, 2) + '; ' + MK.f(r.N.Nc, 2) + '; ' + MK.f(r.N.Ng, 2)); out('tc', MK.f(r.tc, 1) + ' kN/m²'); out('tq', MK.f(r.tq, 1) + ' kN/m²'); out('tg', MK.f(r.tg, 1) + ' kN/m²');
      out('qu', MK.f(r.qu, 1) + ' kN/m²'); out('qa', MK.f(r.qu / st.FS, 1) + ' kN/m²'); out('F', st.p > 0 ? MK.f(r.qu / st.p, 2) + (r.qu / st.p >= st.FS ? ' (đạt)' : ' (chưa đạt)') : '—'); out('ck', CH15.clampMsg(st));
    }
    draw(); el.__debug = function () { return { st: st, r: CH15.qu(st) }; };
  });
})();
