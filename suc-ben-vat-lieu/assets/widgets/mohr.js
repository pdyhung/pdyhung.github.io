(function () {
  'use strict';
  /* Biến đổi ứng suất (hoặc biến dạng) phẳng và vòng tròn Mohr.  cfg: {mode:'stress'|'strain', sx, sy, txy, th}
     Ứng suất MPa; biến dạng με với γxy (vòng Mohr vẽ γ/2). Trục tung của vòng Mohr: τ dương hướng xuống (quy ước Beer). */
  GeoWidget.register('mohr', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var S = cfg.mode === 'strain';
    var D = { sx: cfg.sx != null ? cfg.sx : 50, sy: cfg.sy != null ? cfg.sy : -10, t: cfg.txy != null ? cfg.txy : 40, th: cfg.th != null ? cfg.th : 30 };
    var st = Object.assign({}, D), U = S ? 'με' : 'MPa', rg = S ? 1000 : 200;
    var lx = S ? 'ε_x' : 'σ_x', ly = S ? 'ε_y' : 'σ_y', lt = S ? 'γ_xy' : 'τ_xy';
    var s1 = ui.slider({ label: lx, min: -rg, max: rg, step: S ? 10 : 1, value: st.sx, unit: U, onInput: function (v) { st.sx = v; redraw(); } });
    var s2 = ui.slider({ label: ly, min: -rg, max: rg, step: S ? 10 : 1, value: st.sy, unit: U, onInput: function (v) { st.sy = v; redraw(); } });
    var s3 = ui.slider({ label: lt, min: -rg, max: rg, step: S ? 10 : 1, value: st.t, unit: U, onInput: function (v) { st.t = v; redraw(); } });
    var s4 = ui.slider({ label: 'Góc xoay phân tố θ', min: -90, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Xoay tới phương chính', function () { st.th = calc().tp; s4.set(st.th); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.sx); s2.set(st.sy); s3.set(st.t); s4.set(st.th); redraw(); }, 'btn secondary');
    var out = ui.readout([['r', S ? 'ε_x′; ε_y′; γ_x′y′' : 'σ_x′; σ_y′; τ_x′y′'], ['c', 'Tâm C; bán kính R'], ['p', S ? 'ε_max; ε_min; θ_p' : 'σ_max; σ_min; θ_p'], ['m', S ? 'γ_max (trong mặt phẳng)' : 'τ_max (trong mặt phẳng); θ_s']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 3.4, 6.4, -3.4], axis: false, grid: false, keepAspect: true, ratio: 0.58, maxH: 420,
      hint: 'Trái: phân tố đã xoay góc θ. Phải: vòng Mohr, X′ (cam) ứng với mặt x′; ' + (S ? 'trục tung γ/2' : 'trục tung τ') + ' dương hướng xuống', aria: 'Phân tố ứng suất và vòng tròn Mohr' });
    function calc() {
      var tt = S ? st.t / 2 : st.t, C = (st.sx + st.sy) / 2, b = (st.sx - st.sy) / 2, R = Math.hypot(b, tt);
      var c2 = Math.cos(2 * st.th * Math.PI / 180), s2v = Math.sin(2 * st.th * Math.PI / 180);
      var xp = C + b * c2 + tt * s2v, yp = C - b * c2 - tt * s2v, tp = -b * s2v + tt * c2;
      var thp = 0.5 * Math.atan2(2 * tt, st.sx - st.sy) * 180 / Math.PI;
      return { C: C, R: R, tt: tt, xp: xp, yp: yp, txy: tp, tp: thp, ts: thp - 45 };
    }
    function draw(board, C0) {
      var M = GeoWidget.mech(board, C0), r = calc(), i;
      /* phân tố */
      var ex = -3.2, a = st.th * Math.PI / 180, h = 0.85, ca = Math.cos(a), sa = Math.sin(a);
      var P = function (u, v) { return [ex + u * ca - v * sa, u * sa + v * ca]; };
      M.line([ex - 2.3, 0], [ex + 2.3, 0], { color: C0.border, width: 1, dash: 2 }); M.line([ex, -2.3], [ex, 2.3], { color: C0.border, width: 1, dash: 2 });
      M.poly([P(-h, -h), P(h, -h), P(h, h), P(-h, h)], { fill: C0.fillBlue, color: C0.text, width: 1.6 });
      var mx = Math.max(Math.abs(st.sx), Math.abs(st.sy), Math.abs(st.t), Math.abs(r.xp), Math.abs(r.yp), 1), k = 1.1 / mx;
      var nrm = function (u, v, val, col) { if (Math.abs(val) < 1e-9) return; var L = Math.max(0.15, Math.abs(val) * k), d = val > 0 ? 1 : -1, p0 = P(u * (h + (d > 0 ? 0.05 : L + 0.05)), v * (h + (d > 0 ? 0.05 : L + 0.05))), p1 = P(u * (h + (d > 0 ? L + 0.05 : 0.05)), v * (h + (d > 0 ? L + 0.05 : 0.05))); M.force(p0, p1, '', { color: col, width: 2.2 }); };
      var tx = S ? st.t / 2 : r.txy, valx = S ? r.xp : r.xp, valy = S ? r.yp : r.yp, tq = S ? r.txy : r.txy;
      nrm(1, 0, valx, C0.orange); nrm(-1, 0, valx, C0.orange); nrm(0, 1, valy, C0.blue); nrm(0, -1, valy, C0.blue);
      if (Math.abs(tq) > 1e-9) {
        var L2 = Math.max(0.15, Math.abs(tq) * k) * 0.9, sg = tq > 0 ? 1 : -1, g = h + 0.18;
        M.force(P(g, -sg * L2 / 2), P(g, sg * L2 / 2), '', { color: C0.green, width: 2 }); M.force(P(-g, sg * L2 / 2), P(-g, -sg * L2 / 2), '', { color: C0.green, width: 2 });
        M.force(P(-sg * L2 / 2, g), P(sg * L2 / 2, g), '', { color: C0.green, width: 2 }); M.force(P(sg * L2 / 2, -g), P(-sg * L2 / 2, -g), '', { color: C0.green, width: 2 });
      }
      M.text(P(h + 1.35, 0), 'x′', { color: C0.orange, size: 13 });
      M.text([ex, -2.9], 'θ = ' + GeoWidget.fmt(st.th, 1) + '°', { size: 12 });
      /* vòng Mohr */
      var ox = 3.2, kk = 2.7 / Math.max(r.R + Math.abs(r.C), 1e-9), Xs = function (v) { return ox + v * kk; }, Yt = function (t) { return -t * kk; };
      var sg0 = Math.min(r.C - r.R, 0), sg1 = Math.max(r.C + r.R, 0);
      M.line([Xs(sg0) - 0.3, 0], [Xs(sg1) + 0.3, 0], { color: C0.muted, width: 1 }); M.line([ox, -3.1], [ox, 3.1], { color: C0.muted, width: 1 });
      M.text([Xs(sg1) + 0.35, 0.22], S ? 'ε' : 'σ', { color: C0.muted, size: 13 }); M.text([ox + 0.2, -3.05], S ? 'γ/2' : 'τ', { color: C0.muted, size: 12, ax: 'left' });
      board.create('circle', [[Xs(r.C), 0], r.R * kk], { strokeColor: C0.blue, strokeWidth: 2, fillColor: C0.fillBlue, fillOpacity: 0.35, fixed: true, highlight: false });
      var X = [Xs(st.sx), Yt(r.tt)], Y = [Xs(st.sy), Yt(-r.tt)], X2 = [Xs(r.xp), Yt(r.txy)], Y2 = [Xs(r.yp), Yt(-r.txy)];
      M.line(X, Y, { color: C0.text, width: 1.5 }); M.line(X2, Y2, { color: C0.orange, width: 2.5 });
      M.dot(X, { color: C0.text, size: 3 }); M.dot(Y, { color: C0.text, size: 3 }); M.dot(X2, { color: C0.orange, size: 4 }); M.dot(Y2, { color: C0.orange, size: 3 });
      M.text([X[0] + 0.15, X[1] - 0.22], 'X', { size: 12, ax: 'left' }); M.text([Y[0] - 0.15, Y[1] + 0.22], 'Y', { size: 12, ax: 'right' });
      M.text([X2[0] + 0.15, X2[1] + 0.22], 'X′', { color: C0.orange, size: 12, ax: 'left' });
      M.dot([Xs(r.C), 0], { color: C0.muted, size: 2 });
      M.dot([Xs(r.C + r.R), 0], { color: C0.red, size: 3 }); M.dot([Xs(r.C - r.R), 0], { color: C0.red, size: 3 });
      M.text([Xs(r.C + r.R) + 0.1, -0.25], GeoWidget.fmt(r.C + r.R, 1), { color: C0.red, size: 11, ax: 'left' });
      M.text([Xs(r.C - r.R) - 0.1, -0.25], GeoWidget.fmt(r.C - r.R, 1), { color: C0.red, size: 11, ax: 'right' });
    }
    function redraw() {
      var r = calc(), f = function (v) { return GeoWidget.fmt(v, 1); };
      out('r', f(r.xp) + '; ' + f(r.yp) + '; ' + f(S ? 2 * r.txy : r.txy) + ' ' + U);
      out('c', f(r.C) + '; ' + f(r.R) + ' ' + U);
      out('p', f(r.C + r.R) + '; ' + f(r.C - r.R) + ' ' + U + '; θ_p = ' + GeoWidget.fmt(r.tp, 2) + '°');
      out('m', S ? f(2 * r.R) + ' με' : f(r.R) + ' MPa; θ_s = ' + GeoWidget.fmt(r.ts, 2) + '° (σ = ' + f(r.C) + ' MPa)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
