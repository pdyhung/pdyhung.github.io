(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (c) { return SUP[+c]; }).join(''); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function mono(a, i, v) { v = v || 'x'; var m = Math.abs(a); return i === 0 ? String(m) : (m === 1 ? '' : String(m)) + v + (i > 1 ? sup(i) : ''); }
  function poly(c, v) { var s = ''; for (var i = c.length - 1; i >= 0; i--) { var a = c[i]; if (!a) continue; var b = mono(a, i, v); s += s ? (a < 0 ? ' − ' : ' + ') + b : (a < 0 ? '−' : '') + b; } return s || '0'; }
  function ev(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
  function rect(board, x0, y0, x1, y1, col, label, C) {
    board.create('polygon', [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { vertices: { visible: false }, borders: { strokeColor: C.text, strokeWidth: 1.5 }, fillColor: col, fillOpacity: 0.4, highlight: false, fixed: true });
    if (label) board.create('text', [(x0 + x1) / 2, (y0 + y1) / 2, label], { anchorX: 'middle', anchorY: 'middle', fixed: true, fontSize: 14, strokeColor: C.text });
  }

  GeoWidget.register('ch12_da_thuc', function (ui, el) {
    var st = { p: [1, -3, 2, 0], q: [-5, 4, 1, 0], op: 1, x: 2 };
    var inP = [], inQ = [];
    var gp = ui.group('P(x) = a₃x³ + a₂x² + a₁x + a₀'), gq = ui.group('Q(x) = b₃x³ + b₂x² + b₁x + b₀');
    [3, 2, 1, 0].forEach(function (i) {
      inP[i] = ui.number({ label: ['a₀', 'a₁', 'a₂', 'a₃'][i], value: st.p[i], min: -9, max: 9, step: 1, onChange: function (v) { st.p[i] = Math.round(v); B.build(draw); refresh(); } }, gp);
      inQ[i] = ui.number({ label: ['b₀', 'b₁', 'b₂', 'b₃'][i], value: st.q[i], min: -9, max: 9, step: 1, onChange: function (v) { st.q[i] = Math.round(v); B.build(draw); refresh(); } }, gq);
    });
    ui.select({ label: 'Phép toán', value: '1', options: [['1', 'P + Q (cộng)'], ['-1', 'P − Q (trừ)']], onChange: function (v) { st.op = +v; B.build(draw); refresh(); } });
    var sx = ui.slider({ label: 'Giá trị x', min: -4, max: 4, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; if (B.board) B.board.update(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st.p = [1, -3, 2, 0]; st.q = [-5, 4, 1, 0]; st.op = 1; st.x = 2; sx.set(2);
      for (var i = 0; i < 4; i++) { inP[i].value = st.p[i]; inQ[i].value = st.q[i]; }
      el.querySelector('select').value = '1'; B.build(draw); refresh();
    }, 'btn secondary');
    var out = ui.readout([['P', 'P(x)'], ['Q', 'Q(x)'], ['R', 'Kết quả R(x)'], ['deg', 'Bậc của R'], ['vals', 'Tại x đã chọn'], ['chk', 'Kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 20, 4, -20], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị P, Q và tổng hoặc hiệu của chúng' });
    function R() { return st.p.map(function (a, i) { return a + st.op * st.q[i]; }); }
    function refresh() {
      var r = R(), d = -1; for (var i = 3; i >= 0; i--) if (r[i]) { d = i; break; }
      var pv = ev(st.p, st.x), qv = ev(st.q, st.x), rv = ev(r, st.x);
      out('P', poly(st.p)); out('Q', poly(st.q)); out('R', poly(r));
      out('deg', d < 0 ? 'đa thức không (không có bậc)' : String(d));
      out('vals', 'P = ' + f(pv) + ' ; Q = ' + f(qv) + ' ; R = ' + f(rv));
      out('chk', 'P ' + (st.op > 0 ? '+' : '−') + ' Q = ' + f(pv + st.op * qv) + (Math.abs(pv + st.op * qv - rv) < 1e-9 ? ' = R ✔' : ' ≠ R'));
    }
    function draw(board, C) {
      var r = R(), m = 10;
      for (var x = -4; x <= 4; x += 0.5) m = Math.max(m, Math.abs(ev(st.p, x)), Math.abs(ev(st.q, x)), Math.abs(ev(r, x)));
      m = Math.ceil(m * 1.1);
      board.setBoundingBox([-4, m, 4, -m], false);
      board.create('functiongraph', [function (x) { return ev(st.p, x); }], { strokeColor: C.blue, strokeWidth: 2.5, highlight: false });
      board.create('functiongraph', [function (x) { return ev(st.q, x); }], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      board.create('functiongraph', [function (x) { return ev(R(), x); }], { strokeColor: C.green, strokeWidth: 4, highlight: false });
      board.create('point', [function () { return st.x; }, function () { return ev(R(), st.x); }], { name: '', size: 5, color: C.green, fixed: true });
      board.create('text', [function () { return st.x + 0.15; }, function () { return ev(R(), st.x); }, function () { return 'R(' + f(st.x) + ') = ' + f(ev(R(), st.x)); }], { fixed: true, strokeColor: C.green, fontSize: 14 });
      board.create('text', [-3.8, m * 0.92, 'xanh dương: P · cam: Q · xanh lá: kết quả'], { fixed: true, fontSize: 13, strokeColor: C.muted });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
