/* ch13_ulf_dieu_chinh.js — Điều chỉnh lực căng dây bằng hệ số tải chưa biết (Unknown Load Factor) trên mô hình nửa cầu một tháp */
(function () {
  'use strict';
  GeoWidget.register('ch13_ulf_dieu_chinh', function (ui, el) {
    var st = { q: 91.5, h: 40, I: 4.533, n: 48, mode: 'both', res: null };
    var g = ui.group('Mô hình một mặt phẳng dây');
    [['q', 'Tĩnh tải q trên một mặt phẳng dây (kN/m)', 10, 400, 1], ['h', 'Cao độ neo cao nhất trên tháp h (m)', 20, 80, 1], ['I', 'Mô men quán tính dầm I (m⁴)', 0.5, 30, 0.1], ['n', 'Số tao cáp mỗi dây (140 mm²)', 7, 127, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(1, Math.round(v)) : v; calc(); draw(); } }, g);
    });
    ui.select({ label: 'Biểu đồ mô men dầm', value: 'both', options: [['after', 'Sau khi điều chỉnh (đã căng dây)'], ['before', 'Trước (dây chưa căng)'], ['both', 'So sánh cả hai']], onChange: function (v) { st.mode = v; draw(); } });
    var out = ui.readout([['x1', 'Lực căng đơn vị x₁ (dây gần tháp)'], ['x4', 'x₄ (dây xa tháp nhất)'], ['T1', 'Lực dây tổng T₁ … T₄ (kN)'], ['d0', 'Độ võng lớn nhất tại neo, chưa căng'], ['d1', 'Chuyển vị tại neo sau điều chỉnh'], ['M0', 'M lớn nhất trước'], ['M1', 'M lớn nhất sau'], ['sg', 'σ dây lớn nhất']]);
    var K = MK.svg(ui, 600, 330, draw);
    function calc() {
      var u = CH13.ulf({ q: st.q, h: st.h, Id: st.I, Ac: st.n * 140e-6 });
      var m0 = CH13.Mdeck(u.m, u.s0, 4), m1 = CH13.Mdeck(u.m, u.sf, 4);
      st.res = { u: u, m0: m0, m1: m1 };
    }
    function draw() {
      if (!st.res) calc();
      var C = K.C(); K.clear(); var r = st.res, u = r.u;
      var sx = 500 / 180, x0 = 50, yD = 150;
      var mx = Math.max.apply(null, r.m0.map(function (a) { return Math.abs(a.M); }).concat([1]));
      var sy = 100 / mx;
      function X(x) { return x0 + (x + 90) * sx; }
      var tt = u.m.nodes[u.m.tIdx[u.m.tIdx.length - 1]][1], sc = 90 / Math.max(tt, 20);
      K.line(X(0), yD, X(0), yD - tt * sc, { stroke: C.concrete, 'stroke-width': 10 });
      u.m.cab.forEach(function (c) { var a = u.m.nodes[c.d], b = u.m.nodes[c.t]; K.line(X(a[0]), yD, X(b[0]), yD - b[1] * sc, { stroke: C.orange, 'stroke-width': 1.5 }); });
      K.line(X(-90), yD, X(90), yD, { stroke: C.text, 'stroke-width': 3 });
      function curve(arr, col, fill) {
        var pts = [[X(arr[0].x), yD]]; arr.forEach(function (a) { pts.push([X(a.x), yD + a.M * sy]); }); pts.push([X(arr[arr.length - 1].x), yD]);
        K.poly(pts, { fill: fill, stroke: col, 'stroke-width': 2 });
      }
      if (st.mode !== 'after') curve(r.m0, C.red, C.fillRed);
      if (st.mode !== 'before') curve(r.m1, C.blue, C.fillBlue);
      K.text(X(0), yD + 140, 'Mô men uốn dầm (vẽ về phía thớ dưới căng)', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 19 });
      K.text(X(-90) + 4, yD - 8, 'gối', { fill: C.muted, 'font-size': 18 });
      var d0 = Math.max.apply(null, u.anchors.map(function (d) { return -u.s0.d[d][1]; })) * 1000;
      var d1 = Math.max.apply(null, u.anchors.map(function (d) { return Math.abs(u.sf.d[d][1]); })) * 1000;
      var M0 = mx, M1 = Math.max.apply(null, r.m1.map(function (a) { return Math.abs(a.M); }));
      out('x1', MK.f(u.x[0], 0) + ' kN'); out('x4', MK.f(u.x[3], 0) + ' kN');
      out('T1', u.T.map(function (v) { return MK.f(v, 0); }).join('; '));
      out('d0', MK.f(d0, 1) + ' mm'); out('d1', MK.f(d1, 4) + ' mm');
      out('M0', MK.f(M0, 0) + ' kN·m'); out('M1', MK.f(M1, 0) + ' kN·m');
      out('sg', MK.f(Math.max.apply(null, u.T) / (st.n * 140e-6) / 1000, 0) + ' MPa');
      st.num = { x: u.x, T: u.T, d0: d0, d1: d1, M0: M0, M1: M1 };
    }
    calc(); draw();
    el.__debug = function () { return st; };
  });
})();
