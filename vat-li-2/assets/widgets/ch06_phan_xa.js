/* ch06_phan_xa.js — Xung sóng phản xạ ở đầu cố định / đầu tự do và truyền qua chỗ nối hai dây.
   Hệ số phản xạ r = (v2 − v1)/(v2 + v1), hệ số truyền t = 2v2/(v1 + v2) = 1 + r. Tần số không đổi, v và λ đổi. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var X0 = 1, XJ = 6, XEND = 10, WD = 0.4, SHOW = 6000;
  GeoWidget.register('ch06_phan_xa', function (ui, el) {
    var D0 = { mode: 'noi', T: 36, mu1: 10, mu2: 40, fr: 20, A: 3, p: 0 };
    var st = { mode: D0.mode, T: D0.T, mu1: D0.mu1, mu2: D0.mu2, fr: D0.fr, A: D0.A, p: D0.p, playing: false, last: 0 };
    function v1() { return Math.sqrt(st.T / (st.mu1 * 1e-3)); }
    function v2() { return st.mode === 'noi' ? Math.sqrt(st.T / (st.mu2 * 1e-3)) : v1(); }
    function rr() { return st.mode === 'co_dinh' ? -1 : st.mode === 'tu_do' ? 1 : (v2() - v1()) / (v2() + v1()); }
    function tt() { return st.mode === 'noi' ? 2 * v2() / (v1() + v2()) : 0; }
    function amp() { return st.A / 5; }
    function ta() { return (XJ - X0) / v1(); }
    function tTot() { return ta() + (st.mode === 'noi' ? 4 / v2() : 4 / v1()); }
    function tm() { return st.p / 100 * tTot(); }
    function g(u, w) { return Math.exp(-(u / w) * (u / w)); }
    function yAt(x) {
      var t = tm(), xc = X0 + v1() * t, xr = 2 * XJ - xc;
      if (x <= XJ) return amp() * (g(x - xc, WD) + rr() * g(x - xr, WD));
      if (st.mode !== 'noi') return NaN;
      var tau = t - ta(); if (tau <= 0) return 0;
      return amp() * tt() * g(x - XJ - v2() * tau, WD * v2() / v1());
    }
    var sel = ui.select({ label: 'Kiểu biên', value: st.mode, options: [['noi', 'Chỗ nối hai dây (dây 1 nhẹ, dây 2 nặng)'], ['co_dinh', 'Đầu cố định'], ['tu_do', 'Đầu tự do']], onChange: function (x) { st.mode = x; st.playing = false; B.build(draw); refresh(); } });
    var s1 = ui.slider({ label: 'Lực căng T (chung hai dây)', min: 4, max: 100, step: 1, value: st.T, decimals: 0, unit: 'N', onInput: function (x) { st.T = x; refresh(); } });
    var s2 = ui.slider({ label: 'Dây 1: μ₁', min: 2, max: 100, step: 1, value: st.mu1, decimals: 0, unit: 'g/m', onInput: function (x) { st.mu1 = x; refresh(); } });
    var s3 = ui.slider({ label: 'Dây 2: μ₂ (chỉ khi có chỗ nối)', min: 2, max: 200, step: 1, value: st.mu2, decimals: 0, unit: 'g/m', onInput: function (x) { st.mu2 = x; refresh(); } });
    var s4 = ui.slider({ label: 'Tần số sóng f (không đổi qua chỗ nối)', min: 5, max: 100, step: 1, value: st.fr, decimals: 0, unit: 'Hz', onInput: function (x) { st.fr = x; refresh(); } });
    var s5 = ui.slider({ label: 'Biên độ xung tới', min: 1, max: 5, step: 0.5, value: st.A, decimals: 1, unit: 'cm', onInput: function (x) { st.A = x; refresh(); } });
    var s6 = ui.slider({ label: 'Tiến trình', min: 0, max: 100, step: 1, value: st.p, decimals: 0, unit: '%', onInput: function (x) { st.p = x; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { if (st.p >= 100) st.p = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.mode = D0.mode; sel.value = D0.mode; st.T = D0.T; st.mu1 = D0.mu1; st.mu2 = D0.mu2; st.fr = D0.fr; st.A = D0.A; st.p = D0.p; s1.set(D0.T); s2.set(D0.mu1); s3.set(D0.mu2); s4.set(D0.fr); s5.set(D0.A); s6.set(D0.p); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['v1', 'Tốc độ v₁ ở dây 1'], ['v2', 'Tốc độ v₂ ở dây 2'], ['lam', 'Bước sóng λ₁ ; λ₂'], ['r', 'Hệ số phản xạ r (biên độ)'], ['t', 'Hệ số truyền t'], ['yr', 'Xung phản xạ'], ['ref', 'Biên độ phản xạ ; truyền']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 2.2, 11, -2.2], axis: false, grid: false, keepAspect: false, ratio: 0.5, aria: 'Xung phản xạ và truyền qua chỗ nối', hint: 'Bấm ▶ Phát hoặc kéo thanh "Tiến trình". Đổi kiểu biên để so sánh xung phản xạ đảo hay không đảo' });
    function refresh() {
      var a = v1(), b = v2(), r = rr();
      out('v1', f(a, 1) + ' m/s');
      out('v2', st.mode === 'noi' ? f(b, 1) + ' m/s' : '— (không có dây 2)');
      out('lam', st.mode === 'noi' ? f(a / st.fr, 2) + ' m ; ' + f(b / st.fr, 2) + ' m' : f(a / st.fr, 2) + ' m ; —');
      out('r', f(r, 3));
      out('t', st.mode === 'noi' ? f(tt(), 3) : '0 (không truyền)');
      out('yr', r < -1e-9 ? 'đảo ngược (ngược pha)' : r > 1e-9 ? 'cùng phía (cùng pha)' : 'không phản xạ');
      out('ref', f(Math.abs(r) * st.A, 2) + ' cm ; ' + (st.mode === 'noi' ? f(tt() * st.A, 2) + ' cm' : '0'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      board.create('segment', [[0, 0], [11, 0]], at(C.muted, 1, 2));
      board.create('curve', [function (x) { return x; }, function (x) { var y = yAt(x); return isNaN(y) ? 0 : y; }, 0, function () { return st.mode === 'noi' ? XEND : XJ; }], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false, numberPoints: 500 });
      if (st.mode === 'noi') {
        board.create('segment', [[XJ, -1.3], [XJ, 1.3]], at(C.orange, 2, 2));
        board.create('text', [XJ - 2.2, 1.9, 'dây 1 (nhẹ)'], { color: C.text, fontSize: 13, fixed: true });
        board.create('text', [XJ + 0.4, 1.9, 'dây 2 (nặng)'], { color: C.text, fontSize: 13, fixed: true });
      } else if (st.mode === 'co_dinh') {
        board.create('segment', [[XJ, -1.5], [XJ, 1.5]], at(C.red, 6));
        board.create('text', [XJ - 2.6, 1.9, 'đầu cố định (tường)'], { color: C.text, fontSize: 13, fixed: true });
      } else {
        board.create('segment', [[XJ, -1.5], [XJ, 1.5]], at(C.green, 3));
        board.create('point', [XJ, function () { var y = yAt(XJ); return isNaN(y) ? 0 : y; }], { size: 6, color: C.green, name: '', fixed: true, highlight: false });
        board.create('text', [XJ - 3, 1.9, 'đầu tự do (vòng trượt trên thanh)'], { color: C.text, fontSize: 13, fixed: true });
      }
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.p = Math.min(100, st.p + (now - st.last) / SHOW * 100); st.last = now;
        s6.set(st.p); if (st.p >= 100) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { mode: st.mode, v1: v1(), v2: v2(), r: rr(), t: tt(), p: st.p, y: yAt(2) }; };
  });
})();
