/* ch04_chung.js — Phần vẽ dùng chung của các widget chương 4 (nạp sau co, kc). window.CH04 */
(function () {
  'use strict';
  var H = 1.3, YV = -3.7, YM = -7.3;
  var CH = {};
  CH.clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* Mô hình giải: m là mô hình để vẽ; nếu có khớp (m.khop) thì phản lực gối phải được tính từ phần bên phải khớp */
  CH.solve = function (m) {
    if (!m.khop) return KC.beam(m);
    var h = m.khop[0], L = m.L, S = 0;
    (m.P || []).forEach(function (p) { if (p[0] > h) S += p[1] * (p[0] - h); });
    (m.q || []).forEach(function (q) {
      var a = Math.max(h, q[0]), b = q[1]; if (b - a < 1e-9) return;
      var w = function (x) { return q[2] + (q[3] - q[2]) * (x - q[0]) / (q[1] - q[0]); }, t = CO.trap(a, b, w(a), q[3]);
      S += t.R * (t.x - h);
    });
    (m.M0 || []).forEach(function (c) { if (c[0] > h) S -= c[1]; });
    var RB = S / (L - h), o = { L: L, fixed: 0, q: m.q, M0: m.M0, P: (m.P || []).concat([[L, -RB]]) }, B = KC.beam(o);
    B.RB = RB; return B;
  };
  CH.ex = function (B, c) {          // giá trị lớn nhất, nhỏ nhất của V (c = 'V') hoặc M
    var mx = { x: 0, v: 0 }, mn = { x: 0, v: 0 }, L = B.L;
    B.xs.concat(B.zeros).forEach(function (x) {
      [-1, 1].forEach(function (s) {
        if ((x <= 0 && s < 0) || (x >= L && s > 0)) return;
        var v = B[c](x, s); if (v > mx.v + 1e-9) mx = { x: x, v: v }; if (v < mn.v - 1e-9) mn = { x: x, v: v };
      });
    });
    return { max: mx, min: mn };
  };
  CH.points = function (B, c, x0, x1) {   // đường V hoặc M trên [x0, x1]
    var p = [], xs = B.xs, i, k, a, b, x;
    for (i = 0; i < xs.length - 1; i++) {
      a = Math.max(x0, xs[i]); b = Math.min(x1, xs[i + 1]); if (b - a < 1e-9) continue;
      for (k = 0; k <= 24; k++) { x = a + (b - a) * k / 24; p.push([x, B[c](x, k === 24 ? -1 : 1)]); }
    }
    return p;
  };
  /* Vẽ dầm + tải tại y = 0. get(): mô hình để vẽ. X: x thật → tọa độ hình */
  CH.beam = function (board, C, get, X, y0, o) {
    o = o || {}; y0 = y0 || 0;
    var wmax = function () { return Math.max.apply(null, [1e-9].concat((get().q || []).map(function (q) { return Math.max(q[2], q[3]); }))); };
    var qtop = function (x) { var v = 0; (get().q || []).forEach(function (q) { if (x >= q[0] - 1e-9 && x <= q[1] + 1e-9 && q[1] > q[0]) v = Math.max(v, q[2] + (q[3] - q[2]) * (x - q[0]) / (q[1] - q[0])); }); return 0.75 * v / wmax(); };
    CO.draw(board, CO.shape.bar([0, y0], [10, y0], 0.18), { color: C.text, fill: C.muted, opacity: 0.3 });
    CO.draw(board, function () {
      var m = get(), L = [];
      if (m.fixed != null) L = L.concat(CO.shape.fixed([X(m.fixed), y0], 0.75, m.fixed > 0 ? 180 : 0));
      if (m.A != null) L = L.concat(CO.shape.pin([X(m.A), y0 - 0.09], 0.55));
      if (m.B != null) L = L.concat(CO.shape.roller([X(m.B), y0 - 0.09], 0.55));
      (m.roller || []).forEach(function (x) { L = L.concat(CO.shape.roller([X(x), y0 - 0.09], 0.55)); });
      (m.khop || []).forEach(function (x) { L = L.concat(CO.shape.circle([X(x), y0], 0.16)); });
      return L;
    }, { color: C.muted, width: 2 });
    [0, 1].forEach(function (i) {
      CO.draw(board, function () {
        var q = (get().q || [])[i]; if (!q || q[1] - q[0] < 1e-6 || Math.max(q[2], q[3]) < 1e-6) return [];
        return CO.shape.dist(X(q[0]), X(q[1]), y0 + 0.09, [q[2], q[3]], 0.75 / wmax(), 8);
      }, { color: C.blue, width: 1.4 });
      CO.text(board, function () { var q = (get().q || [])[i]; if (!q) return [0, 50]; var u = q[2] === q[3] ? 0.5 : q[3] > q[2] ? 0.85 : 0.15, x = q[0] + u * (q[1] - q[0]); return [X(x), y0 + 0.09 + qtop(x) + 0.33]; },
        function () { var q = (get().q || [])[i]; return q && q[1] - q[0] > 1e-6 && Math.max(q[2], q[3]) > 1e-6 ? CO.s(Math.max(q[2], q[3]), 1) + ' kN/m' : ''; }, C.blue);
    });
    [0, 1].forEach(function (i) {
      var P = function () { return (get().P || [])[i] || [0, 0]; };
      var y = function () { return y0 + 0.09 + qtop(P()[0]); };
      if (!o.khongP) {
        CO.force(board, function () { return [X(P()[0]), y()]; }, function () { return [0, -P()[1]]; }, C.blue, { into: true, scale: 0.001 });
        CO.draw(board, function () { var p = P(); if (Math.abs(p[1]) < 1e-6) return []; var x = X(p[0]), a = [x, y()], b = [x, y() + 1.15]; return p[1] > 0 ? [[b, a]].concat(CO.shape.head(a, [0, -1], 0.28)) : [[a, b]].concat(CO.shape.head(b, [0, 1], 0.28)); }, { color: C.blue, width: 3.2 });
        CO.text(board, function () { return [X(P()[0]), y() + 1.45]; }, function () { return Math.abs(P()[1]) > 1e-6 ? CO.s(Math.abs(P()[1]), 1) + ' kN' : ''; }, C.blue);
      }
    });
    var M0 = function () { return (get().M0 || [])[0] || [0, 0]; };
    CO.draw(board, function () { var c = M0(); return Math.abs(c[1]) < 1e-6 ? [] : CO.shape.moment([X(c[0]), y0], 0.55, c[1]); }, { color: C.purple, width: 3 });
    CO.text(board, function () { return [X(M0()[0]), y0 - 0.95]; }, function () { return Math.abs(M0()[1]) > 1e-6 ? CO.s(Math.abs(M0()[1]), 1) + ' kN·m' : ''; }, C.purple);
    var ten = function (x, s) { var m = get(); if (s === 'A') return m.fixed != null ? m.fixed : m.A; if (s === 'B') return m.B != null ? m.B : (m.roller || [])[0]; return (m.khop || [])[0]; };
    ['A', 'B', 'C'].forEach(function (s) {
      CO.text(board, function () { var x = ten(0, s); if (x == null) return [0, 50]; var m = get(), ph = x > m.L / 2; return s === 'C' ? [X(x), y0 - 0.5] : [X(x) + (ph ? 0.75 : -0.75), y0 - 0.3]; }, function () { return ten(0, s) == null ? '' : s; }, C.text);
    });
  };
  /* Bảng vẽ chồng: dầm, biểu đồ V, biểu đồ M.
     get() → {m: mô hình vẽ, B: kết quả, x: vị trí con trỏ | null, den: chỉ vẽ tới đây, lat: M dương lên trên, giua: [x1, x2] tô diện tích} */
  CH.stack = function (ui, get, o) {
    o = o || {};
    var X = function (x) { return x * 10 / get().m.L; };
    var yb = o.noM ? -9.2 : -11.5;
    var H = o.noM ? 2.2 : 1.3, YV = o.noM ? -4.8 : -3.7;
    var B = GeoWidget.board2d(ui, { bbox: [-1.9, 2.5, 11.1, yb], ratio: o.noM ? 0.9 : 1.08, maxH: 680, aria: o.aria || 'Dầm, biểu đồ lực cắt và mômen uốn', hint: 'Cuộn để phóng to · Shift + kéo để dời' });
    function draw(board, C) {
      CH.beam(board, C, function () { return get().m; }, X, 0);
      var ds = [['V', YV, function () { return 1; }, C.green, 'V']];
      if (!o.noM) ds.push(['M', YM, function () { return get().lat ? 1 : -1; }, C.purple, 'M']);
      ds.forEach(function (d) {
        var c = d[0], y0 = d[1], col = d[3];
        var k = function () { var e = CH.ex(get().B, c), mx = Math.max(e.max.v, -e.min.v, 1e-9); return d[2]() * H / mx; };
        var den = function () { var s = get(); return s.den == null ? s.m.L : s.den; };
        var duong = function (a, b) { var kk = k(); return CH.points(get().B, c, a, b).map(function (p) { return [X(p[0]), y0 + kk * p[1]]; }); };
        CO.draw(board, function () { var l = duong(0, den()); if (!l.length) return []; return [[[0, y0]].concat(l, [[l[l.length - 1][0], y0]])]; }, { color: col, width: 2.4, fill: col, opacity: 0.14 });
        CO.draw(board, function () { var g = get().giua; if (!g || g[1] - g[0] < 1e-6) return []; var l = duong(g[0], g[1]); return [[[X(g[0]), y0]].concat(l, [[X(g[1]), y0], [X(g[0]), y0]])]; }, { color: col, width: 1, fill: col, opacity: 0.4 });
        CO.draw(board, [[[0, y0], [10, y0]]], { color: C.muted, width: 1.4 });
        CO.text(board, [-0.6, y0], d[4], col, { fontSize: 16 });
        ['max', 'min'].forEach(function (w) {
          var e = function () { return CH.ex(get().B, c)[w]; };
          var vis = function () { var v = e(); return Math.abs(v.v) > 1e-6 && v.x <= den() + 1e-9; };
          CO.text(board, function () { var v = e(); return [CH.clamp(X(v.x), 0.35, 9.65), y0 + k() * v.v + (k() * v.v > 0 ? 0.36 : -0.36)]; }, function () { return vis() ? CO.s(e().v, 2) : ''; }, col);
        });
      });
      CO.draw(board, function () { var x = get().x; return x == null ? [] : [[[X(x), 1], [X(x), o.noM ? YV - 2.7 : YM - 1.9]]]; }, { color: C.red, width: 1.6, dash: 3 });
      CO.text(board, function () { var x = get().x; return x == null ? [0, 50] : [CH.clamp(X(x), 0.6, 9.4), o.noM ? YV - 3.2 : YM - 2.45]; }, function () { var x = get().x; return x == null ? '' : 'x = ' + CO.s(x, 2) + ' m'; }, C.red);
      if (o.them) o.them(board, C, X);
    }
    B && B.build(draw);
    return { api: B, update: function () { B && B.board.update(); } };
  };
  /* ---------- Dùng cho hoạt hình ---------- */
  CH.aBeam = function (S, K, a, b, o) {         // đoạn dầm từ a tới b (tọa độ hình; a, b có thể là hàm trả [x, y])
    var f = function (p) { return typeof p === 'function' ? p() : p; };
    return S.polygon(function () { var p = f(a), q = f(b); return [[p[0], p[1] + 0.12], [q[0], q[1] + 0.12], [q[0], q[1] - 0.12], [p[0], p[1] - 0.12]]; }, Object.assign({ color: K.white, width: 2, fill: K.grey, fillOpacity: 0.35 }, o));
  };
  CH.aShape = function (S, lines, o) { return CO.anim(S, lines, o); };
  CH.aDist = function (S, K, x1, x2, y, h, n) { return CO.anim(S, CO.shape.dist(x1, x2, y + 0.12, [1, 1], h, n || 8), { color: K.blue, width: 2 }); };
  window.CH04 = CH;
})();
