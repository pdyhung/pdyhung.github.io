/* ch09_phreatic.js — Mực nước chung và mực nước riêng của lớp: áp lực nước lỗ rỗng u và ứng suất hữu hiệu (cột đất ba lớp đầu của đồ án 1) */
(function () {
  'use strict';
  GeoWidget.register('ch09_phreatic', function (ui, el) {
    var LY = [{ h: 1.5, gu: 17, gs: 19, n: 'Đất san lấp' }, { h: 4.5, gu: 16, gs: 16.5, n: 'Sét dẻo mềm' }, { h: 8, gu: 18.5, gs: 19.5, n: 'Cát mịn' }], TOP = [0, 1.5, 6], BOT = [1.5, 6, 14], H = 14;
    var st = { g: 3, own: false, o: 1, mid: 'chung', z: 10 }, W = PK.GW;
    var gp = ui.group('Mực nước');
    ui.number({ label: 'Mực nước chung, độ sâu (m)', value: st.g, min: 0, max: 14, step: 0.5, onChange: function (v) { st.g = v; draw(); } }, gp);
    ui.checkbox('Lớp 3 (cát mịn) có mực nước riêng', st.own, function (c) { st.own = c; draw(); }, gp);
    ui.number({ label: 'Mực nước riêng của lớp 3, độ sâu (m)', value: st.o, min: 0, max: 14, step: 0.5, onChange: function (v) { st.o = v; draw(); } }, gp);
    ui.select({ label: 'Lớp 2 (sét) lấy áp lực nước theo', value: st.mid, options: [['chung', 'Mực nước chung'], ['noisuy', 'Nội suy từ hai lớp kề']], onChange: function (v) { st.mid = v; draw(); } });
    var gz = ui.group('Điểm xem');
    ui.number({ label: 'Độ sâu xem z (m)', value: st.z, min: 0, max: 14, step: 0.5, onChange: function (v) { st.z = v; draw(); } }, gz);
    var out = ui.readout([['z', 'Tại độ sâu'], ['sv', 'Ứng suất tổng σv'], ['u', 'Áp lực nước u'], ['se', 'Hữu hiệu σ′v'], ['uh', 'u nếu chỉ có mực nước chung'], ['d', 'Chênh của σ′v so với chỉ-mực-chung']]);
    function lvl(i) { return i === 2 && st.own ? st.o : st.g; }
    function uPlain(z, g) { return Math.max(0, z - g) * W; }
    function uAt(z) {
      var i = z < TOP[1] ? 0 : (z < TOP[2] ? 1 : 2);
      if (i === 1 && st.mid === 'noisuy') { var a = uPlain(TOP[1], lvl(0)), b = uPlain(TOP[2], lvl(2)); return a + (b - a) * (z - TOP[1]) / (BOT[1] - TOP[1]); }
      return uPlain(z, lvl(i));
    }
    function wet0(i) {
      if (i === 1 && st.mid === 'noisuy') { var a = uPlain(TOP[1], lvl(0)), b = uPlain(TOP[2], lvl(2)); return (a > 0 || b > 0) ? TOP[1] : BOT[1]; }
      return Math.min(BOT[i], Math.max(TOP[i], lvl(i)));
    }
    function sv(z, plain) {
      var s = 0, i;
      for (i = 0; i < 3; i++) {
        var t = TOP[i], b = Math.min(z, BOT[i]); if (b <= t) break;
        var w = plain ? Math.min(BOT[i], Math.max(TOP[i], st.g)) : wet0(i), dry = Math.max(0, Math.min(b, w) - t);
        s += dry * LY[i].gu + (b - t - dry) * LY[i].gs;
      }
      return s;
    }
    var K = MK.svg(ui, 600, 430, draw);
    function draw() {
      var C = K.C(); K.clear(); var y0 = 40, s = 340 / H, xc = 60, wc = 110, x0 = 240, w = 330, z = Math.min(st.z, H), i, svMax = sv(H, true) * 1.0 + 1;
      PK.layers(K, { x: xc, w: wc, y0: y0, s: s, layers: LY, zmax: H });
      LY.forEach(function (l, k) { K.text(xc + wc / 2, y0 + (k === 2 ? 11.8 : (TOP[k] + BOT[k]) / 2) * s + 6, k === 0 ? '1' : l.n, { 'text-anchor': 'middle', 'font-size': k === 0 ? 16 : 18 }); });
      [0, 5, 10, 14].forEach(function (d) { K.text(xc - 8, y0 + d * s + 6, MK.f(d, 0), { 'text-anchor': 'end', 'font-size': 16, fill: C.muted }); });
      K.text(xc - 8, y0 - 14, 'z (m)', { 'text-anchor': 'end', 'font-size': 16, fill: C.muted });
      var yg = y0 + st.g * s; K.line(xc - 4, yg, xc + wc + 6, yg, { stroke: C.blue, 'stroke-width': 3, 'stroke-dasharray': '8 5' });
      K.text(xc + wc + 10, yg + (st.own && Math.abs(st.o - st.g) < 1 ? -6 : 6), 'chung', { fill: C.blue, 'font-size': 16 });
      if (st.own) { var yo = y0 + st.o * s; K.line(xc - 4, yo, xc + wc + 6, yo, { stroke: C.teal, 'stroke-width': 3, 'stroke-dasharray': '3 4' }); K.text(xc + wc + 10, yo + (Math.abs(st.o - st.g) < 1 && st.o >= st.g ? 18 : 6), 'riêng', { fill: C.teal, 'font-size': 16 }); }
      K.line(x0, y0, x0 + w, y0); K.line(x0, y0, x0, y0 + H * s);
      K.text(x0 + w, y0 - 10, MK.f(svMax - 1, 0) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 16, fill: C.muted }); K.text(x0, y0 - 10, '0', { 'font-size': 16, fill: C.muted });
      var A = [[], []], B = [];
      for (i = 0; i <= 140; i++) {
        var zz = Math.min(H - 1e-6, Math.max(1e-6, H * i / 140)), u = uAt(zz), v = sv(zz), uh = uPlain(zz, st.g);
        A[0].push([x0 + w * u / svMax, y0 + zz * s]); A[1].push([x0 + w * (v - u) / svMax, y0 + zz * s]); B.push([x0 + w * uh / svMax, y0 + zz * s]);
      }
      K.poly(B, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0.7 });
      K.poly(A[0], { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.poly(A[1], { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.line(xc, y0 + z * s, x0 + w, y0 + z * s, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      [['u (đứt: chỉ mực nước chung)', C.blue, x0 - 20], ['σ′v hữu hiệu', C.green, x0 + 250]].forEach(function (t) { K.text(t[2], 420, t[0], { fill: t[1], 'font-size': 16 }); });
      var u1 = uAt(z), v1 = sv(z), v0 = sv(z, true), u0 = uPlain(z, st.g);
      out('z', MK.f(z, 1) + ' m' + (st.z > H ? ' (đáy cột)' : '')); out('sv', MK.f(v1, 1) + ' kN/m²'); out('u', MK.f(u1, 1) + ' kN/m²'); out('se', MK.f(v1 - u1, 1) + ' kN/m²');
      out('uh', MK.f(u0, 1) + ' kN/m²'); out('d', MK.f((v1 - u1) - (v0 - u0), 1) + ' kN/m²');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
