(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function sq(v, n) { return (v === 0 ? n : '(' + n + (v > 0 ? ' − ' + f(v) : ' + ' + f(-v)) + ')') + '²'; }
  function sg(v) { return v >= 0 ? ' + ' + f(v) : ' − ' + f(-v); }
  var BB = { bbox: [-10, 10, 10, -10], axis: true, grid: true };

  GeoWidget.register('ch21_hypebol', function (ui, el) {
    var D = { h: 0, k: 0, a: 3, b: 2, vert: '0', br: '1', t: 0.8 };
    var st = { h: D.h, k: D.k, a: D.a, b: D.b, vert: D.vert, br: D.br, t: D.t };
    var g = ui.group('Tâm, a và b');
    var ih = ui.number({ label: 'h =', value: st.h, min: -6, max: 6, step: 0.5, onChange: function (v) { st.h = v; sync(); } }, g);
    var ik = ui.number({ label: 'k =', value: st.k, min: -6, max: 6, step: 0.5, onChange: function (v) { st.k = v; sync(); } }, g);
    var ia = ui.number({ label: 'a =', value: st.a, min: 0.5, max: 8, step: 0.5, onChange: function (v) { st.a = Math.max(0.5, v); sync(); } }, g);
    var ib = ui.number({ label: 'b =', value: st.b, min: 0.5, max: 8, step: 0.5, onChange: function (v) { st.b = Math.max(0.5, v); sync(); } }, g);
    ui.select({ label: 'Hướng mở', value: st.vert, options: [['0', 'sang trái – phải (x² dương)'], ['1', 'lên – xuống (y² dương)']], onChange: function (v) { st.vert = v; sync(); } });
    ui.select({ label: 'Nhánh chứa M', value: st.br, options: [['1', 'nhánh phải / trên'], ['-1', 'nhánh trái / dưới']], onChange: function (v) { st.br = v; refresh(); } });
    var stt = ui.slider({ label: 'Điểm M (tham số t)', min: -2, max: 2, step: 0.05, value: st.t, decimals: 2, onInput: function () { st.t = stt.get(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.h = D.h; st.k = D.k; st.a = D.a; st.b = D.b; st.vert = D.vert; st.br = D.br; st.t = D.t; sync(); stt.set(st.t); }, 'btn secondary');
    var out = ui.readout([['eq', 'Phương trình'], ['V', 'Đỉnh'], ['c', 'c = √(a² + b²)'], ['F', 'Tiêu điểm F₁, F₂'], ['asy', 'Tiệm cận'], ['e', 'Tâm sai e = c/a'], ['M', 'Điểm M'], ['d1', 'MF₁'], ['d2', 'MF₂'], ['df', '|MF₁ − MF₂| (= 2a)']]);
    var B = GeoWidget.board2d(ui, { bbox: BB.bbox, axis: true, grid: true, aria: 'Hypebol với hai nhánh và tiệm cận' });
    function V() { return st.vert === '1'; }
    function geo() {
      var c = Math.sqrt(st.a * st.a + st.b * st.b);
      return { c: c, F1: V() ? [st.h, st.k - c] : [st.h - c, st.k], F2: V() ? [st.h, st.k + c] : [st.h + c, st.k] };
    }
    function Mxy() {
      var s = Number(st.br), ch = Math.cosh(st.t), sh = Math.sinh(st.t);
      return V() ? [st.h + st.b * sh, st.k + s * st.a * ch] : [st.h + s * st.a * ch, st.k + st.b * sh];
    }
    function sync() { ih.value = st.h; ik.value = st.k; ia.value = st.a; ib.value = st.b; B.build(draw); refresh(); }
    function refresh() {
      var G = geo(), m = Mxy();
      var d1 = Math.hypot(m[0] - G.F1[0], m[1] - G.F1[1]), d2 = Math.hypot(m[0] - G.F2[0], m[1] - G.F2[1]);
      var ax = f(st.a * st.a), bx = f(st.b * st.b);
      out('eq', V() ? sq(st.k, 'y') + '/' + ax + ' − ' + sq(st.h, 'x') + '/' + bx + ' = 1' : sq(st.h, 'x') + '/' + ax + ' − ' + sq(st.k, 'y') + '/' + bx + ' = 1');
      out('V', V() ? '(' + f(st.h) + '; ' + f(st.k + st.a) + '), (' + f(st.h) + '; ' + f(st.k - st.a) + ')' : '(' + f(st.h + st.a) + '; ' + f(st.k) + '), (' + f(st.h - st.a) + '; ' + f(st.k) + ')');
      out('c', f(G.c)); out('F', '(' + f(G.F1[0]) + '; ' + f(G.F1[1]) + ') và (' + f(G.F2[0]) + '; ' + f(G.F2[1]) + ')');
      var sl = V() ? st.a / st.b : st.b / st.a;
      out('asy', 'y − ' + f(st.k) + ' = ±' + f(sl) + '·(x − ' + f(st.h) + ')');
      out('e', f(G.c / st.a)); out('M', '(' + f(m[0]) + '; ' + f(m[1]) + ')');
      out('d1', f(d1)); out('d2', f(d2)); out('df', f(Math.abs(d1 - d2)) + ' (2a = ' + f(2 * st.a) + ')');
    }
    function draw(board, C) {
      var v = V(), h = st.h, k = st.k, a = st.a, b = st.b;
      var hw = v ? b : a, hh = v ? a : b;
      board.create('polygon', [[h - hw, k - hh], [h + hw, k - hh], [h + hw, k + hh], [h - hw, k + hh]], { fillColor: C.fillBlue, fillOpacity: 0.12, vertices: { visible: false }, borders: { strokeColor: C.muted, dash: 2, strokeWidth: 1 }, highlight: false });
      board.create('line', [[h, k], [h + hw, k + hh]], { strokeColor: C.purple, dash: 3, strokeWidth: 1.5, highlight: false });
      board.create('line', [[h, k], [h + hw, k - hh]], { strokeColor: C.purple, dash: 3, strokeWidth: 1.5, highlight: false });
      [1, -1].forEach(function (s) {
        board.create('curve', [function (t) { return v ? h + b * Math.sinh(t) : h + s * a * Math.cosh(t); }, function (t) { return v ? k + s * a * Math.cosh(t) : k + b * Math.sinh(t); }, -3, 3], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
        board.create('point', [v ? h : h + s * a, v ? k + s * a : k], { name: '', size: 3, color: C.orange, fixed: true });
      });
      var F1 = board.create('point', [function () { return geo().F1[0]; }, function () { return geo().F1[1]; }], { name: 'F₁', size: 4, color: C.red, fixed: true });
      var F2 = board.create('point', [function () { return geo().F2[0]; }, function () { return geo().F2[1]; }], { name: 'F₂', size: 4, color: C.red, fixed: true });
      var M = board.create('point', [function () { return Mxy()[0]; }, function () { return Mxy()[1]; }], { name: 'M', size: 5, color: C.green, fixed: true });
      board.create('segment', [M, F1], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false });
      board.create('segment', [M, F2], { strokeColor: C.blue, dash: 2, strokeWidth: 2, highlight: false });
      board.create('point', [h, k], { name: 'I', size: 3, color: C.muted, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
