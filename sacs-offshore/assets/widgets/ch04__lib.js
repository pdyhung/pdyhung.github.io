/* ch04__lib.js — Tiện ích riêng của Chương 4 (Kiểm tra cấu kiện ống theo API RP 2A).
   GeoWidget.ch04.view(ui, B, bb, ratio, maxH, draw, keep): đặt khung nhìn rồi vẽ lại.
     keep = true (mặc định): giữ tỉ lệ 1:1 (hình vẽ kỹ thuật); keep = false: đồ thị, khung nhìn đúng bb.
   GeoWidget.ch04.axes(board, C, o): trục đồ thị. o = {x0, x1, y0, y1, xt: [[v, nhãn]], yt, xl, yl, gridx, gridy}
   GeoWidget.ch04.curve(board, pts, {color, width, dash, fill}) : đường gấp khúc qua các điểm.
   GeoWidget.ch04.ucColor(C, uc): màu theo UC (xanh lá < 0,8; vàng 0,8–1,0; đỏ > 1,0).
   GeoWidget.ch04.ucText(uc): "0,87 ✓" hoặc "1,12 ✗".
   GeoWidget.ch04.tubeSection(M, board, C, cx, cy, D, t, o): vẽ tiết diện vành khăn (đơn vị bảng tuỳ ý). */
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
    var M = GeoWidget.mech(board, C);
    var tx = o.tick || 0.012 * (o.y1 - o.y0), ty = o.tickx || 0.008 * (o.x1 - o.x0);
    board.create('arrow', [[o.x0, o.y0], [o.x1, o.y0]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
    board.create('arrow', [[o.x0, o.y0], [o.x0, o.y1]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
    (o.xt || []).forEach(function (t) {
      M.line([t[0], o.y0 - tx], [t[0], o.y0 + tx], { color: C.muted, width: 1 });
      if (t[1] != null) M.text([t[0], o.y0 - 3.2 * tx], t[1], { color: C.muted, size: 12, ay: 'top' });
      if (o.gridx) M.line([t[0], o.y0], [t[0], o.y1], { color: C.border, width: 0.8, dash: 2 });
    });
    (o.yt || []).forEach(function (t) {
      M.line([o.x0 - ty, t[0]], [o.x0 + ty, t[0]], { color: C.muted, width: 1 });
      if (t[1] != null) M.text([o.x0 - 1.6 * ty, t[0]], t[1], { color: C.muted, size: 12, ax: 'right' });
      if (o.gridy) M.line([o.x0, t[0]], [o.x1, t[0]], { color: C.border, width: 0.8, dash: 2 });
    });
    if (o.xl) M.text([o.x1, o.y0 + 3 * tx], o.xl, { color: C.muted, size: 13, ax: 'right', ay: 'bottom' });
    if (o.yl) M.text([o.x0 + 1.5 * ty, o.y1], o.yl, { color: C.muted, size: 13, ax: 'left', ay: 'top' });
    return M;
  }
  function curve(board, pts, o) {
    o = o || {};
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    return board.create('curve', [xs, ys], { fixed: true, highlight: false, strokeColor: o.color, strokeWidth: o.width || 2.5, dash: o.dash || 0,
      fillColor: o.fill || 'none', fillOpacity: o.fill ? (o.opacity != null ? o.opacity : 0.35) : 0 });
  }
  function ucColor(C, uc) { return !isFinite(uc) || uc > 1 + 1e-9 ? C.red : uc >= 0.8 ? C.yellow : C.green; }
  function ucText(uc) {
    if (!isFinite(uc)) return '∞ ✗ (fa ≥ F′e)';
    return GeoWidget.fmt(uc, 2) + (uc <= 1 + 1e-9 ? ' ✓' : ' ✗');
  }
  function tubeSection(M, board, C, cx, cy, D, t, o) {
    o = o || {};
    var n = 72, out = [], inn = [];
    for (var k = 0; k <= n; k++) {
      var a = 2 * Math.PI * k / n;
      out.push([cx + D / 2 * Math.cos(a), cy + D / 2 * Math.sin(a)]);
      inn.push([cx + (D / 2 - t) * Math.cos(a), cy + (D / 2 - t) * Math.sin(a)]);
    }
    var ring = out.concat(inn.slice().reverse());
    board.create('curve', [ring.map(function (p) { return p[0]; }), ring.map(function (p) { return p[1]; })],
      { fixed: true, highlight: false, strokeColor: o.color || C.blue, strokeWidth: 1.5, fillColor: o.fill || C.blue, fillOpacity: o.opacity != null ? o.opacity : 0.35 });
  }
  GeoWidget.ch04 = { fit: fit, view: view, axes: axes, curve: curve, ucColor: ucColor, ucText: ucText, tubeSection: tubeSection };
})();
