/* ch14_coc_neo.js — Thay cừ bằng hàng cọc khoan nhồi (PK.sec.piles) và thanh chống bằng neo đất (lò xo ngang k·cos²α + lực căng trước N0) → w, M, lực chống trên bộ giải Winkler */
(function () {
  'use strict';
  GeoWidget.register('ch14_coc_neo', function (ui, el) {
    var D = window.DA3W, Ec = 3.25e7, aE = 1.95e8, aA = 3 * 140e-6, aSp = 2.5, aAl = 20 * Math.PI / 180, zFix = D.bot[1], z0 = D.struts[0].z;
    var Lf0 = Math.round((zFix - z0) / Math.sin(aAl) * 10) / 10, st = { wall: 'pile', sup: 'strut', D: 0.6, s: 0.7, N0: 60, Lf: Lf0 }, u = {}, g = ui.group('Tường và hệ chống');
    ui.select({ label: 'Tường', value: 'pile', options: [['sheet', 'Cừ SP-IV'], ['pile', 'Hàng cọc khoan nhồi']], onChange: function (v) { st.wall = v; draw(); } });
    ui.select({ label: 'Hệ chống', value: 'strut', options: [['strut', 'Thanh chống H300'], ['anchor', 'Neo đất (ba tao, nghiêng 20°, cách 2,5 m)']], onChange: function (v) { st.sup = v; draw(); } });
    [['D', 'Đường kính cọc D (m)', 0.3, 1.5, 0.1], ['s', 'Khoảng cách tim s (m)', 0.3, 3, 0.1], ['N0', 'Lực căng trước N0 (kN/m)', 0, 150, 10], ['Lf', 'Chiều dài tự do neo Lf (m)', 5, 40, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['ea', 'EA tường'], ['ei', 'EI tường'], ['d', 'Bề dày tương đương d'], ['w', 'Chuyển vị lớn nhất'], ['m', 'M lớn nhất (bao)'], ['mp', 'M trên một cọc = M·s'], ['n', 'Lực chống cuối'], ['k', 'Độ cứng lò xo ngang'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.D = D.num(st.D, 0.3, 1.5, 0.6); u.s = Math.max(u.D, D.num(st.s, 0.3, 3, 0.7)); u.N0 = D.num(st.N0, 0, 150, 60); u.Lf = D.num(st.Lf, 5, 40, Lf0);
      var sec = st.wall === 'pile' ? PK.sec.piles(u.D, u.s, Ec) : D.sheet, kA = PK.strutK(aE, aA, aSp, u.Lf) * Math.cos(aAl) * Math.cos(aAl), k = st.sup === 'anchor' ? kA : D.struts[0].k, N0 = st.sup === 'anchor' ? u.N0 : 0;
      var stg = D.stages.map(function (S) { return Object.assign({}, S, { struts: S.struts.length ? [{ z: z0, k: k, N0: N0 }] : [] }); });
      var res = D.run({ EI: sec.EI, stages: stg }), e = D.env(res), fin = res[res.length - 1], wmm = Math.max(5, e.w * 1000), y0 = 70, s = 26, x0 = 330;
      D.section(K, { x0: x0, y0: y0, s: s, xL: 10, xR: 590, zmax: 14.5, H: D.H, L: D.L, gwl: D.gwl, struts: st.sup === 'strut' ? [z0] : [], q: true, names: true, defl: e.ok ? { z: fin.z, w: fin.w, sc: 60 / wmm } : null });
      if (st.sup === 'anchor') { var ya = y0 + z0 * s, ln = 150; K.line(x0 - 4, ya, x0 - 4 - ln * Math.cos(aAl), ya + ln * Math.sin(aAl), { stroke: C.orange, 'stroke-width': 5 }); K.text(x0 - 12 - ln * Math.cos(aAl), ya + ln * Math.sin(aAl) + 22, 'neo, Lf = ' + MK.f(u.Lf, 1) + ' m', { 'font-size': 18, fill: C.orange }); }
      K.text(590, y0 + 14 * s + 4, 'đường đỏ: chuyển vị, max ' + MK.f(wmm, 1) + ' mm', { 'font-size': 18, fill: C.red, 'text-anchor': 'end' });
      out('ea', MK.f(sec.EA, 0) + ' kN/m'); out('ei', MK.f(sec.EI, 0) + ' kNm²/m'); out('d', MK.f(sec.d, 3) + ' m');
      out('w', e.ok ? MK.f(e.w * 1000, 1) + ' mm' : 'không hội tụ'); out('m', e.ok ? MK.f(e.M, 1) + ' kNm/m' : '—'); out('mp', st.wall === 'pile' && e.ok ? MK.f(e.M * u.s, 1) + ' kNm/cọc' : 'không áp dụng (cừ liên tục)');
      out('n', e.N.length ? MK.f(e.N[0], 1) + ' kN/m' : '—'); out('k', MK.f(k, 0) + ' kN/m/m');
      out('used', (st.wall === 'pile' ? 'cọc D = ' + MK.f(u.D, 1) + ', s = ' + MK.f(u.s, 1) : 'cừ SP-IV') + '; ' + (st.sup === 'anchor' ? 'neo N0 = ' + MK.f(u.N0, 0) + ', Lf = ' + MK.f(u.Lf, 1) : 'thanh chống H300'));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
