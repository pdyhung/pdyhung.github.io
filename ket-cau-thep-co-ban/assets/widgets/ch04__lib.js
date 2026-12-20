/* ch04__lib.js — Tiện ích riêng của Chương 4 (Cột thép).
   GeoWidget.ch04.C(name)      thép chữ [ cán nóng GOST 8240-89 (dãy U, cánh dốc) → {h,b,tw,tf,A,Ix,Wx,ix,Iy,iy,z0,m}
                               (h, b, tw, tf: mm; A: cm²; Ix, Iy: cm⁴; Wx: cm³; ix, iy, z0: cm; Iy, iy quanh trục riêng song song bụng)
   GeoWidget.ch04.CHANNELS     danh sách tên
   GeoWidget.ch04.limFlange(lb, f), limWeb(lb, f)   giới hạn b0/tf, hw/tw của cột đặc chữ I nén đúng tâm (TCVN 5575:2012)
   GeoWidget.ch04.Vf(N, phi, f)                      lực cắt quy ước (kN)
   GeoWidget.ch04.ratio(r)                            chuỗi "0,87 ✓" / "1,05 ✗"
   GeoWidget.ch04.drawI(M, C, cx, cy, s, d, o)        vẽ tiết diện I (d: {h,b,tw,tf} mm; s: tỉ lệ đơn vị vẽ/mm)
   GeoWidget.ch04.drawC(M, C, cx, cy, s, d, dir, o)   vẽ chữ [ (dir = +1: lưng bên trái, cánh hướng phải; −1: ngược lại)
   GeoWidget.ch04.view(ui, B, bb, ratio, maxH, draw)  đặt khung nhìn rồi vẽ lại (giữ đúng tỉ lệ) */
(function () {
  'use strict';
  // h, b, tw, tf (mm), A (cm²), Ix (cm⁴), Wx (cm³), ix (cm), Iy (cm⁴), iy (cm), z0 (cm), m (kg/m)
  var CT = {
    C16: [160, 64, 5.0, 8.4, 18.1, 747, 93.4, 6.42, 63.3, 1.87, 1.80, 14.2],
    C18: [180, 70, 5.1, 8.7, 20.7, 1090, 121, 7.24, 86.0, 2.04, 1.94, 16.3],
    C20: [200, 76, 5.2, 9.0, 23.4, 1520, 152, 8.07, 113, 2.20, 2.07, 18.4],
    C22: [220, 82, 5.4, 9.5, 26.7, 2110, 192, 8.89, 151, 2.37, 2.21, 21.0],
    C24: [240, 90, 5.6, 10.0, 30.6, 2900, 242, 9.73, 208, 2.60, 2.42, 24.0],
    C27: [270, 95, 6.0, 10.5, 35.2, 4160, 308, 10.9, 262, 2.73, 2.47, 27.7],
    C30: [300, 100, 6.5, 11.0, 40.5, 5810, 387, 12.0, 327, 2.84, 2.52, 31.8],
    C33: [330, 105, 7.0, 11.7, 46.5, 7980, 484, 13.1, 410, 2.97, 2.59, 36.5],
    C36: [360, 110, 7.5, 12.6, 53.4, 10820, 601, 14.2, 513, 3.10, 2.68, 41.9],
    C40: [400, 115, 8.0, 13.5, 61.5, 15220, 761, 15.7, 642, 3.23, 2.75, 48.3]
  };
  var L = GeoWidget.ch04 = {};
  L.CHANNELS = Object.keys(CT);
  L.C = function (n) {
    var a = CT[n]; if (!a) return null;
    return { name: '[' + n.slice(1), h: a[0], b: a[1], tw: a[2], tf: a[3], A: a[4], Ix: a[5], Wx: a[6], ix: a[7], Iy: a[8], iy: a[9], z0: a[10], m: a[11] };
  };
  L.sq = function (f) { return Math.sqrt(GeoWidget.Steel.E / f); };
  /* Giới hạn độ mảnh bản cánh (phần chìa) và bản bụng, cột đặc chữ I nén đúng tâm */
  L.limFlange = function (lb, f) { var l = Math.min(4, Math.max(0.8, lb)); return (0.36 + 0.1 * l) * L.sq(f); };
  L.limWeb = function (lb, f) { return (lb <= 2 ? 1.3 + 0.15 * lb * lb : Math.min(2.3, 1.2 + 0.35 * lb)) * L.sq(f); };
  /* Lực cắt quy ước V_f = 7,15·10⁻⁶ (2330 − E/f) N/φ */
  L.Vf = function (N, phi, f) { return 7.15e-6 * (2330 - GeoWidget.Steel.E / f) * N / phi; };
  L.ratio = function (r) { return GeoWidget.fmt(r, 3) + (r <= 1 + 1e-9 ? ' ✓' : ' ✗ không đạt'); };
  L.drawI = function (M, C, cx, cy, s, d, o) {
    o = o || {};
    var h = d.h * s, b = d.b * s, tw = d.tw * s, tf = d.tf * s;
    var st = { fill: o.fill || C.fillBlue, color: o.color || C.blue, width: o.width || 1.5 };
    M.poly([[cx - b / 2, cy + h / 2], [cx + b / 2, cy + h / 2], [cx + b / 2, cy + h / 2 - tf], [cx + tw / 2, cy + h / 2 - tf], [cx + tw / 2, cy - h / 2 + tf],
      [cx + b / 2, cy - h / 2 + tf], [cx + b / 2, cy - h / 2], [cx - b / 2, cy - h / 2], [cx - b / 2, cy - h / 2 + tf], [cx - tw / 2, cy - h / 2 + tf],
      [cx - tw / 2, cy + h / 2 - tf], [cx - b / 2, cy + h / 2 - tf]], st);
  };
  L.drawC = function (M, C, xb, cy, s, d, dir, o) {
    o = o || {};
    var h = d.h * s, b = d.b * s * dir, tw = d.tw * s * dir, tf = d.tf * s;
    var st = { fill: o.fill || C.fillBlue, color: o.color || C.blue, width: o.width || 1.5 };
    M.poly([[xb, cy + h / 2], [xb + b, cy + h / 2], [xb + b, cy + h / 2 - tf], [xb + tw, cy + h / 2 - tf], [xb + tw, cy - h / 2 + tf],
      [xb + b, cy - h / 2 + tf], [xb + b, cy - h / 2], [xb, cy - h / 2]], st);
  };
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H;
    if (w / h > a) { var dd = (w / a - h) / 2; return [bb[0], bb[1] + dd, bb[2], bb[3] - dd]; }
    var e = (h * a - w) / 2; return [bb[0] - e, bb[1], bb[2] + e, bb[3]];
  }
  L.view = function (ui, B, bb, ratio, maxH, draw) {
    if (!B) return;
    var f = fit(ui, B, bb, ratio, maxH);
    if (B.board) B.board.setBoundingBox(f, true); else B.bbox = f;
    B.build(draw);
  };
})();
