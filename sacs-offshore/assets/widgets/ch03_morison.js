/* ch03 bài 3: lực Morison trên một chân jacket đứng từ đáy biển tới mực nước tĩnh, sóng Airy.
   F(θ) = ∫ [½ρC_d D u|u| + ρC_m (πD²/4) u̇] dz (tích phân Simpson, GeoWidget.ch03.legForce), quét θ = 0…360°.
   Vẽ F_D(θ), F_M(θ), F(θ); đánh dấu pha đang chọn và pha cho lực lớn nhất. */
(function () {
  'use strict';
  GeoWidget.register('ch03_morison', function (ui, el) {
    var O = GeoWidget.Off, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var D0 = { D: 1.2, H: 12, T: 12, d: 60, Cd: 0.65, Cm: 1.6, th: 37, surf: 'tron' };
    var st = Object.assign({}, D0), ctl = {};
    var sS = ui.select({ label: 'Bề mặt ống (C_d, C_m thường dùng theo API)', value: st.surf, options: [['tron', 'Trơn: C_d = 0,65 ; C_m = 1,6'], ['nham', 'Nhám (hà bám): C_d = 1,05 ; C_m = 1,2'], ['tu', 'Tự chọn']],
      onChange: function (v) { st.surf = v; if (v === 'tron') { st.Cd = 0.65; st.Cm = 1.6; } if (v === 'nham') { st.Cd = 1.05; st.Cm = 1.2; } ctl.Cd.set(st.Cd); ctl.Cm.set(st.Cm); redraw(); } });
    function sl(k, label, min, max, step, dec, unit, cb) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; if (cb) cb(); redraw(); } }); }
    function custom() { st.surf = 'tu'; sS.value = 'tu'; }
    sl('D', 'Đường kính chân D', 0.3, 4, 0.05, 2, 'm');
    sl('H', 'Chiều cao sóng H', 1, 25, 0.1, 1, 'm');
    sl('T', 'Chu kỳ T', 4, 20, 0.1, 1, 's');
    sl('d', 'Độ sâu nước d', 10, 200, 1, 0, 'm');
    sl('Cd', 'Hệ số cản C_d', 0.5, 1.5, 0.01, 2, '', custom);
    sl('Cm', 'Hệ số quán tính C_m', 1.0, 2.0, 0.01, 2, '', custom);
    sl('th', 'Pha đang xem θ', 0, 360, 1, 0, '°');
    var row = ui.row();
    ui.button(row, '↺ Chân jacket của Ví dụ 2', function () { st = Object.assign({}, D0); sS.value = st.surf; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['ua', 'Mặt nước: u_max ; u̇_max'], ['kc', 'Số KC = u_max T / D (ở mặt nước)'], ['fd', 'F_D,max (θ = 0°) ; F_M,max (θ = 90°)'],
      ['f', 'F_max ; tại θ'], ['m', 'Mômen quanh đáy biển lớn nhất'], ['now', 'Tại θ đang xem: F_D ; F_M ; F'], ['kl', 'Thành phần chi phối']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.7, 1.5, 10.9, -1.5], axis: false, grid: false, keepAspect: false, ratio: 0.58, maxH: 440,
      hint: 'Lực ngang tổng trên chân (kN) theo pha θ · Cam: cản F_D · Xanh: quán tính F_M · Tím: tổng F · Vạch đứng: pha đang xem', aria: 'Đồ thị lực Morison theo pha sóng' });
    var cur = null;
    function calc() {
      var o = { D: st.D, H: st.H, T: st.T, d: st.d, Cd: st.Cd, Cm: st.Cm };
      var R = L3.scan(function (th) { return L3.legForce(Object.assign({}, o, { th: th })); }, 360);
      var a = L3.legForce(Object.assign({}, o, { th: 0 })), b = L3.legForce(Object.assign({}, o, { th: Math.PI / 2 }));
      var now = L3.legForce(Object.assign({}, o, { th: st.th * Math.PI / 180 }));
      var s0 = O.wave.kin(st.H, st.T, st.d, 0, 0), s9 = O.wave.kin(st.H, st.T, st.d, 0, Math.PI / 2);
      return { R: R, FD: a.FD, FM: b.FM, now: now, u0: s0.u, a0: s9.a, KC: s0.u * st.T / st.D };
    }
    function draw(board, C) {
      var r = cur, R = r.R, Fs = 1.15 * Math.max(Math.abs(R.Fmax), Math.abs(R.Fmin), r.FD, r.FM, 1e-6);
      var X = function (deg) { return deg / 36; }, Y = function (F) { return F / Fs; };
      var st1 = L3.niceStep(Fs, 3), yt = [];
      for (var v = -Math.floor(Fs / st1) * st1; v <= Fs; v += st1) yt.push([v, fmt(v, 0)]);
      var M = L3.axes(board, C, { x0: 0, x1: 380, y0: -Fs, y1: Fs, ox: 0, oy: 0, X: X, Y: Y, xtAt: -Fs,
        xt: [[90, '90°'], [180, '180°'], [270, '270°'], [360, '360°']], yt: yt, gridy: true, xl: 'θ', yl: 'kN' });
      function line(arr, col, w, dash) { L3.curve(board, R.th.map(function (t, i) { return [X(t * 180 / Math.PI), Y(arr[i])]; }), { color: col, width: w, dash: dash }); }
      line(R.FD, C.orange, 2, 2); line(R.FM, C.blue, 2, 2); line(R.F, C.purple, 3.5);
      var xm = X(R.thMax * 180 / Math.PI);
      M.dot([xm, Y(R.Fmax)], { size: 4, color: C.purple });
      M.text([xm + 0.15, Y(R.Fmax) + 0.09], 'F_max = ' + fmt(R.Fmax, 1) + ' (θ = ' + fmt(R.thMax * 180 / Math.PI, 0) + '°)', { size: 12, color: C.purple, ax: 'left' });
      var xs = X(st.th);
      M.line([xs, Y(-Fs)], [xs, Y(Fs)], { color: C.green, width: 1.5, dash: 3 });
      M.dot([xs, Y(r.now.F)], { size: 3, color: C.green });
      M.text([X(10), Y(-0.9 * Fs)], 'F_D', { size: 12, color: C.orange, ax: 'left' });
      M.text([X(40), Y(-0.9 * Fs)], 'F_M', { size: 12, color: C.blue, ax: 'left' });
      M.text([X(70), Y(-0.9 * Fs)], 'F = F_D + F_M', { size: 12, color: C.purple, ax: 'left' });
    }
    function redraw() {
      cur = calc();
      var r = cur, R = r.R, q = r.FM / r.FD;
      out('ua', fmt(r.u0, 3) + ' m/s ; ' + fmt(r.a0, 3) + ' m/s²');
      out('kc', fmt(r.KC, 1));
      out('fd', fmt(r.FD, 2) + ' kN ; ' + fmt(r.FM, 2) + ' kN');
      out('f', fmt(R.Fmax, 2) + ' kN ; ' + fmt(R.thMax * 180 / Math.PI, 0) + '° (nhỏ hơn F_D + F_M = ' + fmt(r.FD + r.FM, 1) + ')');
      out('m', fmt(R.Mmax, 0) + ' kN·m');
      out('now', fmt(r.now.FD, 1) + ' ; ' + fmt(r.now.FM, 1) + ' ; ' + fmt(r.now.F, 1) + ' kN');
      out('kl', 'F_M,max/F_D,max = ' + fmt(q, 2) + (q >= 2 ? ' ≥ 2: quán tính chi phối, F_max = F_M,max tại 90°' : q < 0.5 ? ': cản chi phối' : ': cả hai cùng quan trọng'));
      L3.view(ui, B, [-1.7, 1.5, 10.9, -1.5], 0.58, 440, draw, false);
    }
    redraw();
    el.__debug = function () { return { FD: cur.FD, FM: cur.FM, Fmax: cur.R.Fmax, thMax: cur.R.thMax * 180 / Math.PI, Mmax: cur.R.Mmax, KC: cur.KC }; };
  });
})();
