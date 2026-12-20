/* ch10_ung_suat.js — Bài 5: ứng suất tại mặt cắt x, lực trượt và khoảng cách chốt neo */
(function () {
  'use strict';
  GeoWidget.register('ch10_ung_suat', function (ui, el) {
    var st = { L: 32.4, x: 8.1, S: 2.8, ts: 0.2, DC: 17.88, DW: 5.83, g: 0.656, IM: 1.25, fc: 30, Ec: 29440, d: 22, rows: 3, Fu: 420, fy: 345 };
    var g = ui.group('Mặt cắt kiểm tra'), g2 = ui.group('Chốt neo (stud)');
    [['L', 'Nhịp L (m)', 8, 80, 0.1], ['x', 'Vị trí x từ gối (m)', 0, 80, 0.1], ['ts', 'Dày bản ts (m)', 0.1, 0.4, 0.01], ['DC', 'DC lên dầm thép (kN/m)', 0, 200, 0.01], ['DW', 'DW lên liên hợp (kN/m)', 0, 100, 0.01], ['g', 'Hệ số phân bố ngang g', 0.1, 2, 0.001]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    [['d', 'Đường kính chốt (mm)', 13, 30, 1], ['rows', 'Số chốt mỗi hàng ngang', 1, 6, 1], ['Fu', 'Fu của chốt (MPa)', 300, 600, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g2);
    });
    var out = ui.readout([['M1', 'M do DC (kN·m)'], ['M2', 'M do DW (kN·m)'], ['M3', 'M do hoạt tải (kN·m)'], ['V', 'V sau liên hợp (kN)'], ['sb', 'σ đáy dầm thép'], ['st', 'σ cánh trên thép'], ['sc', 'σ mặt trên bản'], ['u', 'σ đáy / fy'], ['q', 'Lực trượt q = V·Q/I'], ['Qr', 'Sức kháng 1 chốt Qr'], ['p', 'Bước chốt tối đa']]);
    function F(x, d) { return MK.f(x, d).replace(/ /g, '\xa0'); }
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      st.x = Math.min(Math.max(st.x, 0), st.L);
      var n = 200000 / st.Ec, p = Object.assign({}, CH10.P0, { ts: st.ts }); p.bc = CH10.beff(st.L, st.S, p.ts, p.b1, p.tw);
      var s0 = CH10.sec(p, 0), s3 = CH10.sec(p, 3 * n), s1 = CH10.sec(p, n), x = st.x, H = s0.H, yt = s1.yslab;
      var M1 = st.DC * x * (st.L - x) / 2, M2 = st.DW * x * (st.L - x) / 2, lv = CH10.veh(st.L, x, 'truck'), ll = CH10.lane(st.L, x);
      var M3 = st.g * (st.IM * lv.M + ll.M), V2 = st.DW * Math.abs(st.L / 2 - x), V3 = st.g * (st.IM * lv.V + ll.V);
      function T(y) { return (CH10.sig(M1, s0, y) + CH10.sig(M2, s3, y) + CH10.sig(M3, s1, y)) / 1000; }
      function Cc(y) { return (CH10.sig(M2, s3, y) / (3 * n) + CH10.sig(M3, s1, y) / n) / 1000; }
      var sb = T(0), sT = T(H), sc = Cc(yt), sH = Cc(H);
      var Q3 = (p.bc * p.ts / (3 * n)) * (s3.yc - s3.yb), Q1 = (p.bc * p.ts / n) * (s1.yc - s1.yb), q = V2 * Q3 / s3.I + V3 * Q1 / s1.I;
      var Asc = Math.PI * st.d * st.d / 4, Qn = Math.min(0.5 * Asc * Math.sqrt(st.fc * st.Ec), Asc * st.Fu) / 1000, Qr = 0.85 * Qn, pit = q > 0 ? st.rows * Qr / q : Infinity;
      st.res = { M: [M1, M2, M3], V: V2 + V3, sb: sb, st: sT, sc: sc, q: q, Qr: Qr, p: pit };
      out('M1', F(M1, 0)); out('M2', F(M2, 0)); out('M3', F(M3, 0)); out('V', F(V2 + V3, 0) + ' kN');
      out('sb', F(sb, 1) + ' MPa'); out('st', F(sT, 1) + ' MPa'); out('sc', F(sc, 1) + ' MPa'); out('u', F(sb / st.fy * 100, 0) + ' %');
      out('q', F(q, 0) + ' kN/m'); out('Qr', F(Qr, 1) + ' kN'); out('p', isFinite(pit) ? F(pit * 1000, 0) + ' mm' : '—');
      var base = 300, sy = 250 / yt, cx = 160, mx = Math.max(Math.abs(sb), Math.abs(sT), Math.abs(sc), 1), kx = 110 / mx;
      function Y(y) { return base - y * sy; }
      var bw = 70;
      K.poly([[cx - 125 - bw / 2 * 0, Y(H)], [cx + 125, Y(H)], [cx + 125, Y(yt)], [cx - 125, Y(yt)]], { fill: C.concrete, stroke: C.muted, opacity: 0.5 });
      K.poly([[cx - 40, Y(0)], [cx + 40, Y(0)], [cx + 40, Y(H)], [cx - 40, Y(H)]], { fill: C.steel, stroke: C.text, opacity: 0.5 });
      var ox = 400;
      K.poly([[ox, Y(0)], [ox + sb * kx, Y(0)], [ox + sT * kx, Y(H)], [ox, Y(H)]], { fill: sb > 0 ? C.fillRed : C.fillBlue, stroke: sb > 0 ? C.red : C.blue, 'stroke-width': 2 });
      K.poly([[ox, Y(H)], [ox + sH * kx, Y(H)], [ox + sc * kx, Y(yt)], [ox, Y(yt)]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 2 });
      K.line(ox, Y(0), ox, Y(yt), { stroke: C.muted });
      K.text(ox + (sb > 0 ? 6 : -6), Y(0) + 22, F(sb, 0), { 'font-size': 20, fill: sb > 0 ? C.red : C.blue, 'text-anchor': sb > 0 ? 'start' : 'end' });
      K.text(ox + (sT >= 0 ? 6 : -6), Y(H) + 20, F(sT, 0), { 'font-size': 18, fill: C.muted, 'text-anchor': sT >= 0 ? 'start' : 'end' });
      K.text(ox + (sc < 0 ? -6 : 6), Y(yt) + 6, F(sc, 1), { 'font-size': 20, fill: C.orange, 'text-anchor': sc < 0 ? 'end' : 'start' });
      K.text(cx, 22, 'x = ' + F(x, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 20 });
      K.text(ox, 22, 'ứng suất tổng (MPa)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.text(cx, Y(yt) + 22, 'bản BT', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
