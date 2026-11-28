(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch09_ghep_hinh', function (ui, el) {
    var D = { a: 3, b: 4, t: 0 };
    var st = { a: D.a, b: D.b, t: D.t, play: false };
    var sa = ui.slider({ label: 'Cạnh góc vuông a', min: 1, max: 8, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; layout(); refresh(); } });
    var sb = ui.slider({ label: 'Cạnh góc vuông b', min: 1, max: 8, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; layout(); refresh(); } });
    var stt = ui.slider({ label: 'Tiến trình ghép hình', min: 0, max: 1, step: 0.01, value: st.t, scale: 100, decimals: 0, unit: '%', onInput: function (v) { st.t = v; st.play = false; btn.textContent = '▶ Phát'; refresh(); } });
    var row = ui.row();
    var btn = ui.button(row, '▶ Phát', function () { if (st.t >= 1) { st.t = 0; } st.play = !st.play; btn.textContent = st.play ? '⏸ Dừng' : '▶ Phát'; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.t = 0; st.play = false; btn.textContent = '▶ Phát'; sa.set(st.a); sb.set(st.b); stt.set(0); layout(); refresh(); }, 'btn secondary');
    var out = ui.readout([['s2', 'Diện tích hình vuông lớn (a + b)²'], ['tri', 'Bốn tam giác: 4 · ½ab = 2ab'], ['c2', 'Phần còn lại, cách 1: c²'], ['ab', 'Phần còn lại, cách 2: a² + b²'], ['c', 'Cạnh huyền c']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 17, 17, -1], axis: false, grid: false, aria: 'Ghép bốn tam giác vuông bằng nhau vào hình vuông cạnh a + b theo hai cách' });
    var tris1, tris2, mot, polys = null, flip = null;
    function rot(p, th) { return [p[0] * Math.cos(th) - p[1] * Math.sin(th), p[0] * Math.sin(th) + p[1] * Math.cos(th)]; }
    function cen(P) { return [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3]; }
    function dd(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    function layout() {
      var a = st.a, b = st.b, s = a + b;
      tris1 = [[[0, 0], [a, 0], [0, b]], [[a, 0], [s, 0], [s, a]], [[s, a], [s, s], [b, s]], [[b, s], [0, s], [0, b]]];
      tris2 = [[[0, b], [b, b], [b, s]], [[0, b], [b, s], [0, s]], [[b, 0], [s, 0], [b, b]], [[s, 0], [s, b], [b, b]]];
      var perms = [];
      (function gen(cur, rest) { if (!rest.length) { perms.push(cur); return; } rest.forEach(function (x, i) { gen(cur.concat(x), rest.filter(function (_, j) { return j !== i; })); }); })([], [0, 1, 2, 3]);
      var best = null;
      perms.some(function (pm) {
        var res = [];
        for (var i = 0; i < 4; i++) {
          var P = tris1[i], Q = tris2[pm[i]], ok = -1;
          for (var k = 0; k < 3 && ok < 0; k++) {
            var Qk = [Q[k], Q[(k + 1) % 3], Q[(k + 2) % 3]];
            if (Math.abs(dd(P[0], P[1]) - dd(Qk[0], Qk[1])) < 1e-9 && Math.abs(dd(P[1], P[2]) - dd(Qk[1], Qk[2])) < 1e-9 && Math.abs(dd(P[2], P[0]) - dd(Qk[2], Qk[0])) < 1e-9) ok = k;
          }
          if (ok < 0) return false;
          var Qr = [Q[ok], Q[(ok + 1) % 3], Q[(ok + 2) % 3]];
          var gp = cen(P), gq = cen(Qr);
          var th = Math.atan2(Qr[1][1] - Qr[0][1], Qr[1][0] - Qr[0][0]) - Math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0]);
          th = Math.atan2(Math.sin(th), Math.cos(th));
          res.push({ P: P, gp: gp, gq: gq, th: th });
        }
        best = res; return true;
      });
      mot = best;
      fit();
    }
    function fit() {
      if (!(B && B.board)) return;
      var bd = B.board, s = st.a + st.b, w = bd.canvasWidth, h = bd.canvasHeight;
      if (!w || !h) return;
      var u = Math.min(w, h) / (s + 2.2), hw = w / (2 * u), hh = h / (2 * u);
      bd.setBoundingBox([s / 2 - hw, s / 2 + hh + 0.3, s / 2 + hw, s / 2 - hh + 0.3], false);
      bd.fullUpdate();
    }
    function vert(i, j) {
      var m = mot[i], t = st.t, g = [m.gp[0] + (m.gq[0] - m.gp[0]) * t, m.gp[1] + (m.gq[1] - m.gp[1]) * t];
      var v = rot([m.P[j][0] - m.gp[0], m.P[j][1] - m.gp[1]], m.th * t);
      return [g[0] + v[0], g[1] + v[1]];
    }
    function refresh() {
      var a = st.a, b = st.b, c = Math.hypot(a, b);
      out('s2', f((a + b) * (a + b))); out('tri', f(2 * a * b)); out('c2', f(c * c)); out('ab', f(a * a + b * b)); out('c', f(c));
      if (B && B.board) {
        var t0 = st.t < 0.5;
        if (polys && flip !== t0) { polys[0].setAttribute({ visible: t0 }); polys[1].setAttribute({ visible: !t0 }); polys[2].setAttribute({ visible: !t0 }); flip = t0; B.board.fullUpdate(); }
        else B.board.update();
      }
    }
    function draw(board, C) {
      layout();
      var a = function () { return st.a; }, b = function () { return st.b; }, s = function () { return st.a + st.b; };
      board.create('polygon', [[0, 0], [s, 0], [s, s], [0, s]], { vertices: { visible: false }, borders: { strokeColor: C.text, strokeWidth: 2 }, fillColor: 'none', highlight: false, hasInnerPoints: false });
      var cPoly = board.create('polygon', [[a, 0], [s, a], [b, s], [0, b]], { vertices: { visible: false }, borders: { strokeColor: C.green, strokeWidth: 2 }, fillColor: C.fillGreen, highlight: false, hasInnerPoints: false });
      var aPoly = board.create('polygon', [[b, b], [s, b], [s, s], [b, s]], { vertices: { visible: false }, borders: { strokeColor: C.blue, strokeWidth: 2 }, fillColor: C.fillBlue, highlight: false, hasInnerPoints: false });
      var bPoly = board.create('polygon', [[0, 0], [b, 0], [b, b], [0, b]], { vertices: { visible: false }, borders: { strokeColor: C.orange, strokeWidth: 2 }, fillColor: C.fillOrange, highlight: false, hasInnerPoints: false });
      var cols = [C.fillPurple, C.fillPurple, C.fillPurple, C.fillPurple];
      for (var i = 0; i < 4; i++) {
        (function (i) {
          var pts = [0, 1, 2].map(function (j) { return board.create('point', [function () { return vert(i, j)[0]; }, function () { return vert(i, j)[1]; }], { visible: false, fixed: true, withLabel: false }); });
          board.create('polygon', pts, { vertices: { visible: false }, borders: { strokeColor: C.purple, strokeWidth: 2 }, fillColor: C.fillPurple, fillOpacity: 0.9, highlight: false, hasInnerPoints: false });
        })(i);
      }
      var lab = board.create('text', [function () { return (st.a + st.b) / 2; }, function () { return st.a + st.b + 0.5; }, function () { return st.t < 0.5 ? 'Phần trống: c²' : 'Phần trống: a² và b²'; }], { fontSize: 14, color: C.text, fixed: true, anchorX: 'middle' });
      polys = [cPoly, aPoly, bPoly];
      flip = null; refresh();
    }
    if (B) B.build(draw);
    layout(); refresh();
    if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe(ui.stage);
    var last = 0;
    ui.loop(function (now) {
      if (st.play) {
        var dt = last ? Math.min(60, now - last) : 16;
        st.t = Math.min(1, st.t + dt / 4000);
        if (st.t >= 1) { st.play = false; btn.textContent = '▶ Phát'; }
        stt.set(st.t); refresh();
      }
      last = now;
    });
    el.__debug = function () { return st; };
  });
})();
