/* ch09__lib.js — Tiện ích chung cho chương 9 (phương pháp năng lượng) và chương 10 (phương pháp lực):
   tích phân Mohr ∫ M_a M_b / EI dx + ∫ N_a N_b / EA dx giữa hai lời giải của GeoWidget.Frame.solve trên CÙNG một mô hình hình học,
   dời mô hình để vẽ nhiều bảng, bảng HTML số liệu đặt dưới widget. */
(function () {
  'use strict';
  var PT = window.PTKC9 = {};
  /* Điểm chia của thanh (vị trí lực tập trung, đầu/cuối tải phân bố) để tích phân Simpson từng đoạn trơn */
  function breaks(o, extra) {
    var L = o.L, xs = [0, L];
    (o.ml || []).concat(extra || []).forEach(function (q) { [q.a, q.b].forEach(function (a) { if (a != null && a > 1e-9 && a < L - 1e-9) xs.push(+a); }); });
    xs.sort(function (a, b) { return a - b; });
    return xs.filter(function (x, i) { return i === 0 || x - xs[i - 1] > 1e-9; });
  }
  /* ∫ fa·fb dx trên thanh (Simpson 16 đoạn mỗi khoảng trơn; đúng tuyệt đối với đa thức bậc ≤ 3) */
  function simpson(fa, fb, xs) {
    var s = 0, n = 16;
    for (var k = 1; k < xs.length; k++) {
      var a = xs[k - 1], b = xs[k], h = (b - a) / n, e = (b - a) * 1e-9;
      for (var i = 0; i <= n; i++) {
        var x = a + i * h, xx = i === 0 ? x + e : i === n ? x - e : x, w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
        s += w * fa(xx) * fb(xx) * h / 3;
      }
    }
    return s;
  }
  /* Tích phân Mohr giữa hai lời giải. opts.skipAxialFrame: bỏ biến dạng dọc của thanh khung. Trả { total, parts: [mỗi thanh] } */
  PT.mohr = function (ra, rb, opts) {
    opts = opts || {};
    var parts = [], tot = 0;
    ra.mem.forEach(function (oa, i) {
      var ob = rb.mem[i], v;
      if (oa.truss) v = oa.N(oa.L / 2) * ob.N(ob.L / 2) * oa.L / oa.EA;
      else {
        var xs = breaks(oa, ob.ml);
        v = simpson(oa.M, ob.M, xs) / oa.EI;
        if (!opts.skipAxialFrame) v += simpson(oa.N, ob.N, xs) / oa.EA;
      }
      parts.push(v); tot += v;
    });
    return { total: tot, parts: parts };
  };
  /* Năng lượng biến dạng U = ½ ∫ M²/EI + ½ ∫ N²/EA */
  PT.energy = function (r, opts) { return 0.5 * PT.mohr(r, r, opts).total; };
  /* Bản sao mô hình với các nút dời đi (dx, dy) để vẽ nhiều bảng trên cùng một hình */
  PT.shift = function (model, dx, dy) {
    var m = Object.assign({}, model);
    m.nodes = model.nodes.map(function (p) { return [p[0] + dx, p[1] + dy]; });
    return m;
  };
  /* Bảng HTML đặt ngay dưới thân widget (rộng hết khung) */
  PT.tableBox = function (el) {
    var d = document.createElement('div');
    d.className = 'ptkc-table';
    d.style.cssText = 'padding:0 .9rem .7rem;overflow-x:auto';
    el.appendChild(d);
    return d;
  };
  PT.f = function (x, d) { return GeoWidget.fmt(Math.abs(x) < 1e-9 ? 0 : x, d == null ? 2 : d); };
})();
