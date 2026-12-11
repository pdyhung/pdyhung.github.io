/* ch03_gia_tri_dau — từ họ nghiệm đến nghiệm riêng qua điều kiện đầu y(x₀) = y₀ */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var ODE = {
    a: { name: "y' = 2x  (y = x² + C)", y: function (x, C) { return x * x + C; }, C: function (x0, y0) { return y0 - x0 * x0; }, fam: [-3, -2, -1, 0, 1, 2, 3], form: function (C) { return 'y = x² ' + (C < 0 ? '− ' : '+ ') + F(Math.abs(C), 3); } },
    b: { name: "y' = y  (y = C·eˣ)", y: function (x, C) { return C * Math.exp(x); }, C: function (x0, y0) { return y0 * Math.exp(-x0); }, fam: [-2, -1, -0.5, 0, 0.5, 1, 2], form: function (C) { return 'y = ' + F(C, 3) + '·eˣ'; } },
    c: { name: "y' = x·y  (y = C·e^(x²/2))", y: function (x, C) { return C * Math.exp(x * x / 2); }, C: function (x0, y0) { return y0 * Math.exp(-x0 * x0 / 2); }, fam: [-2, -1, -0.5, 0, 0.5, 1, 2], form: function (C) { return 'y = ' + F(C, 3) + '·e^(x²/2)'; } },
    d: { name: "y' = −x/y  (x² + y² = C)", y: function (x, C) { return C - x * x > 0 ? Math.sqrt(C - x * x) : NaN; }, C: function (x0, y0) { return x0 * x0 + y0 * y0; }, fam: [1, 4, 9, 16], form: function (C) { return 'x² + y² = ' + F(C, 3); } }
  };
  GeoWidget.register('ch03_gia_tri_dau', function (ui, el) {
    var D = { ode: 'a', x0: 1, y0: 3, x1: 2 };
    var st = { ode: D.ode, x0: D.x0, y0: D.y0, x1: D.x1 };
    var sel = ui.select({ label: 'Phương trình vi phân và họ nghiệm', value: st.ode, options: Object.keys(ODE).map(function (k) { return [k, ODE[k].name]; }), onChange: function (v) { st.ode = v; B.build(draw); } });
    var s0 = ui.slider({ label: 'Điều kiện đầu x₀', min: -2, max: 2, step: 0.1, value: st.x0, decimals: 1, onInput: function (v) { st.x0 = v; B.build(draw); } });
    var s1 = ui.slider({ label: 'Điều kiện đầu y₀ = y(x₀)', min: -3, max: 4, step: 0.1, value: st.y0, decimals: 1, onInput: function (v) { st.y0 = v; B.build(draw); } });
    var s2 = ui.slider({ label: 'Điểm cần tính x', min: -3, max: 3, step: 0.1, value: st.x1, decimals: 1, onInput: function (v) { st.x1 = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ode = D.ode; st.x0 = D.x0; st.y0 = D.y0; st.x1 = D.x1; sel.value = st.ode; s0.set(st.x0); s1.set(st.y0); s2.set(st.x1); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ic', 'Điều kiện đầu'], ['C', 'Hằng số C tìm được'], ['form', 'Nghiệm riêng'], ['y1', 'Giá trị nghiệm riêng tại x'], ['chk', 'Kiểm tra: đồ thị qua điểm đầu']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 8, 4, -8], axis: true, grid: true, keepAspect: false, aria: 'Họ nghiệm và nghiệm riêng qua điều kiện đầu' });
    function refresh() {
      var o = ODE[st.ode], ok = !(st.ode === 'd' && Math.abs(st.y0) < 1e-9), C = o.C(st.x0, st.y0);
      out('ic', 'y(' + F(st.x0, 1) + ') = ' + F(st.y0, 1));
      if (!ok) { out('C', '–'); out('form', 'Không xác định (y₀ = 0 làm −x/y vô nghĩa)'); out('y1', '–'); out('chk', '–'); return; }
      var yy = st.ode === 'd' && st.y0 < 0 ? function (x) { return -o.y(x, C); } : function (x) { return o.y(x, C); };
      var v = yy(st.x1);
      out('C', F(C, 4)); out('form', o.form(C) + (st.ode === 'd' ? (st.y0 < 0 ? ' (y < 0)' : ' (y > 0)') : ''));
      out('y1', isFinite(v) ? F(v, 4) : 'ngoài miền xác định'); out('chk', Math.abs(yy(st.x0) - st.y0) < 1e-9 ? 'đúng (sai lệch 0)' : 'sai');
    }
    function draw(board, C) {
      var o = ODE[st.ode], ok = !(st.ode === 'd' && Math.abs(st.y0) < 1e-9), K = ok ? o.C(st.x0, st.y0) : 0, sg = st.ode === 'd' && st.y0 < 0 ? -1 : 1;
      var cl = function (v) { return Math.abs(v) > 12 ? NaN : v; };
      o.fam.forEach(function (c) {
        board.create('functiongraph', [function (t) { return cl(o.y(t, c)); }, -4, 4], { strokeColor: C.muted, strokeWidth: 1.5, strokeOpacity: 0.55, highlight: false });
        if (st.ode === 'd') board.create('functiongraph', [function (t) { return cl(-o.y(t, c)); }, -4, 4], { strokeColor: C.muted, strokeWidth: 1.5, strokeOpacity: 0.55, highlight: false });
      });
      if (ok) board.create('functiongraph', [function (t) { return cl(sg * o.y(t, K)); }, -4, 4], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false, numberPointsHigh: 600 });
      var P = board.create('point', [st.x0, st.y0], { name: 'A', size: 5, color: C.orange });
      P.on('drag', function () { st.x0 = clamp(Math.round(P.X() * 10) / 10, -2, 2); st.y0 = clamp(Math.round(P.Y() * 10) / 10, -3, 4); s0.set(st.x0); s1.set(st.y0); refresh(); });
      P.on('up', function () { B.build(draw); });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
