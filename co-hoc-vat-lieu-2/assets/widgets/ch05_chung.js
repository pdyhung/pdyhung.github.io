/* ch05_chung.js — Hàm dùng chung cho widget và hoạt hình chương 5 (đồ thị phân bố, mặt cắt ngang). */
(function () {
  'use strict';
  var H = window.CH05 = {}, P2 = 2 * Math.PI;
  H.s = function (x, d) { return CO.s(Math.abs(x) < 5e-7 ? 0 : x, d == null ? 2 : d); };
  H.tron = function (c, r, n) { var p = [], i; n = n || 72; for (i = 0; i <= n; i++) p.push([c[0] + r * Math.cos(P2 * i / n), c[1] + r * Math.sin(P2 * i / n)]); return p; };
  /* JSXGraph giữ tỉ lệ bằng cách lấp đầy khung nên cắt mép khi khung hẹp hơn bbox: nới bbox theo cỡ khung sau mỗi lần đổi cỡ. */
  H.giuKhung = function (ui, B, b) {
    if (!B || !window.ResizeObserver) return;
    new ResizeObserver(function () {
      var w = ui.stage.clientWidth, h = ui.stage.clientHeight; if (!B.board || !w || !h) return;
      var bw = b[2] - b[0], bh = b[1] - b[3], dx = Math.max(0, (bh * w / h - bw) / 2), dy = Math.max(0, (bw * h / w - bh) / 2);
      B.board.setBoundingBox([b[0] - dx, b[1] + dy, b[2] + dx, b[3] - dy], false); B.board.fullUpdate();
    }).observe(ui.stage);
  };
  /* Đồ thị trên bảng JSXGraph. o: {l, r, b, t (tọa độ bảng), xmax(), ymin(), ymax(), tx, ty, dx, dy (số chữ số)} → {X, Y, duong(fn, màu, o)} */
  H.khung = function (board, C, o) {
    var xm = o.xmax, lo = o.ymin || function () { return 0; }, hi = o.ymax;
    var X = function (v) { return o.l + v / xm() * (o.r - o.l); };
    var Y = function (v) { return o.b + (v - lo()) / (hi() - lo()) * (o.t - o.b); };
    var w = o.r - o.l, h = o.t - o.b;
    CO.draw(board, function () {
      var y0 = Y(0), L = [[[o.l, y0], [o.r + 0.3, y0]], [[o.l, o.b], [o.l, o.t + 0.25]]];
      return L.concat(CO.shape.head([o.r + 0.3, y0], [1, 0], 0.17), CO.shape.head([o.l, o.t + 0.25], [0, 1], 0.17));
    }, { color: C.text, width: 1.4 });
    var xs = function (j) { var m = xm(), v = CO.buoc(m, o.nx || 4) * j; return v <= m * 1.001 ? v : null; };
    var bc = function () { return CO.buoc(hi() - lo(), o.ny || 4); };
    var ys = function (j) { var v = (Math.ceil(lo() / bc() - 0.001) + j) * bc(); return v <= hi() * 1.001 + 1e-12 && Math.abs(v) > bc() / 2 ? v : null; };
    CO.draw(board, function () {
      var L = [], j, v;
      for (j = 1; j <= 8; j++) if ((v = xs(j)) != null) L.push([[X(v), o.b], [X(v), o.t]]);
      for (j = 0; j <= 9; j++) if ((v = ys(j)) != null) L.push([[o.l, Y(v)], [o.r, Y(v)]]);
      return L;
    }, { color: C.muted, width: 0.4, dash: 2, layer: 3 });
    for (var i = 0; i <= 9; i++) (function (j) {
      if (j) CO.text(board, function () { var v = xs(j); return v == null ? [o.l, o.b] : [X(v), Y(0) - h * 0.06]; }, function () { var v = xs(j); return v == null || j > 8 ? '' : H.s(v, o.dx == null ? 3 : o.dx); }, C.muted, { fontSize: 11 });
      CO.text(board, function () { var v = ys(j); return [o.l - 0.1, v == null ? o.b : Y(v)]; }, function () { var v = ys(j); return v == null ? '' : H.s(v, o.dy == null ? 3 : o.dy); }, C.muted, { fontSize: 11, anchorX: 'right' });
    })(i);
    CO.text(board, [o.r + 0.3, o.b - h * 0.14], o.tx || '', C.muted, { fontSize: 12, anchorX: 'right' });
    CO.text(board, [o.l + 0.15, o.t + 0.4], o.ty || '', C.muted, { fontSize: 12, anchorX: 'left' });
    var duong = function (fn, color, q) {
      return CO.draw(board, function () { var p = fn().map(function (a) { return [X(a[0]), Y(a[1])]; }); return p.length ? [p] : []; }, Object.assign({ color: color, width: 2.6 }, q));
    };
    return { X: X, Y: Y, duong: duong };
  };
  /* Mặt cắt ngang: tâm c, bán kính R (đơn vị bảng); ry(), ri() là tỉ số bán kính / R. Vùng dẻo đỏ nhạt. */
  H.matCat = function (board, C, c, R, ry, ri) {
    var vanh = function (a, b) { return a - b < 1e-4 ? [] : [H.tron(c, a * R).concat(H.tron(c, b * R).reverse())]; };
    var y = function () { return Math.max(ri(), Math.min(1, ry())); };
    CO.draw(board, function () { return vanh(y(), ri()); }, { color: 'none', width: 0, fill: C.blue, opacity: 0.2 });
    CO.draw(board, function () { return vanh(1, y()); }, { color: 'none', width: 0, fill: C.red, opacity: 0.35 });
    CO.draw(board, function () { var L = [H.tron(c, R)]; if (ri() > 0) L.push(H.tron(c, ri() * R)); return L; }, { color: C.text, width: 2 });
    CO.draw(board, function () { var v = y(); return v < 0.999 && v > ri() + 1e-3 ? [H.tron(c, v * R)] : []; }, { color: C.red, width: 1.6, dash: 2 });
  };
  /* Phân bố τ đàn dẻo lí tưởng tại bán kính r (cùng đơn vị với ry) */
  H.tauDD = function (r, ry, ty) { return r >= ry ? ty : ty * r / ry; };
})();
