(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  GeoWidget.register('ch08_mien_bac_hai', function (ui, el) {
    var D = { a: 1, b: -4, c: 3, lim: false, lo: 0, hi: 5 };
    var st = {}; for (var k0 in D) st[k0] = D[k0];
    var mk = function (label, key) { return ui.number({ label: label, value: st[key], min: -20, max: 20, step: 0.5, onChange: function (v) { st[key] = key === 'a' && v === 0 ? 1 : v; B.build(draw); } }); };
    var g = ui.group('Hệ số của f(x) = ax² + bx + c');
    mk('a (khác 0)', 'a'); mk('b', 'b'); mk('c', 'c');
    ui.checkbox('Giới hạn tập xác định [m; n]', st.lim, function (v) { st.lim = v; B.build(draw); });
    ui.number({ label: 'm', value: st.lo, min: -9, max: 9, step: 0.5, onChange: function (v) { st.lo = v; B.build(draw); } });
    ui.number({ label: 'n', value: st.hi, min: -9, max: 9, step: 0.5, onChange: function (v) { st.hi = v; B.build(draw); } });
    var out = ui.readout([['eq', 'Hàm số'], ['v', 'Đỉnh'], ['dom', 'Tập xác định'], ['ran', 'Tập giá trị'], ['ext', 'Giá trị nhỏ nhất / lớn nhất'], ['x0', 'Giao với Ox']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 12, 8, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm bậc hai với tập xác định và tập giá trị' });
    var F = function (x) { return st.a * x * x + st.b * x + st.c; };
    var lo = function () { return Math.min(st.lo, st.hi); }, hi = function () { return Math.max(st.lo, st.hi); };
    var inD = function (x) { return !st.lim || (x >= lo() - 1e-12 && x <= hi() + 1e-12); };
    function refresh() {
      var vx = -st.b / (2 * st.a), vy = F(vx), dis = st.b * st.b - 4 * st.a * st.c;
      out('eq', 'f(x) = ' + f(st.a) + 'x² ' + (st.b < 0 ? '− ' : '+ ') + f(Math.abs(st.b)) + 'x ' + (st.c < 0 ? '− ' : '+ ') + f(Math.abs(st.c)));
      out('v', '(' + f(vx) + '; ' + f(vy) + '), ' + (st.a > 0 ? 'bề lõm hướng lên' : 'bề lõm hướng xuống'));
      out('dom', st.lim ? '[' + f(lo()) + '; ' + f(hi()) + ']' : 'ℝ');
      var ymin, ymax;
      if (!st.lim) { if (st.a > 0) { ymin = vy; ymax = Infinity; } else { ymin = -Infinity; ymax = vy; } }
      else {
        var cand = [F(lo()), F(hi())]; if (vx >= lo() && vx <= hi()) cand.push(vy);
        ymin = Math.min.apply(null, cand); ymax = Math.max.apply(null, cand);
      }
      out('ran', (isFinite(ymin) ? '[' + f(ymin) : '(−∞') + '; ' + (isFinite(ymax) ? f(ymax) + ']' : '+∞)'));
      out('ext', (isFinite(ymin) ? f(ymin) : 'không có') + ' / ' + (isFinite(ymax) ? f(ymax) : 'không có'));
      if (dis < 0) out('x0', 'không có (Δ = ' + f(dis) + ' < 0)');
      else { var r1 = (-st.b - Math.sqrt(dis)) / (2 * st.a), r2 = (-st.b + Math.sqrt(dis)) / (2 * st.a); out('x0', dis === 0 ? 'x = ' + f(r1) : 'x = ' + f(Math.min(r1, r2)) + '; x = ' + f(Math.max(r1, r2))); }
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return inD(x) ? F(x) : NaN; }], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      var vx = -st.b / (2 * st.a);
      if (inD(vx)) board.create('point', [vx, F(vx)], { name: '', size: 5, color: C.red, fixed: true });
      if (st.lim) { [lo(), hi()].forEach(function (x) { board.create('point', [x, F(x)], { name: '', size: 4, color: C.orange, fixed: true }); }); }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
