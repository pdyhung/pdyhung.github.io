/* ch03 bài 5: base shear và mômen lật của jacket 4 chân đứng đơn giản (bỏ qua giằng, ống dẫn), mặt bằng vuông cạnh s.
   Mỗi chân nhận lực Morison (Airy) với pha lệch k·x theo vị trí chân trên phương truyền sóng β; cộng dòng chảy (tuỳ chọn)
   và lực gió không đổi lên topside F_w đặt ở cao độ z_w trên mặt nước tĩnh. Quét pha θ = 0…360° tìm base shear và mômen lật lớn nhất.
   GeoWidget.ch03.jacket / legForce / scan. */
(function () {
  'use strict';
  GeoWidget.register('ch03_base_shear', function (ui, el) {
    var O = GeoWidget.Off, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var D0 = { surf: 'nham', D: 1.2, H: 12, T: 12, d: 60, s: 20, beta: 0, Uc: 0, Fw: 0, zw: 25 };
    var st = Object.assign({}, D0), ctl = {};
    var sB = ui.select({ label: 'Hướng sóng β (8 hướng)', value: String(st.beta), options: [0, 45, 90, 135, 180, 225, 270, 315].map(function (b) { return [String(b), b + '°']; }),
      onChange: function (v) { st.beta = +v; redraw(); } });
    var sS = ui.select({ label: 'Bề mặt chân', value: st.surf, options: [['nham', 'Nhám: C_d = 1,05 ; C_m = 1,2'], ['tron', 'Trơn: C_d = 0,65 ; C_m = 1,6']], onChange: function (v) { st.surf = v; redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('D', 'Đường kính tính lực của chân D', 0.5, 3, 0.05, 2, 'm');
    sl('s', 'Khoảng cách chân s (mặt bằng vuông)', 8, 60, 1, 0, 'm');
    sl('H', 'Chiều cao sóng H', 1, 25, 0.1, 1, 'm');
    sl('T', 'Chu kỳ T', 4, 20, 0.1, 1, 's');
    sl('d', 'Độ sâu nước d', 15, 200, 1, 0, 'm');
    sl('Uc', 'Dòng chảy ở mặt nước U_c', 0, 2, 0.05, 2, 'm/s');
    sl('Fw', 'Lực gió lên topside F_w', 0, 2000, 5, 0, 'kN');
    sl('zw', 'Cao độ lực gió trên mặt nước z_w', 10, 60, 1, 0, 'm');
    var row = ui.row();
    function setAll(o) { st = Object.assign({}, D0, o || {}); sB.value = String(st.beta); sS.value = st.surf; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }
    ui.button(row, '↺ Ví dụ 1 (chỉ sóng)', function () { setAll(); }, 'btn secondary');
    ui.button(row, 'Ví dụ 2 (thêm gió 555 kN)', function () { setAll({ Fw: 555 }); }, 'btn secondary');
    var out = ui.readout([['L', 'Chiều dài sóng L ; s/L'], ['bs', 'Base shear lớn nhất ; tại θ'], ['otm', 'Mômen lật quanh đáy biển lớn nhất'], ['one', '4 × lực lớn nhất một chân (bỏ qua lệch pha)'],
      ['rat', 'Base shear sóng / (4 × một chân)'], ['w', 'Phần gió trong base shear ; trong mômen lật'], ['h', 'Cánh tay đòn tương đương OTM/BS']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.4, 1.55, 10.9, -1.5], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 450,
      hint: 'Trái: mặt bằng 4 chân, mũi tên là hướng sóng, nét xanh là đỉnh sóng tại pha cho base shear lớn nhất · Phải: base shear theo pha θ (tím), 4 × một chân (xám nét đứt)', aria: 'Base shear của jacket 4 chân theo pha sóng' });
    var cur = null;
    function calc() {
      var c = st.surf === 'nham' ? [1.05, 1.2] : [0.65, 1.6];
      var o = { D: st.D, H: st.H, T: st.T, d: st.d, Cd: c[0], Cm: c[1], s: st.s, beta: st.beta, Uc: st.Uc, Fw: st.Fw, hw: st.d + st.zw };
      var R = L3.scan(function (th) { return L3.jacket(o, th); }, 360);
      var one = L3.scan(function (th) { return L3.legForce(Object.assign({}, o, { th: th })); }, 360);
      var k = O.wave.k(st.T, st.d);
      return { R: R, one: one, L: 2 * Math.PI / k, k: k, o: o };
    }
    function draw(board, C) {
      var r = cur, R = r.R, M = GeoWidget.mech(board, C);
      // mặt bằng: tỉ lệ đều theo pixel
      var bb = board.getBoundingBox ? board.getBoundingBox() : [-5.4, 1.55, 10.9, -1.5];
      var Wp = board.canvasWidth || 760, Hp = board.canvasHeight || 456;
      var ux = Wp / (bb[2] - bb[0]), uy = Hp / (bb[1] - bb[3]);
      var cx = -3.35, cy = 0.1, half = Math.min(1.0 * uy, 1.75 * ux), sc = half / (0.95 * st.s);  // px trên mét
      var P = function (x, y) { return [cx + x * sc / ux, cy + y * sc / uy]; };
      var hs = st.s / 2, ext = 0.95 * st.s;
      M.poly([P(-ext, -ext), P(ext, -ext), P(ext, ext), P(-ext, ext)], { fill: C.fillBlue, color: C.border, width: 0.5 });
      M.poly([P(-hs, -hs), P(hs, -hs), P(hs, hs), P(-hs, hs)], { fill: 'none', color: C.muted, width: 1.5, opacity: 0 });
      var b = st.beta * Math.PI / 180, e = [Math.cos(b), Math.sin(b)], n = [-e[1], e[0]];
      // đỉnh sóng tại pha cho base shear lớn nhất: k·x' + θ = 2πm
      var thm = R.thMax;
      for (var m = -4; m <= 4; m++) {
        var xp = (2 * Math.PI * m - thm) / r.k;
        if (Math.abs(xp) > ext * 1.42) continue;
        var pts = [];
        for (var t = -1.5 * ext; t <= 1.5 * ext; t += ext / 30) {
          var X = xp * e[0] + t * n[0], Yv = xp * e[1] + t * n[1];
          if (Math.abs(X) <= ext && Math.abs(Yv) <= ext) pts.push(P(X, Yv));
        }
        if (pts.length > 1) L3.curve(board, pts, { color: C.blue, width: 2.5 });
      }
      [[-hs, -hs], [hs, -hs], [hs, hs], [-hs, hs]].forEach(function (p) { M.dot(P(p[0], p[1]), { size: 6, color: C.text, fill: C.muted }); });
      M.force(P(-0.55 * ext * e[0], -0.55 * ext * e[1]), P(0.55 * ext * e[0], 0.55 * ext * e[1]), null, { color: C.orange, width: 3 });
      M.text([cx, cy - half / uy - 0.12], 's = ' + fmt(st.s, 0) + ' m ; β = ' + st.beta + '°', { size: 12, color: C.muted });
      // đồ thị phải
      var one4 = r.one.F.map(function (v) { return 4 * v + st.Fw; });
      var Fs = 1.12 * Math.max(R.Fmax, -R.Fmin, Math.max.apply(null, one4), -Math.min.apply(null, one4), 1e-6), Xd = function (deg) { return deg / 36; }, Y = function (F) { return F / Fs; };
      var s1 = L3.niceStep(Fs, 3), yt = [];
      for (var v = -Math.floor(Fs / s1) * s1; v <= Fs; v += s1) yt.push([v, fmt(v, 0)]);
      L3.axes(board, C, { x0: 0, x1: 380, y0: -Fs, y1: Fs, ox: 0, oy: 0, X: Xd, Y: Y, xtAt: -Fs, xt: [[90, '90°'], [180, '180°'], [270, '270°'], [360, '360°']], yt: yt, gridy: true, xl: 'θ', yl: 'kN' });
      L3.curve(board, r.one.th.map(function (t, i) { return [Xd(t * 180 / Math.PI), Y(one4[i])]; }), { color: C.muted, width: 2, dash: 3 });
      L3.curve(board, R.th.map(function (t, i) { return [Xd(t * 180 / Math.PI), Y(R.F[i])]; }), { color: C.purple, width: 3.5 });
      if (st.Fw > 0) { M.line([Xd(0), Y(st.Fw)], [Xd(360), Y(st.Fw)], { color: C.green, width: 1.2, dash: 4 }); M.text([Xd(362), Y(st.Fw)], 'gió', { size: 11, color: C.green, ax: 'left' }); }
      var xm = Xd(thm * 180 / Math.PI);
      M.dot([xm, Y(R.Fmax)], { size: 4, color: C.purple });
      M.text([xm + 0.15, Y(R.Fmax) + 0.08], 'BS = ' + fmt(R.Fmax, 1) + ' kN', { size: 12, color: C.purple, ax: 'left' });
    }
    function redraw() {
      cur = calc();
      var r = cur, R = r.R, wave = R.Fmax - st.Fw, Mw = st.Fw * r.o.hw;
      out('L', fmt(r.L, 1) + ' m ; ' + fmt(st.s / r.L, 3));
      out('bs', fmt(R.Fmax, 1) + ' kN ; ' + fmt(R.thMax * 180 / Math.PI, 0) + '°');
      out('otm', fmt(R.Mmax, 0) + ' kN·m');
      out('one', fmt(4 * r.one.Fmax, 1) + ' kN (sóng' + (st.Uc > 0 ? ' + dòng chảy' : '') + ')');
      out('rat', fmt(wave / (4 * r.one.Fmax), 3) + (st.s / r.L > 0.25 ? ' — chân xa nhau so với L, lệch pha giảm lực' : ''));
      out('w', fmt(100 * st.Fw / R.Fmax, 0) + ' % ; ' + fmt(100 * Mw / R.Mmax, 0) + ' %');
      out('h', fmt(R.Mmax / R.Fmax, 1) + ' m trên đáy biển');
      L3.view(ui, B, [-5.4, 1.55, 10.9, -1.5], 0.6, 450, draw, false);
    }
    redraw();
    el.__debug = function () { return { BS: cur.R.Fmax, th: cur.R.thMax * 180 / Math.PI, OTM: cur.R.Mmax, one4: 4 * cur.one.Fmax, L: cur.L }; };
  });
})();
