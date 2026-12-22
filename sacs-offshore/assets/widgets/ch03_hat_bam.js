/* ch03 bài 4: ảnh hưởng của hà bám (marine growth), dòng chảy và hệ số động học sóng tới lực trên một chân jacket đứng.
   Trường hợp so sánh: ống trơn (C_d = 0,65; C_m = 1,6), không hà bám, không dòng chảy, hệ số động học 1.
   Trường hợp xét: trong vùng hà bám D_e = D + 2t_mg, C_d = 1,05, C_m = 1,2; dòng chảy U_c((z+d)/d)^(1/7) cộng vào vận tốc sóng × hệ số động học.
   Tính bằng GeoWidget.ch03.legForce và scan (θ = 0…360°). */
(function () {
  'use strict';
  GeoWidget.register('ch03_hat_bam', function (ui, el) {
    var L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var D0 = { D: 1.2, mg: 50, mgz: 60, Uc: 0, kf: 1, H: 12, T: 12, d: 60 };
    var st = Object.assign({}, D0), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('D', 'Đường kính chân (thép) D', 0.4, 3, 0.05, 2, 'm');
    sl('mg', 'Bề dày hà bám t_mg (minh họa)', 0, 200, 5, 0, 'mm');
    sl('mgz', 'Hà bám từ mặt nước xuống tới độ sâu', 0, 200, 1, 0, 'm');
    sl('Uc', 'Dòng chảy ở mặt nước U_c', 0, 2, 0.05, 2, 'm/s');
    sl('kf', 'Hệ số động học sóng (minh họa)', 0.8, 1, 0.01, 2, '');
    sl('H', 'Chiều cao sóng H', 1, 25, 0.1, 1, 'm');
    sl('T', 'Chu kỳ T', 4, 20, 0.1, 1, 's');
    sl('d', 'Độ sâu nước d', 10, 200, 1, 0, 'm');
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 2 (hà bám 50 mm)', function () { st = Object.assign({}, D0); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'Ví dụ 3 (+ dòng chảy 1 m/s)', function () { st = Object.assign({}, D0, { Uc: 1 }); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['de', 'Vùng hà bám: D_e ; C_d ; C_m'], ['ref', 'Ống trơn, chỉ có sóng: F_max'], ['cas', 'Trường hợp xét: F_max ; tại θ'], ['rat', 'Tỉ số so với ống trơn'],
      ['m', 'Mômen quanh đáy: trơn → xét'], ['dr', 'Phần lực cản tại F_max'], ['uc', 'Dòng chảy ở đáy biển']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 1.55, 10.9, -1.5], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 450,
      hint: 'Trái: chân jacket, lớp hà bám (xanh lá, phóng đại) và profile dòng chảy · Phải: lực ngang trên chân theo pha θ (xám nét đứt: ống trơn chỉ có sóng; tím: trường hợp xét; cam: phần cản)', aria: 'So sánh lực sóng khi có và không có hà bám' });
    var cur = null;
    function calc() {
      var base = { D: st.D, H: st.H, T: st.T, d: st.d, Cd: 0.65, Cm: 1.6 };
      var cas = Object.assign({}, base, { mg: st.mg / 1000, mgz: Math.min(st.mgz, st.d), Uc: st.Uc, kf: st.kf });
      var R0 = L3.scan(function (th) { return L3.legForce(Object.assign({}, base, { th: th })); }, 360);
      var R1 = L3.scan(function (th) { return L3.legForce(Object.assign({}, cas, { th: th })); }, 360);
      return { R0: R0, R1: R1, De: st.D + 2 * st.mg / 1000, ub: L3.uCur(st.Uc, -st.d + 1e-9, st.d), dr: R1.FD[R1.iMax] / R1.Fmax };
    }
    function draw(board, C) {
      var r = cur, R0 = r.R0, R1 = r.R1, M = GeoWidget.mech(board, C), d = st.d;
      // panel trái
      var Yz = function (z) { return 1.1 + 2.2 * z / d; }, xl = -3.9, w0 = 0.32, wm = w0 + Math.min(1.0, 12 * st.mg / 1000 / Math.max(st.D, 0.4));
      M.poly([[-4.9, Yz(0)], [-1.4, Yz(0)], [-1.4, Yz(-d)], [-4.9, Yz(-d)]], { fill: C.fillBlue, color: C.border, width: 0.5 });
      var zb = -Math.min(st.mgz, d);
      if (st.mg > 0 && st.mgz > 0) M.poly([[xl - wm / 2, Yz(0)], [xl + wm / 2, Yz(0)], [xl + wm / 2, Yz(zb)], [xl - wm / 2, Yz(zb)]], { fill: C.fillGreen, color: C.green, width: 1 });
      if (st.mg > 0 && st.mgz > 0) M.text([xl + wm / 2 + 0.08, Yz(zb / 2)], 'hà bám ' + fmt(st.mg, 0) + ' mm', { size: 11, color: C.green, ax: 'left' });
      M.poly([[xl - w0 / 2, 1.4], [xl + w0 / 2, 1.4], [xl + w0 / 2, Yz(-d)], [xl - w0 / 2, Yz(-d)]], { fill: C.muted, color: C.text, width: 1, opacity: 0.8 });
      M.hatch([-4.9, Yz(-d)], [-1.4, Yz(-d)], [0, -1], 0.1, 10, { color: C.muted });
      M.text([-3.15, 1.35], 'MNT', { size: 11, color: C.muted });
      if (st.Uc > 0) {
        var us = 1.4 / 2;
        for (var j = 0; j <= 5; j++) { var z = -d * j / 5.2, u = L3.uCur(st.Uc, z, d); M.force([-3.4, Yz(z)], [-3.4 + u * us, Yz(z)], null, { color: C.orange, width: 2 }); }
        M.text([-2.5, Yz(-d) + 0.14], 'U_c ' + fmt(st.Uc, 2) + ' m/s', { size: 11, color: C.orange });
      }
      // đồ thị phải
      var Fs = 1.12 * Math.max(R0.Fmax, -R0.Fmin, R1.Fmax, -R1.Fmin, 1e-6), X = function (deg) { return deg / 36; }, Y = function (F) { return F / Fs; };
      var s1 = L3.niceStep(Fs, 3), yt = [];
      for (var v = -Math.floor(Fs / s1) * s1; v <= Fs; v += s1) yt.push([v, fmt(v, 0)]);
      L3.axes(board, C, { x0: 0, x1: 380, y0: -Fs, y1: Fs, ox: 0, oy: 0, X: X, Y: Y, xtAt: -Fs, xt: [[90, '90°'], [180, '180°'], [270, '270°'], [360, '360°']], yt: yt, gridy: true, xl: 'θ', yl: 'kN' });
      function line(R, arr, col, wd, dash) { L3.curve(board, R.th.map(function (t, i) { return [X(t * 180 / Math.PI), Y(arr[i])]; }), { color: col, width: wd, dash: dash }); }
      line(R0, R0.F, C.muted, 2.5, 3); line(R1, R1.FD, C.orange, 1.5, 2); line(R1, R1.F, C.purple, 3.5);
      var xm = X(R1.thMax * 180 / Math.PI);
      M.dot([xm, Y(R1.Fmax)], { size: 4, color: C.purple });
      M.text([xm + 0.15, Y(R1.Fmax) + 0.08], fmt(R1.Fmax, 1) + ' kN', { size: 12, color: C.purple, ax: 'left' });
      var xm0 = X(R0.thMax * 180 / Math.PI);
      M.dot([xm0, Y(R0.Fmax)], { size: 3, color: C.muted });
      M.text([xm0 + 0.15, Y(R0.Fmax) - 0.08], fmt(R0.Fmax, 1) + ' (trơn)', { size: 12, color: C.muted, ax: 'left' });
    }
    function redraw() {
      cur = calc();
      var r = cur;
      out('de', st.mg > 0 && st.mgz > 0 ? fmt(r.De, 3) + ' m ; 1,05 ; 1,2' : 'không có hà bám (ống trơn 0,65 ; 1,6)');
      out('ref', fmt(r.R0.Fmax, 2) + ' kN');
      out('cas', fmt(r.R1.Fmax, 2) + ' kN ; ' + fmt(r.R1.thMax * 180 / Math.PI, 0) + '°');
      out('rat', '× ' + fmt(r.R1.Fmax / r.R0.Fmax, 2));
      out('m', fmt(r.R0.Mmax, 0) + ' → ' + fmt(r.R1.Mmax, 0) + ' kN·m');
      out('dr', fmt(100 * r.dr, 0) + ' %');
      out('uc', st.Uc > 0 ? fmt(r.ub, 2) + ' m/s (luật mũ 1/7)' : '—');
      L3.view(ui, B, [-5, 1.55, 10.9, -1.5], 0.6, 450, draw, false);
    }
    redraw();
    el.__debug = function () { return { F0: cur.R0.Fmax, F1: cur.R1.Fmax, th1: cur.R1.thMax * 180 / Math.PI, M0: cur.R0.Mmax, M1: cur.R1.Mmax, De: cur.De }; };
  });
})();
