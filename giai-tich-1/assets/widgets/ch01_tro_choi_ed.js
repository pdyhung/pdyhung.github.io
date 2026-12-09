/* ch01_tro_choi_ed — trò chơi ε–δ: dải ngang ε quanh L, dải dọc δ quanh a */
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
    lin: { name: 'f(x) = 2x − 1, a = 2, L = 3', a: 2, L: 3, f: function (x) { return 2 * x - 1; }, dev: function (d) { return 2 * d; }, dmax: function (e) { return e / 2; }, bbox: [-0.6, 6.2, 4.6, -0.6] },
    sq: { name: 'f(x) = x², a = 2, L = 4', a: 2, L: 4, f: function (x) { return x * x; }, dev: function (d) { return 4 * d + d * d; }, dmax: function (e) { return Math.min(Math.sqrt(4 + e) - 2, e >= 4 ? 2 : 2 - Math.sqrt(4 - e)); }, bbox: [-0.6, 8.2, 4.2, -0.6] },
    sqrt: { name: 'f(x) = √x, a = 4, L = 2', a: 4, L: 2, f: function (x) { return x < 0 ? NaN : Math.sqrt(x); }, dev: function (d) { return d >= 4 ? 2 : 2 - Math.sqrt(4 - d); }, dmax: function (e) { return e >= 2 ? 4 : 4 * e - e * e; }, bbox: [-0.6, 3.6, 8.6, -0.5] }
  };
  GeoWidget.register('ch01_tro_choi_ed', function (ui, el) {
    var D = { fn: 'lin', eps: 0.5, delta: 0.4 };
    var st = { fn: D.fn, eps: D.eps, delta: D.delta, pass: false };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; view(); } });
    var se = ui.slider({ label: 'ε (người thách đố chọn)', min: 0.01, max: 1.5, step: 0.01, value: st.eps, decimals: 2, onInput: function (v) { st.eps = v; place(); refresh(); } });
    var sd = ui.slider({ label: 'δ (bạn chọn)', min: 0.001, max: 2, step: 0.001, value: st.delta, decimals: 3, onInput: function (v) { st.delta = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'Chọn δ lớn nhất', function () { st.delta = Math.max(0.001, Math.floor(fn().dmax(st.eps) * 1000) / 1000); sd.set(st.delta); place(); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.eps = D.eps; st.delta = D.delta; sel.value = st.fn; se.set(st.eps); sd.set(st.delta); view(); }, 'btn secondary');
    var out = ui.readout([['e', 'ε'], ['d', 'δ'], ['iv', 'Khoảng 0 < |x − a| < δ'], ['dev', 'Độ lệch lớn nhất |f(x) − L| trong khoảng'], ['dm', 'δ lớn nhất ứng với ε này'], ['res', 'Kết quả']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.lin.bbox, axis: true, grid: false, keepAspect: false, hint: 'Kéo điểm ε trên trục tung, điểm δ trên trục hoành · Cuộn để phóng to', aria: 'Dải ε quanh L và dải δ quanh a' });
    var E, Dp, piece, C0;
    function fn() { return FN[st.fn]; }
    function place() { if (!E) return; E.moveTo([0, fn().L + st.eps]); Dp.moveTo([fn().a + st.delta, 0]); }
    function refresh() {
      var o = fn(), dev = o.dev(st.delta);
      st.pass = dev <= st.eps + 1e-12;
      out('e', F(st.eps, 2)); out('d', F(st.delta, 3));
      out('iv', '(' + F(o.a - st.delta) + '; ' + F(o.a + st.delta) + '), bỏ x = ' + o.a);
      out('dev', 'gần tới ' + F(dev, 4) + (st.pass ? ' ≤ ε' : ' > ε'));
      out('dm', F(o.dmax(st.eps), 4));
      out('res', st.pass ? 'ĐẠT: mọi điểm trong dải δ đều nằm trong dải ε' : 'KHÔNG ĐẠT: hãy thu nhỏ δ');
      if (piece && C0) piece.setAttribute({ strokeColor: st.pass ? C0.green : C0.red });
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function band(board, col, fx) {
      var c = board.create('curve', [[0], [0]], { strokeWidth: 0, fillColor: col, fillOpacity: 0.22, highlight: false, fixed: true });
      c.updateDataArray = function () { var r = fx(board.getBoundingBox()); this.dataX = r[0]; this.dataY = r[1]; };
      return c;
    }
    function draw(board, C) {
      var o = fn(); C0 = C;
      band(board, C.yellow, function (bb) { var y0 = o.L - st.eps, y1 = o.L + st.eps; return [[bb[0], bb[2], bb[2], bb[0], bb[0]], [y0, y0, y1, y1, y0]]; });
      band(board, C.blue, function (bb) { var x0 = o.a - st.delta, x1 = o.a + st.delta; return [[x0, x1, x1, x0, x0], [bb[3], bb[3], bb[1], bb[1], bb[3]]]; });
      board.create('functiongraph', [o.f], { strokeColor: C.muted, strokeWidth: 2, highlight: false });
      piece = board.create('curve', [[0], [0]], { strokeColor: C.green, strokeWidth: 4, highlight: false, fixed: true });
      piece.updateDataArray = function () { var xs = [], ys = []; for (var i = 0; i <= 120; i++) { var x = o.a - st.delta + 2 * st.delta * i / 120; xs.push(x); ys.push(o.f(x)); } this.dataX = xs; this.dataY = ys; };
      hole(board, C, [o.a, o.L], C.text);
      board.create('segment', [[o.a, 0], [o.a, o.L]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true });
      board.create('segment', [[0, o.L], [o.a, o.L]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true });
      E = board.create('glider', [0, o.L + st.eps, board.defaultAxes.y], { name: 'L + ε', size: 5, color: C.yellow, label: { offset: [8, 6] } });
      Dp = board.create('glider', [o.a + st.delta, 0, board.defaultAxes.x], { name: 'a + δ', size: 5, color: C.blue, label: { offset: [4, -16] } });
      E.on('drag', function () { st.eps = clamp(Math.round((E.Y() - o.L) * 100) / 100, 0.01, 1.5); se.set(st.eps); refresh(); });
      Dp.on('drag', function () { st.delta = clamp(Math.round((Dp.X() - o.a) * 1000) / 1000, 0.001, 2); sd.set(st.delta); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
