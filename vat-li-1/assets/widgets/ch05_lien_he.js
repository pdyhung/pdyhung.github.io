/* ch05_lien_he.js — Liên hệ chuyển động thẳng – quay: s = rθ, v = rω, a_t = rα, a_c = ω²r.
   Điểm P cách trục r trên đĩa bán kính 0,5 m; điểm Q ở r/2 để so sánh. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RD = 0.5, SC = 1 / RD, TWO_PI = 2 * Math.PI;
  function fitBox(B, cx, cy, hw, hh) {
    var b = B && B.board; if (!b) return;
    var cw = b.canvasWidth || 600, ch = b.canvasHeight || 400, a = cw / ch;
    if (hw / hh < a) hw = hh * a; else hh = hw / a;
    b.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], false);
  }

  GeoWidget.register('ch05_lien_he', function (ui, el) {
    var D0 = { r: 0.4, w: 3, al: 6, th: 1.5 };
    var st = { r: D0.r, w: D0.w, al: D0.al, th: D0.th, playing: false, last: 0 };
    var B;
    function clampLen(v, k) { var L = Math.min(Math.abs(v) * k, 1.4); return v < 0 ? -L : L; }
    function ET() { return [-Math.sin(st.th), Math.cos(st.th)]; }
    function EC() { return [-Math.cos(st.th), -Math.sin(st.th)]; }
    function P() { return [SC * st.r * Math.cos(st.th), SC * st.r * Math.sin(st.th)]; }
    var s1 = ui.slider({ label: 'Khoảng cách tới trục r', min: 0.05, max: 0.5, step: 0.01, value: st.r, decimals: 2, unit: 'm', onInput: function (v) { st.r = v; refresh(); } });
    var s2 = ui.slider({ label: 'Tốc độ góc ω', min: -12, max: 12, step: 0.1, value: st.w, decimals: 1, unit: 'rad/s', onInput: function (v) { st.w = v; refresh(); } });
    var s3 = ui.slider({ label: 'Gia tốc góc α', min: -12, max: 12, step: 0.1, value: st.al, decimals: 1, unit: 'rad/s²', onInput: function (v) { st.al = v; refresh(); } });
    var s4 = ui.slider({ label: 'Góc đã quay θ', min: -12.5, max: 12.5, step: 0.01, value: st.th, decimals: 2, unit: 'rad', onInput: function (v) { st.th = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Quay', function () { st.playing = true; st.last = 0; });
    ui.button(row, '⏸ Dừng', function () { st.playing = false; }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.r = D0.r; st.w = D0.w; st.al = D0.al; st.th = D0.th; s1.set(D0.r); s2.set(D0.w); s3.set(D0.al); s4.set(D0.th); refresh(); }, 'btn secondary');
    var out = ui.readout([['s', 'Cung đã đi s = rθ'], ['v', 'Tốc độ dài v = rω'], ['at', 'Gia tốc tiếp tuyến a_t = rα'], ['ac', 'Gia tốc hướng tâm a_c = ω²r'], ['a', 'Gia tốc toàn phần a'], ['phi', 'Góc giữa a và bán kính'], ['vq', 'Điểm Q ở r/2: v'], ['acq', 'Điểm Q ở r/2: a_c']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 3, 3, -3], keepAspect: false, ratio: 0.72, maxH: 440, aria: 'Đĩa quay với các vectơ vận tốc và gia tốc của một điểm', hint: 'P: chấm cam, Q: chấm xám (cách trục r/2) · Mũi tên vẽ rút gọn, không cùng tỉ lệ' });
    function refresh() {
      var r = st.r, w = st.w, al = st.al;
      var at = r * al, ac = w * w * r, a = Math.hypot(at, ac);
      out('s', f(r * st.th) + ' m'); out('v', f(r * w) + ' m/s'); out('at', f(at) + ' m/s²'); out('ac', f(ac) + ' m/s²'); out('a', f(a) + ' m/s²');
      out('phi', ac === 0 && at === 0 ? '—' : f(Math.atan2(Math.abs(at), ac) * 180 / Math.PI, 1) + '°');
      out('vq', f(r / 2 * w) + ' m/s'); out('acq', f(w * w * r / 2) + ' m/s²');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var X = function (i) { return function () { return P()[i]; }; };
      board.create('circle', [[0, 0], 1], { strokeColor: C.blue, strokeWidth: 3, fillColor: C.fillBlue, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [1.2, 0]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('curve', [function (u) { return SC * st.r * Math.cos(u); }, function (u) { return SC * st.r * Math.sin(u); }, function () { return Math.min(0, st.th); }, function () { return Math.max(0, st.th); }], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [X(0), X(1)]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      board.create('point', [0, 0], { name: '', size: 3, color: C.text, fixed: true });
      board.create('point', [function () { return P()[0] / 2; }, function () { return P()[1] / 2; }], { name: '', size: 4, color: C.muted, fixed: true });
      board.create('point', [X(0), X(1)], { name: '', size: 6, color: C.orange, fixed: true });
      var vec = function (col, kx, comp) {
        board.create('arrow', [[X(0), X(1)], [function () { return P()[0] + comp()[0]; }, function () { return P()[1] + comp()[1]; }]], { strokeColor: col, strokeWidth: 3, fixed: true, highlight: false });
      };
      var vT = function () { var l = clampLen(st.r * st.w, 0.5), e = ET(); return [l * e[0], l * e[1]]; };
      var aT = function () { var l = clampLen(st.r * st.al, 0.25), e = ET(); return [l * e[0], l * e[1]]; };
      var aC = function () { var l = clampLen(st.w * st.w * st.r, 0.25), e = EC(); return [l * e[0], l * e[1]]; };
      var aS = function () { var p = aT(), q = aC(); return [p[0] + q[0], p[1] + q[1]]; };
      vec(C.green, 0, vT); vec(C.blue, 0, aT); vec(C.red, 0, aC); vec(C.purple, 0, aS);
      [['v', C.green, 0.02], ['a_t', C.blue, 0.09], ['a_c', C.red, 0.18], ['a', C.purple, 0.27]].forEach(function (a) {
        board.create('text', [function () { var q = board.getBoundingBox(); return q[0] + a[2] * (q[2] - q[0]); }, function () { var q = board.getBoundingBox(); return q[1] - 0.08 * (q[1] - q[3]); }, a[0]], { color: a[1], fontSize: 14, fixed: true });
      });
      fit(); refresh();
    }
    function fit() { fitBox(B, 0, 0, 2.7, 2.5); }
    if (B) {
      B.build(draw);
      if (window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
        st.w = Math.max(-12, Math.min(12, st.w + st.al * dt));
        st.th += st.w * dt;
        while (st.th > 12.5) st.th -= 4 * Math.PI; while (st.th < -12.5) st.th += 4 * Math.PI;
        s2.set(st.w); s4.set(st.th); refresh();
      });
    }
    refresh();
    el.__debug = function () { return { r: st.r, w: st.w, al: st.al, th: st.th, v: st.r * st.w, at: st.r * st.al, ac: st.w * st.w * st.r }; };
  });
})();
