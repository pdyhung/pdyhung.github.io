/* ch08_noi_luc.js — Nội lực dầm giản đơn: tĩnh tải, HL93K, HL93M, người; tổ hợp TH1, TH2 */
(function () {
  'use strict';
  GeoWidget.register('ch08_noi_luc', function (ui, el) {
    var st = { L: 32.4, DC: 26.52, DW: 6.45, gK: 0.781, gM: 0.781, gP: 0.898, IM: 1.25, qp: 4.5, x: 16.2 };
    var g = ui.group('Số liệu (đối chiếu Bài tập 4 của giáo trình)');
    [['L', 'Nhịp tính toán L (m)', 8, 60, 0.1], ['DC', 'Tĩnh tải DC (kN/m)', 0, 100, 0.1], ['DW', 'Tĩnh tải DW (kN/m)', 0, 30, 0.05], ['gK', 'Hệ số phân bố g (HL93K)', 0.2, 1.5, 0.001], ['gM', 'Hệ số phân bố g (HL93M)', 0.2, 1.5, 0.001], ['gP', 'Hệ số phân bố g (người)', 0.2, 1.5, 0.001], ['IM', 'Hệ số xung kích 1+IM', 1, 1.5, 0.01], ['qp', 'Tải người q (kN/m)', 0, 12, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; if (st.x > st.L) st.x = st.L / 2; draw(); } }, g);
    });
    var sx = ui.slider({ label: 'Mặt cắt x (m)', min: 0, max: 60, step: 0.1, value: st.x, decimals: 1, unit: ' m', onInput: function (v) { st.x = Math.min(v, st.L); draw(); } });
    var out = ui.readout([['dc', 'M do DC'], ['dw', 'M do DW'], ['hk', 'M do HL93K'], ['hm', 'M do HL93M'], ['ng', 'M do người'], ['t1', 'M TH1 (HL93K)'], ['t2', 'M TH2 (HL93M)'], ['v1', 'V gối TH1'], ['v2', 'V gối TH2'], ['gv', 'Tổ hợp bất lợi']]);
    var K = MK.svg(ui, 600, 330, draw);

    function eta(L, a, x) { return x <= a ? x * (L - a) / L : a * (L - x) / L; }
    var VEH = { K: [[[0, 35], [4.3, 145], [8.6, 145]], [[0, 145], [4.3, 145], [8.6, 35]], [[0, 35], [4.3, 145], [13.3, 145]], [[0, 145], [9, 145], [13.3, 35]]], M: [[[0, 110], [1.2, 110]]] };
    function maxEff(L, a, kind, what) {
      var best = 0;
      VEH[kind].forEach(function (ax) {
        var cand = []; ax.forEach(function (j) { cand.push(a + j[0], j[0], L + j[0]); });
        cand.forEach(function (s) {
          var t = 0; ax.forEach(function (k) { var x = s - k[0]; if (x >= 0 && x <= L) t += k[1] * (what === 'V' ? (L - x) / L : eta(L, a, x)); });
          if (t > best) best = t;
        });
      });
      return best;
    }

    function Mpt(x) {
      var L = st.L, a = Math.min(Math.max(x, 0), L), w = function (q) { return q * a * (L - a) / 2; };
      var dc = w(st.DC), dw = w(st.DW), ng = st.gP * w(st.qp);
      var hk = st.gK * (st.IM * maxEff(L, a, 'K', 'M') + w(9.3)), hm = st.gM * (st.IM * maxEff(L, a, 'M', 'M') + w(9.3));
      return { dc: dc, dw: dw, hk: hk, hm: hm, ng: ng, t1: 1.25 * dc + 1.5 * dw + 1.75 * hk + 1.75 * ng, t2: 1.25 * dc + 1.5 * dw + 1.75 * hm + 1.75 * ng };
    }
    function draw() {
      var C = K.C(); K.clear();
      var L = st.L, x0 = 30, wd = 540, sc = wd / L, i, pts1 = [], pts2 = [], mxv = 1, N = 40;
      var all = []; for (i = 0; i <= N; i++) { var m = Mpt(L * i / N); all.push(m); mxv = Math.max(mxv, m.t1, m.t2); }
      var yb = 70, hs = 170;
      K.line(x0, yb, x0 + wd, yb, { stroke: C.text, 'stroke-width': 3 });
      [0, L].forEach(function (x) { K.poly([[x0 + x * sc, yb + 3], [x0 + x * sc - 9, yb + 20], [x0 + x * sc + 9, yb + 20]], { fill: 'none', stroke: C.text, 'stroke-width': 1.5 }); });
      all.forEach(function (m, i) { var px = x0 + wd * i / N; pts1.push([px, yb + 3 + m.t1 / mxv * hs]); pts2.push([px, yb + 3 + m.t2 / mxv * hs]); });
      K.poly(pts1, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.poly(pts2, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '7 4' });
      K.text(x0 + 4, 300, 'Xanh: TH1 (HL93K). Cam: TH2 (HL93M). Vẽ phía thớ kéo.', { 'font-size': 18, fill: C.muted });
      var cur = Mpt(st.x), px = x0 + st.x * sc;
      K.line(px, yb - 20, px, yb + 3 + hs + 10, { stroke: C.red, 'stroke-dasharray': '5 4' });
      K.text(px, yb - 26, 'x = ' + MK.f(st.x, 1), { 'text-anchor': 'middle', fill: C.red, 'font-size': 18 });
      var V = function (hv, gg) { return 1.25 * st.DC * L / 2 + 1.5 * st.DW * L / 2 + 1.75 * gg * (hv === 'K' ? st.IM * maxEff(L, 0, 'K', 'V') + 9.3 * L / 2 : st.IM * maxEff(L, 0, 'M', 'V') + 9.3 * L / 2) + 1.75 * st.gP * st.qp * L / 2; };
      var v1 = V('K', st.gK), v2 = V('M', st.gM);
      out('dc', MK.f(cur.dc, 1) + ' kN·m'); out('dw', MK.f(cur.dw, 1) + ' kN·m'); out('hk', MK.f(cur.hk, 1) + ' kN·m'); out('hm', MK.f(cur.hm, 1) + ' kN·m'); out('ng', MK.f(cur.ng, 1) + ' kN·m');
      out('t1', MK.f(cur.t1, 1) + ' kN·m'); out('t2', MK.f(cur.t2, 1) + ' kN·m'); out('v1', MK.f(v1, 1) + ' kN'); out('v2', MK.f(v2, 1) + ' kN');
      out('gv', cur.t1 >= cur.t2 ? 'TH1 (HL93K)' : 'TH2 (HL93M)');
      st.cur = cur; st.v1 = v1; st.v2 = v2;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
