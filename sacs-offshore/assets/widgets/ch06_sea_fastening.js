/* ch06 bài 4: thiết kế sea-fastening sơ bộ cho hàng trên boong (mặt cắt ngang).
   F_h = W·g·(a_h/g) song song boong; F_v = W·g·(a_v,min/g) vuông góc boong (trường hợp bất lợi cho lật và trượt).
   Lực ngang các thanh giằng phải nhận: H = F_h − μ_f·F_v (μ_f: ma sát được kể, thường lấy 0); n thanh giằng xiên góc α với boong chia đều:
   N = H/(n cosα), nén; kiểm tra ống theo API RP 2A-WSD bằng GeoWidget.Off.api.uc (K = 1, không mômen).
   Lật quanh đường gối phía thấp: M_lật = F_h·h, M_giữ = F_v·b/2; phản lực hai đường gối R = F_v/2 ± F_h·h/b (âm: cần giằng chống nhổ).
   Bỏ qua thành phần đứng của lực thanh giằng khi xét lật (thiên về an toàn khi giằng đẩy hàng lên). Số liệu minh họa. */
(function () {
  'use strict';
  GeoWidget.register('ch06_sea_fastening', function (ui, el) {
    var O = GeoWidget.Off, L6 = GeoWidget.ch06, fmt = GeoWidget.fmt, g = 9.81;
    var TUBES = [[168.3, 7.1], [219.1, 8.2], [219.1, 12.7], [273.1, 9.3], [273.1, 12.7], [323.9, 12.7], [355.6, 12.7], [406.4, 16]];
    var D = { W: 500, ah: 0.511, av: 0.839, h: 8, b: 12, mu: 0, n: 4, al: 45, tube: 3, Lb: 3.5, inc: '1' }, st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('W', 'Khối lượng hàng W', 50, 3000, 10, 0, 't');
    sl('ah', 'Gia tốc song song boong a_h (theo g)', 0.05, 0.9, 0.001, 3, 'g');
    sl('av', 'Gia tốc vuông góc boong nhỏ nhất a_v (theo g)', 0.3, 1.2, 0.001, 3, 'g');
    sl('h', 'Trọng tâm cao hơn mặt boong h', 1, 30, 0.5, 1, 'm');
    sl('b', 'Khoảng cách hai đường gối b', 3, 30, 0.5, 1, 'm');
    sl('mu', 'Ma sát được kể μ_f (minh họa, thường 0)', 0, 0.2, 0.01, 2, '');
    sl('n', 'Số thanh giằng chịu nén n', 1, 12, 1, 0, '');
    sl('al', 'Góc thanh giằng với boong α', 20, 70, 1, 0, '°');
    var sT = ui.select({ label: 'Ống thanh giằng D × t (mm), S355', value: String(st.tube), options: TUBES.map(function (q, i) { return [String(i), fmt(q[0], 1) + ' × ' + fmt(q[1], 1)]; }), onChange: function (v) { st.tube = +v; redraw(); } });
    sl('Lb', 'Chiều dài thanh giằng L (K = 1)', 1, 8, 0.1, 1, 'm');
    var sI = ui.select({ label: 'Ứng suất cho phép', value: st.inc, options: [['1', 'không tăng (1,0)'], ['1.333', 'tăng 1/3 (tổ hợp môi trường cực hạn)']], onChange: function (v) { st.inc = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 1–2', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sT.value = String(st.tube); sI.value = st.inc; redraw(); }, 'btn secondary');
    var out = ui.readout([['F', 'F_h ; F_v (nhỏ nhất)'], ['H', 'Lực ngang các thanh giằng nhận H = F_h − μ_f F_v'], ['N', 'Lực nén mỗi thanh N = H/(n cosα)'],
      ['uc', 'Ống: KL/r ; f_a ; F_a ; UC'], ['ot', 'Lật: M_lật = F_h h ; M_giữ = F_v b/2 ; tỉ số'], ['R', 'Phản lực đường gối thấp ; cao'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-20, 22, 20, -6], axis: false, grid: false, ratio: 0.62, maxH: 440,
      hint: 'Mặt cắt ngang, trục theo mặt boong · Cam: hàng · Đỏ: thanh giằng chịu nén (phía thấp) · Xám: thanh giằng phía kia · Mũi tên dưới chân: phản lực gối', aria: 'Sea-fastening: thanh giằng và kiểm tra lật' });
    var cur = null;
    function calc() {
      var Wg = st.W * g, Fh = Wg * st.ah, Fv = Wg * st.av, H = Math.max(0, Fh - st.mu * Fv), a = st.al * Math.PI / 180;
      var N = H / (st.n * Math.cos(a)), tb = TUBES[st.tube], u = O.api.uc({ D: tb[0], t: tb[1], Fy: O.STEELS.S355, L: st.Lb, K: 1, N: N, My: 0, inc: +st.inc });
      var Mot = Fh * st.h, Mr = Fv * st.b / 2, Rlo = Fv / 2 + Mot / st.b, Rhi = Fv / 2 - Mot / st.b;
      return { Wg: Wg, Fh: Fh, Fv: Fv, H: H, N: N, u: u, tb: tb, Mot: Mot, Mr: Mr, ro: Mot / Mr, Rlo: Rlo, Rhi: Rhi, uplift: Math.max(0, -Rhi) };
    }
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), hb = st.b / 2 + 1, H2 = Math.min(2 * st.h, 20), a = st.al * Math.PI / 180;
      var Lx = Math.min(st.Lb, 6) * Math.cos(a), Ly = Math.min(st.Lb, 6) * Math.sin(a);
      M.poly([[-20, 0], [20, 0], [20, -2.5], [-20, -2.5]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.text([-17, -1.3], 'boong sà lan', { color: C.blue, size: 12, ax: 'left' });
      M.poly([[-hb, 0.6], [hb, 0.6], [hb, H2], [-hb, H2]], { fill: C.fillOrange, color: C.orange, width: 2 });
      [-1, 1].forEach(function (sd) { M.poly([[sd * st.b / 2 - 0.6, 0], [sd * st.b / 2 + 0.6, 0], [sd * st.b / 2 + 0.6, 0.6], [sd * st.b / 2 - 0.6, 0.6]], { fill: C.bg, color: C.text, width: 1 }); });
      var yc = Math.min(Ly, H2 - 0.5);
      M.line([hb + Lx, 0], [hb, yc], { color: C.red, width: 4 });
      M.line([-hb - Lx, 0], [-hb, yc], { color: C.muted, width: 3, dash: 3 });
      M.text([hb + Lx / 2 + 1.6, yc / 2 + 0.6], 'n = ' + st.n + ', N = ' + fmt(r.N, 0) + ' kN', { color: C.red, size: 12, ax: 'left' });
      var G = [0, Math.min(st.h, H2 - 0.8)], s = 8 / r.Wg;
      M.dot(G, { color: C.orange, size: 4 });
      M.force(G, [G[0] + r.Fh * s, G[1]], 'F_h', { color: C.orange, labelAt: [G[0] + r.Fh * s + 1.3, G[1] + 0.6] });
      M.force(G, [G[0], G[1] - r.Fv * s], 'F_v', { color: C.green, labelAt: [G[0] - 1.4, G[1] - r.Fv * s + 0.6] });
      [[st.b / 2, r.Rlo], [-st.b / 2, r.Rhi]].forEach(function (q) {
        var up = q[1] >= 0, len = 0.8 + 3 * Math.abs(q[1]) / Math.max(Math.abs(r.Rlo), 1);
        M.force(up ? [q[0], -2.6 - len] : [q[0], -2.6], up ? [q[0], -2.6] : [q[0], -2.6 - len], '', { color: up ? C.green : C.red, width: 2.5 });
        M.text([q[0] + (q[0] > 0 ? 1 : -1), -3.4 - len / 2], fmt(q[1], 0) + ' kN', { color: up ? C.green : C.red, size: 12, ax: q[0] > 0 ? 'left' : 'right' });
      });
      M.text([0, H2 + 1.2], 'phía thấp (sà lan nghiêng) →', { color: C.muted, size: 12 });
    }
    function redraw() {
      cur = calc(); var r = cur, u = r.u;
      out('F', fmt(r.Fh, 1) + ' ; ' + fmt(r.Fv, 1) + ' kN');
      out('H', fmt(r.H, 1) + ' kN' + (st.mu > 0 ? ' (đã trừ ma sát ' + fmt(st.mu * r.Fv, 1) + ' kN)' : ''));
      out('N', fmt(r.N, 1) + ' kN (nén)');
      out('uc', fmt(u.KLr, 1) + ' ; ' + fmt(u.fa, 1) + ' MPa ; ' + fmt(u.Fa, 1) + ' MPa ; UC = ' + fmt(u.uc, 3) + ' ' + L6.verdict(u.uc));
      out('ot', fmt(r.Mot, 0) + ' ; ' + fmt(r.Mr, 0) + ' kN·m ; ' + fmt(r.ro, 3));
      out('R', fmt(r.Rlo, 1) + ' ; ' + fmt(r.Rhi, 1) + ' kN');
      out('k', (u.uc <= 1 ? 'giằng đạt' : 'giằng không đạt: tăng tiết diện, số thanh hoặc góc') + ' · ' + (r.uplift > 0 ? '✗ gối phía cao bị nhổ ' + fmt(r.uplift, 1) + ' kN: cần giằng chống nhổ (tie-down)' : '✓ không nhổ gối, hệ số an toàn lật ' + fmt(1 / r.ro, 2)));
      if (B) L6.view(ui, B, [-20, 22, 20, -8], 0.62, 440, draw);
    }
    redraw();
    el.__debug = function () { var r = cur; return { Fh: r.Fh, Fv: r.Fv, N: r.N, uc: r.u.uc, KLr: r.u.KLr, fa: r.u.fa, Fa: r.u.Fa, Mot: r.Mot, Mr: r.Mr, Rlo: r.Rlo, Rhi: r.Rhi }; };
  });
})();
