(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  GeoWidget.register('ch08_ham_nguoc', function (ui, el) {
    var D = { t: 'lin', a: 2, b: 1, x: 1 };
    var st = { t: D.t, a: D.a, b: D.b, x: D.x };
    ui.select({ label: 'Loại hàm số f (xanh)', value: st.t, options: [['lin', 'f(x) = ax + b'], ['cube', 'f(x) = x³ + b'], ['sq', 'f(x) = x² + b, với x ≥ 0']], onChange: function (v) { st.t = v; B.build(draw); } });
    var sa = ui.slider({ label: 'Hệ số a (chỉ cho ax + b)', min: -3, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'Hệ số b', min: -4, max: 4, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm P có hoành độ x₀', min: 0, max: 2.5, step: 0.1, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.t = 'lin'; st.a = 2; st.b = 1; st.x = 1; sa.set(2); sb.set(1); sx.set(1); el.querySelector('select').value = 'lin'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['f', 'Hàm f'], ['inv', 'Hàm ngược f⁻¹'], ['P', 'Điểm P trên f'], ['Q', 'Điểm Q trên f⁻¹'], ['chk', 'Kiểm tra f⁻¹(f(x₀))']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Đồ thị hàm số và hàm ngược đối xứng qua đường y = x' });
    var ok = function () { return st.t !== 'lin' || st.a !== 0; };
    var F = function (x) {
      if (st.t === 'lin') return st.a * x + st.b;
      if (st.t === 'cube') return x * x * x + st.b;
      return x < 0 ? NaN : x * x + st.b;
    };
    var Fi = function (y) {
      if (st.t === 'lin') return (y - st.b) / st.a;
      if (st.t === 'cube') return Math.cbrt(y - st.b);
      return y - st.b < 0 ? NaN : Math.sqrt(y - st.b);
    };
    var sg = function (v, lead) { return (v < 0 ? '− ' : (lead ? '' : '+ ')) + f(Math.abs(v)); };
    function refresh() {
      var fs, is;
      if (st.t === 'lin') { fs = 'f(x) = ' + f(st.a) + 'x ' + sg(st.b); is = ok() ? 'f⁻¹(x) = (x ' + (st.b < 0 ? '+ ' : '− ') + f(Math.abs(st.b)) + ') / ' + P(st.a) : 'a = 0: f là hàm hằng, không có hàm ngược'; }
      else if (st.t === 'cube') { fs = 'f(x) = x³ ' + sg(st.b); is = 'f⁻¹(x) = ∛(x ' + (st.b < 0 ? '+ ' : '− ') + f(Math.abs(st.b)) + ')'; }
      else { fs = 'f(x) = x² ' + sg(st.b) + ' (x ≥ 0)'; is = 'f⁻¹(x) = √(x ' + (st.b < 0 ? '+ ' : '− ') + f(Math.abs(st.b)) + '), x ≥ ' + f(st.b); }
      out('f', fs); out('inv', is);
      var y = F(st.x);
      out('P', '(' + f(st.x) + '; ' + f(y) + ')');
      out('Q', ok() ? '(' + f(y) + '; ' + f(st.x) + ')' : '—');
      out('chk', ok() ? 'f⁻¹(' + f(y) + ') = ' + f(Fi(y)) : '—');
    }
    function draw(board, C) {
      board.create('line', [[0, 0], [1, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('functiongraph', [function (x) { return fin(F(x)); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (ok()) {
        board.create('functiongraph', [function (x) { return fin(Fi(x)); }], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
        var y = F(st.x);
        board.create('segment', [[st.x, y], [y, st.x]], { strokeColor: C.muted, dash: 3, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('point', [y, st.x], { name: '', size: 5, color: C.orange, fixed: true });
        board.create('text', [y + 0.3, st.x - 0.7, 'Q(' + f(y) + '; ' + f(st.x) + ')'], { color: C.orange, fixed: true });
      }
      var y0 = F(st.x);
      board.create('point', [st.x, y0], { name: '', size: 5, color: C.blue, fixed: true });
      board.create('text', [st.x + 0.3, y0 + 0.5, 'P(' + f(st.x) + '; ' + f(y0) + ')'], { color: C.blue, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
