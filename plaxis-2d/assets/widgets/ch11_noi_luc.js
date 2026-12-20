/* ch11_noi_luc.js — Tường trên gối đàn hồi (Winkler, PK.wall): chọn giai đoạn đào → chuyển vị, M, Q, lực chống; bao M, Q qua mọi giai đoạn */
(function () {
  'use strict';
  GeoWidget.register('ch11_noi_luc', function (ui, el) {
    var D = CH11.da(el), st = { s: D.stages.length - 1, t: D.t, env: true }, used = { t: D.t }, RES, ENV;
    function solve() { RES = CH11.run(D, used.t); ENV = CH11.env(RES); }
    solve();
    ui.select({ label: 'Giai đoạn', value: String(st.s), options: D.stages.map(function (s, i) { return [String(i), (i + 1) + '. ' + s.n]; }), onChange: function (v) { st.s = +v; draw(); } });
    var g = ui.group('Tường');
    ui.number({ label: 'Bề dày tường t (m)', value: st.t, min: 0.4, max: 1.6, step: 0.1, onChange: function (v) { st.t = v; used.t = CH11.clamp(isFinite(v) ? v : D.t, 0.4, 1.6); solve(); draw(); } }, g);
    ui.checkbox('Hiện đường bao qua mọi giai đoạn', true, function (v) { st.env = v; draw(); });
    var out = ui.readout([['w', 'w lớn nhất'], ['mp', 'M lớn nhất (căng phía hố)'], ['mn', 'M nhỏ nhất (căng phía đất)'], ['q', '|Q| lớn nhất'], ['N', 'Lực chống (kN/m)'], ['sn', 'Tổng lực chống'], ['ok', 'Bộ giải'], ['dung', 'Đang dùng']]);
    var K = MK.svg(ui, 640, 450, draw);
    function draw() {
      var C = K.C(); K.clear(); var r = RES[st.s], L = D.L, y0 = 74, s = 10, i, px = [60, 250, 440], pw = 170, H = r.exc;
      var wsc = CH11.nice(Math.max.apply(null, RES.map(function (q) { return q.wmax * 1000; })), 5);
      var msc = CH11.nice(Math.max(Math.max.apply(null, ENV.Mmax), -Math.min.apply(null, ENV.Mmin)), 100), qsc = CH11.nice(Math.max.apply(null, ENV.Q), 50);
      var T = [['Chuyển vị w (mm)', 0, wsc], ['Mô men M (kNm/m)', -msc, msc], ['Lực cắt Q (kN/m)', -qsc, qsc]];
      T.forEach(function (t, p) { K.text(px[p], 30, t[0], { 'font-size': 18 }); K.text(px[p], 58, MK.f(t[1], 0), { 'font-size': 18, fill: C.muted }); K.text(px[p] + pw, 58, MK.f(t[2], 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
        K.line(px[p], y0, px[p] + pw, y0, { 'stroke-width': 2 }); K.line(px[p], y0, px[p], y0 + L * s, { stroke: C.border }); K.line(px[p] + pw, y0, px[p] + pw, y0 + L * s, { stroke: C.border }); });
      K.line(px[1] + pw / 2, y0, px[1] + pw / 2, y0 + L * s, { stroke: C.muted }); K.line(px[2] + pw / 2, y0, px[2] + pw / 2, y0 + L * s, { stroke: C.muted });
      CH11.zAxis(K, C, px[0], y0, s, L, 10);
      T.forEach(function (t, p) { K.line(px[p], y0 + H * s, px[p] + pw, y0 + H * s, { stroke: C.orange, 'stroke-dasharray': '6 5' }); });
      function X(p, v) { return px[p] + pw * (v - T[p][1]) / (T[p][2] - T[p][1]); }
      function curve(p, arr, k, col, w, dash) { var a = []; for (i = 0; i < arr.length; i++) a.push([X(p, arr[i] * k), y0 + r.z[i] * s]); K.poly(a, { open: true, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-dasharray': dash }); }
      if (st.env) { curve(1, ENV.Mmax, 1, C.muted, 2, '5 4'); curve(1, ENV.Mmin, 1, C.muted, 2, '5 4'); curve(2, ENV.Q, 1, C.muted, 2, '5 4'); curve(2, ENV.Q.map(function (v) { return -v; }), 1, C.muted, 2, '5 4'); }
      curve(0, r.w, 1000, C.blue, 3); curve(1, r.M, 1, C.red, 3); curve(2, r.Q, 1, C.green, 3);
      r.N.forEach(function (t) { K.el('rect', { x: px[0] - 7, y: y0 + t.z * s - 6, width: 12, height: 12, fill: t.N < 0 ? C.purple : C.red }); });
      K.text(px[0], 410, '■ thanh chống (tím: lực âm = kéo)', { 'font-size': 18, fill: C.red }); K.text(px[0], 436, 'M dương: căng phía hố. Nét đứt xám: bao mọi giai đoạn.', { 'font-size': 18, fill: C.muted });
      var iM = r.M.indexOf(r.Mmax), im = r.M.indexOf(r.Mmin), q = 0, sn = 0; r.Q.forEach(function (v) { q = Math.max(q, Math.abs(v)); }); r.N.forEach(function (t) { sn += t.N; });
      out('w', MK.f(r.wmax * 1000, 1) + ' mm'); out('mp', MK.f(r.Mmax, 0) + ' kNm/m (z = ' + MK.f(r.z[iM], 1) + ' m)'); out('mn', MK.f(r.Mmin, 0) + ' kNm/m (z = ' + MK.f(r.z[im], 1) + ' m)'); out('q', MK.f(q, 0) + ' kN/m');
      out('N', r.N.length ? r.N.map(function (t) { return MK.f(t.N, 0); }).join(' · ') : 'chưa có thanh chống'); out('sn', MK.f(sn, 0) + ' kN/m'); out('ok', r.ok ? 'Hội tụ' : 'KHÔNG hội tụ: kết quả không tin cậy'); out('dung', 't = ' + MK.f(used.t, 2) + ' m, EI = ' + MK.f(PK.sec.wall(used.t, D.Ec).EI, 0) + ' kNm²/m');
    }
    draw(); el.__debug = function () { return { st: st, used: used, res: RES[st.s] }; };
  });
})();
