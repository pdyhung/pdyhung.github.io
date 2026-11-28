(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function regular(n) { var a = []; for (var i = 0; i < n; i++) { var t = Math.PI / 2 + 2 * Math.PI * i / n; a.push([4 * Math.cos(t), 4 * Math.sin(t)]); } return a; }
  GeoWidget.register('ch03_goc_trong', function (ui, el) {
    var D = { n: 5 };
    var st = { n: D.n, V: regular(D.n), k: 1 };
    var P = [];
    var sl = ui.slider({ label: 'Số cạnh n (đặt lại thành đa giác đều)', min: 3, max: 10, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); st.V = regular(st.n); st.k = 1; kin.max = st.n; B.build(draw); } });
    var g = ui.group('Chọn một đỉnh để nhập tọa độ');
    var kin = ui.number({ label: 'Đỉnh số k', value: 1, min: 1, max: 10, step: 1, onChange: function (v) { st.k = Math.min(st.n, Math.round(v)); refresh(); } }, g);
    var xin = ui.number({ label: 'Hoành độ', value: st.V[0][0], min: -6, max: 6, onChange: function (v) { st.V[st.k - 1][0] = v; if (P[st.k - 1]) P[st.k - 1].moveTo(st.V[st.k - 1]); refresh(); } }, g);
    var yin = ui.number({ label: 'Tung độ', value: st.V[0][1], min: -6, max: 6, onChange: function (v) { st.V[st.k - 1][1] = v; if (P[st.k - 1]) P[st.k - 1].moveTo(st.V[st.k - 1]); refresh(); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = D.n; st.V = regular(D.n); st.k = 1; sl.set(D.n); kin.value = 1; B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ct', 'Công thức (n − 2)·180°'], ['tong', 'Tổng các góc trong (đo được)'], ['goc', 'Các góc trong'], ['ngoai', 'Tổng các góc ngoài'], ['loai', 'Loại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7.5, 7.5, 7.5, -7.5], axis: false, grid: false, aria: 'Đa giác kéo đỉnh, đo các góc trong' });
    function sub(p, q) { return [p[0] - q[0], p[1] - q[1]]; }
    function cr(u, v) { return u[0] * v[1] - u[1] * v[0]; }
    function info() {
      var n = st.n, V = st.V, area2 = 0, i;
      for (i = 0; i < n; i++) area2 += cr(V[i], V[(i + 1) % n]);
      var sgn = area2 > 0 ? 1 : -1, angs = [], convex = true;
      for (i = 0; i < n; i++) {
        var a = sub(V[(i + n - 1) % n], V[i]), b = sub(V[(i + 1) % n], V[i]);
        var ang = Math.atan2(Math.abs(cr(a, b)), a[0] * b[0] + a[1] * b[1]) * 180 / Math.PI;
        if (sgn * cr(sub(V[i], V[(i + n - 1) % n]), sub(V[(i + 1) % n], V[i])) < 0) { ang = 360 - ang; convex = false; }
        angs.push(ang);
      }
      return { angs: angs, convex: convex, sum: angs.reduce(function (s, x) { return s + x; }, 0) };
    }
    function refresh() {
      var n = st.n, s = info();
      xin.value = r2(st.V[st.k - 1][0]); yin.value = r2(st.V[st.k - 1][1]); kin.value = st.k;
      out('ct', '(' + n + ' − 2)·180° = ' + (n - 2) * 180 + '°');
      out('tong', f(s.sum) + '°');
      out('goc', s.angs.map(function (a) { return f(a) + '°'; }).join(', '));
      out('ngoai', s.convex ? f(s.angs.reduce(function (t, a) { return t + 180 - a; }, 0)) + '° (đa giác lồi)' : 'chỉ xét đa giác lồi');
      out('loai', s.convex ? 'đa giác lồi' : 'đa giác lõm hoặc tự cắt');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      st.V.forEach(function (q, i) {
        P[i] = board.create('point', q, { name: 'A' + (i + 1), size: 5, color: C.blue });
        P[i].on('drag', function () { st.V[i] = [r2(P[i].X()), r2(P[i].Y())]; st.k = i + 1; refresh(); });
      });
      board.create('polygon', P, { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
