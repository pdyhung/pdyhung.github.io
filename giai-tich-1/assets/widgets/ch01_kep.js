/* ch01_kep — định lý kẹp: g(x) ≤ f(x) ≤ h(x), phóng to quanh điểm giới hạn */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function hole(board, C, xy, col) {
    return board.create('point', xy, { name: '', fixed: true, size: 4, strokeWidth: 2, strokeColor: col, fillColor: C.bg, highlightFillColor: C.bg, highlightStrokeColor: col, showInfobox: false });
  }
  function dot(board, C, xy, col, name) {
    return board.create('point', xy, { name: name || '', fixed: true, size: 4, strokeColor: col, fillColor: col, showInfobox: false });
  }

  var FN = {
    xs: { t: 'x·sin(1/x) giữa −|x| và |x|', L: 0, f: function (x) { return x * Math.sin(1 / x); }, g: function (x) { return -Math.abs(x); }, h: function (x) { return Math.abs(x); } },
    x2: { t: 'x²·sin(1/x) giữa −x² và x²', L: 0, f: function (x) { return x * x * Math.sin(1 / x); }, g: function (x) { return -x * x; }, h: function (x) { return x * x; } },
    sc: { t: 'sin x / x giữa cos x và 1', L: 1, f: function (x) { return Math.sin(x) / x; }, g: function (x) { return Math.cos(x); }, h: function () { return 1; } }
  };
  GeoWidget.register('ch01_kep', function (ui, el) {
    var D = { fn: 'xs', w: 1, x: 0.6 };
    var st = { fn: D.fn, w: D.w, x: D.x };
    var sel = ui.select({ label: 'Hàm bị kẹp', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].t]; }), onChange: function (v) { st.fn = v; view(); } });
    var sw = ui.slider({ label: 'Nửa bề rộng khung nhìn (phóng to)', min: 0.01, max: 1.5, step: 0.01, value: st.w, decimals: 2, onInput: function (v) { st.w = v; if (Math.abs(st.x) > v) { st.x = +(v * 0.6).toFixed(4); sx.set(st.x); } view(); } });
    var sx = ui.slider({ label: 'Hoành độ x', min: -1.5, max: 1.5, step: 0.0001, value: st.x, decimals: 4, onInput: function (v) { st.x = v; if (X) X.moveTo([st.x, fn().h(st.x)]); refresh(); } });
    var row = ui.row();
    ui.button(row, 'Phóng to ×2', function () { st.w = Math.max(0.01, +(st.w / 2).toFixed(2)); sw.set(st.w); if (Math.abs(st.x) > st.w) { st.x = +(st.w * 0.6).toFixed(4); sx.set(st.x); } view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.w = D.w; st.x = D.x; sel.value = st.fn; sw.set(st.w); sx.set(st.x); view(); }, 'btn secondary');
    var out = ui.readout([['x', 'x'], ['g', 'Hàm chặn dưới g(x)'], ['f', 'Hàm bị kẹp f(x)'], ['h', 'Hàm chặn trên h(x)'], ['gap', 'Khe hở h(x) − g(x)'], ['L', 'lim g = lim h khi x → 0']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 0.75, 1, -0.75], axis: true, grid: false, keepAspect: false, hint: 'Kéo điểm X trên đường chặn trên · Cuộn hoặc dùng thanh trượt để phóng to', aria: 'Hàm số bị kẹp giữa hai hàm, phóng to quanh x = 0' });
    var X;
    function fn() { return FN[st.fn]; }
    function bbox() { var L = fn().L; return [-st.w, L + 0.75 * st.w, st.w, L - 0.75 * st.w]; }
    function refresh() {
      var o = fn(), x = st.x;
      out('x', F(x, 4)); out('g', F(o.g(x), 5)); out('f', x === 0 ? 'không xác định' : F(o.f(x), 5)); out('h', F(o.h(x), 5));
      out('gap', F(o.h(x) - o.g(x), 5)); out('L', F(o.L, 0) + ' ⇒ lim f(x) = ' + F(o.L, 0));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bbox(), false); B.build(draw); } refresh(); }
    function sampled(board, fx, col, w) {
      var c = board.create('curve', [[0], [0]], { strokeColor: col, strokeWidth: w, highlight: false, fixed: true });
      c.updateDataArray = function () {
        var bb = board.getBoundingBox(), xs = [], ys = [], n = 2400;
        for (var i = 0; i <= n; i++) { var x = bb[0] + (bb[2] - bb[0]) * i / n; if (x === 0) continue; xs.push(x); ys.push(fx(x)); }
        this.dataX = xs; this.dataY = ys;
      };
      return c;
    }
    function draw(board, C) {
      var o = fn();
      sampled(board, o.g, C.blue, 2.5); sampled(board, o.h, C.green, 2.5); sampled(board, o.f, C.orange, 2);
      hole(board, C, [0, o.L], C.text);
      X = board.create('point', [st.x, o.h(st.x)], { name: 'X', size: 5, color: C.purple, showInfobox: false });
      var pg = board.create('point', [function () { return X.X(); }, function () { return o.g(X.X()); }], { name: '', size: 3, color: C.blue, fixed: true });
      var pf = board.create('point', [function () { return X.X(); }, function () { return o.f(X.X()); }], { name: '', size: 3, color: C.orange, fixed: true });
      board.create('segment', [X, pg], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5 });
      X.on('drag', function () { st.x = Math.round(X.X() * 10000) / 10000; if (st.x === 0) st.x = 0.0001; X.moveTo([st.x, o.h(st.x)]); sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
