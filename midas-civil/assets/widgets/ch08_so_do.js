/* ch08_so_do.js — Sơ đồ lưới dầm: chia nút theo dầm ngang, đếm nút và phần tử */
(function () {
  'use strict';
  GeoWidget.register('ch08_so_do', function (ui, el) {
    var st = { Lnh: 33, a: 0.3, nCB: 5, k: 1, nb: 5, S: 2.3, sach: true };
    var XN = [0, 0.3, 1.5, 3, 8.4, 16.5, 24.6, 30, 31.5, 32.7, 33];
    var g = ui.group('Lưới dầm (mặt bằng)');
    [['Lnh', 'Chiều dài dầm Lnh (m)', 10, 60, 0.5], ['a', 'Đầu dầm thừa a (m)', 0, 2, 0.05], ['nCB', 'Số dầm ngang dọc cầu', 2, 9, 1], ['k', 'Số phần tử mỗi khoang', 1, 6, 1], ['nb', 'Số dầm chủ', 2, 8, 1], ['S', 'Khoảng cách dầm S (m)', 1, 4, 0.05]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = (p[0] === 'nCB' || p[0] === 'k' || p[0] === 'nb') ? Math.max(p[2], Math.round(v)) : v; draw(); } }, g);
    });
    ui.checkbox('Chia như bài tập (chỉ khi Lnh = 33, a = 0,3)', st.sach, function (v) { st.sach = v; draw(); }, g);
    var out = ui.readout([['L', 'Nhịp tính toán Ltt'], ['nn', 'Nút / dầm chủ'], ['ne', 'Phần tử / dầm chủ'], ['tn', 'Tổng số nút'], ['te', 'Phần tử dầm chủ'], ['tc', 'Phần tử dầm ngang'], ['mx', 'Phần tử dài nhất']]);
    var K = MK.svg(ui, 600, 384, draw);
    function nodesX() {
      if (st.sach && Math.abs(st.Lnh - 33) < 1e-9 && Math.abs(st.a - 0.3) < 1e-9 && st.nCB === 5) return XN.slice();
      var L = st.Lnh - 2 * st.a, xs = [0], bay = L / (st.nCB - 1), i, j;
      if (st.a > 0) xs.push(st.a);
      for (i = 0; i < st.nCB - 1; i++) for (j = 1; j <= st.k; j++) xs.push(st.a + bay * (i + j / st.k));
      if (st.a > 0) xs.push(st.Lnh);
      return xs;
    }
    function draw() {
      var C = K.C(); K.clear();
      var xs = nodesX(), x0 = 30, sc = 540 / st.Lnh, y0 = 90, dy = Math.min(40, 190 / (st.nb - 1)), L = st.Lnh - 2 * st.a, bay = L / (st.nCB - 1), i, j;
      K.text(300, 28, 'Mặt bằng: dầm chủ nằm ngang, dầm ngang thẳng đứng', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      for (i = 0; i < st.nCB; i++) { var xc = x0 + (st.a + bay * i) * sc; K.line(xc, y0, xc, y0 + dy * (st.nb - 1), { stroke: C.orange, 'stroke-width': 5 }); }
      for (j = 0; j < st.nb; j++) {
        var y = y0 + dy * j;
        K.line(x0, y, x0 + st.Lnh * sc, y, { stroke: C.blue, 'stroke-width': 3 });
        xs.forEach(function (x) { K.circle(x0 + x * sc, y, 4, { fill: C.text }); });
        [st.a, st.Lnh - st.a].forEach(function (x) { K.poly([[x0 + x * sc, y + 5], [x0 + x * sc - 8, y + 18], [x0 + x * sc + 8, y + 18]], { fill: 'none', stroke: C.text, 'stroke-width': 1.5 }); });
        if (st.nb <= 6) K.text(x0 - 4, y + 6, String(j + 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.blue });
      }
      var yd = y0 + dy * (st.nb - 1) + 54;
      K.dim(x0 + st.a * sc, x0 + (st.Lnh - st.a) * sc, yd, 'Ltt = ' + MK.f(L, 2) + ' m', C.muted);
      K.dim(x0, x0 + st.Lnh * sc, yd + 34, 'Lnh = ' + MK.f(st.Lnh, 2) + ' m', C.muted);
      var mx = 0; for (i = 1; i < xs.length; i++) mx = Math.max(mx, xs[i] - xs[i - 1]);
      var N = xs.length;
      out('L', MK.f(L, 2) + ' m'); out('nn', N + ' nút'); out('ne', (N - 1) + ' phần tử');
      out('tn', (st.nb * N) + ' nút'); out('te', (st.nb * (N - 1)) + ' phần tử'); out('tc', (st.nCB * (st.nb - 1)) + ' phần tử'); out('mx', MK.f(mx, 2) + ' m');
      st.N = N; st.L = L;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
