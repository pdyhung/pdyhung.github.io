(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function sq(v, n) { return (v === 0 ? n : '(' + n + (v > 0 ? ' − ' + f(v) : ' + ' + f(-v)) + ')') + '²'; }
  function sg(v) { return v >= 0 ? ' + ' + f(v) : ' − ' + f(-v); }
  var BB = { bbox: [-10, 10, 10, -10], axis: true, grid: true };

  GeoWidget.register('ch21_tron', function (ui, el) {
    var D = { h: 2, k: -1, r: 3, t: 30 };
    var st = { h: D.h, k: D.k, r: D.r, t: D.t };
    var g = ui.group('Tâm và bán kính');
    var ih = ui.number({ label: 'h =', value: st.h, min: -8, max: 8, step: 0.5, onChange: function (v) { st.h = v; sync(); } }, g);
    var ik = ui.number({ label: 'k =', value: st.k, min: -8, max: 8, step: 0.5, onChange: function (v) { st.k = v; sync(); } }, g);
    var sr = ui.slider({ label: 'Bán kính r', min: 0.5, max: 8, step: 0.5, value: st.r, decimals: 1, onInput: function () { st.r = sr.get(); sync(true); } });
    var stt = ui.slider({ label: 'Điểm P (góc t)', min: 0, max: 360, step: 5, value: st.t, decimals: 0, unit: '°', onInput: function () { st.t = stt.get(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.h = D.h; st.k = D.k; st.r = D.r; st.t = D.t; sync(); sr.set(st.r); stt.set(st.t); }, 'btn secondary');
    var out = ui.readout([['c', 'Tâm I(h; k)'], ['r', 'Bán kính r'], ['std', 'Phương trình chính tắc'], ['exp', 'Phương trình khai triển'], ['len', 'Chu vi 2πr'], ['area', 'Diện tích πr²'], ['P', 'Điểm P trên đường tròn'], ['chk', '(x − h)² + (y − k)² tại P']]);
    var B = GeoWidget.board2d(ui, { bbox: BB.bbox, axis: true, grid: true, aria: 'Đường tròn tâm I bán kính r' });
    var I = null;
    function sync(skip) { ih.value = st.h; ik.value = st.k; if (!skip) sr.set(st.r); B.build(draw); }
    function refresh() {
      var D1 = -2 * st.h, E1 = -2 * st.k, F1 = st.h * st.h + st.k * st.k - st.r * st.r;
      var px = st.h + st.r * Math.cos(st.t * Math.PI / 180), py = st.k + st.r * Math.sin(st.t * Math.PI / 180);
      out('c', '(' + f(st.h) + '; ' + f(st.k) + ')'); out('r', f(st.r));
      out('std', sq(st.h, 'x') + ' + ' + sq(st.k, 'y') + ' = ' + f(st.r * st.r));
      out('exp', 'x² + y²' + (D1 ? sg(D1) + 'x' : '') + (E1 ? sg(E1) + 'y' : '') + (F1 ? sg(F1) : '') + ' = 0');
      out('len', f(2 * Math.PI * st.r)); out('area', f(Math.PI * st.r * st.r));
      out('P', '(' + f(px) + '; ' + f(py) + ')');
      out('chk', f((px - st.h) * (px - st.h) + (py - st.k) * (py - st.k)) + ' = r² = ' + f(st.r * st.r));
    }
    function draw(board, C) {
      I = board.create('point', [st.h, st.k], { name: 'I', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      board.create('circle', [I, function () { return st.r; }], { strokeColor: C.orange, strokeWidth: 3, fillColor: C.fillOrange, highlight: false });
      var P = board.create('point', [function () { return st.h + st.r * Math.cos(st.t * Math.PI / 180); }, function () { return st.k + st.r * Math.sin(st.t * Math.PI / 180); }], { name: 'P', size: 4, color: C.green, fixed: true });
      board.create('segment', [I, P], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false });
      board.create('text', [function () { return st.h + 0.2; }, function () { return st.k - 0.7; }, function () { return 'r = ' + f(st.r); }], { color: C.green, fixed: true });
      I.on('drag', function () { st.h = I.X(); st.k = I.Y(); ih.value = st.h; ik.value = st.k; refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
