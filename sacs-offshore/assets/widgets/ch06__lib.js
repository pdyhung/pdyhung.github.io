/* ch06__lib.js — Tiện ích riêng của Chương 6 (load-out, vận chuyển, MOSES).
   var L6 = GeoWidget.ch06;
   L6.fit(ui, B, bb, ratio, maxH)   nới khung nhìn bb cho đúng tỉ lệ 1:1 của bảng vẽ
   L6.view(ui, B, bb, ratio, maxH, draw)   đặt khung nhìn rồi vẽ lại
   L6.verdict(u)                    '✓ đạt' | '✗ không đạt' theo tỉ số sử dụng
   L6.motion(o)                     gia tốc tại trọng tâm hàng do một chuyển động lắc kèm chòng chành (giá trị minh họa, dao động điều hoà):
       o = {th: biên độ góc (độ), T: chu kỳ lắc (s), z: chiều cao trọng tâm trên trục lắc (m), y: khoảng cách ngang tới trục lắc (m),
            ha: biên độ chòng chành (m), hT: chu kỳ chòng chành (s)}
       → {w, th (rad), alpha = ω²θ (rad/s²), gs = g sinθ, at = α z, ah = g sinθ + α z (song song mặt boong),
          gc = g cosθ, ay = α|y|, aw = ω_h² ha, avMax = g cosθ + α|y| + aw, avMin = g cosθ − α|y| − aw (vuông góc mặt boong)}
       Ở biên độ lớn nhất, gia tốc góc lớn nhất và hướng về vị trí cân bằng, nên lực quán tính tiếp tuyến cùng chiều thành phần g sinθ.
       Gia tốc hướng tâm ω²r bằng 0 tại biên độ (vận tốc góc bằng 0) nên bỏ qua. */
(function () {
  'use strict';
  var g = 9.81;
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.6))));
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
  function verdict(u) { return u <= 1 + 1e-9 ? '✓ đạt' : '✗ không đạt'; }
  function motion(o) {
    var w = 2 * Math.PI / o.T, th = o.th * Math.PI / 180, alpha = w * w * th;
    var wh = o.hT ? 2 * Math.PI / o.hT : 0, aw = wh * wh * (o.ha || 0);
    var gs = g * Math.sin(th), gc = g * Math.cos(th), at = alpha * (o.z || 0), ay = alpha * Math.abs(o.y || 0);
    return { w: w, th: th, alpha: alpha, gs: gs, at: at, ah: gs + at, gc: gc, ay: ay, aw: aw, avMax: gc + ay + aw, avMin: gc - ay - aw };
  }
  /* Vẽ thân sà lan (mặt cắt) quay quanh điểm c một góc th (rad): trả về các đỉnh đã quay */
  function rot(pts, c, th) {
    var cs = Math.cos(th), sn = Math.sin(th);
    return pts.map(function (p) { var x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * cs - y * sn, c[1] + x * sn + y * cs]; });
  }
  GeoWidget.ch06 = { g: g, fit: fit, view: view, verdict: verdict, motion: motion, rot: rot };
})();
