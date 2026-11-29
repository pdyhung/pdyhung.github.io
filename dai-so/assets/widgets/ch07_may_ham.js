(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var R = {
    a: { t: '3x + y = 6', g: 'y = 6 − 3x', br: [function (x) { return 6 - 3 * x; }] },
    b: { t: 'y = x² − 1', g: 'y = x² − 1', br: [function (x) { return x * x - 1; }] },
    c: { t: 'x = y²', g: 'y = ±√x', br: [function (x) { return fin(Math.sqrt(x)); }, function (x) { return fin(-Math.sqrt(x)); }] },
    d: { t: 'x² + y² = 25', g: 'y = ±√(25 − x²)', br: [function (x) { return fin(Math.sqrt(25 - x * x)); }, function (x) { return fin(-Math.sqrt(25 - x * x)); }] }
  };
  function ys(r, x) {
    var out = [];
    r.br.forEach(function (g) { var v = g(x); if (isFinite(v) && !out.some(function (u) { return Math.abs(u - v) < 1e-9; })) out.push(v); });
    return out;
  }
  GeoWidget.register('ch07_may_ham', function (ui, el) {
    var st = { r: 'a', x: 1 };
    ui.select({ label: 'Hệ thức giữa x và y', value: st.r, options: Object.keys(R).map(function (k) { return [k, R[k].t]; }), onChange: function (v) { st.r = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Đầu vào x', min: -6, max: 6, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.r = 'a'; st.x = 1; sx.set(1); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ht', 'Hệ thức'], ['giai', 'Giải y theo x'], ['y', 'Các giá trị y ứng với x'], ['so', 'Số giá trị y'], ['kl', 'Kết luận (quét mọi x)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, aria: 'Đồ thị hệ thức và các điểm ứng với x đã chọn' });
    function refresh() {
      var r = R[st.r], v = ys(r, st.x), many = false;
      for (var x = -6; x <= 6; x += 0.25) if (ys(r, x).length >= 2) many = true;
      out('ht', r.t); out('giai', r.g);
      out('y', v.length ? v.map(function (u) { return f(u); }).join(' ; ') : 'không có');
      out('so', String(v.length));
      out('kl', many ? 'Có x ứng với 2 giá trị y: y không là hàm số của x' : 'Mỗi x cho nhiều nhất 1 giá trị y: y là hàm số của x');
    }
    function draw(board, C) {
      var r = R[st.r];
      r.br.forEach(function (g, i) { board.create('functiongraph', [g], { strokeColor: i ? C.purple : C.blue, strokeWidth: 3, highlight: false }); });
      board.create('line', [[st.x, 0], [st.x, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      ys(r, st.x).forEach(function (u) {
        board.create('point', [st.x, u], { name: '', size: 6, color: C.orange, fixed: true });
        board.create('text', [st.x + 0.3, u + 0.4, '(' + f(st.x) + '; ' + f(u) + ')'], { color: C.text, fixed: true });
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
