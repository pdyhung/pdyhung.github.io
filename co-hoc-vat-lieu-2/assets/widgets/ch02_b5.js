/* ch02_b5 — Bể trụ đứng: áp suất, chiều dày từng tầng. */
(function () {
  'use strict';
  var G = 9.81;
  GeoWidget.register('ch02_b5', function (ui, el) {
    var dau = { D: 16, H: 12, sc: 120, c: 1, tmin: 5, hc: 2 }, st = Object.assign({}, dau), B, s = {};
    function so(x, d) { return CO.s(x, d == null ? 2 : d); }
    s.D = ui.slider({ label: 'Đường kính bể D', min: 2, max: 30, step: 0.5, value: st.D, decimals: 1, unit: 'm', onInput: function (v) { st.D = v; ve(); } });
    s.H = ui.slider({ label: 'Chiều cao nước H', min: 2, max: 20, step: 0.5, value: st.H, decimals: 1, unit: 'm', onInput: function (v) { st.H = v; ve(); } });
    s.sc = ui.slider({ label: 'Ứng suất cho phép [σ]', min: 50, max: 200, step: 5, value: st.sc, unit: 'MPa', onInput: function (v) { st.sc = v; ve(); } });
    s.c = ui.slider({ label: 'Lượng ăn mòn c', min: 0, max: 4, step: 0.5, value: st.c, decimals: 1, unit: 'mm', onInput: function (v) { st.c = v; ve(); } });
    s.tmin = ui.slider({ label: 'Chiều dày tối thiểu', min: 3, max: 10, step: 1, value: st.tmin, unit: 'mm', onInput: function (v) { st.tmin = v; ve(); } });
    s.hc = ui.slider({ label: 'Chiều cao một tầng', min: 1, max: 3, step: 0.5, value: st.hc, decimals: 1, unit: 'm', onInput: function (v) { st.hc = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(s).forEach(function (k) { s[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['p', 'p đáy (MPa)'], ['tt', 't tính ở đáy (mm)'], ['t', 't chọn: đáy → đỉnh (mm)'], ['sv', 'σv đáy với t chọn (MPa)'], ['m', 'Khối lượng thép thân (tấn)']]);
    B = GeoWidget.board2d(ui, { bbox: [-6.5, 11.6, 9, -1.8], keepAspect: false, ratio: 0.85, aria: 'Bể nước đứng chia tầng và biểu đồ áp suất', hint: 'Bề dày mỗi tầng vẽ theo tỉ lệ, phóng đại' });
    function tinh() {
      var n = Math.ceil(st.H / st.hc - 1e-9), tang = [], m = 0;
      for (var i = 0; i < n; i++) {
        var h = st.H - i * st.hc, cao = Math.min(st.hc, h), p = 1000 * G * h / 1e6, tt = p * st.D * 1000 / (2 * st.sc), t = Math.ceil(Math.max(tt + st.c, st.tmin) - 1e-9);
        tang.push({ y0: i * st.hc, cao: cao, h: h, p: p, tt: tt, t: t }); m += 7850 * Math.PI * st.D * cao * t / 1000;
      }
      return { tang: tang, p: tang[0].p, tt: tang[0].tt, m: m / 1000 };
    }
    function ve() {
      var r = tinh();
      out('p', so(r.p, 3)); out('tt', so(r.tt)); out('t', r.tang.map(function (q) { return q.t; }).join(', '));
      out('sv', so(XO.binhTru(r.p, st.D * 1000, r.tang[0].t).sv, 1)); out('m', so(r.m, 1));
      if (B && B.board) B.build(draw);
    }
    function draw(board, C) {
      var r = tinh(), Y = function (y) { return 10 * y / st.H; }, tm = Math.max.apply(null, r.tang.map(function (q) { return q.t; }));
      CO.draw(board, [[[-6, 0], [8.6, 0]]], { color: C.muted, width: 2 });
      CO.draw(board, [[[-2.5, 0], [2.5, 0], [2.5, 10], [-2.5, 10], [-2.5, 0]]], { color: C.muted, width: 1, fill: C.blue, opacity: 0.12 });
      r.tang.forEach(function (q) {
        var w = 1.4 * q.t / tm, a = Y(q.y0), b = Y(q.y0 + q.cao);
        [-1, 1].forEach(function (d) { CO.draw(board, [[[d * 2.5, a], [d * (2.5 + w), a], [d * (2.5 + w), b], [d * 2.5, b], [d * 2.5, a]]], { color: C.text, width: 1, fill: C.green, opacity: 0.45 }); });
        CO.text(board, [-4.3 - 0.3, (a + b) / 2], q.t + ' mm', C.green, { fontSize: 13, anchorX: 'right' });
      });
      var pm = r.p;
      CO.draw(board, [[[4.6, 10], [4.6, 0], [8.2, 0], [4.6, 10]]], { color: C.purple, width: 2, fill: C.purple, opacity: 0.2 });
      CO.text(board, [6.4, -0.8], so(pm, 3) + ' MPa', C.purple, { fontSize: 14 });
      CO.text(board, [6.2, 10.7], 'áp suất p', C.purple, { fontSize: 14 });
      CO.text(board, [0, 10.7], 'H = ' + so(st.H, 1) + ' m', C.blue, { fontSize: 14 });
      CO.text(board, [0, -0.8], 'D = ' + so(st.D, 1) + ' m', C.muted, { fontSize: 14 });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return Object.assign({}, st, tinh()); };
  });
})();
