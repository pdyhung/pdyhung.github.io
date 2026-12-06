/* rvt3d.js — Thư viện dựng hình kết cấu dùng chung cho các widget 3D của sách Revit (không phải widget).
   Nạp TRƯỚC widget của chương: widgets: ['rvt3d', 'ch02_khung_nha', …], libs: ['3d'].
   Tọa độ theo Revit: x (Đông), y (Bắc), z (lên), đơn vị mét. RVT.P(x,y,z) đổi sang Three.js (x, z, −y).
   RVT.box(S, g, [x0,y0,z0], [x1,y1,z1], màu, độ_trong, {edges:false})  → khối hộp (cột, dầm, sàn, móng)
   RVT.bar(S, g, [[x,y,z],…], đường_kính_m, màu)                        → thanh thép (đa tuyến, ống tròn)
   RVT.grids(S, g, xs, ys, {z, namesX:['1','2',…], namesY:['A','B',…], ext}) → lưới trục + ký hiệu
   RVT.level(S, g, z, 'Tầng 2 +3.600', [xmin,ymin,xmax,ymax])           → khung cao độ nét đứt + nhãn
   RVT.frame(S, g, o) → khung nhà BTCT từ lưới trục; trả về khối lượng (m³) từng loại cấu kiện
   RVT.f(x, d) định dạng số kiểu Việt Nam; RVT.COL bảng màu; RVT.selectIn(ui, o, group) đặt ô chọn vào nhóm.
   LƯU Ý: gọi S.setView(...) TRƯỚC khi tạo nhãn (S.label lấy cỡ theo S.K hiện hành). */
