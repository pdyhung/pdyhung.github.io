/* ch05_truong_hop.js — Trường hợp tải: giải riêng từng trường hợp rồi cộng (dầm giản đơn, MK.fem) */
(function () {
  'use strict';
  GeoWidget.register('ch05_truong_hop', function (ui, el) {
    var st = { L: 20, qDC: 28, qDW: 6, P: 200, DC: true, DW: true, LL: true, res: {} };
    var g = ui.group('Dầm giản đơn và ba trường hợp tải');
    [['L', 'Nhịp L (m)', 4, 60, 1], ['qDC', 'DC: bản thân + cấu kiện (kN/m)', 0, 200, 1], ['qDW', 'DW: lớp phủ (kN/m)', 0, 100, 0.5], ['P', 'LL: lực tập trung giữa nhịp (kN)', 0, 2000, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var g2 = ui.group('Trường hợp tải đang bật (Active)');
    ['DC', 'DW', 'LL'].forEach(function (k) { ui.checkbox(k, st[k], function (v) { st[k] = v; draw(); }, g2); });
    var out = ui.readout([['dc', 'M giữa nhịp, DC'], ['dw', 'M giữa nhịp, DW'], ['ll', 'M giữa nhịp, LL'], ['sum', 'Cộng các case đang bật'], ['all', 'Giải một lần (cùng tải)'], ['R', 'Phản lực mỗi gối (đang bật)']]);
    var K = MK.svg(ui, 600, 330, draw);
    function solveCase(fn) {
      var m = MK.fem.beam([st.L], { E: 3e7, A: 1, I: 0.05, seg: 10 });
      fn(m); var s = MK.fem.solve(m);
      return { M: s.at(4, st.L / 10).M, R: s.R[0][1] };
    }
    function calc() {
      var dc = solveCase(function (m) { m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -st.qDC }); }); });
      var dw = solveCase(function (m) { m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -st.qDW }); }); });
      var ll = solveCase(function (m) { m.nodal = [{ node: 5, Fz: -st.P }]; });
      var all = solveCase(function (m) { m.elems.forEach(function (e) { e.loads.push({ t: 'dist', dir: 'gz', w1: -(st.qDC * (st.DC ? 1 : 0) + st.qDW * (st.DW ? 1 : 0)) }); }); if (st.LL) m.nodal = [{ node: 5, Fz: -st.P }]; });
      var s = (st.DC ? dc.M : 0) + (st.DW ? dw.M : 0) + (st.LL ? ll.M : 0);
      st.res = { dc: dc.M, dw: dw.M, ll: ll.M, sum: s, all: all.M, R: all.R };
    }
    function draw() {
      calc();
      var C = K.C(); K.clear(); var r = st.res;
      var x0 = 50, w = 500, y = 120;
      K.line(x0, y, x0 + w, y, { stroke: C.text, 'stroke-width': 6 });
      K.poly([[x0, y + 3], [x0 - 14, y + 28], [x0 + 14, y + 28]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.poly([[x0 + w, y + 3], [x0 + w - 14, y + 26], [x0 + w + 14, y + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.circle(x0 + w, y + 31, 5, { fill: C.bg, stroke: C.text });
      var k, top = y - 8;
      if (st.DC && st.qDC > 0) { var h1 = 14 + 22 * st.qDC / 60; for (k = 0; k <= 10; k++) K.arrow(x0 + w * k / 10, top - h1, x0 + w * k / 10, top, C.blue, 2); K.line(x0, top - h1, x0 + w, top - h1, { stroke: C.blue, 'stroke-width': 2 }); top -= h1 + 4; }
      if (st.DW && st.qDW > 0) { var h2 = 14 + 22 * st.qDW / 60; for (k = 0; k <= 10; k++) K.arrow(x0 + w * k / 10, top - h2, x0 + w * k / 10, top, C.orange, 2); K.line(x0, top - h2, x0 + w, top - h2, { stroke: C.orange, 'stroke-width': 2 }); }
      if (st.LL && st.P > 0) K.arrow(x0 + w / 2, 14, x0 + w / 2, y - 6, C.red, 4);
      K.text(x0, 24, 'DC ' + MK.f(st.qDC, 0) + ' kN/m', { fill: C.blue, 'font-size': 18 });
      K.text(x0, 46, 'DW ' + MK.f(st.qDW, 1) + ' kN/m', { fill: C.orange, 'font-size': 18 });
      K.text(x0 + w / 2 + 14, 24, 'LL ' + MK.f(st.P, 0) + ' kN', { fill: C.red, 'font-size': 18 });
      K.dim(x0, x0 + w, y + 70, 'L = ' + MK.f(st.L, 1) + ' m', C.muted);
      var mx = Math.max(Math.abs(r.dc), Math.abs(r.dw), Math.abs(r.ll), Math.abs(r.sum), 1);
      var rows = [['DC', r.dc, C.blue, st.DC], ['DW', r.dw, C.orange, st.DW], ['LL', r.ll, C.red, st.LL], ['Tổng', r.sum, C.green, true]];
      K.text(x0, 218, 'M giữa nhịp (kN·m)', { fill: C.muted, 'font-size': 18 });
      rows.forEach(function (q, i) {
        var yy = 232 + i * 22, bw = 330 * Math.abs(q[1]) / mx;
        K.text(x0, yy + 15, q[0], { 'font-size': 18, fill: q[3] ? C.text : C.muted });
        K.poly([[x0 + 70, yy], [x0 + 70 + bw, yy], [x0 + 70 + bw, yy + 18], [x0 + 70, yy + 18]], { fill: q[3] ? q[2] : C.border, opacity: q[3] ? 0.85 : 0.5 });
        K.text(x0 + 78 + bw, yy + 15, MK.f(q[1], 1), { 'font-size': 18, fill: C.text });
      });
      out('dc', MK.f(r.dc, 1) + ' kN·m'); out('dw', MK.f(r.dw, 1) + ' kN·m'); out('ll', MK.f(r.ll, 1) + ' kN·m');
      out('sum', MK.f(r.sum, 1) + ' kN·m'); out('all', MK.f(r.all, 1) + ' kN·m'); out('R', MK.f(r.R, 1) + ' kN');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
