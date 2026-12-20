/* ch06__xe.js — Đoàn tải trọng di động (các trục xe) dùng chung cho bài 4 và bài 5 chương 6.
   GeoWidget.TRUCKS: danh sách xe mẫu { name, P: [kN …] (từ trục trước ra sau), d: [khoảng cách giữa các trục, m] }.
   GeoWidget.axles(truck, s, rev): toạ độ các trục khi trục đầu tiên (đi trước, xe chạy sang phải) ở vị trí s. */
(function () {
  'use strict';
  GeoWidget.TRUCKS = {
    t3: { name: 'Xe 3 trục: 30 – 120 – 120 kN, cách 4 m – 4 m', P: [30, 120, 120], d: [4, 4] },
    t2: { name: 'Xe 2 trục: 60 – 120 kN, cách 3 m', P: [60, 120], d: [3] },
    cr: { name: 'Cầu trục: 2 bánh 100 kN cách 3,5 m', P: [100, 100], d: [3.5] },
    t4: { name: '4 trục: 40 – 80 – 80 – 40 kN, cách 3 – 5 – 3 m', P: [40, 80, 80, 40], d: [3, 5, 3] }
  };
  GeoWidget.axles = function (tr, s, rev) {
    var P = tr.P.slice(), d = tr.d.slice();
    if (rev) { P.reverse(); d.reverse(); }
    var out = [{ P: P[0], x: s }], x = s;
    for (var i = 0; i < d.length; i++) { x -= d[i]; out.push({ P: P[i + 1], x: x }); }
    return out;
  };
  GeoWidget.truckLen = function (tr) { return tr.d.reduce(function (a, b) { return a + b; }, 0); };
  /* Vẽ các trục: mũi tên đỏ, số kN */
  GeoWidget.drawAxles = function (board, C, ax, y1, y0, L, unit) {
    var Mh = GeoWidget.mech(board, C), big = 0;
    ax.forEach(function (a) { big = Math.max(big, a.P); });
    ax.forEach(function (a) {
      var on = a.x >= -1e-9 && a.x <= L + 1e-9, h = (y1 - y0) * (0.5 + 0.5 * a.P / big);
      board.create('arrow', [[a.x, y0 + h], [a.x, y0]], { fixed: true, highlight: false, strokeColor: on ? C.red : C.muted, strokeWidth: on ? 3 : 2, dash: on ? 0 : 2, lastArrow: { type: 2, size: 4 } });
      Mh.text([a.x, y0 + h + unit * 0.45], String(a.P), { color: on ? C.red : C.muted, size: 12 });
    });
  };
})();
