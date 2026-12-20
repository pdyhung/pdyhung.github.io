(function () {
  'use strict';
  /* Mặt bằng nhà có sàn cứng tuyệt đối: ba hệ chịu lực theo phương y (trục A, B, C ở x = 0, 12, 24 m) và hai hệ theo phương x
     (trục 1, 2 ở y = 0, 18 m). Lực ngang V theo phương y đặt tại tâm khối lượng. Tính tâm cứng, độ lệch tâm, mômen xoắn,
     lực phân về từng hệ (phần tịnh tiến + phần xoắn), góc xoay sàn và tỷ số chuyển vị lớn nhất / trung bình ở hai mép.
     cfg: {"KA":120,"KB":40,"KC":40,"Kx":60,"V":600,"xm":12} (độ cứng kN/mm, lực kN, x_m m) */
  GeoWidget.register('ch03_tam_cung', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { KA: cfg.KA || 120, KB: cfg.KB || 40, KC: cfg.KC || 40, Kx: cfg.Kx || 60, V: cfg.V || 600, xm: cfg.xm != null ? cfg.xm : 12 };
    var st = JSON.parse(JSON.stringify(D0)), LX = 24, LY = 18, XS = [0, 12, 24], YS = [0, 18];
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('KA', 'Độ cứng hệ trục A (x = 0)', 10, 200, 5, 'kN/mm');
    S('KB', 'Độ cứng hệ trục B (x = 12 m)', 10, 200, 5, 'kN/mm');
    S('KC', 'Độ cứng hệ trục C (x = 24 m)', 10, 200, 5, 'kN/mm');
    S('Kx', 'Độ cứng mỗi hệ trục 1, 2 (phương x)', 10, 200, 5, 'kN/mm');
    S('V', 'Lực ngang V (phương y)', 100, 1200, 50, 'kN');
    S('xm', 'Vị trí tâm khối lượng x_M', 0, 24, 0.5, 'm', 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['xr', 'Tâm cứng x_R'], ['e', 'Độ lệch tâm e = x_M − x_R'], ['mt', 'Mômen xoắn M_t = V·e'], ['fy', 'Lực về trục A / B / C'], ['fx', 'Lực về trục 1 / 2 (phương x)'], ['rot', 'Chuyển vị mép A / mép C'], ['ratio', 'Tỷ số δ_max / δ_tb']]);
    var R = {};
    function compute() {
      var Ky = [st.KA, st.KB, st.KC], Kx = [st.Kx, st.Kx], sKy = Ky[0] + Ky[1] + Ky[2], sKx = Kx[0] + Kx[1];
      var xr = (Ky[0] * XS[0] + Ky[1] * XS[1] + Ky[2] * XS[2]) / sKy, yr = (Kx[0] * YS[0] + Kx[1] * YS[1]) / sKx;
      var e = st.xm - xr, Mt = st.V * e, J = 0;
      Ky.forEach(function (k, i) { J += k * Math.pow(XS[i] - xr, 2); });
      Kx.forEach(function (k, i) { J += k * Math.pow(YS[i] - yr, 2); });
      var v0 = st.V / sKy, th = Mt / J;                     // mm, mm/m (quay ngược chiều kim đồng hồ dương)
      var Fy = Ky.map(function (k, i) { return k * (v0 + th * (XS[i] - xr)); }), Fx = Kx.map(function (k, i) { return -k * th * (YS[i] - yr); });
      var uA = v0 + th * (0 - xr), uC = v0 + th * (LX - xr);
      R = { Ky: Ky, Kx: Kx, xr: xr, yr: yr, e: e, Mt: Mt, J: J, v0: v0, th: th, Fy: Fy, Fx: Fx, uA: uA, uC: uC, ratio: Math.max(Math.abs(uA), Math.abs(uC)) / Math.abs((uA + uC) / 2) };
    }
    var f1 = function (x) { return GeoWidget.fmt(x, 1); }, f2 = function (x) { return GeoWidget.fmt(x, 2); };
    function readouts() {
      out('xr', f2(R.xr) + ' m');
      out('e', f2(R.e) + ' m');
      out('mt', f1(R.Mt) + ' kN·m');
      out('fy', R.Fy.map(f1).join(' / ') + ' kN (không xoắn: ' + R.Ky.map(function (k) { return f1(st.V * k / (R.Ky[0] + R.Ky[1] + R.Ky[2])); }).join(' / ') + ')');
      out('fx', R.Fx.map(f1).join(' / ') + ' kN');
      out('rot', f2(R.uA) + ' / ' + f2(R.uC) + ' mm (sàn xoay ' + GeoWidget.fmt(R.th, 4) + ' mm/m)');
      out('ratio', GeoWidget.fmt(R.ratio, 2) + (R.ratio > 1.2 ? '  → xoắn đáng kể' : '  → xoắn nhỏ'));
    }
    var B = GeoWidget.board2d(ui, { bbox: [-7, 24, 34, -7], axis: false, grid: false, ratio: 0.78, maxH: 520,
      hint: 'Mặt bằng 24 m × 18 m, sàn cứng tuyệt đối. Vạch dày: các hệ chịu lực (độ dày theo độ cứng). ⊕: tâm khối lượng, ■: tâm cứng. Nét đứt: sàn sau khi dịch và xoay (phóng đại).', aria: 'Mặt bằng nhà với tâm cứng, tâm khối lượng và lực phân về các hệ chịu lực' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C);
      M.poly([[0, 0], [LX, 0], [LX, LY], [0, LY]], { fill: C.fillBlue, opacity: 0.5, color: C.muted, width: 1 });
      for (var x = 6; x < LX; x += 6) M.line([x, 0], [x, LY], { color: C.border, width: 1 });
      for (var y = 6; y < LY; y += 6) M.line([0, y], [LX, y], { color: C.border, width: 1 });
      var Kmax = Math.max.apply(null, R.Ky.concat(R.Kx)), Fm = Math.max.apply(null, R.Fy.concat(R.Fx).map(Math.abs)) || 1;
      ['A', 'B', 'C'].forEach(function (n, i) {
        M.line([XS[i], 0], [XS[i], LY], { color: C.purple, width: 2 + 7 * R.Ky[i] / Kmax });
        M.text([XS[i], LY + 1.6], n, { size: 14 });
        var len = 4.5 * R.Fy[i] / Fm, yb = -1.0;
        if (Math.abs(len) > 0.05) M.force([XS[i], len > 0 ? yb - len : yb], [XS[i], len > 0 ? yb : yb + len], '', { color: C.green, width: 2.5 });
        M.text([XS[i] + (i === 2 ? -0.5 : 0.5), yb - 2.6], f1(Math.abs(R.Fy[i])) + ' kN', { color: C.green, size: 12, ax: i === 2 ? 'right' : 'left' });
      });
      ['1', '2'].forEach(function (n, i) {
        M.line([0, YS[i]], [LX, YS[i]], { color: C.purple, width: 2 + 7 * R.Kx[i] / Kmax });
        M.text([-1.6, YS[i]], n, { size: 14 });
        var len = 4 * R.Fx[i] / Fm;
        if (Math.abs(len) > 0.05) M.force([LX + 1 + (len < 0 ? -len : 0), YS[i]], [LX + 1 + (len > 0 ? len : 0), YS[i]], '', { color: C.green, width: 2.5 });
        M.text([LX + 1.2, YS[i] + 1.2], f1(Math.abs(R.Fx[i])) + ' kN', { color: C.green, size: 12, ax: 'left' });
      });
      // sàn sau biến dạng (phóng đại)
      var sc = 2.2 / Math.max(Math.abs(R.uA), Math.abs(R.uC), 1e-9);
      var dp = function (p) { var dx = -R.th * (p[1] - R.yr), dy = R.v0 + R.th * (p[0] - R.xr); return [p[0] + dx * sc, p[1] + dy * sc]; };
      var cs = [[0, 0], [LX, 0], [LX, LY], [0, LY], [0, 0]].map(dp);
      for (var i = 0; i < 4; i++) M.line(cs[i], cs[i + 1], { color: C.blue, width: 2, dash: 2 });
      // tâm cứng, tâm khối lượng, lực V, mômen xoắn
      M.poly([[R.xr - 0.5, R.yr - 0.5], [R.xr + 0.5, R.yr - 0.5], [R.xr + 0.5, R.yr + 0.5], [R.xr - 0.5, R.yr + 0.5]], { fill: C.purple, color: C.purple });
      M.text([R.xr, R.yr - 1.6], 'R', { color: C.purple, size: 14 });
      board.create('circle', [[st.xm, R.yr], 0.65], { fixed: true, highlight: false, strokeColor: C.orange, strokeWidth: 2, fillColor: C.bg });
      M.line([st.xm - 0.65, R.yr], [st.xm + 0.65, R.yr], { color: C.orange, width: 1.5 }); M.line([st.xm, R.yr - 0.65], [st.xm, R.yr + 0.65], { color: C.orange, width: 1.5 });
      M.force([st.xm, R.yr + 1], [st.xm, R.yr + 6], 'V', { color: C.red, width: 3, labelAt: [st.xm + 1.1, R.yr + 5] });
      M.text([st.xm, R.yr - 1.6], 'M', { color: C.orange, size: 14 });
      if (Math.abs(R.e) > 0.05) {
        M.dim([R.xr, R.yr], [st.xm, R.yr], 'e', [0, -4], { size: 12 });
        var a0 = R.e > 0 ? -40 : 40, a1 = R.e > 0 ? 200 : -200, rr = 3.2, pts = [];
        for (var k = 0; k <= 30; k++) { var t = (a0 + (a1 - a0) * k / 30) * Math.PI / 180; pts.push([R.xr + rr * Math.cos(t), R.yr + rr * Math.sin(t)]); }
        board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.red, strokeWidth: 2, fixed: true, highlight: false, lastArrow: { type: 2, size: 4 } });
        M.text([R.xr - rr - 0.6, R.yr + rr], 'M_t', { color: C.red, size: 13, ax: 'right' });
      }
    }
    function redraw() { compute(); readouts(); if (B) B.build(draw); }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
