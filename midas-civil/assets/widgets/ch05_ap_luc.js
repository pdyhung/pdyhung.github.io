/* ch05_ap_luc.js — Tải sàn (Floor Load) chia về dầm theo diện truyền tải; áp lực thủy tĩnh */
(function () {
  'use strict';
  GeoWidget.register('ch05_ap_luc', function (ui, el) {
    var st = { Lx: 4, Ly: 6, p: 5, way: 'two', h: 3, gw: 10, res: {} };
    var g = ui.group('Ô sàn chữ nhật bốn cạnh có dầm');
    [['Lx', 'Cạnh ngắn Lx (m)', 1, 20, 0.5], ['Ly', 'Cạnh dài Ly (m)', 1, 40, 0.5], ['p', 'Áp lực p (kN/m²)', 0, 100, 0.5]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; draw(); } }, g);
    });
    ui.select({ label: 'Cách phân phối (Distribution)', value: st.way, options: [['two', 'Hai phương (Two Way)'], ['one', 'Một phương (One Way, theo Lx)']], onChange: function (v) { st.way = v; draw(); } }, g);
    var g2 = ui.group('Áp lực thủy tĩnh lên thành đứng');
    [['h', 'Chiều sâu nước h (m)', 0, 30, 0.5], ['gw', 'Trọng lượng riêng nước (kN/m³)', 9, 11, 0.1]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; draw(); } }, g2);
    });
    var out = ui.readout([['tot', 'Tổng tải sàn p·Lx·Ly'], ['qs', 'Đỉnh tải lên dầm ngắn'], ['ql', 'Đỉnh tải lên dầm dài'], ['sum', 'Cộng bốn dầm (kiểm tra)'], ['Ml', 'M giữa dầm dài (giản đơn)'], ['pw', 'Áp lực nước ở đáy'], ['Fw', 'Hợp lực nước trên 1 m rộng']]);
    var K = MK.svg(ui, 600, 400, draw);
    function calc() {
      var Lx = Math.min(st.Lx, st.Ly), Ly = Math.max(st.Lx, st.Ly), p = st.p, a = Lx / 2, two = st.way === 'two';
      var qpk = p * Lx / 2, spans, segs = 6;
      if (!two) spans = [Ly]; else if (Ly - Lx > 0.05) spans = [a, Ly - Lx, a]; else spans = [a, a];
      var m = MK.fem.beam(spans, { E: 3e7, A: 1, I: 0.05, seg: two ? segs : 12 });
      var le = [], ne = 0;
      spans.forEach(function (s, si) { var n = two ? segs : 12; for (var i = 0; i < n; i++) le.push([s / n, si]); });
      var x = 0, qAt = function (xx) { return !two ? qpk : Math.min(qpk, qpk * xx / a, qpk * (Ly - xx) / a); };
      m.elems.forEach(function (e, i) { var x2 = x + le[i][0]; e.loads.push({ t: 'dist', dir: 'gz', w1: -qAt(x), w2: -qAt(x2) }); x = x2; });
      m.sup = [{ node: 0, ux: 1, uz: 1 }, { node: m.nodes.length - 1, uz: 1 }];
      var s = MK.fem.solve(m), mid = (m.nodes.length - 1) / 2;
      var areaL = two ? qpk * (Ly - Lx / 2) : qpk * Ly, areaS = two ? qpk * Lx / 2 : 0;
      st.res = { Lx: Lx, Ly: Ly, qpk: qpk, tot: p * Lx * Ly, qs: two ? qpk : 0, ql: qpk, sum: 2 * areaL + 2 * areaS, Ml: s.at(mid - 1, le[mid - 1][0]).M, R: s.R[0][1], pw: st.gw * st.h, Fw: st.gw * st.h * st.h / 2, areaL: areaL };
    }
    function draw() {
      calc();
      var C = K.C(); K.clear(); var r = st.res, two = st.way === 'two';
      var sc = Math.min(340 / r.Ly, 150 / r.Lx), px = 40, py = 24, wd = r.Ly * sc, ht = r.Lx * sc, a = r.Lx / 2 * sc;
      var P = function (x, y) { return [px + x, py + y]; };
      if (two) {
        var ridge = wd - 2 * a > 1;
        K.poly([P(0, 0), P(wd, 0), P(wd - a, a), P(a, a)], { fill: C.fillBlue, stroke: C.blue }); K.poly([P(0, ht), P(wd, ht), P(wd - a, ht - a), P(a, ht - a)], { fill: C.fillBlue, stroke: C.blue });
        K.poly([P(0, 0), P(a, a), P(a, ht - a), P(0, ht)], { fill: C.fillOrange, stroke: C.orange }); K.poly([P(wd, 0), P(wd - a, a), P(wd - a, ht - a), P(wd, ht)], { fill: C.fillOrange, stroke: C.orange });
      } else {
        K.poly([P(0, 0), P(wd, 0), P(wd, ht / 2), P(0, ht / 2)], { fill: C.fillBlue, stroke: C.blue }); K.poly([P(0, ht / 2), P(wd, ht / 2), P(wd, ht), P(0, ht)], { fill: C.fillBlue, stroke: C.blue });
      }
      K.poly([P(0, 0), P(wd, 0), P(wd, ht), P(0, ht)], { fill: 'none', stroke: C.text, 'stroke-width': 4 });
      K.text(px + wd / 2, py + ht / 2 + 6, 'p = ' + MK.f(st.p, 1) + ' kN/m²', { 'text-anchor': 'middle', 'font-size': 20, stroke: C.bg, 'stroke-width': 5, 'paint-order': 'stroke' });
      K.text(px + wd / 2, py - 6, 'dầm dài: ' + MK.f(r.Ly, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue });
      K.text(px + wd + 10, py + ht / 2, MK.f(r.Lx, 1) + ' m', { 'font-size': 18, fill: C.orange });
      var eb = 300, ex = 40, ew = 400, ey = 340;
      K.text(ex, eb - 52, 'Tải lên dầm dài (kN/m)', { 'font-size': 18, fill: C.muted });
      var pts = [[ex, ey]], n = 40;
      for (var i = 0; i <= n; i++) { var xx = r.Ly * i / n, q = two ? Math.min(r.qpk, r.qpk * xx / (r.Lx / 2), r.qpk * (r.Ly - xx) / (r.Lx / 2)) : r.qpk; pts.push([ex + ew * xx / r.Ly, ey - 32 * q / Math.max(r.qpk, 1e-9)]); }
      pts.push([ex + ew, ey]);
      K.poly(pts, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
      K.line(ex, ey, ex + ew, ey, { stroke: C.text, 'stroke-width': 5 });
      K.text(ex + ew / 2, ey - 38, MK.f(r.qpk, 2), { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue });
      K.text(ex + ew / 2, ey + 24, 'L = ' + MK.f(r.Ly, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var wx = 565, wt = 250, wh = 120;
      K.line(wx, wt, wx, wt + wh, { stroke: C.text, 'stroke-width': 6 });
      K.poly([[wx, wt + wh], [wx - 70, wt + wh], [wx, wt]], { fill: C.fillBlue, stroke: C.blue });
      K.text(wx - 100, wt + wh + 22, MK.f(r.pw, 1) + ' kN/m²', { 'font-size': 18, fill: C.blue });
      K.text(wx - 100, wt - 4, 'h = ' + MK.f(st.h, 1) + ' m', { 'font-size': 18, fill: C.muted });
      out('tot', MK.f(r.tot, 1) + ' kN'); out('qs', MK.f(r.qs, 2) + ' kN/m'); out('ql', MK.f(r.ql, 2) + ' kN/m'); out('sum', MK.f(r.sum, 1) + ' kN');
      out('Ml', MK.f(r.Ml, 2) + ' kN·m'); out('pw', MK.f(r.pw, 2) + ' kN/m²'); out('Fw', MK.f(r.Fw, 2) + ' kN/m');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
