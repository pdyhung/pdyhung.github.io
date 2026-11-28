(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var f3 = function (x) { return GeoWidget.fmt(x, 3); };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var T = function (board, C, x, y, s, ax) { return board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, highlight: false }); };

  GeoWidget.register('ch07_phan_to_mau', function (ui, el) {
    var D = { a: 8, mode: 'ngoai' };
    var st = { a: D.a, mode: D.mode };
    var cx = 6.5, cy = 6.5;
    var sel = ui.select({ label: 'Hình', value: st.mode, options: [['ngoai', 'Hình tròn nội tiếp hình vuông: tô phần vuông ngoài tròn'], ['trong', 'Hình vuông nội tiếp hình tròn: tô phần tròn ngoài vuông']], onChange: function (v) { st.mode = v; rebuild(); } });
    var sa = ui.slider({ label: 'Cạnh hình vuông a', min: 1, max: 8, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; rebuild(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.mode = D.mode; sa.set(D.a); sel.value = D.mode; rebuild(); }, 'btn secondary');
    var out = ui.readout([['sq', 'Diện tích hình vuông'], ['ci', 'Diện tích hình tròn'], ['sh', 'Diện tích phần tô màu'], ['ratio', 'Phần tô chiếm (so với hình lớn)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 13.5, 13.5, -0.5], axis: false, grid: false, aria: 'Hình vuông và hình tròn, phần tô màu' });
    function calc() {
      var a = st.a, sq = a * a, R2 = a * a / 2, ci, sh, big;
      if (st.mode === 'ngoai') { ci = Math.PI * a * a / 4; sh = sq - ci; big = sq; }
      else { ci = Math.PI * R2; sh = ci - sq; big = ci; }
      return { sq: sq, ci: ci, sh: sh, big: big };
    }
    function refresh() {
      var c = calc();
      out('sq', f3(c.sq)); out('ci', f3(c.ci)); out('sh', f3(c.sh));
      out('ratio', f(100 * c.sh / c.big) + ' %');
    }
    function rebuild() { refresh(); if (B && B.board) B.build(draw); }
    function arc(r, a0, a1) {
      var pts = [], m = 14;
      for (var i = 0; i <= m; i++) { var a = a0 + (a1 - a0) * i / m; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
      return pts;
    }
    function draw(board, C) {
      var a = st.a, h = a / 2, q, op = { fillColor: C.fillOrange, fillOpacity: 0.95, borders: { strokeColor: C.orange, strokeWidth: 2 }, vertices: { visible: false }, highlight: false, fixed: true };
      var sqPts = [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]];
      if (st.mode === 'ngoai') {
        [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(function (s) {
          var qa = Math.atan2(s[1], s[0]);
          board.create('polygon', [[cx + s[0] * h, cy + s[1] * h]].concat(arc(h, qa - Math.PI / 4, qa + Math.PI / 4)), op);
        });
        board.create('polygon', sqPts, { fillColor: 'none', fillOpacity: 0, borders: { strokeColor: C.blue, strokeWidth: 3 }, vertices: { visible: false }, highlight: false, fixed: true });
        board.create('circle', [[cx, cy], h], { strokeColor: C.blue, strokeWidth: 3, fillColor: 'none', highlight: false, fixed: true });
      } else {
        var R = a * Math.SQRT1_2;
        [0, 1, 2, 3].forEach(function (k) { q = k * Math.PI / 2; board.create('polygon', arc(R, q - Math.PI / 4, q + Math.PI / 4), op); });
        board.create('polygon', sqPts, { fillColor: 'none', fillOpacity: 0, borders: { strokeColor: C.blue, strokeWidth: 3 }, vertices: { visible: false }, highlight: false, fixed: true });
        board.create('circle', [[cx, cy], R], { strokeColor: C.blue, strokeWidth: 3, fillColor: 'none', highlight: false, fixed: true });
      }
      T(board, C, cx, cy, st.mode === 'ngoai' ? 'a = ' + st.a + ', r = ' + f(h) : 'a = ' + st.a + ', R = ' + f(a * Math.SQRT1_2));
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
