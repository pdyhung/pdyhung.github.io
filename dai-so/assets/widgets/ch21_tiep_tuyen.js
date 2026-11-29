(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function sq(v, n) { return (v === 0 ? n : '(' + n + (v > 0 ? ' − ' + f(v) : ' + ' + f(-v)) + ')') + '²'; }
  function sg(v) { return v >= 0 ? ' + ' + f(v) : ' − ' + f(-v); }
  var BB = { bbox: [-10, 10, 10, -10], axis: true, grid: true };

  GeoWidget.register('ch21_tiep_tuyen', function (ui, el) {
    var D = { a: 5, b2: 7, r: 3, t: 0.6, m: 1, sgn: '1' };
    var st = { a: D.a, b2: D.b2, r: D.r, t: D.t, m: D.m, sgn: D.sgn };
    var g = ui.group('Hypebol x²/a² − y²/b² = 1 và đường tròn x² + y² = r²');
    var ia = ui.number({ label: 'a =', value: st.a, min: 1, max: 9, step: 0.5, onChange: function (v) { st.a = Math.max(1, v); sync(); } }, g);
    var ib = ui.number({ label: 'b² =', value: st.b2, min: 1, max: 60, step: 1, onChange: function (v) { st.b2 = Math.max(1, v); sync(); } }, g);
    var ir = ui.number({ label: 'r =', value: st.r, min: 1, max: 9, step: 0.5, onChange: function (v) { st.r = Math.max(1, v); sync(); } }, g);
    var stt = ui.slider({ label: 'Điểm P trên nhánh phải (t)', min: -2, max: 2, step: 0.05, value: st.t, decimals: 2, onInput: function () { st.t = stt.get(); refresh(); } });
    var sm = ui.slider({ label: 'Hệ số góc m của đường y = mx + c', min: -4, max: 4, step: 0.01, value: st.m, decimals: 2, onInput: function () { st.m = sm.get(); refresh(); } });
    ui.select({ label: 'Dấu của c', value: st.sgn, options: [['1', 'c dương'], ['-1', 'c âm']], onChange: function (v) { st.sgn = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b2 = D.b2; st.r = D.r; st.t = D.t; st.m = D.m; st.sgn = D.sgn; sync(); stt.set(st.t); sm.set(st.m); }, 'btn secondary');
    var out = ui.readout([['P', 'Điểm P'], ['tp', 'Tiếp tuyến tại P'], ['c', 'c (để y = mx + c tiếp xúc hypebol)'], ['d', 'Khoảng cách từ O đến đường thẳng'], ['rr', 'Bán kính r'], ['dg', 'd − r'], ['verdict', 'Kết luận'], ['int', 'Giao điểm đường tròn – hypebol']]);
    var B = GeoWidget.board2d(ui, { bbox: BB.bbox, axis: true, grid: true, aria: 'Tiếp tuyến của hypebol và đường tròn' });
    function sync() { ia.value = st.a; ib.value = st.b2; ir.value = st.r; B.build(draw); }
    function P() { var b = Math.sqrt(st.b2); return [st.a * Math.cosh(st.t), b * Math.sinh(st.t)]; }
    function cval() { var v = st.a * st.a * st.m * st.m - st.b2; return v < 0 ? NaN : Number(st.sgn) * Math.sqrt(v); }
    function refresh() {
      var p = P(), c = cval();
      out('P', '(' + f(p[0]) + '; ' + f(p[1]) + ')');
      out('tp', f(p[0] / (st.a * st.a)) + '·x − ' + f(p[1] / st.b2) + '·y = 1');
      if (isNaN(c)) { out('c', 'không có (a²m² nhỏ hơn b²: không tiếp xúc)'); out('d', '—'); out('dg', '—'); out('verdict', 'Đường thẳng không thể tiếp xúc hypebol'); }
      else {
        var d = Math.abs(c) / Math.sqrt(1 + st.m * st.m);
        out('c', f(c)); out('d', f(d)); out('dg', f(d - st.r));
        out('verdict', Math.abs(d - st.r) < 0.02 ? 'TIẾP TUYẾN CHUNG của đường tròn và hypebol' : d > st.r ? 'tiếp xúc hypebol, nhưng không chạm đường tròn' : 'tiếp xúc hypebol, cắt đường tròn');
      }
      out('rr', f(st.r));
      var x2 = st.a * st.a * (st.b2 + st.r * st.r) / (st.a * st.a + st.b2), y2 = st.r * st.r - x2;
      out('int', y2 < -1e-9 ? 'không có (x² = ' + f(x2) + ' lớn hơn r²)' : y2 < 1e-9 ? '2 điểm (±' + f(Math.sqrt(x2)) + '; 0)' : '4 điểm (±' + f(Math.sqrt(x2)) + '; ±' + f(Math.sqrt(y2)) + ')');
    }
    function draw(board, C) {
      var a = st.a, b = Math.sqrt(st.b2);
      board.create('circle', [[0, 0], st.r], { strokeColor: C.blue, strokeWidth: 2.5, fillColor: C.fillBlue, fillOpacity: 0.12, highlight: false });
      [1, -1].forEach(function (s) { board.create('curve', [function (t) { return s * a * Math.cosh(t); }, function (t) { return b * Math.sinh(t); }, -3, 3], { strokeColor: C.orange, strokeWidth: 3, highlight: false }); });
      board.create('point', [function () { return P()[0]; }, function () { return P()[1]; }], { name: 'P', size: 4, color: C.green, fixed: true });
      board.create('line', [function () { return -1; }, function () { return P()[0] / (st.a * st.a); }, function () { return -P()[1] / st.b2; }], { strokeColor: C.green, strokeWidth: 2, highlight: false });
      board.create('line', [function () { var c = cval(); return isNaN(c) ? 1000 : c; }, function () { return st.m; }, function () { return -1; }], { strokeColor: C.purple, strokeWidth: 2, dash: 2, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
