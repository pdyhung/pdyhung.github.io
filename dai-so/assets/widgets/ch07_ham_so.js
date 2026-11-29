(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var E = {
    a: { t: 'f(x) = 2x + 1', f: function (x) { return 2 * x + 1; }, s: function (x) { return '2·' + P(x) + ' + 1'; }, inv: function (y) { return [(y - 1) / 2]; } },
    b: { t: 'f(x) = x² − 4', f: function (x) { return x * x - 4; }, s: function (x) { return P(x) + '² − 4'; }, inv: function (y) { return y < -4 ? [] : y === -4 ? [0] : [-Math.sqrt(y + 4), Math.sqrt(y + 4)]; } },
    c: { t: 'f(x) = |x − 1|', f: function (x) { return Math.abs(x - 1); }, s: function (x) { return '|' + P(x) + ' − 1|'; }, inv: function (y) { return y < 0 ? [] : y === 0 ? [1] : [1 - y, 1 + y]; } },
    d: { t: 'f(x) = 3 − x²/2', f: function (x) { return 3 - x * x / 2; }, s: function (x) { return '3 − ' + P(x) + '²/2'; }, inv: function (y) { return y > 3 ? [] : y === 3 ? [0] : [-Math.sqrt(2 * (3 - y)), Math.sqrt(2 * (3 - y))]; } }
  };
  GeoWidget.register('ch07_ham_so', function (ui, el) {
    var st = { e: 'a', x: 2, y: 5 };
    ui.select({ label: 'Hàm số', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Đầu vào x', min: -5, max: 5, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var sy = ui.slider({ label: 'Đầu ra cần tìm y₀', min: -6, max: 8, step: 0.5, value: st.y, decimals: 1, onInput: function (v) { st.y = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'a'; st.x = 2; st.y = 5; sx.set(2); sy.set(5); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ht', 'Hàm số'], ['the', 'Thay x'], ['gt', 'Đầu ra f(x)'], ['bang', 'Bảng x → f(x)'], ['inv', 'Các x để f(x) = y₀']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 10, 6, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số, điểm (x; f(x)) và đường ngang y = y0' });
    function refresh() {
      var e = E[st.e], v = e.f(st.x), xs = e.inv(st.y);
      out('ht', e.t); out('the', e.s(st.x)); out('gt', f(v));
      out('bang', [-2, -1, 0, 1, 2].map(function (x) { return x + '→' + f(e.f(x)); }).join('; '));
      out('inv', xs.length ? xs.map(function (x) { return f(x); }).join(' hoặc ') + ' (' + xs.length + ' giá trị)' : 'không có x nào');
    }
    function draw(board, C) {
      var e = E[st.e];
      board.create('functiongraph', [e.f], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.y], [1, st.y]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      e.inv(st.y).forEach(function (x) { board.create('point', [x, st.y], { name: '', size: 4, color: C.purple, fixed: true, highlight: false }); });
      var v = e.f(st.x);
      board.create('segment', [[st.x, 0], [st.x, v]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [st.x, v], { name: '', size: 6, color: C.orange, fixed: true });
      board.create('text', [st.x + 0.3, v + 0.6, '(' + f(st.x) + '; ' + f(v) + ')'], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
