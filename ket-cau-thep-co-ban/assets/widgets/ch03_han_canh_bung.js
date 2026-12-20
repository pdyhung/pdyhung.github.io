/* ch03 bài 9: đường hàn liên kết cánh với bụng và sườn đầu dầm (sườn gối dạng tấm đầu) của dầm chính mẫu
   (bụng 1100×10, cánh 340×20, đoạn đầu dầm cánh 200×20 trên 2 m, L = 12 m, q = 120 kN/m, CCT38).
   Hàn cánh–bụng (hai đường hàn góc): h_f ≥ V S_f/(2 I (βf_w)_min γ_c).
   Sườn đầu dầm: ép mặt σ = V/A_s ≤ f_c = f_u/γ_M; ổn định như thanh nén cao h_w, tiết diện gồm sườn và dải bụng c = 0,65 t_w √(E/f) (một phía);
   đường hàn sườn–bụng: chiều dài tính toán ≤ 85 β_f h_f ⇒ h_f ≥ √(V/(2·85 β_f (βf_w)_min)). */
(function () {
  'use strict';
  GeoWidget.register('ch03_han_canh_bung', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt, E = S.E;
    var hw = 1100, tw = 10, tf = 20, L = 12, f = 230, fu = 380, fc = fu / S.gM;
    var full = S.builtI(hw, tw, 340, tf), red = S.builtI(hw, tw, 200, tf);
    var D = { q: 120, el: 0, bs: 200, ts: 12, hf: 8 };
    var st = Object.assign({}, D), ctl = {}, r = null;
    ctl.q = ui.slider({ label: 'Tải tính toán q', min: 40, max: 200, step: 5, value: st.q, unit: 'kN/m', onInput: function (v) { st.q = v; redraw(); } });
    var sE = ui.select({ label: 'Que hàn (hàn tay)', value: String(st.el), options: S.ELECTRODES.map(function (e, i) { return [String(i), e[0] + ' (f_wf = ' + e[2] + ' MPa)']; }), onChange: function (v) { st.el = +v; redraw(); } });
    ctl.bs = ui.slider({ label: 'Bề rộng sườn đầu dầm b_s', min: 120, max: 340, step: 10, value: st.bs, unit: 'mm', onInput: function (v) { st.bs = v; redraw(); } });
    ctl.ts = ui.slider({ label: 'Chiều dày sườn t_s', min: 8, max: 30, step: 1, value: st.ts, unit: 'mm', onInput: function (v) { st.ts = v; redraw(); } });
    ctl.hf = ui.slider({ label: 'Chiều cao đường hàn chọn h_f', min: 4, max: 12, step: 1, value: st.hf, unit: 'mm', onInput: function (v) { st.hf = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sE.value = String(st.el); redraw(); }, 'btn secondary');
    var out = ui.readout([['bw', '(βf_w)_min'], ['hf', 'h_f cánh–bụng cần (gối ; x = 2 m)'], ['V', 'Phản lực gối V'], ['c', 'Ép mặt sườn: σ / f_c'], ['st', 'Ổn định sườn: A, i, λ, φ'], ['sw', 'σ = V/(φA)'], ['b0', 'Phần chìa sườn / 0,5√(E/f)·t_s'], ['wd', 'h_f hàn sườn–bụng cần']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.6, 4, 12, -1.2], axis: false, grid: false, ratio: 0.5, maxH: 380,
      hint: 'Trái: h_f cần thiết của đường hàn cánh–bụng dọc nửa dầm (nét đứt cam: h_f đã chọn) · phải: mặt cắt ngang sườn đầu dầm, phần tô là tiết diện tính ổn định', aria: 'Biểu đồ chiều cao đường hàn cánh bụng và tiết diện sườn đầu dầm' });
    function calc() {
      var e = S.ELECTRODES[st.el], w = S.weld(e[2], fu), bw = w.betaFw, q = st.q, V = q * L / 2;
      function hreq(x) { var s = x < 2 ? red : full, Vx = q * (L / 2 - x); return Vx * 1e3 * s.Sf / (2 * s.Ix * bw); }
      var As = st.bs * st.ts, c = 0.65 * tw * Math.sqrt(E / f), A = As + c * tw, I = st.ts * Math.pow(st.bs, 3) / 12 + c * Math.pow(tw, 3) / 12;
      var i = Math.sqrt(I / A), lam = hw / i, phi = S.phi(lam, f), sw = V * 1e3 / (phi * A);
      var hfw = Math.sqrt(V * 1e3 / (2 * 85 * 0.7 * bw));
      return { bw: bw, V: V, hreq: hreq, h0: hreq(0), h2: hreq(2), sc: V * 1e3 / As, A: A, i: i, lam: lam, phi: phi, sw: sw, hfw: hfw, c: c,
        b0: (st.bs - tw) / 2, b0lim: 0.5 * Math.sqrt(E / f) * st.ts };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), ky = 3.2 / Math.max(st.hf * 1.15, r.h0 * 1.3, 4), n = 120, i, pts = [];
      Mh.line([0, 0], [6.2, 0], { color: C.muted, width: 1.5 }); Mh.line([0, 0], [0, 3.6], { color: C.muted, width: 1.5 });
      for (i = 0; i <= n; i++) { var x = 6 * i / n; pts.push([x, r.hreq(Math.min(x, 6)) * ky]); }
      for (i = 0; i < n; i++) Mh.line(pts[i], pts[i + 1], { color: C.blue, width: 3 });
      Mh.line([0, st.hf * ky], [6, st.hf * ky], { color: C.orange, width: 2, dash: 2 });
      Mh.text([3, st.hf * ky + 0.22], 'h_f chọn = ' + st.hf + ' mm', { color: C.orange, size: 13 });
      Mh.text([0.15, r.h0 * ky + 0.25], fmt(r.h0, 2) + ' mm', { color: C.blue, size: 12, ax: 'left' });
      Mh.text([3, -0.35], 'x (m) từ gối đến giữa nhịp', { color: C.muted, size: 12 });
      [0, 2, 4, 6].forEach(function (x) { Mh.text([x, -0.7], String(x), { color: C.muted, size: 12 }); });
      // mặt cắt sườn: bụng (ngang), sườn đầu dầm vuông góc — nhìn từ trên xuống
      var cx = 9.2, cy = 1.6, s = 2.6 / 340, bs = st.bs * s, ts = Math.max(st.ts * s, 0.04), twp = Math.max(tw * s, 0.035), cc = r.c * s;
      Mh.poly([[cx - ts / 2 - cc, cy - twp / 2], [cx - ts / 2, cy - twp / 2], [cx - ts / 2, cy + twp / 2], [cx - ts / 2 - cc, cy + twp / 2]], { fill: C.fillOrange, color: C.orange });
      Mh.line([cx - ts / 2 - cc - 0.5, cy], [cx - ts / 2 - cc, cy], { color: C.muted, width: 2, dash: 2 });
      Mh.poly([[cx - ts / 2, cy - bs / 2], [cx + ts / 2, cy - bs / 2], [cx + ts / 2, cy + bs / 2], [cx - ts / 2, cy + bs / 2]], { fill: C.fillOrange, color: C.orange });
      Mh.dim([cx + ts / 2, cy - bs / 2], [cx + ts / 2, cy + bs / 2], 'b_s = ' + st.bs, [0.35, 0], { tx: 0.45, ty: 0 });
      Mh.dim([cx - ts / 2 - cc, cy - bs / 2], [cx - ts / 2, cy - bs / 2], 'c = ' + fmt(r.c, 0), [0, -0.25], { ty: -0.2 });
      Mh.text([cx - 0.9, cy + 0.25], 'bụng', { color: C.muted, size: 12 });
      Mh.text([cx, cy + bs / 2 + 0.3], 'sườn ' + st.bs + '×' + st.ts, { color: C.orange, size: 13 });
    }
    function redraw() {
      r = calc();
      out('bw', fmt(r.bw, 0) + ' MPa');
      out('hf', fmt(r.h0, 2) + ' ; ' + fmt(r.h2, 2) + ' mm → chọn ' + st.hf + ' mm ' + (st.hf >= r.h0 && st.hf <= 1.2 * tw ? '✓' : '✗'));
      out('V', fmt(r.V, 0) + ' kN');
      out('c', fmt(r.sc, 1) + ' / ' + fmt(fc, 1) + ' MPa → ' + L3.cell(r.sc / fc));
      out('st', fmt(r.A, 0) + ' mm², ' + fmt(r.i, 1) + ' mm, ' + fmt(r.lam, 1) + ', ' + fmt(r.phi, 3));
      out('sw', fmt(r.sw, 1) + ' MPa → ' + L3.cell(r.sw / f));
      out('b0', fmt(r.b0, 0) + ' / ' + fmt(r.b0lim, 0) + ' mm ' + (r.b0 <= r.b0lim ? '✓' : '✗'));
      out('wd', fmt(r.hfw, 2) + ' mm → ' + (st.hf >= r.hfw ? 'h_f = ' + st.hf + ' ✓' : 'h_f = ' + st.hf + ' ✗'));
      L3.view(ui, B, [-0.6, 4.0, 11.8, -1.0], 0.5, 380, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
