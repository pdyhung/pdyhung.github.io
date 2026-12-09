/* ch01_tinh_chat — các tính chất của giới hạn: tổng, hiệu, tích, thương, k·f */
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

  var f = function (x) { return 0.5 * x * x - 1; }, g = function (x) { return 0.5 * x + 1; };
  GeoWidget.register('ch01_tinh_chat', function (ui, el) {
    var D = { op: 'sum', a: 1, k: 2 };
    var st = { op: D.op, a: D.a, k: D.k };
    var OPS = {
      sum: { t: 'f + g', r: function (x) { return f(x) + g(x); }, rule: function (L, M) { return [F(L, 2) + ' + ' + F(M, 2), L + M]; } },
      dif: { t: 'f − g', r: function (x) { return f(x) - g(x); }, rule: function (L, M) { return [F(L, 2) + ' − (' + F(M, 2) + ')', L - M]; } },
      pro: { t: 'f · g', r: function (x) { return f(x) * g(x); }, rule: function (L, M) { return [F(L, 2) + ' · (' + F(M, 2) + ')', L * M]; } },
      kf: { t: 'k · f', r: function (x) { return st.k * f(x); }, rule: function (L) { return [F(st.k, 1) + ' · (' + F(L, 2) + ')', st.k * L]; } },
      quo: { t: 'f / g', r: function (x) { return f(x) / g(x); }, rule: function (L, M) { return Math.abs(M) < 1e-9 ? ['lim g = 0: không dùng được quy tắc thương', NaN] : [F(L, 2) + ' / (' + F(M, 2) + ')', L / M]; } }
    };
    var sel = ui.select({ label: 'Phép toán', value: st.op, options: Object.keys(OPS).map(function (k) { return [k, 'lim (' + OPS[k].t + ')']; }), onChange: function (v) { st.op = v; B && B.build(draw); refresh(); } });
    var sa = ui.slider({ label: 'Điểm a', min: -3, max: 3, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; if (Q) Q.moveTo([st.a, 0]); refresh(); } });
    var sk = ui.slider({ label: 'Hằng số k (cho k · f)', min: -3, max: 3, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.op = D.op; st.a = D.a; st.k = D.k; sel.value = st.op; sa.set(st.a); sk.set(st.k); B && B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['lf', 'lim f(x) = f(a), f(x) = x²/2 − 1'], ['lg', 'lim g(x) = g(a), g(x) = x/2 + 1'], ['rule', 'Áp dụng quy tắc'], ['lr', 'Giới hạn của kết quả'], ['chk', 'Kiểm tra: giá trị tại x = a + 0,001']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4.5, 6.5, 4.5, -4.5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị f, g và hàm kết quả, đường thẳng đứng x = a' });
    var Q;
    function refresh() {
      var a = st.a, L = f(a), M = g(a), o = OPS[st.op], r = o.rule(L, M);
      out('lf', F(L, 3)); out('lg', F(M, 3));
      out('rule', 'lim (' + o.t + ') = ' + r[0]); out('lr', isFinite(r[1]) ? F(r[1], 3) : 'không tính được bằng quy tắc');
      out('chk', F(o.r(a + 0.001), 3));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var o = OPS[st.op];
      board.create('functiongraph', [f], { strokeColor: C.blue, strokeWidth: 2.5, highlight: false, name: 'f', withLabel: false });
      board.create('functiongraph', [g], { strokeColor: C.green, strokeWidth: 2.5, highlight: false });
      board.create('functiongraph', [o.r], { strokeColor: C.orange, strokeWidth: 3.5, highlight: false });
      Q = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.purple, label: { offset: [4, -16] } });
      board.create('line', [Q, [function () { return Q.X(); }, 1]], { strokeColor: C.purple, dash: 2, strokeWidth: 1, highlight: false, fixed: true });
      [[f, C.blue], [g, C.green], [function (x) { return OPS[st.op].r(x); }, C.orange]].forEach(function (p) {
        board.create('point', [function () { return Q.X(); }, function () { return p[0](Q.X()); }], { name: '', size: 3.5, color: p[1], fixed: true });
      });
      board.create('text', [-4.3, 6, function () { return '<span style="color:' + C.blue + '">f</span>, <span style="color:' + C.green + '">g</span>, <span style="color:' + C.orange + '">' + OPS[st.op].t + '</span>'; }], { fontSize: 15, fixed: true });
      Q.on('drag', function () { st.a = clamp(Math.round(Q.X() * 10) / 10, -3, 3); sa.set(st.a); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
