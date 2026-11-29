(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var R = {
    a: { t: 'y = x² − 2', br: [function (x) { return x * x - 2; }] },
    b: { t: 'x² + y² = 16 (đường tròn)', br: [function (x) { return fin(Math.sqrt(16 - x * x)); }, function (x) { return fin(-Math.sqrt(16 - x * x)); }] },
    c: { t: 'y² = x + 2 (parabol nằm ngang)', br: [function (x) { return fin(Math.sqrt(x + 2)); }, function (x) { return fin(-Math.sqrt(x + 2)); }] },
    d: { t: 'y = x³/4', br: [function (x) { return x * x * x / 4; }] },
    e: { t: '|x| + |y| = 4 (hình thoi)', br: [function (x) { return fin(4 - Math.abs(x)); }, function (x) { return fin(Math.abs(x) - 4); }] }
  };
  function ys(r, x) {
    var out = [];
    r.br.forEach(function (g) { var v = g(x); if (isFinite(v) && !out.some(function (u) { return Math.abs(u - v) < 1e-9; })) out.push(v); });
    return out;
  }
  GeoWidget.register('ch07_duong_thang_dung', function (ui, el) {
    var st = { r: 'a', a: 1 };
    ui.select({ label: 'Đường cong', value: st.r, options: Object.keys(R).map(function (k) { return [k, R[k].t]; }), onChange: function (v) { st.r = v; B.build(draw); } });
    var sa = ui.slider({ label: 'Đường thẳng đứng x = a', min: -6, max: 6, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.r = 'a'; st.a = 1; sa.set(1); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ht', 'Đường cong'], ['n', 'Số giao điểm với x = a'], ['y', 'Tung độ các giao điểm'], ['max', 'Nhiều nhất khi quét a'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, aria: 'Đường cong và đường thẳng đứng x = a' });
    function refresh() {
      var r = R[st.r], v = ys(r, st.a), mx = 0;
      for (var x = -6.5; x <= 6.5; x += 0.05) mx = Math.max(mx, ys(r, x).length);
      out('ht', r.t); out('n', String(v.length));
      out('y', v.length ? v.map(function (u) { return f(u); }).join(' ; ') : 'không cắt');
      out('max', String(mx));
      out('kl', mx <= 1 ? 'Mọi đường thẳng đứng cắt tối đa 1 điểm: ĐÂY là đồ thị hàm số' : 'Có đường thẳng đứng cắt từ 2 điểm: KHÔNG phải đồ thị hàm số');
    }
    function draw(board, C) {
      var r = R[st.r];
      r.br.forEach(function (g, i) { board.create('functiongraph', [g], { strokeColor: i ? C.purple : C.blue, strokeWidth: 3, highlight: false }); });
      board.create('line', [[st.a, 0], [st.a, 1]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      ys(r, st.a).forEach(function (u) { board.create('point', [st.a, u], { name: '', size: 6, color: C.red, fixed: true }); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
