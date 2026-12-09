/* ch04_quy_tac_tich — hình chữ nhật u·v; x tăng h thì diện tích tăng Δu·v + u·Δv + Δu·Δv */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };

  var PAIRS = {
    a: { name: 'u = x + 1,  v = x²/2 + 1', u: function (x) { return x + 1; }, du: function () { return 1; }, v: function (x) { return x * x / 2 + 1; }, dv: function (x) { return x; } },
    b: { name: 'u = 2x,  v = x + 1', u: function (x) { return 2 * x; }, du: function () { return 2; }, v: function (x) { return x + 1; }, dv: function () { return 1; } }
  };
  GeoWidget.register('ch04_quy_tac_tich', function (ui, el) {
    var D = { k: 'a', x: 1, h: 0.5 };
    var st = { k: D.k, x: D.x, h: D.h };
    var sel = ui.select({ label: 'Cặp hàm u, v', value: st.k, options: [['a', PAIRS.a.name], ['b', PAIRS.b.name]], onChange: function (v) { st.k = v; view(); } });
    var sx = ui.slider({ label: 'x', min: 0, max: 2.5, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = v; view(); } });
    var sh = ui.slider({ label: 'Độ tăng h', min: 0.01, max: 1, step: 0.01, value: st.h, decimals: 2, onInput: function (v) { st.h = v; view(); } });
    var row = ui.row();
    ui.button(row, 'h : 2', function () { st.h = Math.max(0.01, +(st.h / 2).toFixed(3)); sh.set(st.h); view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.k = D.k; st.x = D.x; st.h = D.h; sel.value = st.k; sx.set(st.x); sh.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['uv', 'u, v và diện tích u·v'], ['du', 'Δu, Δv'], ['s1', 'Dải cam Δu·v'], ['s2', 'Dải xanh lá u·Δv'], ['s3', 'Góc đỏ Δu·Δv'], ['tot', 'Δ(uv) = tổng ba phần'], ['q', 'Δ(uv)/h'], ['rule', "u′v + uv′ (đạo hàm)"]]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 9, 9, -1.2], axis: true, grid: true, keepAspect: false, aria: 'Hình chữ nhật u nhân v và các dải diện tích tăng thêm' });
    var Cn;
    function P() { return PAIRS[st.k]; }
    function vals() {
      var p = P(), u = p.u(st.x), v = p.v(st.x), u2 = p.u(st.x + st.h), v2 = p.v(st.x + st.h);
      return { u: u, v: v, du: u2 - u, dv: v2 - v, u2: u2, v2: v2 };
    }
    function refresh() {
      var a = vals(), p = P(), s1 = a.du * a.v, s2 = a.u * a.dv, s3 = a.du * a.dv, tot = a.u2 * a.v2 - a.u * a.v;
      out('uv', F(a.u, 3) + ' ; ' + F(a.v, 3) + ' ; ' + F(a.u * a.v, 3));
      out('du', F(a.du, 4) + ' ; ' + F(a.dv, 4));
      out('s1', F(s1, 4)); out('s2', F(s2, 4)); out('s3', F(s3, 4));
      out('tot', F(s1, 4) + ' + ' + F(s2, 4) + ' + ' + F(s3, 4) + ' = ' + F(tot, 4));
      out('q', F(tot / st.h, 4));
      out('rule', F(p.du(st.x) * a.v + a.u * p.dv(st.x), 4));
      if (Cn) Cn.moveTo([a.u2, a.v2]);
      if (B && B.board) B.board.update();
    }
    function view() { refresh(); }
    function draw(board, C) {
      var U = function () { return vals(); };
      function poly(pts, col, fill, op) { return board.create('polygon', pts.map(function (q) { return board.create('point', q, { visible: false, fixed: true, name: '' }); }), { fillColor: fill, fillOpacity: op, borders: { strokeColor: col, strokeWidth: 1.5, highlight: false }, vertices: { visible: false }, highlight: false, hasInnerPoints: false }); }
      poly([[0, 0], [function () { return U().u; }, 0], [function () { return U().u; }, function () { return U().v; }], [0, function () { return U().v; }]], C.blue, C.blue, 0.3);
      poly([[function () { return U().u; }, 0], [function () { return U().u2; }, 0], [function () { return U().u2; }, function () { return U().v; }], [function () { return U().u; }, function () { return U().v; }]], C.orange, C.orange, 0.45);
      poly([[0, function () { return U().v; }], [function () { return U().u; }, function () { return U().v; }], [function () { return U().u; }, function () { return U().v2; }], [0, function () { return U().v2; }]], C.green, C.green, 0.45);
      poly([[function () { return U().u; }, function () { return U().v; }], [function () { return U().u2; }, function () { return U().v; }], [function () { return U().u2; }, function () { return U().v2; }], [function () { return U().u; }, function () { return U().v2; }]], C.red, C.red, 0.6);
      board.create('text', [function () { return U().u / 2 - 0.3; }, function () { return U().v / 2; }, 'u·v'], { strokeColor: C.blue, fontSize: 16, fixed: true, highlight: false });
      Cn = board.create('point', [function () { return U().u2; }, function () { return U().v2; }], { name: 'kéo để đổi h', size: 5, color: C.red, label: { offset: [8, 8] } });
      Cn.on('drag', function () {
        var p = P(), X = Cn.X(), lo = 0.01, hi = 1;
        for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (p.u(st.x + m) < X) lo = m; else hi = m; }
        st.h = clamp(+((lo + hi) / 2).toFixed(2), 0.01, 1); sh.set(st.h); refresh();
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
