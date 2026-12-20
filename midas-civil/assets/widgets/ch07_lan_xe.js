/* ch07_lan_xe.js — Làn thiết kế, hệ số làn m, vị trí bánh xe so với đá vỉa (Bài 1, Chương 7) */
(function () {
  'use strict';
  var CH7 = window.CH7 = window.CH7 || {};
  CH7.nLanes = function (B) { return Math.floor(B / 3.6 + 1e-9); };
  CH7.mpf = function (n) { return n <= 1 ? 1.2 : n === 2 ? 1.0 : n === 3 ? 0.85 : 0.65; };
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch07_lan_xe', function (ui, el) {
    var st = { B: 8, kerb: 1.5, n: 2, d: 0.4, yb: 4 };
    var g = ui.group('Mặt cắt ngang cầu');
    function num(label, key, mn, mx, step) {
      ui.number({ label: label, value: st[key], min: mn, max: mx, step: step, onChange: function (v) { st[key] = key === 'n' ? Math.max(1, Math.round(v)) : v; draw(); } }, g);
    }
    num('Bề rộng phần xe chạy B giữa hai đá vỉa (m)', 'B', 3.6, 24, 0.1);
    num('Số làn xếp xe n', 'n', 1, 6, 1);
    num('Khoảng từ đá vỉa trái đến mép làn trái d (m)', 'd', 0, 20, 0.05);
    num('Trục dầm xét cách đá vỉa trái (m)', 'yb', 0, 24, 0.1);
    num('Bề rộng lề bộ hành vẽ mỗi bên (m)', 'kerb', 0, 3, 0.1);
    var out = ui.readout([['N', 'Số làn thiết kế tối đa N = [B/3,6]'], ['m', 'Hệ số làn m (n làn)'], ['rest', 'Bề rộng còn dư B − 3,6·n'], ['wl', 'Bánh xe gần đá vỉa trái nhất'], ['wr', 'Bánh xe gần đá vỉa phải nhất'], ['e1', 'Làn 1: tim làn cách trục dầm'], ['en', 'Làn cuối: tim làn cách trục dầm']]);
    var K = MK.svg(ui, 600, 300, draw);
    function draw() {
      var C = K.C(); K.clear();
      var N = CH7.nLanes(st.B), n = Math.min(st.n, Math.max(N, 1));
      var dmax = Math.max(0, st.B - 3.6 * n), d = Math.min(Math.max(st.d, 0), dmax);
      var tot = st.B + 2 * st.kerb, s = 540 / tot, ox = 30 + st.kerb * s, yr = 170;
      function X(x) { return ox + x * s; }
      // mặt đường, lề
      K.poly([[X(0), yr], [X(st.B), yr], [X(st.B), yr + 14], [X(0), yr + 14]], { fill: C.concrete, stroke: C.border });
      if (st.kerb > 0) {
        K.poly([[X(-st.kerb), yr - 14], [X(0), yr - 14], [X(0), yr + 14], [X(-st.kerb), yr + 14]], { fill: C.panel, stroke: C.muted });
        K.poly([[X(st.B), yr - 14], [X(st.B + st.kerb), yr - 14], [X(st.B + st.kerb), yr + 14], [X(st.B), yr + 14]], { fill: C.panel, stroke: C.muted });
      }
      K.text(X(0), yr + 40, 'đá vỉa', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 });
      K.text(X(st.B), yr + 40, 'đá vỉa', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 });
      var minW = 99, i;
      for (i = 0; i < n; i++) {
        var a = d + 3.6 * i, c = a + 1.8;
        K.poly([[X(a), yr - 90], [X(a + 3.6), yr - 90], [X(a + 3.6), yr], [X(a), yr]], { fill: 'none', stroke: C.blue, 'stroke-dasharray': '6 4' });
        K.poly([[X(c - 1.5), yr - 70], [X(c + 1.5), yr - 70], [X(c + 1.5), yr], [X(c - 1.5), yr]], { fill: C.fillBlue, stroke: 'none' });
        K.circle(X(c - 0.9), yr - 8, 7, { fill: C.red }); K.circle(X(c + 0.9), yr - 8, 7, { fill: C.red });
        K.text(X(c), yr - 96, 'Làn ' + (i + 1), { 'text-anchor': 'middle', fill: C.blue, 'font-size': 18 });
      }
      var wl = d + 0.9, wr = st.B - (d + 3.6 * (n - 1) + 2.7);
      K.dim(X(0), X(d + 0.9), yr + 70, MK.f(wl, 2) + ' m', C.muted);
      K.dim(X(st.B - wr), X(st.B), yr + 70, MK.f(wr, 2) + ' m', C.muted);
      // trục dầm
      var yb = Math.min(Math.max(st.yb, 0), st.B);
      K.poly([[X(yb), yr + 16], [X(yb) - 9, yr + 36], [X(yb) + 9, yr + 36]], { fill: C.purple, stroke: 'none' });
      K.text(X(yb), yr + 62 + 24, 'trục dầm', { 'text-anchor': 'middle', fill: C.purple, 'font-size': 18 });
      var e1 = d + 1.8 - yb, en = d + 3.6 * (n - 1) + 1.8 - yb;
      out('N', N + ' làn' + (st.n > N ? ' (n đã bị hạ xuống ' + n + ')' : ''));
      out('m', MK.f(CH7.mpf(n), 2) + ' (n = ' + n + ')');
      out('rest', MK.f(st.B - 3.6 * n, 2) + ' m');
      out('wl', MK.f(wl, 2) + ' m ' + (wl >= 0.6 ? '(đạt, ≥ 0,6)' : '(vi phạm 0,6)'));
      out('wr', MK.f(wr, 2) + ' m ' + (wr >= 0.6 ? '(đạt, ≥ 0,6)' : '(vi phạm 0,6)'));
      out('e1', MK.f(Math.abs(e1), 2) + ' m, về phía ' + (e1 > 0 ? 'phải' : e1 < 0 ? 'trái' : 'trùng'));
      out('en', MK.f(Math.abs(en), 2) + ' m, về phía ' + (en > 0 ? 'phải' : en < 0 ? 'trái' : 'trùng'));
      st.res = { N: N, n: n, m: CH7.mpf(n), wl: wl, wr: wr, e1: e1, en: en };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
