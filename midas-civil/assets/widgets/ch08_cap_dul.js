/* ch08_cap_dul.js — Cáp DƯL (bảng tọa độ 7 bó) và kiểm tra ứng suất thớ tại mặt cắt */
(function () {
  'use strict';
  GeoWidget.register('ch08_cap_dul', function (ui, el) {
    var XS = [0, 150, 300, 1500, 3000, 4000, 5000, 6000, 7000, 8400, 9000, 10000, 11100, 12000, 13000, 14000, 15000, 16500];
    var ZB = [[1500, 1489, 1477, 1386, 1272, 1196, 1120, 1044, 968, 862, 816, 740, 656, 588, 512, 436, 360, 360],
      [1240, 1228, 1217, 1125, 1009, 932, 855, 778, 702, 594, 548, 471, 386, 317, 240, 240, 240, 240],
      [980, 970, 960, 879, 778, 711, 644, 576, 509, 415, 375, 307, 240, 240, 240, 240, 240, 240],
      [720, 712, 704, 640, 560, 507, 453, 400, 347, 272, 240, 240, 240, 240, 240, 240, 240, 240],
      [460, 453, 445, 387, 314, 266, 217, 169, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120],
      [200, 198, 195, 176, 152, 136, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120],
      [200, 196, 192, 160, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120]];
    var SEC = { A: 1.02, yb: 1.0385, yt: 0.6115, Zb: 0.3314, Zt: 0.5628 };
    var st = { nb: 7, ns: 7, fpj: 0.7, li: 10, lt: 20, fc: 40, fci: 32, x: 16.5, L: 32.4, DC: 26.52, DW: 6.45, gK: 0.781, gP: 0.898, IM: 1.25 };
    var g = ui.group('Cáp và vật liệu');
    [['nb', 'Số bó cáp (lấy từ bó 1)', 1, 7, 1], ['ns', 'Số tao mỗi bó (15,2 mm; 140 mm²)', 1, 19, 1], ['fpj', 'Lực kéo fpj/fpu', 0.5, 0.8, 0.01], ['li', 'Mất mát tức thời (%)', 0, 30, 1], ['lt', 'Tổng mất mát (%)', 0, 40, 1], ['fc', "f'c (MPa)", 25, 60, 1], ['fci', "f'ci lúc truyền lực (MPa)", 20, 50, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = (p[0] === 'nb' || p[0] === 'ns') ? Math.round(v) : v; draw(); } }, g);
    });
    ui.slider({ label: 'Mặt cắt cách đầu dầm x (m)', min: 0, max: 16.5, step: 0.1, value: st.x, decimals: 1, unit: ' m', onInput: function (v) { st.x = v; draw(); } });
    var out = ui.readout([['zc', 'Trọng tâm cáp cách đáy'], ['e', 'Độ lệch tâm e'], ['P0', 'Lực kéo Pj'], ['M', 'M tĩnh tải / M toàn phần'], ['b1', 'Thớ dưới lúc truyền lực'], ['t1', 'Thớ trên lúc truyền lực'], ['b2', 'Thớ dưới khai thác'], ['t2', 'Thớ trên khai thác'], ['chk', 'Kết luận']]);
    var K = MK.svg(ui, 600, 300, draw);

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

    function zAt(k, x) {
      var xm = x * 1000, j = 0; while (j < XS.length - 2 && XS[j + 1] < xm) j++;
      var t = (xm - XS[j]) / (XS[j + 1] - XS[j]); t = Math.min(1, Math.max(0, t));
      return (ZB[k][j] + t * (ZB[k][j + 1] - ZB[k][j])) / 1000;
    }
    function draw() {
      var C = K.C(); K.clear();
      var d = st, S = SEC, k, zc = 0;
      for (k = 0; k < d.nb; k++) zc += zAt(k, d.x); zc /= d.nb;
      var e = S.yb - zc, Pj = d.nb * d.ns * 140e-6 * d.fpj * 1860e3, Pi = Pj * (1 - d.li / 100), Pe = Pj * (1 - d.lt / 100);
      var L = d.L, a = Math.min(Math.max(d.x - 0.3, 0), L / 2), w = function (q) { return q * a * (L - a) / 2; };
      var Mg = w(d.DC), Mt = Mg + w(d.DW) + d.gK * (d.IM * maxEff(L, a, 'K', 'M') + w(9.3)) + d.gP * w(4.5);
      var bot = function (P, M) { return (-P / S.A - P * e / S.Zb + M / S.Zb) / 1000; }, top = function (P, M) { return (-P / S.A + P * e / S.Zt - M / S.Zt) / 1000; };
      var b1 = bot(Pi, Mg), t1 = top(Pi, Mg), b2 = bot(Pe, Mt), t2 = top(Pe, Mt);
      var lim = { c1: -0.6 * d.fci, k1: 0.25 * Math.sqrt(d.fci), c2: -0.6 * d.fc, k2: 0.5 * Math.sqrt(d.fc) };
      var ok = b1 >= lim.c1 && b1 <= lim.k1 && t1 >= lim.c1 && t1 <= lim.k1 && b2 >= lim.c2 && b2 <= lim.k2 && t2 >= lim.c2 && t2 <= lim.k2;
      var x0 = 40, wd = 530, sc = wd / 16.5, yb = 250, hs = 190 / 1.65;
      var X = function (x) { return x0 + x * sc; }, Y = function (z) { return yb - z * hs; };
      K.poly([[X(0), Y(0)], [X(16.5), Y(0)], [X(16.5), Y(1.65)], [X(0), Y(1.65)]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2, opacity: 0.55 });
      var cols = [C.blue, C.orange, C.green, C.purple, C.red, C.teal, C.yellow];
      for (k = 0; k < 7; k++) {
        var pts = XS.map(function (xm, j) { return [X(xm / 1000), Y(ZB[k][j] / 1000)]; });
        K.poly(pts, { open: true, fill: 'none', stroke: cols[k], 'stroke-width': k < d.nb ? 3 : 1, 'stroke-dasharray': k < d.nb ? '' : '4 4' });
      }
      K.line(X(d.x), Y(0) + 6, X(d.x), Y(1.65) - 6, { stroke: C.red, 'stroke-width': 2 });
      K.circle(X(d.x), Y(zc), 6, { fill: C.red });
      K.text(X(16.5) - 4, Y(1.65) + 24, 'Nửa dầm: x = 0 ở đầu dầm, x = 16,5 m giữa nhịp', { 'text-anchor': 'end', 'font-size': 18 });
      out('zc', MK.f(zc * 1000, 0) + ' mm'); out('e', MK.f(e * 1000, 0) + ' mm'); out('P0', MK.f(Pj, 0) + ' kN');
      out('M', MK.f(Mg, 0) + ' / ' + MK.f(Mt, 0) + ' kN·m');
      var f = function (v, lo, hi) { return MK.f(v, 2) + ' MPa' + (v < lo || v > hi ? ' ✗' : ' ✓'); };
      out('b1', f(b1, lim.c1, lim.k1)); out('t1', f(t1, lim.c1, lim.k1)); out('b2', f(b2, lim.c2, lim.k2)); out('t2', f(t2, lim.c2, lim.k2));
      out('chk', ok ? 'Đạt cả hai giai đoạn' : 'Không đạt');
      st.res = { zc: zc, e: e, Pj: Pj, b1: b1, t1: t1, b2: b2, t2: t2, Mg: Mg, Mt: Mt, ok: ok };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
