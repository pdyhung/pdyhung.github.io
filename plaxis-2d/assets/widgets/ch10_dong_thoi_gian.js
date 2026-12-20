/* ch10_dong_thoi_gian.js — Dòng thời gian các giai đoạn đào và chống của đồ án 1 trên bộ giải Winkler (PK.wall). Số liệu = tools/src/_du_an.js (DA1) */
(function () {
  'use strict';
  GeoWidget.register('ch10_dong_thoi_gian', function (ui, el) {
    var Es = 2.1e8, Ec = 3.25e7, B = 32, Ls = 5, L = 30, Q = 20, GWL = 3;
    var LY = [{ h: 1.5, gu: 17, gs: 19, c: 1, phi: 24, kh: 5000 }, { h: 4.5, gu: 16, gs: 16.5, c: 8, phi: 20, kh: 5000 }, { h: 8, gu: 18.5, gs: 19.5, c: 1, phi: 30, kh: 20000 }, { h: 18, gu: 19, gs: 20, c: 3, phi: 31, kh: 30000 }, { h: 18, gu: 20, gs: 20.5, c: 30, phi: 24, kh: 40000 }];
    var A35 = 171.9e-4, A40 = 218.7e-4;
    var SR = [{ z: 1, A: A35 }, { z: 4.5, A: A40 }, { z: 7.5, A: A40 }, { z: 10.5, A: A40 }].map(function (s) { return { z: s.z, k: PK.strutK(Es, s.A, Ls, B / 2) }; });
    var STG = [{ name: 'Thi công tường, đặt tải 20 kN/m²', exc: 0, struts: [] }];
    [[1.5, 0], [5, 1], [8, 2], [11, 3], [13, 4]].forEach(function (p, i) {
      if (i) STG.push({ name: 'Lắp tầng chống ' + p[1] + ' tại −' + String(SR[p[1] - 1].z).replace('.', ',') + ' m', exc: STG[STG.length - 1].exc, struts: SR.slice(0, p[1]) });
      STG.push({ name: 'Hạ nước và đào tới −' + String(p[0]).replace('.', ',') + ' m', exc: p[0], struts: SR.slice(0, p[1]) });
    });
    var NS = STG.length, st = { k: NS, t: 0.8 }, cache = {};
        var sl = ui.slider({ label: 'Giai đoạn số', min: 1, max: NS, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = Math.min(NS, Math.max(1, Math.round(v))); draw(); } });
    var g = ui.group('Tường vây'); ui.number({ label: 'Bề dày tường t (m, 0,4–1,5)', value: st.t, min: 0.4, max: 1.5, step: 0.05, onChange: function (v) { if (isFinite(v)) st.t = Math.min(1.5, Math.max(0.4, v)); draw(); } }, g);
    var row = ui.row(''); ui.button(row, '◀ Giai đoạn trước', function () { st.k = Math.max(1, st.k - 1); sync(); draw(); }, 'chip'); ui.button(row, 'Giai đoạn sau ▶', function () { st.k = Math.min(NS, st.k + 1); sync(); draw(); }, 'chip');
    function sync() { sl.set(st.k); }
    var out = ui.readout([['k', 'Giai đoạn đang xem'], ['exc', 'Đáy hố'], ['ns', 'Số tầng chống đang làm việc'], ['w', 'Chuyển vị tường lớn nhất'], ['mp', 'Mô men căng phía hố lớn nhất'], ['mn', 'Mô men căng phía đất lớn nhất'], ['n', 'Lực chống lớn nhất'], ['sm', 'ΣMstage'], ['t', 'Tường đang dùng']]);
    function run(t) {
      var key = (+t).toFixed(3); if (cache[key]) return cache[key];
      var res = PK.wall({ L: L, EI: PK.sec.wall(t, Ec).EI, layers: LY, q: Q, gwl: GWL, seep: true, dz: 0.5, stages: STG }), wm = 0, mm = 0, mn = 0;
      res.forEach(function (r) { if (r.ok) { wm = Math.max(wm, r.wmax); mm = Math.max(mm, r.Mmax); mn = Math.min(mn, r.Mmin); } });
      return (cache[key] = { r: res, wm: wm, mm: mm, mn: mn });
    }
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear(); var D = run(st.t), r = D.r[st.k - 1], S = STG[st.k - 1], y0 = 78, s = 11.2, i;
      var xs = 20, ws = 100, xw = 122, xp = 142, wp = 100;
      K.text(20, 28, 'Giai đoạn ' + st.k + '/' + NS + ': ' + S.name, { 'font-size': 18 });
      PK.layers(K, { x: xs, w: ws, y0: y0, s: s, layers: LY, zmax: L });
      PK.layers(K, { x: xp, w: wp, y0: y0, s: s, layers: LY, zmax: L });
      if (S.exc > 0) K.el('rect', { x: xp, y: y0 - 1, width: wp, height: S.exc * s + 1, fill: C.bg });
      K.el('rect', { x: xw, y: y0 - 6, width: 20, height: L * s + 6, fill: C.concrete, stroke: C.border });
      PK.water(K, xs - 4, xw, y0 + GWL * s);
      S.struts.forEach(function (t) { K.line(xp, y0 + t.z * s, xp + wp, y0 + t.z * s, { stroke: C.red, 'stroke-width': 5 }); });
      K.text(xs + ws / 2, y0 + L * s + 22, 'đất', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var xa = 288, wa = 95, xm = 470, mp = 100, mneg = 60, wmx = Math.max(D.wm, 1e-4), mx = Math.max(D.mm, 1);
      K.text(xa + 40, 62, 'w (mm)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue }); K.text(xm, 62, 'M (kNm/m)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.green });
      K.line(xa, y0, xa, y0 + L * s, { stroke: C.muted }); K.line(xm, y0, xm, y0 + L * s, { stroke: C.muted });
      if (S.exc > 0) { var ye = y0 + S.exc * s; K.line(xa - 10, ye, xm + mp + 5, ye, { stroke: C.orange, 'stroke-dasharray': '6 5' }); }
      [0, 10, 20, 30].forEach(function (d) { K.text(xa - 6, y0 + d * s + 6, MK.f(d, 0), { 'text-anchor': 'end', 'font-size': 16, fill: C.muted }); });
      var Pw = [], Pm = [], Pw0 = [];
      for (i = 0; i < r.z.length; i++) { Pw.push([xa + wa * r.w[i] / wmx, y0 + r.z[i] * s]); Pm.push([xm + (r.M[i] >= 0 ? mp * r.M[i] / mx : mneg * r.M[i] / Math.max(-D.mn, 1)), y0 + r.z[i] * s]); }
      K.poly(Pw, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.poly(Pm, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.text(xa, y0 + L * s + 22, '0', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted }); K.text(xm, y0 + L * s + 42, '0', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted }); K.text(xa + wa, y0 + L * s + 22, MK.f(1000 * wmx, 1), { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      K.text(xm - mneg, y0 + L * s + 42, MK.f(D.mn, 0), { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted }); K.text(xm + mp - 8, y0 + L * s + 42, MK.f(D.mm, 0), { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      var nmax = 0; r.N.forEach(function (n) { nmax = Math.max(nmax, n.N); });
      out('k', st.k + ' / ' + NS); out('exc', S.exc ? '−' + MK.f(S.exc, 1) + ' m' : 'chưa đào'); out('ns', String(S.struts.length)); out('w', MK.f(1000 * r.wmax, 1) + ' mm'); out('mp', MK.f(r.Mmax, 0) + ' kNm/m'); out('mn', MK.f(-r.Mmin, 0) + ' kNm/m');
      out('n', r.N.length ? MK.f(nmax, 0) + ' kN/m' : '—'); out('sm', r.ok ? '1,000 (hoàn thành)' : 'chưa đạt 1: không hội tụ'); out('t', 't = ' + MK.f(st.t, 2) + ' m, EI = ' + MK.f(PK.sec.wall(st.t, Ec).EI, 0) + ' kNm²/m');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
