/* ch03_tau_luon.js — Xe trên đường ray tàu lượn y = 3 + 3cos(πx/8), 0 ≤ x ≤ 16 (m). Biểu đồ cột năng lượng K, U, nhiệt, tổng. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var G = 9.8, TMAX = 20, DT = 0.01, SUB = 10;
  function Y(x) { return 3 + 3 * Math.cos(Math.PI * x / 8); }
  function dY(x) { return -3 * Math.PI / 8 * Math.sin(Math.PI * x / 8); }
  GeoWidget.register('ch03_tau_luon', function (ui, el) {
    var D0 = { m: 2, h0: 5, fk: 0, t: 0 };
    var st = { m: D0.m, h0: D0.h0, fk: D0.fk, t: D0.t, playing: false, last: 0 };
    var cache = null;
    function x0() { return 8 * Math.acos((st.h0 - 3) / 3) / Math.PI; }
    function E0() { return st.m * G * st.h0; }
    function sim() {
      var n = Math.round(TMAX / DT), xs = new Array(n + 1), ss = new Array(n + 1);
      var x = x0(), u = 0, s = 0, eps = st.fk / st.m, h = DT / SUB;
      xs[0] = x; ss[0] = 0;
      for (var i = 1; i <= n; i++) {
        for (var j = 0; j < SUB; j++) {
          var sl = dY(x), q = Math.sqrt(1 + sl * sl), sinp = sl / q, cosp = 1 / q, a;
          if (u === 0) { var net = -G * sinp; if (Math.abs(net) <= eps) { a = 0; } else { a = net - eps * (net > 0 ? 1 : -1); } }
          else a = -G * sinp - eps * (u > 0 ? 1 : -1);
          var un = u + a * h;
          if (u !== 0 && u * un <= 0) { un = (Math.abs(G * sinp) <= eps) ? 0 : un; if (un === 0 && u !== 0) { u = 0; continue; } }
          u = un; x += u * cosp * h; s += Math.abs(u) * h;
          if (x < 0) { x = 0; u = 0; } if (x > 16) { x = 16; u = 0; }
        }
        xs[i] = x; ss[i] = s;
      }
      cache = { xs: xs, ss: ss };
    }
    function at(t) {
      if (!cache) sim();
      var i = Math.max(0, Math.min(cache.xs.length - 1, Math.round(t / DT)));
      var x = cache.xs[i], s = cache.ss[i], y = Y(x), U = st.m * G * y, Eth = st.fk * s, K = Math.max(0, E0() - U - Eth);
      return { x: x, y: y, s: s, U: U, Eth: Eth, K: K, v: Math.sqrt(2 * K / st.m) };
    }
    function bottomSpeed() {
      if (!cache) sim();
      for (var i = 0; i < cache.xs.length; i++) { if (cache.xs[i] >= 8) { var a = at(i * DT); return a.v; } }
      return null;
    }
    function inv() { cache = null; }
    var sM = ui.slider({ label: 'Khối lượng xe m', min: 0.5, max: 20, step: 0.5, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; inv(); refresh(); } });
    var sH = ui.slider({ label: 'Độ cao thả h₀', min: 0.5, max: 5.5, step: 0.1, value: st.h0, decimals: 1, unit: 'm', onInput: function (v) { st.h0 = v; inv(); refresh(); } });
    var sF = ui.slider({ label: 'Lực ma sát trượt f_k (0 = không ma sát)', min: 0, max: 20, step: 0.1, value: st.fk, decimals: 1, unit: 'N', onInput: function (v) { st.fk = v; inv(); refresh(); } });
    var sT = ui.slider({ label: 'Thời điểm t', min: 0, max: TMAX, step: 0.01, value: st.t, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Thả xe', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.m = D0.m; st.h0 = D0.h0; st.fk = D0.fk; st.t = D0.t; sM.set(D0.m); sH.set(D0.h0); sF.set(D0.fk); sT.set(D0.t); inv(); refresh(); }, 'btn secondary');
    var out = ui.readout([['E0', 'Cơ năng ban đầu E₀ = mgh₀'], ['vb', 'Tốc độ khi qua đáy lần đầu'], ['t', 'Thời điểm t'], ['y', 'Độ cao y'], ['v', 'Tốc độ v'], ['K', 'Động năng K'], ['U', 'Thế năng U = mgy (gốc ở đáy)'], ['KU', 'Cơ năng K + U'], ['Eth', 'Nhiệt tỏa ra E_th = f_k · s'], ['E', 'Tổng K + U + E_th']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 12, 27.5, -2], axis: false, grid: false, ratio: 0.5, maxH: 420, aria: 'Đường ray tàu lượn với xe và biểu đồ cột năng lượng K, U, nhiệt, tổng', hint: 'Bấm ▶ Thả xe hoặc kéo thanh t · Cuộn để phóng to' });
    function fit() {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight, w = 29.5, h = 10.6;
      if (w / h > A) h = w / A; else w = h * A;
      B.board.setBoundingBox([-1.2, -3.0 + h, -1.2 + w, -3.0], true);
    }
    function refresh() {
      var a = at(st.t), vb = bottomSpeed();
      out('E0', f(E0()) + ' J'); out('vb', vb == null ? '— (chưa tới đáy)' : f(vb) + ' m/s');
      out('t', f(st.t) + ' s'); out('y', f(a.y) + ' m'); out('v', f(a.v) + ' m/s');
      out('K', f(a.K) + ' J'); out('U', f(a.U) + ' J'); out('KU', f(a.K + a.U) + ' J'); out('Eth', f(a.Eth) + ' J'); out('E', f(a.K + a.U + a.Eth) + ' J');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [Y, 0, 16], { strokeColor: C.muted, strokeWidth: 4, highlight: false });
      board.create('segment', [[-0.5, 0], [16.5, 0]], { strokeColor: C.border, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('text', [-0.8, -0.85, 'y = 0 (gốc thế năng)'], { fontSize: 11, color: C.muted, fixed: true });
      var cx = function () { return at(st.t).x; }, cy = function () { return at(st.t).y; };
      board.create('segment', [[cx, 0], [cx, cy]], { strokeColor: C.green, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [cx, cy], { name: '', size: 8, color: C.red, fixed: true, highlight: false });
      var BX = 19, W = 1.4, HS = 6.5, GAP = 2.3;
      var hh = function (key) { return function () { var e = E0(); return e > 0 ? HS * Math.max(0, at(st.t)[key]) / e : 0; }; };
      var cols = [['K', 'K', C.blue], ['U', 'U', C.green], ['Eth', 'Nhiệt', C.red]];
      cols.forEach(function (c, i) {
        var x = BX + i * GAP, h = hh(c[0]);
        board.create('polygon', [[x, 0], [x + W, 0], [x + W, h], [x, h]], { fillColor: c[2], fillOpacity: 0.55, borders: { strokeColor: c[2], strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
        board.create('text', [x + 0.1, -0.9, c[1]], { fontSize: 13, color: c[2], fixed: true });
      });
      var xt = BX + 3 * GAP, ht = function () { var a = at(st.t), e = E0(); return e > 0 ? HS * (a.K + a.U + a.Eth) / e : 0; };
      board.create('polygon', [[xt, 0], [xt + W, 0], [xt + W, ht], [xt, ht]], { fillColor: C.purple, fillOpacity: 0.45, borders: { strokeColor: C.purple, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [xt + 0.1, -0.9, 'Tổng'], { fontSize: 13, color: C.purple, fixed: true });
      board.create('segment', [[BX - 0.4, HS], [xt + W + 0.4, HS]], { strokeColor: C.muted, dash: 3, strokeWidth: 1, fixed: true, highlight: false });
      board.create('text', [BX - 0.4, HS + 0.45, function () { return 'E₀ = ' + f(E0()) + ' J'; }], { fontSize: 12, color: C.muted, fixed: true });
      board.create('segment', [[BX - 0.4, 0], [xt + W + 0.4, 0]], { strokeColor: C.muted, strokeWidth: 1.5, fixed: true, highlight: false });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      if (B && window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(TMAX, st.t + (now - st.last) / 1000); st.last = now;
        sT.set(st.t);
        if (st.t >= TMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var a = at(st.t); return { m: st.m, h0: st.h0, fk: st.fk, t: st.t, E0: E0(), vb: bottomSpeed(), x: a.x, y: a.y, K: a.K, U: a.U, Eth: a.Eth, v: a.v }; };
  });
})();
