/* ch12_tuong_chong.js — Chỉnh bề dày tường và số tầng chống Đồ án 1 → bao chuyển vị, mô men, lực chống trên bộ giải Winkler (PK.wall) */
(function () {
  'use strict';
  GeoWidget.register('ch12_tuong_chong', function (ui, el) {
    var D = window.DA1W, st = { t: D.t, on: [true, true, true, true] }, u = {}, g = ui.group('Tường và hệ chống');
    ui.number({ label: 'Bề dày tường t (m)', value: st.t, min: 0.4, max: 1.5, step: 0.1, onChange: function (v) { st.t = v; draw(); } }, g);
    D.struts.forEach(function (s, i) { ui.checkbox('Tầng chống ' + (i + 1) + ' tại −' + MK.f(s.z, 1) + ' m (' + s.thep + ')', true, function (v) { st.on[i] = v; draw(); }, g); });
    var out = ui.readout([['ei', 'Độ cứng EI tường'], ['w', 'Chuyển vị lớn nhất (bao)'], ['zw', 'Tại độ sâu'], ['mp', 'M dương lớn nhất (bao)'], ['mn', 'M âm lớn nhất (bao)'], ['n', 'Lực chống giai đoạn cuối'], ['rt', 'w / H'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw), base = D.run();
    function env(res) { var z = res[0].z, w = z.map(function () { return 0; }), Mp = z.map(function () { return 0; }), Mn = z.map(function () { return 0; }); res.forEach(function (s) { s.z.forEach(function (_, i) { w[i] = Math.max(w[i], s.w[i]); Mp[i] = Math.max(Mp[i], s.M[i]); Mn[i] = Math.min(Mn[i], s.M[i]); }); }); return { z: z, w: w, Mp: Mp, Mn: Mn }; }
    var eb = env(base);
    function draw() {
      var C = K.C(); K.clear(); u.t = D.num(st.t, 0.4, 1.5, D.t); u.on = st.on.slice();
      var sec = PK.sec.wall(u.t, D.Ec), keep = D.struts.filter(function (s, i) { return u.on[i]; });
      var stg = D.stages.map(function (S) { return Object.assign({}, S, { struts: S.struts.filter(function (x) { return keep.some(function (k) { return k.z === x.z; }); }) }); });
      var res = D.run({ EI: sec.EI, stages: stg }), e = env(res), fin = res[res.length - 1], y0 = 60, s = 11, h = 30 * s, i;
      var px = 80, pw = 220, qx = 360, qw = 220, wmx = 60, Mmx = 1800;
      function X1(w) { return px + pw * w * 1000 / wmx; } function X2(M) { return qx + qw * (M + 800) / (Mmx + 800); }
      K.line(px, y0, px, y0 + h, { 'stroke-width': 2 }); K.line(px, y0, px + pw, y0); K.line(qx, y0, qx, y0 + h, { 'stroke-width': 2 }); K.line(qx, y0, qx + qw, y0);
      K.line(X2(0), y0, X2(0), y0 + h, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(px, y0 - 14, 'w bao (mm), tối đa ' + wmx, { 'font-size': 18, fill: C.blue }); K.text(qx, y0 - 14, 'M bao (kNm/m)', { 'font-size': 18, fill: C.green });
      function line(arr, f, col, dash) { var P = []; for (i = 0; i < arr.z.length; i++) { if (arr.z[i] > 30.001) break; P.push(f(i)); } K.poly(P, { open: true, fill: 'none', stroke: col, 'stroke-width': dash ? 2 : 3, 'stroke-dasharray': dash || null }); }
      line(eb, function (i) { return [X1(Math.min(wmx / 1000, eb.w[i])), y0 + eb.z[i] * s]; }, C.muted, '6 4'); line(eb, function (i) { return [X2(eb.Mp[i]), y0 + eb.z[i] * s]; }, C.muted, '6 4'); line(eb, function (i) { return [X2(eb.Mn[i]), y0 + eb.z[i] * s]; }, C.muted, '6 4');
      line(e, function (i) { return [X1(Math.min(wmx / 1000, e.w[i])), y0 + e.z[i] * s]; }, C.blue);
      line(e, function (i) { return [X2(Math.min(Mmx, e.Mp[i])), y0 + e.z[i] * s]; }, C.green); line(e, function (i) { return [X2(Math.max(-800, e.Mn[i])), y0 + e.z[i] * s]; }, C.green);
      D.struts.forEach(function (sx, k) { if (u.on[k]) { K.line(10, y0 + sx.z * s, 40, y0 + sx.z * s, { stroke: C.orange, 'stroke-width': 6 }); } });
      K.text(10, y0 + h + 26, 'nét đứt xám: phương án gốc (t = 0,8 m, 4 tầng)', { 'font-size': 18, fill: C.muted });
      var wm = Math.max.apply(null, e.w), iz = e.w.indexOf(wm), mp = Math.max.apply(null, e.Mp), mn = Math.min.apply(null, e.Mn), allok = res.every(function (r) { return r.ok; });
      out('ei', MK.f(sec.EI, 0) + ' kNm²/m'); out('w', MK.f(wm * 1000, 1) + ' mm'); out('zw', '−' + MK.f(e.z[iz], 1) + ' m'); out('mp', MK.f(mp, 0) + ' kNm/m'); out('mn', MK.f(mn, 0) + ' kNm/m');
      out('n', fin.N.length ? fin.N.map(function (n) { return MK.f(n.N, 0); }).join(' ; ') + ' kN/m' : 'không có tầng chống'); out('rt', MK.f(100 * wm / D.H, 2) + ' %');
      out('used', 't = ' + MK.f(u.t, 1) + ' m, ' + keep.length + ' tầng chống' + (allok ? '' : ', bộ giải KHÔNG hội tụ'));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
