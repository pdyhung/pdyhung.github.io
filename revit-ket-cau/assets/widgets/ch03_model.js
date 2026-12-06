/* ch03_model.js — Mô hình khung nhà 2 tầng dùng chung cho các widget Chương 3 (không phải widget; nạp SAU rvt3d, TRƯỚC widget).
   CH3.elements({beamH, slabT}) → danh sách đối tượng {cat, type, floor, a, b, vol}; cat: col | beam | slab | found.
   CH3.draw(S, g, els, fn) vẽ từng đối tượng; fn(e) trả {color, opacity} hoặc null (ẩn). Tọa độ Revit (m). */
(function () {
  'use strict';
  var C = window.CH3 = {};
  C.XS = [0, 3.6, 7.8, 11.4]; C.YS = [0, 4.5, 7.5]; C.Z = [0, 3.6, 6.9];
  C.NAME = { col: 'Structural Columns', beam: 'Structural Framing', slab: 'Floors', found: 'Structural Foundations' };
  C.SHORT = { col: 'Cột', beam: 'Dầm', slab: 'Sàn', found: 'Móng' };
  C.colSize = function (j) { return j === 1 ? [0.22, 0.30] : [0.22, 0.22]; };
  C.elements = function (o) {
    o = o || {}; var bh = (o.beamH || 400) / 1000, t = (o.slabT || 120) / 1000, bw = 0.22, XS = C.XS, YS = C.YS, Z = C.Z, els = [];
    for (var f = 1; f < Z.length; f++) {
      var zb = Z[f - 1], zt = Z[f], H = zt - zb;
      XS.forEach(function (x) { YS.forEach(function (y, j) {
        var s = C.colSize(j);
        els.push({ cat: 'col', type: j === 1 ? 'C2' : 'C1', floor: f, a: [x - s[0] / 2, y - s[1] / 2, zb], b: [x + s[0] / 2, y + s[1] / 2, zt], vol: s[0] * s[1] * H });
      }); });
      YS.forEach(function (y) { for (var i = 0; i < XS.length - 1; i++) {
        var L = XS[i + 1] - XS[i] - 0.22;
        els.push({ cat: 'beam', type: 'D1', floor: f, a: [XS[i] + 0.11, y - bw / 2, zt - bh], b: [XS[i + 1] - 0.11, y + bw / 2, zt - t], vol: bw * (bh - t) * L, len: L });
      } });
      XS.forEach(function (x) { for (var j = 0; j < YS.length - 1; j++) {
        var h0 = C.colSize(j)[1] / 2, h1 = C.colSize(j + 1)[1] / 2, L2 = YS[j + 1] - YS[j] - h0 - h1;
        els.push({ cat: 'beam', type: 'D1', floor: f, a: [x - bw / 2, YS[j] + h0, zt - bh], b: [x + bw / 2, YS[j + 1] - h1, zt - t], vol: bw * (bh - t) * L2, len: L2 });
      } });
      var X0 = XS[0] - 0.11, X1 = XS[XS.length - 1] + 0.11, Y0 = YS[0] - 0.11, Y1 = YS[YS.length - 1] + 0.11;
      els.push({ cat: 'slab', type: 'S' + Math.round(t * 1000), floor: f, a: [X0, Y0, zt - t], b: [X1, Y1, zt], vol: (X1 - X0) * (Y1 - Y0) * t });
    }
    XS.forEach(function (x) { YS.forEach(function (y) {
      els.push({ cat: 'found', type: 'M1', floor: 0, a: [x - 0.6, y - 0.6, -0.4], b: [x + 0.6, y + 0.6, 0], vol: 1.2 * 1.2 * 0.4 });
    }); });
    return els;
  };
  /* Dựng vào nhóm g (đã đặt tâm). fn(e) → {color, opacity} | null */
  C.draw = function (S, g, els, fn) {
    els.forEach(function (e) { var s = fn(e); if (!s) return; RVT.box(S, g, e.a, e.b, s.color, s.opacity == null ? 1 : s.opacity); });
  };
  /* Nhóm g dời về tâm công trình, kèm lưới trục */
  C.group = function (S, world) {
    var cx = (C.XS[0] + C.XS[C.XS.length - 1]) / 2, cy = (C.YS[0] + C.YS[C.YS.length - 1]) / 2;
    var g = new THREE.Group(); g.position.fromArray(RVT.P(-cx, -cy, 0)); world.add(g);
    RVT.grids(S, g, C.XS, C.YS, { ext: 1, size: 0.45 });
    return g;
  };
  C.view = function (S, reset) { S.setView(6.2, -0.6, { reset: reset, targetY: 2.6, noGrid: true }); };
  C.f = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch03_model', function () {});
})();
