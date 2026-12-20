/* ch06_tinh_tay.js — Dầm liên tục hai nhịp: "MIDAS" (MK.fem) so với công thức ba mô men; thử ba lỗi mô hình thường gặp */
(function () {
  'use strict';
  GeoWidget.register('ch06_tinh_tay', function (ui, el) {
    var st = { L1: 6, L2: 6, q1: 10, q2: 10, err: 'ok' };
    var g = ui.group('Dầm liên tục hai nhịp (gối A, B, C)');
    [['L1', 'Nhịp L1 (m)', 2, 20, 0.5], ['L2', 'Nhịp L2 (m)', 2, 20, 0.5], ['q1', 'q1 nhịp 1 (kN/m)', 0, 100, 1], ['q2', 'q2 nhịp 2 (kN/m)', 0, 100, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    ui.select({ label: 'Mô hình MIDAS bị lỗi gì?', value: 'ok', options: [['ok', 'Không lỗi'], ['nosup', 'Quên khai báo gối B'], ['sign', 'q1 nhập sai dấu (hướng lên)'], ['half', 'q1 chỉ gán cho nửa nhịp 1']], onChange: function (v) { st.err = v; draw(); } });
    var out = ui.readout([['mbh', 'M_B tay (3 mô men)'], ['mbm', 'M_B mô hình'], ['rah', 'R_A tay'], ['ram', 'R_A mô hình'], ['rbh', 'R_B tay'], ['rbm', 'R_B mô hình'], ['rch', 'R_C tay'], ['rcm', 'R_C mô hình'], ['sum', 'ΣR so với tổng tải'], ['mph', 'M dương nhịp 1: tay'], ['mpm', 'M dương nhịp 1: mô hình'], ['kl', 'Kết luận']]);
    var W = 600, H = 330, K = MK.svg(ui, W, H, draw), SEG = 12;
    function draw() {
      var C = K.C(); K.clear();
      var L1 = st.L1, L2 = st.L2, q1 = st.q1, q2 = st.q2;
      var MB = -(q1 * Math.pow(L1, 3) + q2 * Math.pow(L2, 3)) / (8 * (L1 + L2)), RA = q1 * L1 / 2 + MB / L1, RC = q2 * L2 / 2 + MB / L2, RB = q1 * L1 + q2 * L2 - RA - RC;
      var x0 = RA > 0 && q1 > 0 ? RA / q1 : 0, Mp = RA > 0 && q1 > 0 ? RA * RA / (2 * q1) : 0;
      var m = MK.fem.beam([L1, L2], { seg: SEG, E: 3e7, A: 0.2, I: 0.01 });
      m.elems.forEach(function (e, i) {
        var span1 = i < SEG, w = span1 ? q1 : q2;
        if (st.err === 'sign' && span1) w = -w;
        if (st.err === 'half' && span1 && i >= SEG / 2) w = 0;
        if (w) e.loads.push({ t: 'dist', dir: 'gz', w1: -w, w2: -w });
      });
      if (st.err === 'nosup') m.sup = m.sup.filter(function (s) { return s.node === 0 || s.node === 2 * SEG; });
      var s = MK.fem.solve(m), N = m.nodes.length, nB = SEG, R = function (nd) { var r = s.R[nd]; return r ? r[1] : 0; };
      var mbm = s.at(SEG, 0).M, ram = R(0), rbm = R(nB), rcm = R(N - 1), pm = 0;
      for (var e = 0; e < SEG; e++) s.diag(e, 10).forEach(function (p) { if (p.M > pm) pm = p.M; });
      var tot = q1 * L1 + q2 * L2, sumR = ram + rbm + rcm;
      /* hình */
      var ax = 50, aw = 500, sx = aw / (L1 + L2), by = 120, ph = 90, mx = 1e-9, k, i;
      var pts = []; m.elems.forEach(function (e, ei) { s.diag(ei, 6).forEach(function (p) { var x = m.nodes[e.n[0]][0] + p.x; pts.push([x, p.M]); mx = Math.max(mx, Math.abs(p.M)); }); });
      var d1 = pts.map(function (p) { return [ax + p[0] * sx, by + 70 - p[1] / mx * ph * 0.5]; });
      K.line(ax, by + 70, ax + aw, by + 70, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.poly(d1, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 });
      K.line(ax, by, ax + aw, by, { stroke: C.blue, 'stroke-width': 6 });
      [0, L1, L1 + L2].forEach(function (x, j) { if (j === 1 && st.err === 'nosup') return; var px = ax + x * sx; K.poly([[px, by + 3], [px - 14, by + 26], [px + 14, by + 26]], { fill: C.panel, stroke: C.text, 'stroke-width': 2 }); K.text(px, by + 52, 'ABC'.charAt(j), { 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700 }); });
      for (k = 0; k <= 12; k++) { var xa = ax + aw * k / 12, xm = k / 12 * (L1 + L2), wq = xm <= L1 ? q1 : q2; if (st.err === 'sign' && xm <= L1) continue; if (st.err === 'half' && xm > L1 / 2 && xm <= L1) continue; if (wq > 0) K.arrow(xa, by - 40, xa, by - 8, C.red, 1.5); }
      K.text(ax + aw / 2, 36, 'M (kN·m) vẽ về phía thớ căng; M_B = ' + MK.f(mbm, 2), { 'text-anchor': 'middle', 'font-size': 20, fill: C.red });
      K.text(ax + aw / 2, H - 14, 'L1 = ' + MK.f(L1, 1) + ' m    L2 = ' + MK.f(L2, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 19, fill: C.muted });
      out('mbh', MK.f(MB, 2) + ' kN·m'); out('mbm', MK.f(mbm, 2) + ' kN·m');
      out('rah', MK.f(RA, 2) + ' kN'); out('ram', MK.f(ram, 2) + ' kN'); out('rbh', MK.f(RB, 2) + ' kN'); out('rbm', MK.f(rbm, 2) + ' kN'); out('rch', MK.f(RC, 2) + ' kN'); out('rcm', MK.f(rcm, 2) + ' kN');
      out('sum', MK.f(sumR, 2) + ' / ' + MK.f(tot, 2) + ' kN'); out('mph', MK.f(Mp, 2) + ' kN·m'); out('mpm', MK.f(pm, 2) + ' kN·m');
      var bad = Math.abs(mbm - MB) > 0.02 * Math.abs(MB) + 0.05 || Math.abs(sumR - tot) > 0.02 * tot + 0.05 || Math.abs(ram - RA) > 0.02 * Math.abs(RA) + 0.05;
      out('kl', bad ? 'LỆCH: kiểm tra lại mô hình' : 'Khớp với tính tay');
      st.res = { MB: MB, mbm: mbm, RA: RA, ram: ram, bad: bad };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
