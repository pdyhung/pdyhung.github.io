/* ch02_bung_nen.js — Bùng nền do nước có áp: so trọng lượng đất W với áp lực nước U ở đỉnh tầng chứa nước. Địa tầng DA2 */
(function () {
  'use strict';
  GeoWidget.register('ch02_bung_nen', function (ui, el) {
    var L = [{ h: 5, gu: 18, gs: 19 }, { h: 5, gu: 18.5, gs: 19.5 }, { h: 4, gu: 17.5, gs: 18.8 }, { h: 10, gu: 19, gs: 19.8 }, { h: 20, gu: 19.5, gs: 20.5 }];
    var st = { H: 8.5, D: 24, hw: 3, fs: 1.2 };
    var g = ui.group('Hố đào và tầng chứa nước có áp');
    [['H', 'Độ sâu đáy hố H (m)', 1, 30, 0.5], ['D', 'Độ sâu đỉnh tầng chứa nước D (m)', 2, 40, 0.5], ['hw', 'Mực nước áp lực, độ sâu (m; âm = trên mặt đất)', -10, 40, 0.5], ['fs', 'Hệ số an toàn yêu cầu', 1, 2, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['W', 'Trọng lượng đất W trên đỉnh tầng nước'], ['U', 'Áp lực nước U tại đỉnh tầng'], ['f', 'FS = W / U'], ['hmax', 'Mực áp lực cao nhất cho FS yêu cầu'], ['hr', 'Cần hạ cột áp thêm'], ['kl', 'Kết luận']]);
    var K = MK.svg(ui, 600, 400, draw);
    function calc() {
      var D = Math.max(st.D, st.H + 0.5), W = PK.stress(L, st.H, D, 0).sv - PK.stress(L, st.H, st.H, 0).sv, U = Math.max(0, (D - st.hw) * PK.GW), hmax = D - W / st.fs / PK.GW;
      return { D: D, W: W, U: U, f: U > 0 ? W / U : Infinity, hmax: hmax, hr: Math.max(0, st.hw - hmax) };
    }
    function draw() {
      var C = K.C(); K.clear(); var r = calc(), zm = Math.max(30, r.D + 5), s = 330 / zm, y0 = 40, x0 = 40, w = 150, i;
      PK.layers(K, { x: x0, w: w, y0: y0, s: s, layers: L, zmax: zm });
      K.el('rect', { x: x0, y: y0, width: w, height: st.H * s, fill: C.bg, stroke: C.text, 'stroke-width': 2 });
      PK.water(K, x0 - 20, x0 + w + 30, y0 + st.hw * s);
      K.text(x0 + w + 34, y0 + st.hw * s + 6, 'mực áp lực', { fill: C.blue, 'font-size': 18 });
      K.line(x0, y0 + r.D * s, x0 + w, y0 + r.D * s, { stroke: C.teal, 'stroke-width': 4 });
      K.text(x0 + w + 8, y0 + r.D * s + 22, 'tầng chứa nước', { fill: C.teal, 'font-size': 18 });
      var xb = 330, lw = 200, wmax = Math.max(r.W, r.U, 1);
      K.line(xb, y0, xb, y0 + 300); 
      var bw = Math.max(2, lw * r.W / wmax), bu = Math.max(2, lw * r.U / wmax);
      K.el('rect', { x: xb + 10, y: y0 + 40, width: bw, height: 50, fill: C.fillGreen, stroke: C.green, 'stroke-width': 2 });
      K.text(xb + 14, y0 + 72, 'W = ' + MK.f(r.W, 1), { 'font-size': 20, fill: C.green });
      K.el('rect', { x: xb + 10, y: y0 + 130, width: bu, height: 50, fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
      K.text(xb + 14, y0 + 162, 'U = ' + MK.f(r.U, 1), { 'font-size': 20, fill: C.blue });
      K.text(xb + 10, y0 + 230, 'FS = ' + (isFinite(r.f) ? MK.f(r.f, 2) : '∞'), { 'font-size': 26, fill: r.f >= st.fs ? C.green : C.red });
      K.text(xb + 10, y0 + 270, 'kN/m² trên 1 m² đáy hố', { 'font-size': 18, fill: C.muted });
      out('W', MK.f(r.W, 1) + ' kN/m²'); out('U', MK.f(r.U, 1) + ' kN/m²'); out('f', isFinite(r.f) ? MK.f(r.f, 2) : '∞'); out('hmax', MK.f(r.hmax, 2) + ' m'); out('hr', MK.f(r.hr, 2) + ' m');
      out('kl', st.D <= st.H + 0.5 ? 'Đang dùng D = ' + MK.f(r.D, 1) + ' m (tầng nước phải sâu hơn đáy hố)' : (r.f >= st.fs ? 'Đạt' : (r.f >= 1 ? 'Chưa đạt dự trữ yêu cầu' : 'Đất bị đẩy bùng lên')));
    }
    draw(); el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
