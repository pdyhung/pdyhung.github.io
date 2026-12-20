(function () {
  'use strict';
  /* Mômen tuyệt đối lớn nhất của dầm đơn giản dưới đoàn tải di động.
     Định lý: M_max tuyệt đối xảy ra dưới một trục, khi giữa nhịp chia đôi khoảng cách từ trục đó tới hợp lực các trục trên dầm. */
  function G(L, x, xi) { return xi <= x ? xi * (L - x) / L : x * (L - xi) / L; }     // ĐAH M tại x, tải tại xi
  GeoWidget.register('ch06_mo_men_tuyet_doi', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { L: cfg.L || 20, tr: cfg.tr || 't3', rev: !!cfg.rev, s: cfg.s != null ? cfg.s : 14 };
    var st = JSON.parse(JSON.stringify(D));
    var sTr = ui.select({ label: 'Đoàn tải', value: st.tr, options: Object.keys(GeoWidget.TRUCKS).map(function (k) { return [k, GeoWidget.TRUCKS[k].name]; }), onChange: function (v) { st.tr = v; redraw(); } });
    var cR = ui.checkbox('Đảo thứ tự trục', st.rev, function (v) { st.rev = v; redraw(); });
    var sL = ui.slider({ label: 'Nhịp L', min: 6, max: 40, step: 1, value: st.L, decimals: 0, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var sS = ui.slider({ label: 'Vị trí trục đầu s', min: 0, max: 60, step: 0.05, value: st.s, decimals: 2, unit: 'm', onInput: function (v) { st.s = Math.min(v, smax()); light(); } });
    var cE = ui.checkbox('Hiện biểu đồ bao mômen', true, function (v) { showEnv = v; light(); });
    var row = ui.row();
    ui.button(row, '★ Đặt theo định lý', function () { st.s = thm.best.s; sS.set(st.s); light(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sTr.value = st.tr; cR.checked = st.rev; sL.set(st.L); sS.set(st.s); redraw(); }, 'btn secondary');
    var out = ui.readout([['cur', 'Mômen lớn nhất ở vị trí hiện tại'], ['thm', 'Theo định lý (từng trục)'], ['abs', 'Mômen tuyệt đối lớn nhất (quét mọi vị trí)']]);
    var showEnv = true, tr, env, envMax, thm, sc;
    function smax() { return st.L + GeoWidget.truckLen(GeoWidget.TRUCKS[st.tr]); }
    function onBeam(ax) { return ax.filter(function (a) { return a.x >= -1e-9 && a.x <= st.L + 1e-9; }); }
    function Mat(ax, x) { return onBeam(ax).reduce(function (t, a) { return t + a.P * G(st.L, x, a.x); }, 0); }
    function underMax(ax) {
      var best = { M: 0, i: -1 };
      ax.forEach(function (a, i) { if (a.x < -1e-9 || a.x > st.L + 1e-9) return; var M = Mat(ax, a.x); if (M > best.M) best = { M: M, i: i, x: a.x }; });
      return best;
    }
    function solve() {
      tr = GeoWidget.TRUCKS[st.tr];
      var L = st.L, n = 80, S1 = smax(), ns = Math.round(S1 / 0.05);
      env = []; envMax = { M: 0 };
      for (var k = 0; k <= n; k++) env.push([L * k / n, 0]);
      var cand = [];
      for (var j = 0; j <= ns; j++) cand.push(S1 * j / ns);
      thmCalc();
      thm.list.forEach(function (t) { cand.push(t.s); });
      cand.forEach(function (s) {
        var ax = GeoWidget.axles(tr, s, st.rev);
        for (k = 1; k < n; k++) { var M = Mat(ax, env[k][0]); if (M > env[k][1]) env[k][1] = M; }
        var u = underMax(ax); if (u.M > envMax.M + 1e-9) envMax = { M: u.M, s: s, i: u.i, x: u.x };
      });
      sc = 0.28 * L / (envMax.M || 1);
      sS.input.max = S1;
    }
    function thmCalc() {
      var L = st.L;
      thm = { list: [], best: { M: -1 } };
      var ax0 = GeoWidget.axles(tr, 0, st.rev);
      ax0.forEach(function (a, i) {
        var s = L / 2, used = ax0.map(function () { return true; });
        for (var it = 0; it < 4; it++) {
          var R = 0, xr = 0;
          ax0.forEach(function (b, k) { if (used[k]) { R += b.P; xr += b.P * b.x; } });
          xr /= R;                                     // vị trí hợp lực khi s = 0
          var e = xr - a.x;                            // hợp lực ở phía phải trục i một đoạn e
          s = L / 2 - e / 2 - a.x;                    // trục i ở L/2 − e/2
          var ax = GeoWidget.axles(tr, s, st.rev), nu = ax.map(function (b) { return b.x >= -1e-9 && b.x <= L + 1e-9; });
          if (nu.join() === used.join()) break;
          used = nu; used[i] = true;
        }
        var axs = GeoWidget.axles(tr, s, st.rev), M = (axs[i].x >= 0 && axs[i].x <= L) ? Mat(axs, axs[i].x) : 0;
        thm.list.push({ i: i, s: s, M: M });
        if (M > thm.best.M) thm.best = { M: M, s: s, i: i };
      });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-2, 6, 30, -8], axis: false, grid: false, ratio: 0.62, maxH: 480,
      hint: 'Biểu đồ M vẽ về phía thớ căng (phía dưới) · Nét đứt: biểu đồ bao · Vạch tím: hợp lực R của các trục trên dầm', aria: 'Dầm đơn giản, đoàn tải, biểu đồ mômen và biểu đồ bao' });
    function light() {
      var ax = GeoWidget.axles(tr, st.s, st.rev), u = underMax(ax);
      out('cur', u.i < 0 ? '—' : GeoWidget.fmt(u.M, 1) + ' kN·m, dưới trục ' + (u.i + 1) + ' (x = ' + GeoWidget.fmt(u.x, 2) + ' m)');
      if (B) B.build(draw);
    }
    function draw(board, C) {
      var L = st.L, Mh = GeoWidget.mech(board, C), sz = L / 40, ax = GeoWidget.axles(tr, st.s, st.rev), on = onBeam(ax);
      // biểu đồ M hiện tại (về phía thớ căng: dưới dầm)
      var xs = [0, L].concat(on.map(function (a) { return a.x; })).sort(function (a, b) { return a - b; });
      var poly = [[0, 0]].concat(xs.map(function (x) { return [x, -Mat(ax, x) * sc]; })).concat([[L, 0]]);
      board.create('polygon', poly, { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('curve', [xs, xs.map(function (x) { return -Mat(ax, x) * sc; })], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      if (showEnv) board.create('curve', [env.map(function (p) { return p[0]; }), env.map(function (p) { return -p[1] * sc; })], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      GeoWidget.drawFrame(board, C, { nodes: [[0, 0], [L, 0]], members: [{ i: 0, j: 1 }], supports: [{ n: 0, type: 'pin' }, { n: 1, type: 'roller' }], loads: [] }, null,
        { size: sz, diagram: 'none', labels: ['A', 'B'], labelOff: [[-1.3, 1.2], [1.3, 1.2]] });
      Mh.line([L / 2, 0.24 * L], [L / 2, -0.33 * L], { color: C.muted, width: 1, dash: 2 });
      Mh.text([L / 2, 0.26 * L], 'L/2', { color: C.muted, size: 12 });
      GeoWidget.drawAxles(board, C, ax, 0.19 * L, 0.02 * L, L, sz * 2);
      if (on.length) {
        var R = 0, xr = 0; on.forEach(function (a) { R += a.P; xr += a.P * a.x; }); xr /= R;
        Mh.line([xr, 0.02 * L], [xr, 0.15 * L], { color: C.purple, width: 2, dash: 2 });
        Mh.text([xr, 0.165 * L], 'R', { color: C.purple, size: 13 });
      }
      var u = underMax(ax);
      if (u.i >= 0) Mh.text([u.x, -u.M * sc - 0.035 * L], GeoWidget.fmt(u.M, 0), { color: C.blue, size: 12 });
      if (showEnv && envMax.M > 0) Mh.text([L + 0.02 * L, -0.3 * L], 'bao: ' + GeoWidget.fmt(envMax.M, 0), { color: C.orange, size: 12, ax: 'left' });
    }
    var lastBB = '';
    function redraw() {
      solve();
      st.s = Math.min(st.s, smax()); sS.set(st.s);
      out('thm', thm.list.map(function (t) { return 'trục ' + (t.i + 1) + ': ' + GeoWidget.fmt(t.M, 1); }).join(' ; ') + ' kN·m');
      out('abs', GeoWidget.fmt(envMax.M, 1) + ' kN·m, dưới trục ' + (envMax.i + 1) + ' tại x = ' + GeoWidget.fmt(envMax.x, 2) + ' m');
      if (B) {
        var L = st.L, bb = [-0.1 * L, 0.3 * L, 1.12 * L, -0.38 * L], s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
      }
      light();
    }
    redraw();
    el.__debug = function () { return { st: st, thm: thm, envMax: envMax }; };
  });
})();
