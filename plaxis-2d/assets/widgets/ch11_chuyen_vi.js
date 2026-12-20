/* ch11_chuyen_vi.js — Chuyển vị tường theo giai đoạn (PK.wall, đồ án 1) và lún mặt đất sau tường theo quan hệ kinh nghiệm δv,max = k·δh,max, vùng ảnh hưởng xi = n·H */
(function () {
  'use strict';
  GeoWidget.register('ch11_chuyen_vi', function (ui, el) {
    var D = CH11.da(el), EX = [1.5, 5, 8, 11, 13], RES = CH11.run(D), IDX = EX.map(function (e) { var k = -1; RES.forEach(function (r, i) { if (k < 0 && Math.abs(r.exc - e) < 1e-9) k = i; }); return k; });
    var st = { s: 4, k: 0.75, n: 2.5, lim: 0.3 }, used = { k: 0.75, n: 2.5, lim: 0.3 };
    var wsc = CH11.nice(Math.max.apply(null, IDX.map(function (i) { return RES[i].wmax * 1000; })), 5);
    ui.select({ label: 'Giai đoạn đào', value: '4', options: EX.map(function (e, i) { return [String(i), 'Đào tới −' + MK.f(e, 1) + ' m']; }), onChange: function (v) { st.s = +v; draw(); } });
    var g = ui.group('Quan hệ kinh nghiệm cho lún mặt đất');
    [['k', 'Tỉ số k = δv,max / δh,max', 0.2, 1.5, 0.05], ['n', 'Vùng ảnh hưởng xi = n·H, n =', 1, 5, 0.5], ['lim', 'Ngưỡng cho phép (% của H)', 0.05, 2, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; used[a[0]] = CH11.clamp(isFinite(v) ? v : st[a[0]], a[2], a[3]); draw(); } }, g); });
    var out = ui.readout([['w', 'w lớn nhất (tại độ sâu)'], ['pc', 'w / H'], ['kt', 'So với ngưỡng'], ['dv', 'Lún mặt đất lớn nhất'], ['xi', 'Vùng ảnh hưởng xi'], ['sl', 'Độ xoay lớn nhất'], ['dung', 'Đang dùng']]);
    var K = MK.svg(ui, 640, 420, draw);
    function draw() {
      var C = K.C(); K.clear(); var r = RES[IDX[st.s]], H = r.exc, L = D.L, y0 = 62, s = 10, xa = 66, wA = 170, i, wm = r.wmax * 1000, iw = r.w.indexOf(r.wmax), pts = [];
      var k = used.k, n = used.n, lim = used.lim, dv = k * wm, xi = n * H, limMm = lim / 100 * H * 1000;
      K.text(xa, 30, 'Chuyển vị tường w (mm)', { 'font-size': 18 }); K.text(xa, 52, '0', { 'font-size': 18, fill: C.muted }); K.text(xa + wA, 52, MK.f(wsc, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.line(xa, y0, xa, y0 + L * s, { 'stroke-width': 2 }); K.line(xa, y0, xa + wA, y0, { 'stroke-width': 2 }); CH11.zAxis(K, C, xa, y0, s, L, 10);
      K.line(xa, y0 + H * s, xa + wA + 4, y0 + H * s, { stroke: C.orange, 'stroke-dasharray': '6 5' }); K.text(xa + wA + 8, y0 + H * s + 6, 'đáy hố', { 'font-size': 18, fill: C.orange });
      for (i = 0; i < r.z.length; i++) pts.push([xa + wA * r.w[i] * 1000 / wsc, y0 + r.z[i] * s]);
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      r.N.forEach(function (t) { K.el('rect', { x: xa - 6, y: y0 + t.z * s - 6, width: 12, height: 12, fill: C.red }); });
      K.circle(xa + wA * wm / wsc, y0 + r.z[iw] * s, 6, { fill: C.yellow, stroke: C.text });
      var xb = 380, wB = 220, vsc = CH11.nice(Math.max(30, dv), 5), yb = 100, hb = 150, xp = xi * 1.15, bp = [];
      K.text(xb - 20, 30, 'Lún mặt đất sau tường', { 'font-size': 18 });
      for (i = 0; i <= 60; i++) { var x = xi * i / 60, d = dv * Math.pow(1 - x / xi, 2); bp.push([xb + wB * x / xp, yb + hb * d / vsc]); }
      K.line(xb, yb, xb + wB, yb, { 'stroke-width': 2 }); K.line(xb, yb - 22, xb, yb + hb, { stroke: C.muted });
      var tk = xp > 80 ? 20 : 10; for (var t = 0; t <= xp; t += tk) K.text(xb + wB * t / xp, yb - 8, MK.f(t, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.poly(bp, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      K.line(xb + wB * xi / xp, yb, xb + wB * xi / xp, yb + 40, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(xb + wB * xi / xp, yb + 62, 'xi = ' + MK.f(xi, 1) + ' m', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.text(xb + 6, yb + hb + 2, MK.f(dv, 1) + ' mm', { 'font-size': 18, fill: C.orange });
      var by = 305, ratio = wm / limMm, ok = ratio <= 1;
      K.text(xb - 20, by - 14, 'w so với ngưỡng ' + MK.f(limMm, 1) + ' mm', { 'font-size': 18 });
      K.el('rect', { x: xb, y: by, width: wB, height: 22, fill: 'none', stroke: C.border }); K.el('rect', { x: xb, y: by, width: wB * Math.min(1, ratio), height: 22, fill: ok ? C.green : C.red, opacity: 0.8 });
      K.text(xb, by + 48, 'w = ' + MK.f(wm, 1) + ' mm = ' + MK.f(ratio * 100, 0) + ' % ngưỡng', { 'font-size': 18, fill: ok ? C.green : C.red });
      K.text(xb - 20, 396, '■ thanh chống đang làm việc', { 'font-size': 18, fill: C.red });
      out('w', MK.f(wm, 1) + ' mm (z = ' + MK.f(r.z[iw], 1) + ' m)'); out('pc', MK.f(wm / H / 10, 3) + ' % H'); out('kt', ok ? 'Đạt, bằng ' + MK.f(ratio * 100, 0) + ' % ngưỡng' : 'VƯỢT ngưỡng ' + MK.f(ratio * 100, 0) + ' %');
      out('dv', MK.f(dv, 1) + ' mm'); out('xi', MK.f(xi, 1) + ' m'); out('sl', '1/' + MK.f(xi * 1000 / (2 * dv), 0)); out('dung', 'k = ' + MK.f(k, 2) + '; n = ' + MK.f(n, 1) + '; ngưỡng = ' + MK.f(lim, 2) + ' % H');
    }
    draw(); el.__debug = function () { return { st: st, used: used, wmax: RES[IDX[st.s]].wmax }; };
  });
})();
