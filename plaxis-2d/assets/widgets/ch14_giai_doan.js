/* ch14_giai_doan.js — Chọn giai đoạn, độ sâu và độ cứng thanh chống → chuyển vị, mô men, lực chống từ bộ giải Winkler (PK.wall) */
(function () {
  'use strict';
  GeoWidget.register('ch14_giai_doan', function (ui, el) {
    var D = window.DA3W, st = { s: 4, z: D.struts[0].z, f: 1 }, u = {}, g = ui.group('Giai đoạn và thanh chống');
    ui.select({ label: 'Giai đoạn', value: String(st.s), options: D.stages.map(function (s, i) { return [String(i), (i + 1) + '. ' + s.name]; }), onChange: function (v) { st.s = +v; draw(); } });
    ui.number({ label: 'Độ sâu thanh chống z (m, 0,25–1,0)', value: st.z, min: 0.25, max: 1, step: 0.25, onChange: function (v) { st.z = v; draw(); } }, g);
    ui.number({ label: 'Hệ số độ cứng chống (so với H300)', value: st.f, min: 0.05, max: 5, step: 0.05, onChange: function (v) { st.f = v; draw(); } }, g);
    var out = ui.readout([['w', 'Chuyển vị lớn nhất'], ['zw', 'Tại độ sâu'], ['mp', 'M dương lớn nhất'], ['mn', 'M âm lớn nhất'], ['n', 'Lực chống'], ['k', 'Độ cứng lò xo k'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.z = Math.round(D.num(st.z, 0.25, 1, D.struts[0].z) / D.dz) * D.dz; u.f = D.num(st.f, 0.05, 5, 1); u.s = Math.min(D.stages.length - 1, Math.max(0, Math.round(st.s)));
      var k = D.struts[0].k * u.f, stg = D.stages.map(function (S) { return Object.assign({}, S, { struts: S.struts.length ? [{ z: u.z, k: k }] : [] }); });
      var res = D.run({ stages: stg }), r = res[u.s], y0 = 60, s = 28, h = D.L * s, i;
      var wmx = r.ok ? Math.max(10, Math.ceil(r.wmax * 1000 / 10) * 10) : 40, Mmx = Math.max(50, Math.ceil(r.Mmax / 50) * 50), Mmn = Math.min(-50, Math.floor(r.Mmin / 50) * 50);
      if (!isFinite(wmx) || wmx > 400) wmx = 40;
      var px = 70, pw = 200, qx = 340, qw = 230;
      function X1(w) { return px + pw * Math.min(w * 1000, wmx) / wmx; } function X2(M) { return qx + qw * (Math.max(Mmn, Math.min(Mmx, M)) - Mmn) / (Mmx - Mmn); }
      K.line(px, y0, px, y0 + h, { 'stroke-width': 2 }); K.line(px, y0, px + pw, y0); K.line(qx, y0, qx, y0 + h, { 'stroke-width': 2 }); K.line(qx, y0, qx + qw, y0);
      K.line(X2(0), y0, X2(0), y0 + h, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(px, y0 - 14, 'w (mm), tối đa ' + wmx, { 'font-size': 18, fill: C.blue }); K.text(qx, y0 - 14, 'M (kNm/m): ' + MK.f(Mmn, 0) + ' … ' + MK.f(Mmx, 0), { 'font-size': 18, fill: C.green });
      for (i = 0; i <= 12; i += 4) { K.line(px - 4, y0 + i * s, px, y0 + i * s); K.text(px - 8, y0 + i * s + 6, '−' + i, { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); }
      var pw1 = [], pm = [], ex = D.stages[u.s].exc; for (i = 0; i < r.z.length; i++) { pw1.push([X1(r.w[i]), y0 + r.z[i] * s]); pm.push([X2(r.M[i]), y0 + r.z[i] * s]); }
      K.poly(pw1, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.poly(pm, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.line(px - 14, y0 + ex * s, px + pw, y0 + ex * s, { stroke: C.red, 'stroke-dasharray': '6 4' }); K.text(px + 6, y0 + ex * s - 6, 'đáy hố −' + MK.f(ex, 1), { 'text-anchor': 'start', 'font-size': 18, fill: C.red });
      var hasS = D.stages[u.s].struts.length > 0; if (hasS) { K.line(10, y0 + u.z * s, 34, y0 + u.z * s, { stroke: C.orange, 'stroke-width': 6 }); K.text(2, y0 + u.z * s + 24, 'chống', { 'font-size': 18, fill: C.orange }); }
      var iw = r.w.indexOf(r.wmax);
      out('w', r.ok ? MK.f(r.wmax * 1000, 1) + ' mm' : 'không hội tụ'); out('zw', r.ok ? '−' + MK.f(r.z[iw], 1) + ' m' : '—'); out('mp', r.ok ? MK.f(r.Mmax, 1) + ' kNm/m' : '—'); out('mn', r.ok ? MK.f(r.Mmin, 1) + ' kNm/m' : '—');
      out('n', r.N.length ? MK.f(r.N[0].N, 1) + ' kN/m' : 'giai đoạn này chưa có chống'); out('k', MK.f(k, 0) + ' kN/m/m');
      out('used', 'giai đoạn ' + (u.s + 1) + ', chống tại −' + MK.f(u.z, 2) + ' m, hệ số ' + MK.f(u.f, 2));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
