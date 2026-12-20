/* ch03__lib.js — Tiện ích riêng của Chương 3 (Dầm thép).
   GeoWidget.ch03.view(ui, B, bb, ratio, maxH, draw): đặt khung nhìn đúng tỉ lệ khung vẽ rồi vẽ lại.
   GeoWidget.ch03.pickI(Wcm3, Icm4): thép I cán nhẹ nhất có Wx ≥ W và Ix ≥ I (null nếu không có).
   GeoWidget.ch03.estBuilt(Wmm3, lam): chiều cao kinh tế và diện tích ước tính của dầm tổ hợp (độ mảnh bụng lam = h/t_w).
   GeoWidget.ch03.drawI(Mh, C, cx, cy, s, d, o): vẽ tiết diện I (d = {h, bf, tw, tf} cùng đơn vị, s = tỉ lệ) tâm tại (cx, cy).
   GeoWidget.ch03.bar(ui, label): thanh tỉ số sử dụng; trả về hàm set(ratio, text).
   GeoWidget.ch03.cell(v, ok): định dạng "0,87 ✓" hoặc "1,03 ✗". */
(function () {
  'use strict';
  var fmt = GeoWidget.fmt;
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H;
    if (w / h > a) { var d = (w / a - h) / 2; return [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    var e = (h * a - w) / 2; return [bb[0] - e, bb[1], bb[2] + e, bb[3]];
  }
  function view(ui, B, bb, ratio, maxH, draw) {
    if (!B) return;
    var f = fit(ui, B, bb, ratio, maxH);
    if (B.board) B.board.setBoundingBox(f, true); else B.bbox = f;
    B.build(draw);
  }
  function pickI(W, I) {
    var S = GeoWidget.Steel, L = S.IBEAMS;
    for (var k = 0; k < L.length; k++) { var s = S.I(L[k]); if (s.Wx >= W && s.Ix >= (I || 0)) return s; }
    return null;
  }
  /* Tối ưu A(h) = 2W/h + (2/3) h²/λ  →  h = (1,5 W λ)^(1/3) */
  function estBuilt(W, lam) {
    lam = lam || 120;
    var h = Math.pow(1.5 * W * lam, 1 / 3);
    return { h: h, tw: h / lam, A: 2 * W / h + 2 / 3 * h * h / lam };
  }
  function drawI(Mh, C, cx, cy, s, d, o) {
    o = o || {};
    var h = d.h * s, bf = d.bf * s, tw = d.tw * s, tf = d.tf * s, bb = (d.bfb || d.bf) * s, tb = (d.tfb || d.tf) * s;
    var y0 = cy - h / 2, y1 = cy + h / 2, fill = o.fill || C.fillBlue, col = o.color || C.blue;
    Mh.poly([[cx - bf / 2, y1], [cx + bf / 2, y1], [cx + bf / 2, y1 - tf], [cx - bf / 2, y1 - tf]], { fill: fill, color: col, width: 1.5 });
    Mh.poly([[cx - bb / 2, y0], [cx + bb / 2, y0], [cx + bb / 2, y0 + tb], [cx - bb / 2, y0 + tb]], { fill: fill, color: col, width: 1.5 });
    Mh.poly([[cx - tw / 2, y0 + tb], [cx + tw / 2, y0 + tb], [cx + tw / 2, y1 - tf], [cx - tw / 2, y1 - tf]], { fill: fill, color: col, width: 1.5 });
  }
  function cell(v, ok) {
    if (ok === undefined) ok = v <= 1 + 1e-9;
    return fmt(v, v > 0.95 && v < 1.05 ? 3 : 2) + (ok ? ' ✓' : ' ✗');
  }
  GeoWidget.ch03 = { fit: fit, view: view, pickI: pickI, estBuilt: estBuilt, drawI: drawI, cell: cell };
})();
