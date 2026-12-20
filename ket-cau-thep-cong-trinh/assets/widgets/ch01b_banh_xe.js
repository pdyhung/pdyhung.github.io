(function () {
  'use strict';
  /* Đoàn bánh xe của một hoặc hai cầu trục chạy trên dầm cầu trục đơn giản nhịp L: mômen hiện tại, biểu đồ bao,
     mômen tuyệt đối lớn nhất, lực cắt lớn nhất, độ võng do một cầu trục (tải tiêu chuẩn).
     cfg: {"L":6,"P":270,"K":5.0,"Bw":6.2,"two":true,"s":-2.3,"I":134700} */
  GeoWidget.register('ch01b_banh_xe', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { L: 6, P: 270, K: 5.0, Bw: 6.2, two: true, s: -2.3, I: 134700 };
    Object.keys(cfg).forEach(function (k) { D0[k] = cfg[k]; });
    var st = JSON.parse(JSON.stringify(D0)), Lb = GeoWidget.ch01b, R = {}, gQ = 1.1, kd = 1.0, alpha = 1.05;
    var sl = {};
    function S(k, label, min, max, step, unit, dec, fn) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; if (fn) fn(); else redraw(); } }); }
    S('L', 'Nhịp dầm cầu trục L (bước cột)', 4, 18, 0.5, 'm', 1);
    S('P', 'Áp lực bánh xe tiêu chuẩn P^tc', 50, 600, 5, 'kN', 0);
    S('K', 'Khoảng cách hai bánh một cầu trục K', 2, 7, 0.1, 'm', 1);
    S('Bw', 'Bề rộng cầu trục B (≥ K)', 2.5, 10, 0.1, 'm', 1);
    var cT = ui.checkbox('Hai cầu trục đứng sát nhau', st.two, function (v) { st.two = v; redraw(); });
    S('s', 'Vị trí bánh xe đầu tiên s', -12, 18, 0.05, 'm', 2, function () { light(); });
    S('I', 'Mômen quán tính dầm I_x (tính độ võng)', 20000, 600000, 100, 'cm⁴', 0);
    var row = ui.row();
    ui.button(row, '★ Vị trí cho M lớn nhất', function () { st.s = R.best.s; sl.s.set(st.s); light(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.two = D0.two; cT.checked = st.two; redraw(); }, 'btn secondary');
    var out = ui.readout([['P', 'Áp lực tính toán P = γ_Q k_d n_c P^tc'], ['cur', 'M lớn nhất dưới bánh xe, vị trí hiện tại'], ['abs', 'M tuyệt đối lớn nhất (do P)'], ['Mx', 'M_x = α M_max, V_max = α V (α = 1,05)'], ['f', 'Độ võng do một cầu trục (P^tc) / giới hạn L/600']]);
    function xs() { var Bw = Math.max(st.Bw, st.K); return Lb.wheelSet(st.K, Bw, st.two); }
    function compute() {
      var nc = st.two ? 0.85 : 1.0, P = gQ * kd * nc * st.P, X = xs(), L = st.L, span = X[X.length - 1];
      R = { nc: nc, Pd: P, X: X };
      R.best = Lb.absMax(L, X, P);
      R.V = Lb.Vmax(L, X, P);
      // biểu đồ bao
      var n = 60, ns = 300; R.env = [];
      for (var k = 0; k <= n; k++) R.env.push(0);
      for (var j = 0; j <= ns; j++) { var s = -span + (L + span) * j / ns; for (k = 1; k < n; k++) R.env[k] = Math.max(R.env[k], Lb.Mx(L, X, s, P, L * k / n)); }
      // độ võng do một cầu trục, tải tiêu chuẩn: quét vị trí
      var EI = 2.1e8 * st.I * 1e-8, X1 = [0, st.K], fmax = 0;
      var nst = Math.round((L + st.K) / 0.05); for (j = 0; j <= nst; j++) { var s1 = -st.K + 0.05 * j; fmax = Math.max(fmax, Lb.deflMax(L, X1.map(function (x) { return [s1 + x, st.P]; }), EI)); }
      R.f = fmax;
      sl.s.input.min = -span; sl.s.input.max = L;
    }
    function cur() {
      var L = st.L, best = { M: 0, i: -1 };
      R.X.forEach(function (xi, i) { var a = st.s + xi; if (a < -1e-9 || a > L + 1e-9) return; var m = Lb.Mx(L, R.X, st.s, R.Pd, a); if (m > best.M) best = { M: m, i: i, x: a }; });
      return best;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-3, 6, 21, -6], axis: false, grid: false, ratio: 0.6, maxH: 460,
      hint: 'Xanh: biểu đồ M ở vị trí hiện tại (vẽ phía thớ căng, dưới dầm). Nét đứt: biểu đồ bao. Vạch tím: hợp lực các bánh xe đang trên dầm; vạch xám: giữa nhịp.', aria: 'Dầm cầu trục, các bánh xe cầu trục và biểu đồ mômen' });
    function bbox() { var L = st.L; return [-0.25 * L - 0.5, 0.95 * L, 1.25 * L + 0.5, -0.75 * L]; }
    function draw(board, C) {
      var L = st.L, Mh = GeoWidget.mech(board, C), u = L / 24, sc = 0.45 * L / (R.best.M || 1), P = R.Pd, F = GeoWidget.fmt;
      // dầm + gối
      Mh.line([0, 0], [L, 0], { color: C.text, width: 4 });
      Mh.pin([0, 0], u * 0.9); Mh.roller([L, 0], u * 0.9);
      Mh.line([L / 2, 0.75 * L], [L / 2, -0.6 * L], { color: C.muted, width: 1, dash: 2 });
      // cầu trục: khung xe nằm trên các bánh
      var pos = R.X.map(function (xi) { return st.s + xi; }), nCr = st.two ? 2 : 1;
      for (var c = 0; c < nCr; c++) {
        var a = pos[2 * c], b = pos[2 * c + 1], y1 = 0.36 * L, h = 0.1 * L;
        Mh.poly([[a - 0.35 * u, y1], [b + 0.35 * u, y1], [b + 0.35 * u, y1 + h], [a - 0.35 * u, y1 + h]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
        Mh.text([(a + b) / 2, y1 + h / 2], 'cầu trục ' + (c + 1), { color: C.orange, size: 12 });
      }
      pos.forEach(function (x, i) {
        var on = x >= -1e-9 && x <= L + 1e-9;
        board.create('arrow', [[x, 0.34 * L], [x, 0.03 * L]], { fixed: true, highlight: false, strokeColor: on ? C.red : C.muted, strokeWidth: on ? 3 : 2, dash: on ? 0 : 2, lastArrow: { type: 2, size: 4 } });
        board.create('circle', [[x, 0.34 * L], 0.18 * u], { fixed: true, highlight: false, strokeColor: on ? C.red : C.muted, fillColor: C.bg });
      });
      // biểu đồ bao
      var n = R.env.length - 1;
      board.create('curve', [R.env.map(function (m, k) { return L * k / n; }), R.env.map(function (m) { return -m * sc; })], { strokeColor: C.purple, strokeWidth: 1.8, dash: 2, fixed: true, highlight: false });
      // biểu đồ hiện tại
      var on = pos.filter(function (x) { return x >= 0 && x <= L; }), xx = [0, L].concat(on).sort(function (p, q) { return p - q; });
      var poly = [[0, 0]].concat(xx.map(function (x) { return [x, -Lb.Mx(L, R.X, st.s, P, x) * sc]; })).concat([[L, 0]]);
      board.create('polygon', poly, { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      board.create('curve', [xx, xx.map(function (x) { return -Lb.Mx(L, R.X, st.s, P, x) * sc; })], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      var cb = cur();
      if (cb.i >= 0) Mh.text([cb.x, -cb.M * sc - 0.05 * L], F(cb.M, 1) + ' kN·m', { color: C.blue, size: 13 });
      // hợp lực các bánh trên dầm
      if (on.length) {
        var xr = on.reduce(function (t, x) { return t + x; }, 0) / on.length;
        Mh.line([xr, 0.06 * L], [xr, 0.3 * L], { color: C.purple, width: 2.5 });
        Mh.text([xr, 0.31 * L + 0.03 * L], 'R', { color: C.purple, size: 13 });
      }
      Mh.text([L / 2, -0.66 * L], 'giữa nhịp', { color: C.muted, size: 12 });
      Mh.text([L + 0.05 * L, -0.5 * R.best.M * sc], 'bao: ' + F(R.best.M, 1), { color: C.purple, size: 12, ax: 'left' });
    }
    function light() {
      var cb = cur(), F = GeoWidget.fmt;
      out('cur', cb.i < 0 ? 'không có bánh xe trên dầm' : F(cb.M, 1) + ' kN·m, dưới bánh ' + (cb.i + 1) + ' (x = ' + F(cb.x, 2) + ' m)');
      if (B) { if (B.board) B.board.setBoundingBox(bbox(), true); else B.bbox = bbox(); B.build(draw); }
    }
    function redraw() {
      compute();
      var F = GeoWidget.fmt;
      out('P', F(gQ, 2) + ' · ' + F(kd, 2) + ' · ' + F(R.nc, 2) + ' · ' + F(st.P, 0) + ' = ' + F(R.Pd, 2) + ' kN');
      out('abs', F(R.best.M, 1) + ' kN·m, dưới bánh ' + (R.best.i + 1) + ' tại x = ' + F(R.best.x, 2) + ' m');
      out('Mx', F(alpha * R.best.M, 1) + ' kN·m; ' + F(alpha * R.V, 1) + ' kN');
      out('f', F(R.f, 2) + ' mm / ' + F(st.L * 1000 / 600, 1) + ' mm' + (R.f <= st.L * 1000 / 600 ? ' ✓' : ' ✗'));
      light();
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
