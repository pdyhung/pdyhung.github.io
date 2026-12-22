/* ch03 bài 2: sóng Airy (tuyến tính). Thanh trượt H, T, d, pha θ.
   Trái: một chiều dài sóng — mặt sóng η = (H/2)cos(kx − θ) (có thể phóng đại phương đứng) và trường vận tốc hạt nước (u, w).
   Phải: phân bố vận tốc ngang u(z) tại x = 0: đường bao (dưới đỉnh sóng), giá trị ở pha θ, và đường e^{kz} của nước sâu để so sánh.
   Số liệu từ GeoWidget.Off.wave (k, kin). */
(function () {
  'use strict';
  GeoWidget.register('ch03_song_airy', function (ui, el) {
    var O = GeoWidget.Off, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var D0 = { H: 12, T: 12, d: 60, th: 0 };
    var st = Object.assign({}, D0), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('H', 'Chiều cao sóng H', 0.5, 25, 0.1, 1, 'm');
    sl('T', 'Chu kỳ T', 3, 20, 0.1, 1, 's');
    sl('d', 'Độ sâu nước d', 5, 300, 1, 0, 'm');
    sl('th', 'Pha θ (0° = đỉnh sóng tại x = 0)', 0, 360, 1, 0, '°');
    var row = ui.row();
    ui.button(row, '↺ Sóng của Ví dụ 2', function () { st = Object.assign({}, D0); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['L', 'Chiều dài sóng L ; nước sâu L₀ = gT²/2π'], ['dl', 'd/L ; vùng nước'], ['c', 'Vận tốc truyền sóng c = L/T'], ['hl', 'Độ dốc H/L (giới hạn vỡ ≈ 1/7)'],
      ['u', 'u lớn nhất: mặt nước ; đáy biển'], ['a', 'Gia tốc ngang lớn nhất ở mặt nước'], ['gt', 'H/(gT²) ; d/(gT²)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.7, 2.4, 16.3, -6.6], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 460,
      hint: 'Trái: một chiều dài sóng, mũi tên là vận tốc hạt nước (u, w) · Phải: u theo độ sâu tại x = 0 (tô nhạt: dưới đỉnh sóng; đậm: ở pha θ; nét đứt: nước sâu e^{kz})', aria: 'Biên dạng sóng Airy và phân bố vận tốc theo độ sâu' });
    var cur = null;
    function calc() {
      var k = O.wave.k(st.T, st.d), Lw = 2 * Math.PI / k, w = 2 * Math.PI / st.T, a = st.H / 2, sk = Math.sinh(k * st.d);
      var L0 = O.g * st.T * st.T / (2 * Math.PI), dl = st.d / Lw;
      var u0 = a * w * Math.cosh(k * st.d) / sk, ub = a * w / sk, am = a * w * w * Math.cosh(k * st.d) / sk;
      return { k: k, L: Lw, L0: L0, w: w, a: a, sk: sk, dl: dl, c: Lw / st.T, HL: st.H / Lw, u0: u0, ub: ub, am: am,
        reg: dl > 0.5 ? 'nước sâu (d/L > 0,5)' : dl < 0.05 ? 'nước nông (d/L < 0,05)' : 'nước trung gian' };
    }
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), d = st.d, zs = 5 / d, th = st.th * Math.PI / 180;
      var ex = Math.min(25, Math.max(1, 0.45 / (r.a * zs)));
      function X(x) { return 10 * x / r.L; }
      // nước và đáy
      var pts = [];
      for (var i = 0; i <= 100; i++) { var x = r.L * i / 100; pts.push([X(x), r.a * Math.cos(r.k * x - th) * zs * ex]); }
      var poly = pts.concat([[10, -5], [0, -5]]);
      M.poly(poly, { fill: C.fillBlue, color: C.blue, width: 0, opacity: 1 });
      L3.curve(board, pts, { color: C.blue, width: 2.5 });
      M.line([0, 0], [10, 0], { color: C.muted, width: 1, dash: 3 });
      M.hatch([0, -5], [10, -5], [0, -1], 0.25, 20, { color: C.muted });
      M.text([10.05, 0], 'MNT', { size: 11, color: C.muted, ax: 'left' });
      M.text([5, -5.75], 'một chiều dài sóng L = ' + fmt(r.L, 1) + ' m ; d = ' + fmt(d, 0) + ' m' + (ex > 1.01 ? ' ; mặt sóng phóng đại ×' + fmt(ex, 1) : ''), { size: 12, color: C.muted });
      // trường vận tốc
      var vs = 0.85 / Math.max(r.u0, 1e-6);
      for (var ix = 0; ix < 8; ix++) {
        var xr = r.L * (ix + 0.5) / 8;
        [0.06, 0.3, 0.55, 0.8].forEach(function (f) {
          var z = -f * d, ch = Math.cosh(r.k * (z + d)) / r.sk, sh = Math.sinh(r.k * (z + d)) / r.sk, ph = r.k * xr - th;
          var u = r.a * r.w * ch * Math.cos(ph), wv = r.a * r.w * sh * Math.sin(ph);
          var p0 = [X(xr), z * zs], p1 = [p0[0] + u * vs, p0[1] + wv * vs];
          if (Math.hypot(u, wv) * vs > 0.04) M.force(p0, p1, null, { color: C.orange, width: 2 });
          else M.dot(p0, { size: 1.5, color: C.orange });
        });
      }
      M.line([0, 1.3], [0, -5], { color: C.purple, width: 1, dash: 2 });
      M.text([0, 1.6], 'x = 0', { size: 11, color: C.purple });
      // panel phải: u(z) tại x = 0
      var x0 = 11.3, us = 4.2 / Math.max(r.u0, r.a * r.w), env = [[x0, -5]], now = [], deep = [];
      for (var j = 0; j <= 60; j++) {
        var z = -d + d * j / 60, uz = r.a * r.w * Math.cosh(r.k * (z + d)) / r.sk;
        env.push([x0 + uz * us, z * zs]); now.push([x0 + uz * Math.cos(th) * us, z * zs]);
        deep.push([x0 + r.a * r.w * Math.exp(r.k * z) * us, z * zs]);
      }
      env.push([x0, 0]);
      M.poly(env, { fill: C.fillOrange, color: C.orange, width: 0.5, opacity: 1 });
      L3.curve(board, now, { color: C.orange, width: 3 });
      L3.curve(board, deep, { color: C.muted, width: 1.5, dash: 2 });
      M.line([x0, 0.6], [x0, -5], { color: C.text, width: 1.5 });
      M.line([x0 - 0.3, 0], [15.8, 0], { color: C.muted, width: 1, dash: 3 });
      M.hatch([x0 - 0.3, -5], [15.8, -5], [0, -1], 0.25, 8, { color: C.muted });
      M.text([x0 + r.u0 * us, 0.35], fmt(r.u0, 2) + ' m/s', { size: 12, color: C.orange });
      M.text([x0 + r.ub * us + 0.1, -4.75], fmt(r.ub, 2), { size: 12, color: C.orange, ax: 'left' });
      M.text([x0 + 2.1, 1.6], 'u(z) tại x = 0', { size: 12 });
    }
    function redraw() {
      cur = calc();
      var r = cur;
      out('L', fmt(r.L, 2) + ' m ; ' + fmt(r.L0, 2) + ' m');
      out('dl', fmt(r.dl, 3) + ' ; ' + r.reg);
      out('c', fmt(r.c, 2) + ' m/s');
      out('hl', fmt(r.HL, 4) + ' = ' + fmt(100 * r.HL / (1 / 7), 0) + ' % giới hạn' + (r.HL > 0.1 ? ' — sóng rất dốc, Airy kém chính xác' : ''));
      out('u', fmt(r.u0, 3) + ' ; ' + fmt(r.ub, 3) + ' m/s');
      out('a', fmt(r.am, 3) + ' m/s² (tại θ = 90°)');
      out('gt', fmt(st.H / (O.g * st.T * st.T), 4) + ' ; ' + fmt(st.d / (O.g * st.T * st.T), 4));
      L3.view(ui, B, [-0.7, 2.4, 16.3, -6.6], 0.62, 460, draw, false);
    }
    redraw();
    el.__debug = function () { return { L: cur.L, L0: cur.L0, dl: cur.dl, c: cur.c, u0: cur.u0, ub: cur.ub, am: cur.am }; };
  });
})();
