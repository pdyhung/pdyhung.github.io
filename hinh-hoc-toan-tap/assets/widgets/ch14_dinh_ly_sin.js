/* ch14_dinh_ly_sin.js — Bài 1: định lý sin. Kéo đỉnh, kiểm chứng a/sin A = b/sin B = c/sin C = 2R. Đỉnh A đặt ở gốc, B trên trục hoành. Nhập Cạnh, Cạnh, Góc hoặc kéo đỉnh B, C. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var RAD = Math.PI / 180;
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function setBB(B, bb) {
    var bd = B.board, w = bd.canvasWidth || 500, h = bd.canvasHeight || 360;
    var x0 = bb[0], y1 = bb[1], x1 = bb[2], y0 = bb[3], sx = (x1 - x0) / w, sy = (y1 - y0) / h, e;
    if (sx > sy) { e = (sx * h - (y1 - y0)) / 2; y0 -= e; y1 += e; } else { e = (sy * w - (x1 - x0)) / 2; x0 -= e; x1 += e; }
    bd.setBoundingBox([x0, y1, x1, y0], false);
  }
  GeoWidget.register('ch14_dinh_ly_sin', function (ui, el) {
    var NM = ["A","B","C"];
    var D = {"p":7,"q":5,"t":60};
    var st = { p: D.p, q: D.q, t: D.t, circ: true };
    function V() { return [[0, 0], [st.p, 0], [st.q * Math.cos(st.t * RAD), st.q * Math.sin(st.t * RAD)]]; }
    function T() {
      var v = V(), d = function (i, j) { return Math.hypot(v[i][0] - v[j][0], v[i][1] - v[j][1]); };
      var s = [d(1, 2), d(0, 2), d(0, 1)], o = {}, i;
      var ang = function (i) { var j = (i + 1) % 3, k = (i + 2) % 3; return Math.acos(Math.max(-1, Math.min(1, (s[j] * s[j] + s[k] * s[k] - s[i] * s[i]) / (2 * s[j] * s[k])))) / RAD; };
      for (i = 0; i < 3; i++) { o[NM[i]] = ang(i); o[NM[i].toLowerCase()] = s[i]; }
      o.S = st.p * st.q * Math.sin(st.t * RAD) / 2; o.v = v;
      return o;
    }
    var sp = ui.slider({ label: 'Cạnh c = AB', min: 1, max: 10, step: 0.1, value: st.p, decimals: 1, onInput: function (v) { st.p = v; rebuild(); } });
    var sq = ui.slider({ label: 'Cạnh b = AC', min: 1, max: 10, step: 0.1, value: st.q, decimals: 1, onInput: function (v) { st.q = v; rebuild(); } });
    var stt = ui.slider({ label: 'Góc A', min: 10, max: 170, step: 1, value: st.t, decimals: 0, unit: '°', onInput: function (v) { st.t = v; rebuild(); } });
    var row = ui.row();
    ui.checkbox('Hiện đường tròn ngoại tiếp', true, function (v) { st.circ = v; rebuild(); }, row);
    ui.button(row, '↺ Đặt lại', function () { st.p = D.p; st.q = D.q; st.t = D.t; sp.set(st.p); sq.set(st.q); stt.set(st.t); rebuild(); }, 'btn secondary');
    var out = ui.readout([["a","a = BC"],["b","b = AC"],["c","c = AB"],["A","Góc A"],["B","Góc B"],["C","Góc C"],["ra","a / sin A"],["rb","b / sin B"],["rc","c / sin C"],["R","Bán kính R"]]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 8, 10, -2], axis: false, grid: false, ratio: 0.8, aria: 'Tam giác ABC với đường tròn ngoại tiếp, kiểm chứng định lý sin' });
    function fill() { var t = T(); var s = function (d) { return Math.sin(d * RAD); }; return [['a', f(t.a, 3)], ['b', f(t.b, 3)], ['c', f(t.c, 3)], ['A', f(t.A) + '°'], ['B', f(t.B) + '°'], ['C', f(t.C) + '°'], ['ra', f(t.a / s(t.A), 3)], ['rb', f(t.b / s(t.B), 3)], ['rc', f(t.c / s(t.C), 3)], ['R', f(t.a / s(t.A) / 2, 3)]]; }
    function refresh() { fill().forEach(function (kv) { out(kv[0], kv[1]); }); }
    function fit() {
      if (!B || !B.board) return;
      var v = V(), xs = [v[0][0], v[1][0], v[2][0]], ys = [v[0][1], v[1][1], v[2][1]];
      if (st.circ) { var cc = circ(); xs.push(cc[0] - cc[2], cc[0] + cc[2]); ys.push(cc[1] - cc[2], cc[1] + cc[2]); }
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), m = 0.3 * Math.max(x1 - x0, y1 - y0, 3);
      setBB(B, [x0 - m, y1 + m, x1 + m, y0 - m]);
    }
    function circ() { var v = V(), x = v[2][0], y = v[2][1], cy = (x * x + y * y - st.p * x) / (2 * y), cx = st.p / 2; return [cx, cy, Math.hypot(cx, cy)]; }
    function rebuild() { if (B) { B.build(draw); fit(); } refresh(); }
    function draw(board, C) {
      var v = V();
      var P0 = board.create('point', v[0], { name: NM[0], fixed: true, size: 3, color: C.muted, label: { offset: [-14, -14] } });
      var P1 = board.create('point', v[1], { name: NM[1], size: 5, color: C.blue, label: { offset: [6, -14] } });
      var P2 = board.create('point', v[2], { name: NM[2], size: 5, color: C.orange, label: { offset: [-4, 10] } });
      var P = [P0, P1, P2];
      board.create('polygon', P, { fillColor: C.fillBlue, fillOpacity: 1, borders: { visible: false }, vertices: { visible: false }, fixed: true, highlight: false });
      var cols = [C.blue, C.orange, C.green];
      [[1, 2], [0, 2], [0, 1]].forEach(function (e, i) { board.create('segment', [P[e[0]], P[e[1]]], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false }); });
      var cen = function () { return [(P0.X() + P1.X() + P2.X()) / 3, (P0.Y() + P1.Y() + P2.Y()) / 3]; };
      [[1, 2], [0, 2], [0, 1]].forEach(function (e, i) {
        var lx = function () { var m = (P[e[0]].X() + P[e[1]].X()) / 2; return m + 0.2 * (m - cen()[0]); };
        var ly = function () { var m = (P[e[0]].Y() + P[e[1]].Y()) / 2; return m + 0.2 * (m - cen()[1]); };
        board.create('text', [lx, ly, function () { return NM[i].toLowerCase() + ' = ' + f(T()[NM[i].toLowerCase()]); }], { strokeColor: C.text, fixed: true, anchorX: 'middle', anchorY: 'middle' });
      });
      var rad = function () { var t = T(); return 0.18 * Math.min(t.a, t.b, t.c); };
      [0, 1, 2].forEach(function (i) {
        var j = (i + 1) % 3, k = (i + 2) % 3;
        board.create('nonreflexangle', [P[j], P[i], P[k]], { radius: rad, name: function () { return f(T()[NM[i]], 1) + '°'; }, fillColor: C.fillGreen, strokeColor: C.green, fixed: true, label: { strokeColor: C.green } });
      });
      if (st.circ) { board.create('circle', [[function () { return circ()[0]; }, function () { return circ()[1]; }], function () { return circ()[2]; }], { strokeColor: C.purple, strokeWidth: 2, fixed: true, highlight: false }); board.create('point', [function () { return circ()[0]; }, function () { return circ()[1]; }], { name: 'O', size: 2, color: C.purple, fixed: true }); }

      P1.on('drag', function () { st.p = Math.min(10, Math.max(1, r1(P1.X()))); P1.moveTo([st.p, 0]); sp.set(st.p); refresh(); });
      P2.on('drag', function () {
        st.q = Math.min(10, Math.max(1, r1(Math.hypot(P2.X(), P2.Y()))));
        st.t = Math.min(170, Math.max(10, Math.round(Math.atan2(P2.Y(), P2.X()) / RAD)));
        P2.moveTo([st.q * Math.cos(st.t * RAD), st.q * Math.sin(st.t * RAD)]);
        sq.set(st.q); stt.set(st.t); refresh();
      });
      P1.on('up', fit); P2.on('up', fit);
    }
    if (B) { B.build(draw); fit(); }
    refresh();
    el.__debug = function () { return { st: st, t: T() }; };
  });
})();