(function () {
  'use strict';
  var R = window.RVT = {};
  R.f = function (x, d) { var s = (+(+x).toFixed(d == null ? 2 : d)).toString(); return s.replace('-', '−').replace('.', ','); };
  /* ui.select không nhận tham số parent: chuyển ô chọn vào nhóm */
  R.selectIn = function (ui, o, parent) { var s = ui.select(o); if (parent) parent.appendChild(s.parentNode); return s; };
  R.P = function (x, y, z) { return [x, z, -y]; };
  R.COL = { concrete: 0xb8bec8, column: 0x8fa3bf, beam: 0x7aa2d6, slab: 0xc9d3e3, found: 0xb09f86, wall: 0xa9b6c8,
    rebar: 0xd9480f, stirrup: 0x2f9e44, grid: 0x1f6feb, level: 0x8250df, pick: 0xf08c00, mass: 0x74c0fc };

  R.box = function (S, g, a, b, color, opacity, o) {
    var T = THREE; o = o || {};
    var dx = Math.abs(b[0] - a[0]), dy = Math.abs(b[1] - a[1]), dz = Math.abs(b[2] - a[2]);
    var geo = new T.BoxGeometry(dx || 1e-4, dz || 1e-4, dy || 1e-4);
    var m = new T.Mesh(geo, S.mat(color == null ? R.COL.concrete : color, opacity == null ? 1 : opacity));
    m.position.fromArray(R.P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2));
    if (o.edges !== false) m.add(new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: 0x2b3a55, transparent: true, opacity: 0.55 })));
    g.add(m); return m;
  };

  R.bar = function (S, g, pts, d, color) {
    var T = THREE, mat = new T.MeshStandardMaterial({ color: color == null ? R.COL.rebar : color, roughness: 0.4, metalness: 0.3 });
    var r = Math.max(d / 2, 0.002), grp = new T.Group();
    for (var i = 0; i < pts.length - 1; i++) {
      var p = new T.Vector3().fromArray(R.P.apply(null, pts[i])), q = new T.Vector3().fromArray(R.P.apply(null, pts[i + 1]));
      var len = p.distanceTo(q); if (len < 1e-6) continue;
      var cyl = new T.Mesh(new T.CylinderGeometry(r, r, len, 10), mat);
      cyl.position.copy(p).add(q).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.clone().sub(p).normalize());
      grp.add(cyl);
      if (i > 0) { var s = new T.Mesh(new T.SphereGeometry(r, 10, 8), mat); s.position.copy(p); grp.add(s); }
    }
    g.add(grp); return grp;
  };

  R.grids = function (S, g, xs, ys, o) {
    o = o || {}; var z = o.z || 0, e = o.ext == null ? 1.2 : o.ext;
    var x0 = xs[0], x1 = xs[xs.length - 1], y0 = ys[0], y1 = ys[ys.length - 1];
    xs.forEach(function (x, i) {
      g.add(S.line(R.P(x, y0 - e, z), R.P(x, y1 + e, z), { color: R.COL.grid, dashed: true, depthTest: true }));
      g.add(S.label((o.namesX || [])[i] || String(i + 1), R.P(x, y0 - e - 0.35, z), o.size || 0.3));
    });
    ys.forEach(function (y, j) {
      g.add(S.line(R.P(x0 - e, y, z), R.P(x1 + e, y, z), { color: R.COL.grid, dashed: true, depthTest: true }));
      g.add(S.label((o.namesY || [])[j] || String.fromCharCode(65 + j), R.P(x0 - e - 0.35, y, z), o.size || 0.3));
    });
  };

  R.level = function (S, g, z, name, bb) {
    var c = [[bb[0], bb[1]], [bb[2], bb[1]], [bb[2], bb[3]], [bb[0], bb[3]], [bb[0], bb[1]]];
    for (var i = 0; i < 4; i++) g.add(S.line(R.P(c[i][0], c[i][1], z), R.P(c[i + 1][0], c[i + 1][1], z), { color: R.COL.level, dashed: true, depthTest: true }));
    if (name) g.add(S.label(name, R.P(bb[2] + 0.4, bb[1], z), 0.2));
  };

  /* o: { xs, ys (m), z: [cao độ các tầng từ thấp lên, m], col: [b, h] (m), beam: [b, h], slab: t,
          show: { col, beam, slab } , colColor, beamColor, slabColor, opacity }
     Quy ước bóc khối lượng: cột tính hết chiều cao tầng; dầm tính phần dưới sàn (h − t) với chiều dài thông thủy giữa mặt cột;
     sàn tính toàn bộ ô bao ngoài mép cột. */
  R.frame = function (S, g, o) {
    var sh = o.show || { col: true, beam: true, slab: true }, b = o.col[0] / 2, hc = o.col[1] / 2, bw = o.beam[0] / 2, bh = o.beam[1], t = o.slab;
    var xs = o.xs, ys = o.ys, zs = o.z, op = o.opacity == null ? 1 : o.opacity, v = { col: 0, beam: 0, slab: 0, nCol: 0, nBeam: 0 };
    for (var k = 0; k < zs.length - 1; k++) {
      var zb = zs[k], zt = zs[k + 1], H = zt - zb;
      xs.forEach(function (x) { ys.forEach(function (y) {
        if (sh.col) R.box(S, g, [x - b, y - hc, zb], [x + b, y + hc, zt], o.colColor == null ? R.COL.column : o.colColor, op);
        v.col += o.col[0] * o.col[1] * H; v.nCol++;
      }); });
      ys.forEach(function (y) { for (var i = 0; i < xs.length - 1; i++) {
        var L = xs[i + 1] - xs[i] - 2 * b;
        if (sh.beam) R.box(S, g, [xs[i] + b, y - bw, zt - bh], [xs[i + 1] - b, y + bw, zt - (sh.slab ? t : 0)], o.beamColor == null ? R.COL.beam : o.beamColor, op);
        v.beam += o.beam[0] * (bh - t) * L; v.nBeam++;
      } });
      xs.forEach(function (x) { for (var j = 0; j < ys.length - 1; j++) {
        var L = ys[j + 1] - ys[j] - 2 * hc;
        if (sh.beam) R.box(S, g, [x - bw, ys[j] + hc, zt - bh], [x + bw, ys[j + 1] - hc, zt - (sh.slab ? t : 0)], o.beamColor == null ? R.COL.beam : o.beamColor, op);
        v.beam += o.beam[0] * (bh - t) * L; v.nBeam++;
      } });
      var X0 = xs[0] - b, X1 = xs[xs.length - 1] + b, Y0 = ys[0] - hc, Y1 = ys[ys.length - 1] + hc;
      if (sh.slab) R.box(S, g, [X0, Y0, zt - t], [X1, Y1, zt], o.slabColor == null ? R.COL.slab : o.slabColor, Math.min(op, 0.85));
      v.slab += (X1 - X0) * (Y1 - Y0) * t;
    }
    return v;
  };

  /* Không phải widget: đăng ký rỗng để công cụ kiểm tra không báo thiếu register. */
  GeoWidget.register('rvt3d', function () {});
})();
