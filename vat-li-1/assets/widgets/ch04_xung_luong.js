/* ch04_xung_luong.js — Xung lượng = diện tích dưới đồ thị F–t = Δp. Bóng (khối lượng m, vận tốc đầu v₁) chịu lực tác dụng trong thời gian Δt.
   Dạng xung: tam giác / chữ nhật / nửa sin. Ô nhập m, v₁, F_max, Δt. Nút ▶ quét con trỏ thời gian, tô diện tích tích lũy. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var FAC = { tri: 0.5, rect: 1, sin: 2 / Math.PI };
  GeoWidget.register('ch04_xung_luong', function (ui, el) {
    var D0 = { m: 0.5, v1: -8, F: 1000, dtms: 20, shape: 'tri' };
    var st = { m: D0.m, v1: D0.v1, F: D0.F, dtms: D0.dtms, shape: D0.shape, c: 1, playing: false, last: 0 };
    var g = ui.group('Quả bóng và xung lực (chiều dương sang phải)');
    var inp = {};
    [['m', 'Khối lượng m (kg)', 0.01, 100], ['v1', 'Vận tốc trước v₁ (m/s)', -60, 60], ['F', 'Lực cực đại F_max (N)', -100000, 100000], ['dtms', 'Thời gian tác dụng Δt (ms)', 1, 2000]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], onChange: function (v) { st[k[0]] = v; fit(); refresh(); } }, g);
    });
    var sel = ui.select({ label: 'Dạng xung lực', value: st.shape, options: [['tri', 'Tam giác'], ['rect', 'Chữ nhật'], ['sin', 'Nửa hình sin']], onChange: function (v) { st.shape = v; fit(); refresh(); } });
    var sc = ui.slider({ label: 'Con trỏ thời gian', min: 0, max: 100, step: 1, value: 100, decimals: 0, unit: '% Δt', onInput: function (v) { st.c = v / 100; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát xung lực', function () { st.c = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; ['m', 'v1', 'F', 'dtms'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); st.shape = D0.shape; sel.value = D0.shape; st.c = 1; sc.set(100); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['J', 'Xung lượng J = diện tích dưới đồ thị'], ['Ftb', 'Lực trung bình F_tb = J / Δt'], ['dp', 'Biến thiên động lượng Δp = J'], ['p1', 'Động lượng trước p₁ = mv₁'],
      ['p2', 'Động lượng sau p₂ = p₁ + J'], ['v2', 'Vận tốc sau v₂ = p₂ / m'], ['ratio', 'Tỉ số F_max / F_tb'], ['Jt', 'Xung lượng tích lũy tới con trỏ'], ['vt', 'Vận tốc tại con trỏ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 1250, 25, -150], axis: true, grid: false, keepAspect: false, ratio: 0.6, maxH: 380, aria: 'Đồ thị lực theo thời gian, diện tích tô màu là xung lượng', hint: 'Đổi F, Δt, dạng xung · Cuộn để phóng to' });
    function sh(u) { if (u < 0 || u > 1) return 0; return st.shape === 'tri' ? 1 - Math.abs(2 * u - 1) : st.shape === 'rect' ? 1 : Math.sin(Math.PI * u); }
    function Ft(tms) { return st.F * sh(tms / st.dtms); }
    function Jtot() { return st.F * (st.dtms / 1000) * FAC[st.shape]; }
    function Jpart(c) { var n = 200, s = 0, T = st.dtms * c; for (var i = 0; i < n; i++) { var a = (i + 0.5) * T / n; s += Ft(a) * (T / n) / 1000; } return s; }
    function fit() {
      if (!B || !B.board) return;
      var hi = Math.max(0, st.F) * 1.2, lo = Math.min(0, st.F) * 1.2;
      if (hi === 0 && lo === 0) { hi = 1; lo = -1; }
      var pad = (hi - lo) * 0.1, padB = (hi - lo) * 0.28;
      B.board.setBoundingBox([-0.13 * st.dtms, hi + pad, 1.2 * st.dtms, lo - padB], false);
    }
    function refresh() {
      var J = Jtot(), p1 = st.m * st.v1, p2 = p1 + J, Jt = Jpart(st.c);
      out('J', f(J) + ' N·s'); out('Ftb', f(J / (st.dtms / 1000)) + ' N'); out('dp', f(J) + ' kg·m/s');
      out('p1', f(p1) + ' kg·m/s'); out('p2', f(p2) + ' kg·m/s'); out('v2', f(p2 / st.m) + ' m/s');
      out('ratio', J === 0 ? '—' : f(st.F / (J / (st.dtms / 1000)))); out('Jt', f(Jt) + ' N·s'); out('vt', f(st.v1 + Jt / st.m) + ' m/s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var fill = board.create('curve', [[], []], { strokeColor: C.blue, strokeWidth: 0, fillColor: C.blue, fillOpacity: 0.28, highlight: false });
      fill.updateDataArray = function () {
        var xs = [0], ys = [0], n = 80, T = st.dtms * st.c;
        for (var i = 0; i <= n; i++) { var a = T * i / n; xs.push(a); ys.push(Ft(a)); }
        xs.push(T); ys.push(0); xs.push(0); ys.push(0);
        this.dataX = xs; this.dataY = ys;
      };
      var line = board.create('curve', [[], []], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      line.updateDataArray = function () {
        var xs = [-0.1 * st.dtms], ys = [0], n = 100;
        for (var i = 0; i <= n; i++) { var a = st.dtms * i / n; xs.push(a); ys.push(Ft(a)); }
        xs.push(1.2 * st.dtms); ys.push(0);
        this.dataX = xs; this.dataY = ys;
      };
      board.create('segment', [[function () { return 0; }, function () { return Jtot() / (st.dtms / 1000); }], [function () { return st.dtms; }, function () { return Jtot() / (st.dtms / 1000); }]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('segment', [[function () { return st.dtms * st.c; }, 0], [function () { return st.dtms * st.c; }, function () { return Ft(st.dtms * st.c); }]], { strokeColor: C.red, strokeWidth: 2, fixed: true, highlight: false });
      board.create('point', [function () { return st.dtms * st.c; }, function () { return Ft(st.dtms * st.c); }], { name: '', size: 5, color: C.red, fixed: true });
      var tl = function (fx, fy, s, col) { board.create('text', [fx, fy, s], { color: col, fontSize: 13, fixed: true }); };
      var bb = function () { return board.getBoundingBox(); };
      tl(function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.115; }, function () { return bb()[1] - (bb()[1] - bb()[3]) * 0.05; }, function () { return 'F (N)   ·   diện tích tô màu = J = ' + f(Jtot()) + ' N·s'; }, C.blue);
      tl(function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.115; }, function () { return bb()[1] - (bb()[1] - bb()[3]) * 0.11; }, function () { return 'đường cam: F_tb = ' + f(Jtot() / (st.dtms / 1000)) + ' N (diện tích chữ nhật = J)'; }, C.orange);
      tl(function () { return bb()[2] - (bb()[2] - bb()[0]) * 0.1; }, function () { return bb()[3] + (bb()[1] - bb()[3]) * 0.3; }, 't (ms)', C.muted);
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.c = Math.min(1, st.c + (now - st.last) / 2500); st.last = now;
        sc.set(Math.round(st.c * 100));
        if (st.c >= 1) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var J = Jtot(); return { m: st.m, v1: st.v1, F: st.F, dtms: st.dtms, shape: st.shape, J: J, Ftb: J / (st.dtms / 1000), v2: (st.m * st.v1 + J) / st.m }; };
  });
})();
