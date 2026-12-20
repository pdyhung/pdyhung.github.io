/* ch01__lib.js — Tiện ích riêng của Chương 1 (Kết cấu thép).
   GeoWidget.ch01k.view(ui, B, bb, ratio, maxH, draw, keep): đặt khung nhìn rồi vẽ lại.
     keep = true (mặc định): giữ tỉ lệ 1:1, nới khung cho vừa màn hình; keep = false: đồ thị, khung nhìn đúng bb.
   GeoWidget.ch01k.axes(board, C, o): vẽ trục đồ thị trong khung nhìn hiện tại.
     o = {x0, x1, y0, y1, ox, oy, xt: [[giá trị, nhãn]], yt: [[giá trị, nhãn]], xl, yl, X: fn, Y: fn}
     X, Y: hàm đổi số liệu sang toạ độ bảng (mặc định đồng nhất). */
(function () {
  'use strict';
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H;
    if (w / h > a) { var d = (w / a - h) / 2; return [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    var e = (h * a - w) / 2; return [bb[0] - e, bb[1], bb[2] + e, bb[3]];
  }
  function view(ui, B, bb, ratio, maxH, draw, keep) {
    if (!B) return;
    keep = keep !== false;
    var f = keep ? fit(ui, B, bb, ratio, maxH) : bb;
    if (B.board) B.board.setBoundingBox(f, keep); else B.bbox = f;
    B.build(draw);
  }
  function axes(board, C, o) {
    var M = GeoWidget.mech(board, C), X = o.X || function (v) { return v; }, Y = o.Y || function (v) { return v; };
    var ox = o.ox != null ? o.ox : o.x0, oy = o.oy != null ? o.oy : o.y0;
    var tx = o.tick || 0.012 * (o.y1 - o.y0), ty = o.tickx || 0.008 * (o.x1 - o.x0);
    board.create('arrow', [[X(o.x0), Y(oy)], [X(o.x1), Y(oy)]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
    board.create('arrow', [[X(ox), Y(o.y0)], [X(ox), Y(o.y1)]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
    (o.xt || []).forEach(function (t) {
      M.line([X(t[0]), Y(oy) - tx], [X(t[0]), Y(oy) + tx], { color: C.muted, width: 1 });
      if (t[1] != null) M.text([X(t[0]), Y(oy) - 3.2 * tx], t[1], { color: C.muted, size: 12, ay: 'top' });
      if (o.gridx) M.line([X(t[0]), Y(o.y0)], [X(t[0]), Y(o.y1)], { color: C.border, width: 0.8, dash: 2 });
    });
    (o.yt || []).forEach(function (t) {
      M.line([X(ox) - ty, Y(t[0])], [X(ox) + ty, Y(t[0])], { color: C.muted, width: 1 });
      if (t[1] != null) M.text([X(ox) - 1.6 * ty, Y(t[0])], t[1], { color: C.muted, size: 12, ax: 'right' });
      if (o.gridy) M.line([X(o.x0), Y(t[0])], [X(o.x1), Y(t[0])], { color: C.border, width: 0.8, dash: 2 });
    });
    if (o.xl) M.text([X(o.x1), Y(oy) + 3 * tx], o.xl, { color: C.muted, size: 13, ax: 'right', ay: 'bottom' });
    if (o.yl) M.text([X(ox) + 1.5 * ty, Y(o.y1)], o.yl, { color: C.muted, size: 13, ax: 'left', ay: 'top' });
    return M;
  }
  function curve(board, pts, o) {
    o = o || {};
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    return board.create('curve', [xs, ys], { fixed: true, highlight: false, strokeColor: o.color, strokeWidth: o.width || 2.5, dash: o.dash || 0,
      fillColor: o.fill || 'none', fillOpacity: o.fill ? (o.opacity != null ? o.opacity : 0.35) : 0 });
  }
  /* Nhãn kết luận ✓ / ✗ theo tỉ số sử dụng */
  function verdict(r) { return r <= 1 + 1e-9 ? '✓ đạt' : '✗ không đạt'; }
  /* Chuẩn hoá phân phối: hàm mật độ và hàm phân phối của phân phối chuẩn */
  function npdf(x, m, s) { var z = (x - m) / s; return Math.exp(-0.5 * z * z) / (s * Math.sqrt(2 * Math.PI)); }
  function ncdf(z) {   // Abramowitz–Stegun 7.1.26 qua hàm erf, sai số < 1,5·10⁻⁷
    var t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2);
    return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
  }
  GeoWidget.ch01k = { fit: fit, view: view, axes: axes, curve: curve, verdict: verdict, npdf: npdf, ncdf: ncdf };
})();
