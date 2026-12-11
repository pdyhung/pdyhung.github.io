/* ch02_tung_phan — hình chữ nhật: ∫v du + ∫u dv = b·v(b) − a·v(a) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  var OP = {
    A: { t: 'v = eᵘ', v: function (u) { return Math.exp(u); }, w: function (u) { return u * Math.exp(u); }, um: 3 },
    B: { t: 'v = √u', v: function (u) { return Math.sqrt(u); }, w: function (u) { return Math.sqrt(u) / 2; }, um: 4 },
    C: { t: 'v = ln(1 + u)', v: function (u) { return Math.log(1 + u); }, w: function (u) { return u / (1 + u); }, um: 6 },
    D: { t: 'v = u²', v: function (u) { return u * u; }, w: function (u) { return 2 * u * u; }, um: 3 }
  };
  GeoWidget.register('ch02_tung_phan', function (ui, el) {
    var st = { k: 'B', a: 1, b: 3 };
    var cur = function () { return OP[st.k]; }, v = function (u) { return cur().v(u); };
    function bbox() { var o = cur(); return [-0.1 * o.um, v(o.um) * 1.12 + 0.2, o.um * 1.12, -0.12 * v(o.um) - 0.1]; }
    var sel = ui.select({ label: 'Đường cong v(u)', value: st.k, options: Object.keys(OP).map(function (k) { return [k, OP[k].t]; }), onChange: function (x) { st.k = x; st.a = 1; st.b = Math.min(3, cur().um); sa.input.max = sb.input.max = cur().um; sa.set(st.a); sb.set(st.b); view(); } });
    var sa = ui.slider({ label: 'Cận dưới a', min: 0, max: 6, step: 0.05, value: st.a, decimals: 2, onInput: function (x) { st.a = Math.min(x, st.b - 0.05); sa.set(st.a); view2(); } });
    var sb = ui.slider({ label: 'Cận trên b', min: 0.1, max: 6, step: 0.05, value: st.b, decimals: 2, onInput: function (x) { st.b = Math.min(cur().um, Math.max(x, st.a + 0.05)); sb.set(st.b); view2(); } });
    var out = ui.readout([['vdu', '∫ₐᵇ v du (xanh dương)'], ['udv', '∫ u dv, v từ v(a) đến v(b) (cam)'], ['sum', 'Tổng hai tích phân'], ['uv', 'b·v(b) − a·v(a)'], ['d', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: bbox(), axis: true, grid: true, keepAspect: false, aria: 'Đồ thị v theo u, hai miền diện tích bù nhau trong hình chữ nhật' });
    function lim() { var um = cur().um; if (st.b > um) st.b = um; if (st.a > um - 0.05) st.a = um - 0.05; }
    function refresh() {
      var o = cur(), i1 = simpson(v, st.a, st.b), i2 = simpson(o.w, st.a, st.b), uv = st.b * v(st.b) - st.a * v(st.a);
      out('vdu', F(i1, 5)); out('udv', F(i2, 5)); out('sum', F(i1 + i2, 5)); out('uv', F(uv, 5)); out('d', F(Math.abs(i1 + i2 - uv), 6));
      if (B && B.board) B.board.update();
    }
    function view() { lim(); if (B) { if (B.board) B.board.setBoundingBox(bbox(), false); B.build(draw); } refresh(); }
    function view2() { refresh(); }
    function draw(board, C) {
      var o = cur();
      var c1 = board.create('curve', [[], []], { strokeWidth: 0, fillColor: C.blue, fillOpacity: 0.3, highlight: false, fixed: true });
      c1.updateDataArray = function () { var X = [], Y = [], n = 120, i, x; for (i = 0; i <= n; i++) { x = st.a + (st.b - st.a) * i / n; X.push(x); Y.push(v(x)); } X.push(st.b, st.a); Y.push(0, 0); this.dataX = X; this.dataY = Y; };
      var c2 = board.create('curve', [[], []], { strokeWidth: 0, fillColor: C.orange, fillOpacity: 0.3, highlight: false, fixed: true });
      c2.updateDataArray = function () { var X = [], Y = [], n = 120, i, x; for (i = 0; i <= n; i++) { x = st.a + (st.b - st.a) * i / n; X.push(x); Y.push(v(x)); } X.push(0, 0); Y.push(v(st.b), v(st.a)); this.dataX = X; this.dataY = Y; };
      board.create('functiongraph', [v, 0, o.um], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      var rect = board.create('curve', [[], []], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      rect.updateDataArray = function () { var b = st.b, vb = v(st.b); this.dataX = [0, b, b, 0, 0]; this.dataY = [0, 0, vb, vb, 0]; };
      var PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.blue, label: { offset: [-4, -16] } });
      var PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = clamp(Math.round(PA.X() * 100) / 100, 0, st.b - 0.05); PA.moveTo([st.a, 0]); sa.set(st.a); refresh(); });
      PB.on('drag', function () { st.b = clamp(Math.round(PB.X() * 100) / 100, st.a + 0.05, o.um); PB.moveTo([st.b, 0]); sb.set(st.b); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
