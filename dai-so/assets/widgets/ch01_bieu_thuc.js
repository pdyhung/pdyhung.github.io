(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var E = {
    a: { t: '3x + 2', f: function (x) { return 3 * x + 2; }, s: function (x) { return '3·' + P(x) + ' + 2'; } },
    b: { t: '2x² − 5', f: function (x) { return 2 * x * x - 5; }, s: function (x) { return '2·' + P(x) + '² − 5'; } },
    c: { t: '(x + 1)(x − 3)', f: function (x) { return (x + 1) * (x - 3); }, s: function (x) { return '(' + P(x) + ' + 1)(' + P(x) + ' − 3)'; } },
    d: { t: '10 − x : 2', f: function (x) { return 10 - x / 2; }, s: function (x) { return '10 − ' + P(x) + ' : 2'; } }
  };
  GeoWidget.register('ch01_bieu_thuc', function (ui, el) {
    var st = { e: 'a', x: 2 };
    ui.select({ label: 'Biểu thức', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Giá trị của x', min: -5, max: 5, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; if (G) G.moveTo([v, E[st.e].f(v)]); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'a'; st.x = 2; sx.set(2); el.querySelector('select').value = 'a'; B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['bt', 'Biểu thức'], ['the', 'Thay x'], ['gt', 'Giá trị'], ['P', 'Điểm (x; giá trị)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 14, 6, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị giá trị biểu thức theo x' });
    var G = null;
    function refresh() {
      var e = E[st.e], v = e.f(st.x);
      out('bt', e.t); out('the', e.s(st.x)); out('gt', f(v)); out('P', '(' + f(st.x) + '; ' + f(v) + ')');
    }
    function draw(board, C) {
      var e = E[st.e];
      var g = board.create('functiongraph', [e.f], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      G = board.create('glider', [st.x, e.f(st.x), g], { name: 'P', size: 5, color: C.orange });
      G.on('drag', function () { var v = Math.max(-5, Math.min(5, Math.round(G.X() * 2) / 2)); st.x = v; sx.set(v); G.moveTo([v, e.f(v)]); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
