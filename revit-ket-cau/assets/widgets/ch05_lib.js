/* ch05_lib.js — hàm dựng khối dùng chung cho các widget 3D của Chương 5 (không phải widget).
   Nạp sau rvt3d: widgets: ['rvt3d', 'ch05_lib', 'ch05_...'].
   CH05.loft(S, g, secs, màu, độ_trong) — secs: mảng các mặt cắt, mỗi mặt cắt là 4 đỉnh [x,y,z] (tọa độ Revit, m), cùng chiều quay.
   Hai mặt cắt đầu/cuối được bịt kín. Trả về nhóm (mặt + cạnh). */
(function () {
  'use strict';
  var C = window.CH05 = {};
  C.loft = function (S, g, secs, color, op) {
    var T = THREE, pos = [], P = secs.map(function (s) { return s.map(function (p) { return RVT.P(p[0], p[1], p[2]); }); });
    function tri(a, b, c) { [a, b, c].forEach(function (p) { pos.push(p[0], p[1], p[2]); }); }
    var i, k, last = P.length - 1;
    for (i = 0; i < last; i++) for (k = 0; k < 4; k++) {
      var a = P[i][k], b = P[i][(k + 1) % 4], c = P[i + 1][(k + 1) % 4], d = P[i + 1][k];
      tri(a, b, c); tri(a, c, d);
    }
    [0, last].forEach(function (j) { tri(P[j][0], P[j][1], P[j][2]); tri(P[j][0], P[j][2], P[j][3]); });
    var geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
    var grp = new T.Group(); grp.add(new T.Mesh(geo, S.mat(color == null ? RVT.COL.concrete : color, op == null ? 1 : op)));
    var ls = [];
    function seg(p, q) { ls.push(p[0], p[1], p[2], q[0], q[1], q[2]); }
    [0, last].forEach(function (j) { for (var m = 0; m < 4; m++) seg(P[j][m], P[j][(m + 1) % 4]); });
    for (i = 0; i < last; i++) for (k = 0; k < 4; k++) seg(P[i][k], P[i + 1][k]);
    var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(ls, 3));
    grp.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: 0x2b3a55, transparent: true, opacity: 0.55 })));
    g.add(grp); return grp;
  };
  /* mặt cắt chữ nhật tâm (cx, cy), rộng a (x), dài b (y), cao độ z */
  C.rect = function (cx, cy, a, b, z) { return [[cx - a / 2, cy - b / 2, z], [cx + a / 2, cy - b / 2, z], [cx + a / 2, cy + b / 2, z], [cx - a / 2, cy + b / 2, z]]; };
  /* thể tích khối lăng trụ cụt (các mặt cắt chữ nhật đổi tuyến tính): Simpson, mm → m³ */
  C.prismatoid = function (a1, b1, a2, b2, H) { return H / 6 * (a1 * b1 + 4 * ((a1 + a2) / 2) * ((b1 + b2) / 2) + a2 * b2) / 1e9; };
  /* đặt nhóm world sao cho tâm hộp bao nằm ở gốc; trả về kích thước lớn nhất */
  C.center = function (world, secsAll) {
    var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    secsAll.forEach(function (s) { s.forEach(function (p) { for (var i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], p[i]); mx[i] = Math.max(mx[i], p[i]); } }); });
    var c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
    var o = RVT.P(-c[0], -c[1], -c[2]); world.position.set(o[0], o[1], o[2]);
    return { c: c, mn: mn, mx: mx, span: Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) };
  };
  GeoWidget.register('ch05_lib', function () {});
})();
