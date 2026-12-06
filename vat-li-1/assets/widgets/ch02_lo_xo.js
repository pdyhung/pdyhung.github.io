/* ch02_lo_xo.js — Định luật Hooke F = k·x; ghép lò xo nối tiếp 1/k = 1/k1 + 1/k2, song song k = k1 + k2; treo vật: mg = k·Δl. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  function fitBox(B, x0, x1, ym) {
    if (!B || !B.board) return;
    var A = B.board.canvasWidth / B.board.canvasHeight, w = x1 - x0, h = w / A;
    B.board.setBoundingBox([x0, ym + h / 2, x1, ym - h / 2], true);
  }
  function arr(board, p, q, col, w, dash, vis) {
    return board.create('arrow', [p, q], { strokeColor: col, strokeWidth: w || 3, fixed: true, highlight: false, dash: dash || 0, visible: vis === undefined ? true : vis });
  }
  function txt(board, x, y, s, col, fs) {
    return board.create('text', [x, y, s], { color: col, fontSize: fs || 13, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_lo_xo', function (ui, el) {
    var D0 = { mode: 'one', k1: 100, k2: 100, x: 0.2, m: 2 };
    var st = { mode: D0.mode, k1: D0.k1, k2: D0.k2, x: D0.x, m: D0.m }, SC = 3, LN = 1.6, XMAX = 1.5;
    function keq() { return st.mode === 'ser' ? st.k1 * st.k2 / (st.k1 + st.k2) : (st.mode === 'par' ? st.k1 + st.k2 : st.k1); }
    function Fh() { return keq() * st.x; }
    function dl() { return st.m * G / keq(); }
    var sel = ui.select({ label: 'Cách ghép', value: st.mode, options: [['one', 'Một lò xo (k₁)'], ['ser', 'Hai lò xo nối tiếp'], ['par', 'Hai lò xo song song']], onChange: function (v) { st.mode = v; if (B) B.build(draw); refresh(); } });
    var s1 = ui.slider({ label: 'Độ cứng k₁', min: 20, max: 500, step: 5, value: st.k1, decimals: 0, unit: 'N/m', onInput: function (v) { st.k1 = v; fit(); refresh(); } });
    var s2 = ui.slider({ label: 'Độ cứng k₂ (khi ghép)', min: 20, max: 500, step: 5, value: st.k2, decimals: 0, unit: 'N/m', onInput: function (v) { st.k2 = v; fit(); refresh(); } });
    var sx = ui.slider({ label: 'Độ giãn x của cả hệ', min: 0, max: XMAX, step: 0.01, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; refresh(); } });
    var sm = ui.slider({ label: 'Khối lượng vật treo m', min: 0.1, max: 3, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'Treo vật m (đặt x = Δl)', function () { st.x = Math.min(XMAX, dl()); sx.set(st.x); refresh(); });
    ui.button(row, '↺ Đặt lại', function () { st.mode = D0.mode; st.k1 = D0.k1; st.k2 = D0.k2; st.x = D0.x; st.m = D0.m; sel.value = D0.mode; s1.set(D0.k1); s2.set(D0.k2); sx.set(D0.x); sm.set(D0.m); if (B) B.build(draw); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['k', 'Độ cứng tương đương k'], ['F', 'Lực đàn hồi F = kx'], ['dl', 'Độ giãn cân bằng Δl = mg/k'], ['x1', 'Độ giãn lò xo 1'], ['x2', 'Độ giãn lò xo 2'], ['E', 'Lực kéo cần dùng cho x hiện tại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 8, 11, -5], axis: false, grid: false, aria: 'Lò xo bị kéo giãn và đồ thị lực đàn hồi F theo độ giãn x', hint: 'Kéo thanh trượt x: điểm đỏ chạy trên đồ thị F–x · Độ dốc đồ thị là k' });
    function fit() { fitBox(B, -6, 11, 1.4); }
    function refresh() {
      var F = Fh();
      out('k', f(keq()) + ' N/m'); out('F', f(F) + ' N'); out('dl', f(dl()) + ' m (' + f(dl() * 100) + ' cm)');
      out('x1', st.mode === 'ser' ? f(F / st.k1) + ' m' : (st.mode === 'par' ? f(st.x) + ' m' : f(st.x) + ' m'));
      out('x2', st.mode === 'ser' ? f(F / st.k2) + ' m' : (st.mode === 'par' ? f(st.x) + ' m' : '—'));
      out('E', f(F) + ' N (hướng ngược chiều giãn)');
      if (B && B.board) B.board.update();
    }
    function spring(board, C, cx, top, bot, col) {
      board.create('curve', [function (t) { var a = Math.min(1, t / 0.07, (1 - t) / 0.07); return cx() + 0.32 * a * (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * 9 * t)); },
        function (t) { return top() + (bot() - top()) * t; }, 0, 1], { strokeColor: col, strokeWidth: 2.5, fixed: true, highlight: false });
    }
    function draw(board, C) {
      var cst = function (v) { return function () { return v; }; };
      var y0 = 6.5;
      board.create('segment', [[-5.2, y0], [-0.8, y0]], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false });
      var botFn;
      if (st.mode === 'one') {
        botFn = function () { return y0 - LN - SC * st.x; };
        spring(board, C, cst(-3), cst(y0), botFn, C.blue);
      } else if (st.mode === 'ser') {
        var xs1 = function () { return Fh() / st.k1; };
        var mid = function () { return y0 - LN - SC * xs1(); };
        botFn = function () { return y0 - 2 * LN - SC * st.x; };
        spring(board, C, cst(-3), cst(y0), mid, C.blue);
        spring(board, C, cst(-3), mid, botFn, C.orange);
      } else {
        botFn = function () { return y0 - LN - SC * st.x; };
        spring(board, C, cst(-4.2), cst(y0), botFn, C.blue);
        spring(board, C, cst(-1.8), cst(y0), botFn, C.orange);
        board.create('segment', [[-4.5, botFn], [-1.5, botFn]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      }
      var bx = st.mode === 'par' ? -3 : -3;
      board.create('polygon', [[-3.6, function () { return botFn() - 1.0; }], [-2.4, function () { return botFn() - 1.0; }], [-2.4, botFn], [-3.6, botFn]], { fillColor: C.fillBlue, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      arr(board, [-3, function () { return botFn() - 0.5; }], [-3, function () { return botFn() - 0.5 + Math.min(3.2, Fh() * 0.02); }], C.green, 4);
      txt(board, -2.2, function () { return botFn() - 0.45; }, 'F đàn hồi (kéo vật về)', C.green, 12);
      /* đồ thị F–x ở bên phải */
      var gx0 = 3.3, gy0 = -3.6, gw = 6.5, gh = 8.4;
      var Fm = function () { return Math.max(10, keq() * XMAX); };
      var GX = function (x) { return gx0 + x / XMAX * gw; }, GY = function (F) { return gy0 + F / Fm() * gh; };
      arr(board, [gx0, gy0], [gx0 + gw + 0.5, gy0], C.muted, 2); arr(board, [gx0, gy0], [gx0, gy0 + gh + 0.5], C.muted, 2);
      txt(board, gx0 + gw - 1.5, gy0 - 0.7, 'x (m): 0 → 1,5', C.muted, 12); txt(board, gx0 - 0.2, gy0 + gh + 0.9, function () { return 'F (N): 0 → ' + f(Fm()); }, C.muted, 12);
      board.create('segment', [[gx0, gy0], [function () { return GX(XMAX); }, function () { return GY(keq() * XMAX); }]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[function () { return GX(st.x); }, gy0], [function () { return GX(st.x); }, function () { return GY(Fh()); }]], { strokeColor: C.red, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('segment', [[gx0, function () { return GY(Fh()); }], [function () { return GX(st.x); }, function () { return GY(Fh()); }]], { strokeColor: C.red, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('point', [function () { return GX(st.x); }, function () { return GY(Fh()); }], { name: '', size: 6, color: C.red, fixed: true, highlight: false });
      txt(board, gx0 + 0.4, gy0 + gh - 0.6, 'độ dốc = k', C.blue, 13);
      fit(); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(fit).observe(ui.stage); }
    refresh();
    el.__debug = function () { return { mode: st.mode, k: keq(), F: Fh(), dl: dl(), x: st.x }; };
  });
})();
