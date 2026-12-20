/* ch05_to_hop.js — Tổ hợp tải trọng: hệ số γ theo trạng thái giới hạn, nội lực tổ hợp */
(function () {
  'use strict';
  GeoWidget.register('ch05_to_hop', function (ui, el) {
    var st = { DC: 1400, DW: 300, LL: 1000, PS: -400, res: [] };
    var COMB = [
      ['Cường độ I (γ lớn)', { DC: 1.25, DW: 1.5, LL: 1.75, PS: 1.0 }],
      ['Cường độ I (γ nhỏ)', { DC: 0.9, DW: 0.65, LL: 1.75, PS: 1.0 }],
      ['Sử dụng I', { DC: 1, DW: 1, LL: 1, PS: 1 }],
      ['Sử dụng III', { DC: 1, DW: 1, LL: 0.8, PS: 1 }]
    ];
    var g = ui.group('Mô men tại một mặt cắt theo từng trường hợp tải (kN·m)');
    [['DC', 'DC: tĩnh tải giai đoạn I', -50000, 50000, 50], ['DW', 'DW: tĩnh tải giai đoạn II', -50000, 50000, 50], ['LL', 'LL: hoạt tải (đã nhân IM, hệ số phân bố)', -50000, 50000, 50], ['PS', 'PS: dự ứng lực (hạ xuống là âm)', -50000, 50000, 50]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['c0', 'Cường độ I (γ lớn)'], ['c1', 'Cường độ I (γ nhỏ)'], ['c2', 'Sử dụng I'], ['c3', 'Sử dụng III'], ['env', 'Bao Cường độ I: lớn nhất'], ['ratio', 'Cường độ I / Sử dụng I']]);
    var K = MK.svg(ui, 600, 320, draw);
    var COL = ['blue', 'orange', 'red', 'purple'], KEY = ['DC', 'DW', 'LL', 'PS'];
    function draw() {
      var C = K.C(); K.clear();
      st.res = COMB.map(function (c) { var parts = KEY.map(function (k) { return c[1][k] * st[k]; }); return { name: c[0], parts: parts, sum: parts.reduce(function (a, b) { return a + b; }, 0), f: c[1] }; });
      var pos = 1, neg = 0;
      st.res.forEach(function (r) { var p = 0, n = 0; r.parts.forEach(function (v) { if (v > 0) p += v; else n += v; }); pos = Math.max(pos, p); neg = Math.min(neg, n); });
      var x0 = 40, wtot = 520, sc = wtot * 0.62 / (pos - neg), base = x0 + 20 - neg * sc;
      st.res.forEach(function (r, i) {
        var y = 40 + i * 62, xp = base, xn = base;
        K.text(x0, y - 10, r.name, { 'font-size': 18, fill: C.text });
        r.parts.forEach(function (v, j) {
          var wv = Math.abs(v) * sc, xs = v >= 0 ? xp : xn - wv; if (v >= 0) xp += wv; else xn -= wv;
          K.poly([[xs, y], [xs + wv, y], [xs + wv, y + 26], [xs, y + 26]], { fill: C[COL[j]], opacity: 0.85 });
        });
        K.text(Math.max(xp, base) + 8, y + 20, MK.f(r.sum, 0), { 'font-size': 18, fill: C.text, 'font-weight': 'bold' });
      });
      K.line(base, 28, base, 270, { stroke: C.muted });
      var lx = x0;
      KEY.forEach(function (k, j) { K.poly([[lx, 288], [lx + 18, 288], [lx + 18, 306], [lx, 306]], { fill: C[COL[j]] }); K.text(lx + 24, 304, k, { 'font-size': 18, fill: C.text }); lx += 90; });
      out('c0', MK.f(st.res[0].sum, 0) + ' kN·m'); out('c1', MK.f(st.res[1].sum, 0) + ' kN·m'); out('c2', MK.f(st.res[2].sum, 0) + ' kN·m'); out('c3', MK.f(st.res[3].sum, 0) + ' kN·m');
      out('env', MK.f(Math.max(st.res[0].sum, st.res[1].sum), 0) + ' kN·m');
      out('ratio', st.res[2].sum !== 0 ? MK.f(st.res[0].sum / st.res[2].sum, 3) : '—');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
