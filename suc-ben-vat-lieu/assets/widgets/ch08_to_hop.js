(function () {
  'use strict';
  /* Cột tròn đặc ngàm ở chân, tay đòn a ở đỉnh cột cao h, lực ngang F vuông góc tay đòn.
     Ứng suất tại điểm trên chu vi mặt cắt chân cột, góc φ tính từ điểm có ứng suất kéo do uốn lớn nhất. */
  GeoWidget.register('ch08_to_hop', function (ui, el) {
    var sY = 250;
    var D = { F: 5, a: 0.5, h: 1, d: 80, phi: 0 };
    var st = Object.assign({}, D);
    var mk = function (k, lab, mn, mx, stp, dec, u) { return ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); };
    var sl = [mk('F', 'Lực F', 0, 12, 0.1, 1, 'kN'), mk('a', 'Tay đòn a', 0.1, 1.2, 0.05, 2, 'm'), mk('h', 'Chiều cao cột h', 0.3, 2.5, 0.05, 2, 'm'), mk('d', 'Đường kính cột d', 40, 160, 1, 0, 'mm'), mk('phi', 'Vị trí điểm xét φ', 0, 360, 1, 0, '°')];
    var row = ui.row();
    ui.button(row, 'Điểm H (φ = 0)', function () { st.phi = 0; sl[4].set(0); redraw(); }, 'chip');
    ui.button(row, 'Điểm K (φ = 90°)', function () { st.phi = 90; sl[4].set(90); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['F', 'a', 'h', 'd', 'phi'].forEach(function (k, i) { sl[i].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Nội lực ở chân cột: V; T; M'], ['s', 'Tại điểm xét: σ; τ'], ['p', 'σ_max; σ_min; τ_max'], ['k', 'Hệ số an toàn Tresca (σ_Y = 250 MPa)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 3.2, 6, -3.2], axis: false, grid: false, keepAspect: true, ratio: 0.55, maxH: 380,
      hint: 'Trái: cột và tay đòn. Giữa: mặt cắt chân cột nhìn từ trên. Phải: phân tố tại điểm xét', aria: 'Cột tròn chịu tải trọng tổ hợp' });
    function calc() {
      var c = st.d / 2, I = Math.PI * Math.pow(st.d, 4) / 64, J = 2 * I, A = Math.PI * st.d * st.d / 4;
      var V = st.F * 1e3, T = st.F * 1e3 * st.a * 1000, M = st.F * 1e3 * st.h * 1000, p = st.phi * Math.PI / 180;
      var s = M * c / I * Math.cos(p), tT = T * c / J, tV = 4 * V / (3 * A) * Math.sin(p) * Math.abs(Math.sin(p)), t = tT + tV, R = Math.hypot(s / 2, t);
      return { V: V, T: T, M: M, s: s, t: t, s1: s / 2 + R, s2: s / 2 - R, R: R, tT: tT, tV: tV };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), i;
      /* cột (hình chiếu xiên) */
      var bx = -4.3, by = -2.6, H = 2.2 + st.h * 0.6, w = 0.12 + st.d / 400;
      M.poly([[bx - w, by], [bx + w, by], [bx + w, by + H], [bx - w, by + H]], { fill: C.fillBlue, color: C.text, width: 1.3 });
      M.hatch([bx - 0.7, by], [bx + 0.7, by], [0, -1], 0.2, 7);
      var ax = bx + 0.6 + st.a * 1.2, ay = by + H - 0.35;
      M.line([bx, by + H - 0.05], [ax, ay], { color: C.text, width: 4 });
      M.force([ax - 0.6, ay - 0.6], [ax - 0.05, ay - 0.05], 'F', { lx: -0.2, ly: -0.2, fontSize: 13 });
      M.text([(bx + ax) / 2, ay + 0.35], 'a', { size: 12 }); M.text([bx - 0.4, by + H / 2], 'h', { size: 12 });
      /* mặt cắt */
      var cx = 0, R0 = 1.4;
      board.create('circle', [[cx, 0], R0], { strokeColor: C.text, strokeWidth: 2, fillColor: C.fillBlue, fillOpacity: 0.4, fixed: true, highlight: false });
      for (i = 0; i < 24; i++) { var a1 = 2 * Math.PI * i / 24, v = Math.cos(a1); M.dot([cx + R0 * Math.sin(a1), R0 * Math.cos(a1)], { color: M.heat(v), size: 3 }); }
      var p = st.phi * Math.PI / 180, pp = [cx + R0 * Math.sin(p), R0 * Math.cos(p)];
      M.dot(pp, { color: C.red, size: 5 });
      M.text([cx, R0 + 0.3], 'H (kéo do uốn)', { color: C.orange, size: 11 }); M.text([cx + R0 + 0.15, 0], 'K', { color: C.muted, size: 11, ax: 'left' });
      M.force([cx - 0.6, -R0 - 0.5], [cx + 0.6, -R0 - 0.5], '', { color: C.red, width: 2 }); M.text([cx, -R0 - 0.8], 'chiều lực cắt V', { color: C.red, size: 11 });
      /* phân tố chính */
      var ex = 3.9, th = 0.5 * Math.atan2(2 * r.t, r.s), ca = Math.cos(th), sa = Math.sin(th), h = 0.55;
      var Pp = function (u, v) { return [ex + u * ca - v * sa, u * sa + v * ca]; };
      M.poly([Pp(-h, -h), Pp(h, -h), Pp(h, h), Pp(-h, h)], { fill: C.fillBlue, color: C.text, width: 1.5 });
      var mx = Math.max(Math.abs(r.s1), Math.abs(r.s2), 1e-9), kk = 1.1 / mx;
      var arr = function (u, v, val, col) { if (Math.abs(val) < mx * 0.03) return; var L = Math.abs(val) * kk, o = val > 0; M.force(Pp(u * (h + (o ? 0.05 : L + 0.05)), v * (h + (o ? 0.05 : L + 0.05))), Pp(u * (h + (o ? L + 0.05 : 0.05)), v * (h + (o ? L + 0.05 : 0.05))), '', { color: col, width: 2.2 }); };
      arr(1, 0, r.s1, C.orange); arr(-1, 0, r.s1, C.orange); arr(0, 1, r.s2, C.blue); arr(0, -1, r.s2, C.blue);
      M.text([ex, -2.6], 'phân tố chính', { color: C.muted, size: 11 });
    }
    function redraw() {
      var r = calc(), f = function (v) { return GeoWidget.fmt(v, 1); };
      out('n', f(r.V / 1e3) + ' kN; ' + GeoWidget.fmt(r.T / 1e6, 2) + ' kN·m; ' + GeoWidget.fmt(r.M / 1e6, 2) + ' kN·m');
      out('s', f(r.s) + ' MPa; ' + f(r.t) + ' MPa (xoắn ' + f(r.tT) + ', cắt ' + f(r.tV) + ')');
      out('p', f(r.s1) + '; ' + f(r.s2) + '; ' + f(r.R) + ' MPa');
      out('k', GeoWidget.fmt(sY / Math.max(r.s1 - r.s2, 1e-9), 2));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
