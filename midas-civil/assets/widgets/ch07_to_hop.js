/* ch07_to_hop.js — Tổ hợp hoạt tải với tĩnh tải trên dầm giản đơn (Bài 6, Chương 7). Cần ch07_hl93.js nạp trước.
   CH7.ll(m, kind, x, type, v) → {tmax, tmin, lmax, lmin}: hiệu ứng lớn nhất / nhỏ nhất của xe (chưa nhân hệ số) và của tải làn 9,3 kN/m
   CH7.combo(m, kind, x, p) → {DC, DW, K:{max,min}, M:{max,min}, N:{max,min}, TH1:{max,min}, TH2:{max,min}, sv1, sv2} với p = {DC, DW, g, im, gn, qn, fDC, fDW, fLL, fPL} */
(function () {
  'use strict';
  var CH7 = window.CH7;
  CH7.ll = function (m, kind, x, type, v) {
    var il = CH7.il(m, kind, x), r = CH7.scan(il, CH7.axles(type, v), { step: 0.1 }), a = CH7.areas(il);
    return { tmax: Math.max(r.max.v, 0), tmin: Math.min(r.min.v, 0), lmax: CH7.LANE * a.pos, lmin: CH7.LANE * a.neg, apos: a.pos, aneg: a.neg, il: il, rmax: r.max, rmin: r.min };
  };
  CH7.combo = function (m, kind, x, p) {
    var arg = x;
    var dc = CH7.eff(m, CH7.solve(m, [], [{ a: 0, b: m.L, w: p.DC }]), kind, arg);
    var dw = CH7.eff(m, CH7.solve(m, [], [{ a: 0, b: m.L, w: p.DW }]), kind, arg);
    var tk = CH7.ll(m, kind, x, 'truck', 4.3), td = CH7.ll(m, kind, x, 'tandem', 4.3);
    var K = { max: p.g * ((1 + p.im) * tk.tmax + tk.lmax), min: p.g * ((1 + p.im) * tk.tmin + tk.lmin) };
    var M = { max: p.g * ((1 + p.im) * td.tmax + td.lmax), min: p.g * ((1 + p.im) * td.tmin + td.lmin) };
    var N = { max: p.gn * p.qn * tk.apos, min: p.gn * p.qn * tk.aneg };
    function th(L) { return { max: p.fDC * dc + p.fDW * dw + p.fLL * L.max + p.fPL * N.max, min: p.fDC * dc + p.fDW * dw + p.fLL * L.min + p.fPL * N.min }; }
    return { DC: dc, DW: dw, K: K, M: M, N: N, TH1: th(K), TH2: th(M), sv1: dc + dw + K.max + N.max, sv2: dc + dw + M.max + N.max, tk: tk, td: td };
  };
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch07_to_hop', function (ui, el) {
    var st = { L: 32.4, DC: 26.52, DW: 6.45, g: 0.781, im: 25, gn: 0.898, qn: 4.5, fDC: 1.25, fDW: 1.5, fLL: 1.75, fPL: 1.75, kind: 'M', x: 16.2 };
    var m, env, cur;
    var g = ui.group('Số liệu dầm và tải');
    function num(label, key, mn, mx, step, rebuild) { ui.number({ label: label, value: st[key], min: mn, max: mx, step: step, onChange: function (v) { st[key] = v; (rebuild ? build : draw)(); } }, g); }
    num('Nhịp L (m)', 'L', 8, 60, 0.1, true);
    num('Tĩnh tải DC (kN/m)', 'DC', 0, 100, 0.01);
    num('Tĩnh tải DW (kN/m)', 'DW', 0, 60, 0.01);
    num('Hệ số phân bố g (xe)', 'g', 0.2, 1.5, 0.001);
    num('Xung kích IM (%)', 'im', 0, 75, 1);
    num('Hệ số phân bố g (người)', 'gn', 0.2, 2, 0.001);
    num('Tải người q (kN/m)', 'qn', 0, 12, 0.1);
    num('Hệ số tải γDC', 'fDC', 0.9, 1.5, 0.05);
    num('Hệ số tải γDW', 'fDW', 0.65, 1.8, 0.05);
    num('Hệ số tải γLL (xe)', 'fLL', 0.75, 2, 0.05);
    num('Hệ số tải γPL (người)', 'fPL', 0, 2, 0.05);
    ui.select({ label: 'Nội lực', value: st.kind, options: [['M', 'Mô men M'], ['V', 'Lực cắt V']], onChange: function (v) { st.kind = v; build(); } });
    ui.number({ label: 'Mặt cắt xét x (m)', value: st.x, min: 0, max: 60, step: 0.1, onChange: function (v) { st.x = v; draw(); } }, g);
    var out = ui.readout([['dc', 'Do DC'], ['dw', 'Do DW'], ['k', 'HL93K (xe tải + làn), đã g·(1+IM)'], ['mm', 'HL93M (xe 2 trục + làn)'], ['n', 'Người'], ['t1', 'TH1 = DC + DW + HL93K + Người'], ['t2', 'TH2 = DC + DW + HL93M + Người'], ['gov', 'Tổ hợp quyết định'], ['sv', 'Sử dụng (hệ số 1,0) lớn nhất']]);
    var K = MK.svg(ui, 600, 300, draw);
    function params() { var p = {}; for (var k in st) p[k] = st[k]; p.im = st.im / 100; return p; }
    function build() { m = CH7.model([st.L], 20); env = null; draw(); }
    function draw() {
      var C = K.C(); K.clear();
      var p = params(), i, N = 10, xs = [], t1 = [], t2 = [], mx = 1e-9, sgn = st.kind === 'M' ? 1 : 1;
      for (i = 0; i <= N; i++) {
        var x = st.L * i / N, c = CH7.combo(m, st.kind, x, p); xs.push(x);
        var a1 = st.kind === 'M' ? c.TH1.max : c.TH1.max, a2 = c.TH2.max;
        t1.push(a1); t2.push(a2); mx = Math.max(mx, Math.abs(a1), Math.abs(a2), Math.abs(c.TH1.min), Math.abs(c.TH2.min));
        if (st.kind === 'V') { t1[i] = c.TH1; t2[i] = c.TH2; }
      }
      var x0p = 50, W = 510, yz = st.kind === 'M' ? 60 : 160, sc = (st.kind === 'M' ? 190 : 80) / mx;
      function X(x) { return x0p + W * x / st.L; }
      K.line(X(0), yz, X(st.L), yz, { stroke: C.muted });
      var cols = [C.blue, C.orange];
      [t1, t2].forEach(function (arr, j) {
        var up = [], dn = [];
        arr.forEach(function (v, i2) {
          var vmax = st.kind === 'M' ? v : v.max, vmin = st.kind === 'M' ? v : v.min;
          up.push([X(xs[i2]), yz + (st.kind === 'M' ? vmax * sc : -vmax * sc)]); dn.push([X(xs[i2]), yz + (st.kind === 'M' ? vmin * sc : -vmin * sc)]);
        });
        K.poly(up, { open: true, fill: 'none', stroke: cols[j], 'stroke-width': 3 });
        if (st.kind === 'V') K.poly(dn, { open: true, fill: 'none', stroke: cols[j], 'stroke-width': 3, 'stroke-dasharray': '6 4' });
      });
      K.text(60, 26, 'Bao ' + (st.kind === 'M' ? 'M' : 'V') + ': xanh = TH1, cam = TH2', { fill: C.muted, 'font-size': 18 });
      var xc = Math.min(Math.max(st.x, 0), st.L);
      K.line(X(xc), 40, X(xc), 284, { stroke: C.purple, 'stroke-dasharray': '5 4' });
      K.text(X(xc), 296, 'x = ' + MK.f(xc, 1) + ' m', { 'text-anchor': 'middle', fill: C.purple, 'font-size': 18 });
      var c0 = CH7.combo(m, st.kind, xc, p); cur = c0;
      var u = st.kind === 'M' ? ' kN·m' : ' kN';
      function mm(o) { return o.max; }
      out('dc', MK.f(c0.DC, 1) + u); out('dw', MK.f(c0.DW, 1) + u);
      out('k', MK.f(c0.K.max, 1) + u); out('mm', MK.f(c0.M.max, 1) + u); out('n', MK.f(c0.N.max, 1) + u);
      out('t1', MK.f(c0.TH1.max, 1) + u); out('t2', MK.f(c0.TH2.max, 1) + u);
      out('gov', c0.TH1.max >= c0.TH2.max ? 'TH1 (xe tải)' : 'TH2 (xe hai trục)');
      out('sv', MK.f(Math.max(c0.sv1, c0.sv2), 1) + u);
      st.res = { x: xc, c: c0 };
    }
    build();
    el.__debug = function () { return st; };
  });
})();
