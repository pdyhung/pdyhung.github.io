/* ch07_diem_toi_han — điểm tới hạn: f′(c) = 0 hoặc f′(c) không tồn tại */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var qr = function (A, B, C) {
    if (Math.abs(A) < 1e-12) return Math.abs(B) < 1e-12 ? [] : [-C / B];
    var D = B * B - 4 * A * C;
    if (D < -1e-12) return [];
    if (D < 1e-12) return [-B / (2 * A)];
    var s = Math.sqrt(D);
    return [(-B - s) / (2 * A), (-B + s) / (2 * A)].sort(function (u, v) { return u - v; });
  };

  GeoWidget.register('ch07_diem_toi_han', function (ui, el) {
    var D = { type: 'poly', a: 0.25, b: 0, c: -1.5, d: 0, s: 0, x: -2 };
    var st = { type: D.type, a: D.a, b: D.b, c: D.c, d: D.d, s: D.s, x: D.x };
    var sel = ui.select({ label: 'Loại hàm số', value: st.type, options: [['poly', 'Đa thức bậc ba ax³ + bx² + cx + d'], ['abs', 'f(x) = |x − s|'], ['root', 'f(x) = (x − s)^(2/3)']], onChange: function (v) { st.type = v; view(); } });
    var grp = ui.group('Hệ số (đa thức) và vị trí s');
    var inp = {};
    ['a', 'b', 'c', 'd'].forEach(function (k) { inp[k] = ui.number({ label: k, value: st[k], min: -3, max: 3, step: 0.05, onChange: function (v) { st[k] = v; view(); } }, grp); });
    inp.s = ui.number({ label: 's', value: st.s, min: -3, max: 3, step: 0.1, onChange: function (v) { st.s = v; view(); } }, grp);
    var sx = ui.slider({ label: 'Hoành độ x của điểm P', min: -4.5, max: 4.5, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '→ Điểm tới hạn kế tiếp', function () {
      var cr = crits().slice().sort(function (u, v) { return u - v; }), nx = null;
      for (var i = 0; i < cr.length; i++) if (cr[i] > st.x + 1e-6) { nx = cr[i]; break; }
      if (nx == null && cr.length) nx = cr[0];
      if (nx != null) { st.x = nx; sx.set(st.x); place(); refresh(); }
    }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { ['a', 'b', 'c', 'd', 's'].forEach(function (k) { st[k] = D[k]; inp[k].value = D[k]; }); st.type = D.type; sel.value = D.type; st.x = D.x; sx.set(st.x); view(); }, 'btn secondary');
    var out = ui.readout([['x', 'Điểm P (x ; f(x))'], ['d', 'f′(x) = hệ số góc tiếp tuyến'], ['t', 'Tình trạng tại x'], ['cr', 'Các điểm tới hạn'], ['lo', 'Lí do']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-5, 5, 5, -4], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số, tiếp tuyến tại P và các điểm tới hạn' });
    var Q;
    function f(x) {
      if (st.type === 'abs') return Math.abs(x - st.s);
      if (st.type === 'root') return Math.cbrt((x - st.s) * (x - st.s));
      return ((st.a * x + st.b) * x + st.c) * x + st.d;
    }
    function df(x) {
      if (st.type === 'abs') return x === st.s ? NaN : (x > st.s ? 1 : -1);
      if (st.type === 'root') return x === st.s ? NaN : (2 / 3) / Math.cbrt(x - st.s);
      return (3 * st.a * x + 2 * st.b) * x + st.c;
    }
    function crits() { return st.type === 'poly' ? qr(3 * st.a, 2 * st.b, st.c) : [st.s]; }
    function place() { if (Q) Q.moveTo([st.x, f(st.x)]); }
    function refresh() {
      var v = df(st.x), cr = crits();
      out('x', '(' + F(st.x, 2) + ' ; ' + F(f(st.x), 3) + ')');
      out('d', isNaN(v) ? 'không tồn tại' : F(v, 4));
      out('t', isNaN(v) ? 'điểm tới hạn (f′ không tồn tại)' : Math.abs(v) < 1e-6 ? 'điểm tới hạn (f′ = 0)' : 'không phải điểm tới hạn');
      out('cr', cr.length ? cr.map(function (c) { return F(c, 3); }).join(' ; ') : 'không có');
      out('lo', st.type === 'poly' ? (cr.length ? 'f′(x) = 0 tại các x này' : 'f′(x) = 0 vô nghiệm') : 'f′ không tồn tại tại x = s (đồ thị nhọn)');
      if (Bd && Bd.board) Bd.board.update();
    }
    function view() { if (Bd) Bd.build(draw); refresh(); }
    function draw(board, C) {
      var G = board.create('functiongraph', [f, -6, 6], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      crits().forEach(function (c) { board.create('point', [c, f(c)], { name: '', size: 5, color: C.red, fixed: true }); });
      board.create('line', [[function () { return st.x; }, function () { return f(st.x); }], [function () { return st.x + 1; }, function () { return f(st.x) + df(st.x); }]], { strokeColor: C.yellow, strokeWidth: 2, highlight: false, fixed: true });
      Q = board.create('glider', [st.x, f(st.x), G], { name: 'P', size: 5, color: C.orange, label: { offset: [-14, 10] } });
      Q.on('drag', function () { st.x = clamp(+Q.X().toFixed(2), -4.5, 4.5); sx.set(st.x); refresh(); });
      refresh();
    }
    if (Bd) Bd.build(draw);
    refresh();
    el.__debug = function () { return { st: st, cr: crits() }; };
  });
})();
