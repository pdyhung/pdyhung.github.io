/* ch01__lib.js — Tiện ích riêng của Chương 1. GeoWidget.ch01.fit(ui, B, bb, ratio, maxH): nới khung nhìn bb cho đúng tỉ lệ
   khung vẽ trên màn hình, để khi đổi khung nhìn (setBoundingBox giữ tỉ lệ) hình không bị cắt mất hai bên. */
(function () {
  'use strict';
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H;
    if (w / h > a) { var d = (w / a - h) / 2; return [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    var e = (h * a - w) / 2; return [bb[0] - e, bb[1], bb[2] + e, bb[3]];
  }
  /* Đặt khung nhìn cho bảng B (trước hay sau khi bảng được tạo) rồi vẽ lại */
  function view(ui, B, bb, ratio, maxH, draw) {
    if (!B) return;
    var f = fit(ui, B, bb, ratio, maxH);
    if (B.board) B.board.setBoundingBox(f, true); else B.bbox = f;
    B.build(draw);
  }
  GeoWidget.ch01 = { fit: fit, view: view };
})();
