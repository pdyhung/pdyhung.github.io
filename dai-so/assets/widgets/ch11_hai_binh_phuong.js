(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch11_hai_binh_phuong', function (ui, el) {
    var D = { r: 5, u: 1, w: -1, s: 7 }, st = { r: 5, u: 1, w: -1, s: 7 }, S = {};
    function mk(k, l, mn, mx, stp, dec) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); }
    mk('r', 'Phương trình 1: x² + y² = r², r =', 1, 7, 0.5, 1);
    mk('u', 'Phương trình 2: u·x² + w·y² = s, u =', -3, 3, 0.5, 1); mk('w', 'w =', -3, 3, 0.5, 1); mk('s', 's =', -20, 40, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sys', 'Hệ phương trình'], ['xy', 'Đặt X = x², Y = y²'], ['XY', 'Giải hệ tuyến tính theo X, Y'], ['so', 'Số nghiệm (x; y)'], ['p1', 'Các nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 9, 9, -9], axis: true, grid: true, aria: 'Đường tròn và đường cong u x² + w y² = s, giao điểm là nghiệm' });
    function sols() {
      var det = st.w - st.u, X, Y; /* X + Y = r², uX + wY = s */
      if (Math.abs(det) < 1e-9) return { det: det, pts: [] };
      Y = (st.s - st.u * st.r * st.r) / det; X = st.r * st.r - Y;
      var pts = [];
      if (X >= -1e-9 && Y >= -1e-9) {
        var xs = X < 1e-9 ? [0] : [-Math.sqrt(X), Math.sqrt(X)], ys = Y < 1e-9 ? [0] : [-Math.sqrt(Y), Math.sqrt(Y)];
        xs.forEach(function (x) { ys.forEach(function (y) { pts.push([x, y]); }); });
      }
      return { det: det, X: X, Y: Y, pts: pts };
    }
    function refresh() {
      var s = sols();
      out('sys', 'x² + y² = ' + f(st.r * st.r) + ' và ' + f(st.u, 1) + 'x² + ' + f(st.w, 1) + 'y² = ' + f(st.s, 0));
      out('xy', 'X + Y = ' + f(st.r * st.r) + ' và ' + f(st.u, 1) + 'X + ' + f(st.w, 1) + 'Y = ' + f(st.s, 0) + ' (X, Y ≥ 0)');
      if (Math.abs(s.det) < 1e-9) { out('XY', 'u = w: hai phương trình cùng vế trái, giải riêng'); out('so', st.u * st.r * st.r === st.s ? 'vô số nghiệm' : 'vô nghiệm'); out('p1', st.u * st.r * st.r === st.s ? 'cả đường tròn' : 'không có'); return; }
      out('XY', 'X = ' + f(s.X) + ', Y = ' + f(s.Y) + (s.X < -1e-9 || s.Y < -1e-9 ? ' (có số âm: loại)' : ''));
      out('so', s.pts.length + ' nghiệm');
      out('p1', s.pts.length ? s.pts.map(function (p) { return '(' + f(p[0]) + '; ' + f(p[1]) + ')'; }).join(', ') : 'không có');
    }
    function draw(board, C) {
      board.create('circle', [[0, 0], st.r], { strokeColor: C.blue, strokeWidth: 3, fillOpacity: 0, highlight: false, fixed: true });
      board.create('implicitcurve', [function (x, y) { return st.u * x * x + st.w * y * y - st.s; }], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      sols().pts.forEach(function (p) { board.create('point', [p[0], p[1]], { name: '', size: 6, color: C.green, fixed: true }); });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
