/* ch12_giam_ben.js — Giảm bền giản lược (KHÔNG phải Phi-c reduction của PLAXIS): chia tanφ′ và c′ cho F, tính (1) cân bằng mô men quanh tầng chống thấp nhất theo Rankine, (2) chuyển vị tường trên bộ giải Winkler */
(function () {
  'use strict';
  GeoWidget.register('ch12_giam_ben', function (ui, el) {
    var D = window.DA1W, st = { F: 1, H: 13, zs: 10.5 }, u = {}, g = ui.group('Giảm bền và giai đoạn');
    [['F', 'Hệ số giảm bền F', 1, 3, 0.05], ['H', 'Đáy đào H (m)', 5, 13, 0.5], ['zs', 'Tầng chống thấp nhất (m)', 1, 12, 0.5]].forEach(function (c) {
      ui.number({ label: c[1], value: st[c[0]], min: c[2], max: c[3], step: c[4], onChange: function (v) { st[c[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['md', 'Mô men đẩy (chủ động + nước)'], ['mr', 'Mô men giữ (bị động + nước)'], ['fs', 'FS cân bằng mô men'], ['w', 'Chuyển vị tường giai đoạn cuối'], ['fc', 'F khi FS = 1'], ['f2', 'F khi w đạt 200 mm'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 480, draw);
    function red(F) { return D.layers.map(function (l) { return Object.assign({}, l, { c: l.c / F, phi: Math.atan(Math.tan(l.phi * Math.PI / 180) / F) * 180 / Math.PI }); }); }
    function mom(F, H, zs) {
      var L = D.L, g0 = D.gwl, ly = red(F), hb = L - g0, hf = L - H, toe = 2 * PK.GW * hb * hf / (hb + hf), dz = 0.1, Md = 0, Mr = 0, z, Hs = PK.stress(ly, H, H, 0).sv;
      for (z = zs + dz / 2; z < L; z += dz) {
        var l = ly[PK.stress(ly, g0, z, 0).layer], ub = toe * Math.max(0, z - g0) / hb, sb = Math.max(0, PK.stress(ly, g0, z, D.q).sv - ub);
        Md += (PK.pa(sb, l.c, l.phi) + ub) * (z - zs) * dz;
        if (z > H) { var uf = toe * (z - H) / hf, sf = Math.max(0, PK.stress(ly, H, z, 0).sv - Hs - uf); Mr += (PK.pp(sf, l.c, l.phi) + uf) * (z - zs) * dz; }
      }
      return { Md: Md, Mr: Mr, fs: Mr / Md };
    }
    function wm(F) { var r = D.run({ layers: red(F) }); return r[r.length - 1].wmax * 1000; }
    var Fs = [], i; for (i = 0; i <= 40; i++) Fs.push(1 + i * 0.05);
    var curve = Fs.map(function (F) { return { F: F, fs: mom(F, D.H, 10.5).fs, w: wm(F) }; });
    function cross(f, lim, down) { for (var j = 1; j < curve.length; j++) { var a = f(curve[j - 1]), b = f(curve[j]); if (down ? (a > lim && b <= lim) : (a < lim && b >= lim)) return curve[j - 1].F + 0.05 * (lim - a) / (b - a); } return null; }
    var Fc = cross(function (c) { return c.fs; }, 1, true), F2 = cross(function (c) { return c.w; }, 200, false);
    var K2 = null;
    function draw() {
      var C = K.C(); K.clear(); u.F = D.num(st.F, 1, 3, 1); u.H = D.num(st.H, 5, 13, 13); u.zs = D.num(st.zs, 1, Math.min(12, u.H), 10.5);
      var m = mom(u.F, u.H, u.zs), wv = wm(u.F), x0 = 80, w = 480, i;
      function X(F) { return x0 + w * (F - 1) / 2; }
      [[40, 190, 'FS (mô men)', 0, 2, function (c) { return c.fs; }, C.green], [270, 190, 'w cuối (mm)', 0, 400, function (c) { return Math.min(400, c.w); }, C.blue]].forEach(function (p) {
        var y0 = p[0], h = 150, lo = p[3], hi = p[4], f = p[5], P = [];
        K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
        for (i = 0; i < curve.length; i++) P.push([X(curve[i].F), y0 + h - h * (Math.max(lo, Math.min(hi, f(curve[i]))) - lo) / (hi - lo)]);
        K.poly(P, { open: true, fill: 'none', stroke: p[6], 'stroke-width': 3 });
        K.text(x0 - 8, y0 + 6, MK.f(hi, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, y0 + h + 6, '0', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
        K.text(x0 + 8, y0 + 18, p[2], { 'font-size': 18, fill: p[6] });
        K.line(X(u.F), y0, X(u.F), y0 + h, { stroke: C.orange, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      });
      var yFS = 40 + 150 - 150 * 1 / 2; K.line(x0, yFS, x0 + w, yFS, { stroke: C.red, 'stroke-dasharray': '7 5' }); K.text(x0 + w - 4, yFS - 6, 'FS = 1', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      K.line(x0, 270 + 150 - 150 * 200 / 400, x0 + w, 270 + 150 - 150 * 200 / 400, { stroke: C.red, 'stroke-dasharray': '7 5' }); K.text(x0 + w - 4, 270 + 150 - 75 - 6, '200 mm', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      for (i = 0; i <= 4; i++) K.text(X(1 + i * 0.5), 270 + 150 + 26, MK.f(1 + i * 0.5, 1), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.text(x0 + w, 270 + 150 + 50, 'F (hệ số giảm bền)', { 'text-anchor': 'end', 'font-size': 18, fill: C.orange });
      out('md', MK.f(m.Md, 0) + ' kNm/m'); out('mr', MK.f(m.Mr, 0) + ' kNm/m'); out('fs', MK.f(m.fs, 2)); out('w', wv > 1000 ? '> 1000 mm' : MK.f(wv, 1) + ' mm');
      out('fc', Fc ? MK.f(Fc, 2) : '> 3'); out('f2', F2 ? MK.f(F2, 2) : '> 3'); out('used', 'F = ' + MK.f(u.F, 2) + ', H = ' + MK.f(u.H, 1) + ', chống −' + MK.f(u.zs, 1) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, used: u, Fc: Fc, F2: F2 }; };
  });
})();
