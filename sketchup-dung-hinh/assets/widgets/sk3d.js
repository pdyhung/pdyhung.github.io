/* sk3d.js — Thư viện dựng hình kiểu SketchUp dùng chung cho widget 3D của sách (không phải widget).
   Nạp TRƯỚC widget của chương: libs: ['3d'], widgets: ['sk3d', 'chNN_ten'].
   Tọa độ như SketchUp: x (đỏ), y (xanh lá), z lên (xanh dương); đơn vị MÉT trong cảnh. SK.P(x,y,z) đổi sang Three.js (x, z, -y).
   SK.axes(S, g, L)                                  → 3 trục đỏ / xanh lá / xanh dương, nét liền phía dương, nét đứt phía âm
   SK.box(S, g, [x0,y0,z0], [x1,y1,z1], o)           → khối hộp
   SK.push(S, g, pts, h, o)                          → Push/Pull: đa giác [[x,y],…] ở cao độ o.z (0) kéo lên h; o.holes: [[[x,y],…],…] lỗ thủng;
                                                       o.wall:true → đa giác nằm trong mặt phẳng đứng: pts là [x,z], đặt tại y = o.y (0), dày h theo +y
   SK.face(S, g, [[x,y,z],…], o)                     → mặt phẳng (không tự giao); o.back:true tô màu mặt sau. Mặt trước trắng, mặt sau xanh xám như SketchUp
   SK.poly(S, g, [[x,y,z],…], o)                     → đường gấp khúc (edge); o.close, o.color, o.dashed
   SK.follow(S, g, profile [[u,v],…], path [[x,y,z],…], o) → Follow Me: biên dạng u = ra ngoài (bên phải hướng đi), v = lên; o.close: đường dẫn khép kín.
                                                       Đường dẫn nằm trong mặt phẳng ngang; góc được cắt vát 45° như SketchUp
   SK.lathe(S, g, profile [[r,z],…], [x,y,z], o)     → Follow Me quanh đường tròn (tròn xoay); o.seg số cạnh (24 mặc định như SketchUp)
   SK.bbox(S, g, [x0,y0,z0], [x1,y1,z1], color)      → khung bao màu xanh của Group/Component đang chọn
   SK.man(S, g, [x,y,z])                             → người tỉ lệ cao 1,75 m
   SK.dim(S, g, p, q, chữ, [dx,dy,dz])               → đường kích thước dời khỏi đoạn pq
   o chung: { color, opacity, edges:false, select:true (viền xanh khi đang chọn) }. Mọi hàm trả về Object3D đã thêm vào g.
   SK.area(pts) diện tích đa giác phẳng; SK.f(x, d) số kiểu Việt Nam; SK.COL bảng màu; SK.selectIn(ui, o, group).
   LƯU Ý: gọi S.setView(ext, minY, {reset:true, targetY}) TRƯỚC khi tạo nhãn. Khi dựng lại: S.dispose(g) rồi tạo nhóm mới. */
(function () {
  'use strict';
  var K = window.SK = {};
  K.f = function (x, d) { var s = (+(+x).toFixed(d == null ? 2 : d)).toString(); return s.replace('-', '−').replace('.', ','); };
  K.selectIn = function (ui, o, parent) { var s = ui.select(o); if (parent) parent.appendChild(s.parentNode); return s; };
  K.P = function (x, y, z) { return [x, z, -y]; };
  K.COL = { front: 0xffffff, back: 0x9aa7bd, edge: 0x1b1f24, select: 0x0050ff, red: 0xd92d20, green: 0x2f9e44, blue: 0x1f5fe0,
    wall: 0xf1efe9, floor: 0xcfd4da, glass: 0x8ecae6, wood: 0xb0793f, roof: 0x5c6470, grass: 0x86b96b, road: 0x7a7f87, pick: 0xf08c00, component: 0x8a63d2 };
  K.area = function (p) { var a = 0; for (var i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(a) / 2; };
  function V(a) { return new THREE.Vector3().fromArray(K.P(a[0], a[1], a[2] || 0)); }
  function finish(S, g, geo, o) {
    o = o || {}; var T = THREE;
    var m = new T.Mesh(geo, S.mat(o.color == null ? K.COL.front : o.color, o.opacity == null ? 1 : o.opacity, { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
    if (o.edges !== false) m.add(new T.LineSegments(new T.EdgesGeometry(geo, o.angle || 25), new T.LineBasicMaterial({ color: o.select ? K.COL.select : K.COL.edge })));
    g.add(m); return m;
  }
  K.box = function (S, g, a, b, o) {
    var e = 1e-4, geo = new THREE.BoxGeometry(Math.abs(b[0] - a[0]) || e, Math.abs(b[2] - a[2]) || e, Math.abs(b[1] - a[1]) || e);
    var m = finish(S, g, geo, o); m.position.fromArray(K.P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)); return m;
  };
  function shape(pts, holes) {
    var T = THREE, s = new T.Shape(); pts.forEach(function (p, i) { if (i) s.lineTo(p[0], p[1]); else s.moveTo(p[0], p[1]); }); s.closePath();
    (holes || []).forEach(function (h) { var q = new T.Path(); h.forEach(function (p, i) { if (i) q.lineTo(p[0], p[1]); else q.moveTo(p[0], p[1]); }); q.closePath(); s.holes.push(q); });
    return s;
  }
  K.push = function (S, g, pts, h, o) {
    o = o || {}; var H = Math.abs(h) || 1e-4, geo = new THREE.ExtrudeGeometry(shape(pts, o.holes), { depth: H, bevelEnabled: false });
    if (o.wall) { geo.translate(0, 0, -H); var w = finish(S, g, geo, o); w.position.z = -((o.y || 0) + Math.min(0, h)); return w; }
    geo.rotateX(-Math.PI / 2); var m = finish(S, g, geo, o); m.position.y = (o.z || 0) + Math.min(0, h); return m;
  };
  K.face = function (S, g, pts, o) {
    o = o || {}; var T = THREE, P = pts.map(V), n = new T.Vector3();
    for (var i = 0; i < P.length; i++) { var q = P[(i + 1) % P.length]; n.x += (P[i].y - q.y) * (P[i].z + q.z); n.y += (P[i].z - q.z) * (P[i].x + q.x); n.z += (P[i].x - q.x) * (P[i].y + q.y); }
    n.normalize(); var u = P[1].clone().sub(P[0]).normalize(), v = new T.Vector3().crossVectors(n, u);
    var geo = new T.ShapeGeometry(shape(P.map(function (p) { var d = p.clone().sub(P[0]); return [d.dot(u), d.dot(v)]; })));
    var c = o.color == null ? (o.back ? K.COL.back : K.COL.front) : o.color;
    var m = finish(S, g, geo, Object.assign({}, o, { color: c }));
    m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u, v, n)); m.position.copy(P[0]); return m;
  };
  K.poly = function (S, g, pts, o) {
    o = o || {}; var T = THREE, P = pts.map(V); if (o.close) P.push(P[0].clone());
    var geo = new T.BufferGeometry().setFromPoints(P), c = o.color == null ? K.COL.edge : o.color;
    var l = new T.Line(geo, o.dashed ? new T.LineDashedMaterial({ color: c, dashSize: 0.08 * S.K, gapSize: 0.06 * S.K }) : new T.LineBasicMaterial({ color: c }));
    if (o.dashed) l.computeLineDistances(); g.add(l); return l;
  };
  K.axes = function (S, g, L) {
    L = L || 3; [['red', [1, 0, 0]], ['green', [0, 1, 0]], ['blue', [0, 0, 1]]].forEach(function (a) {
      var d = a[1]; K.poly(S, g, [[0, 0, 0], d.map(function (t) { return t * L; })], { color: K.COL[a[0]] });
      K.poly(S, g, [[0, 0, 0], d.map(function (t) { return -t * L * 0.5; })], { color: K.COL[a[0]], dashed: true });
    });
  };
  K.follow = function (S, g, prof, path, o) {
    o = o || {}; var T = THREE, n = path.length, m = prof.length, pos = [], idx = [], rings = [];
    function dir(a, b) { var x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; }
    for (var i = 0; i < n; i++) {
      var d0 = i ? dir(path[i - 1], path[i]) : (o.close ? dir(path[n - 1], path[0]) : null), d1 = i < n - 1 ? dir(path[i], path[i + 1]) : (o.close ? dir(path[n - 1], path[0]) : null);
      d0 = d0 || d1; d1 = d1 || d0;
      var r0 = [d0[1], -d0[0]], r1 = [d1[1], -d1[0]], bx = r0[0] + r1[0], by = r0[1] + r1[1], l = Math.hypot(bx, by) || 1; bx /= l; by /= l;
      var k = 1 / Math.max(0.2, bx * r0[0] + by * r0[1]);
      rings.push(prof.map(function (q) { return K.P(path[i][0] + bx * k * q[0], path[i][1] + by * k * q[0], (path[i][2] || 0) + q[1]); }));
    }
    function quad(a, b, c, d) { var s = pos.length / 3; [a, b, c, d].forEach(function (p) { pos.push(p[0], p[1], p[2]); }); idx.push(s, s + 1, s + 2, s, s + 2, s + 3); }
    for (i = 0; i < (o.close ? n : n - 1); i++) for (var j = 0; j < m; j++) { var A = rings[i], B = rings[(i + 1) % n], jj = (j + 1) % m; quad(A[j], A[jj], B[jj], B[j]); }
    if (!o.close) { var tri = T.ShapeUtils.triangulateShape(prof.map(function (q) { return new T.Vector2(q[0], q[1]); }), []); [rings[0], rings[n - 1]].forEach(function (R) { var s = pos.length / 3; R.forEach(function (p) { pos.push(p[0], p[1], p[2]); }); tri.forEach(function (t) { idx.push(s + t[0], s + t[1], s + t[2]); }); }); }
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); return finish(S, g, geo, o);
  };
  K.lathe = function (S, g, prof, c, o) {
    o = o || {}; var geo = new THREE.LatheGeometry(prof.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), o.seg || 24);
    var m = finish(S, g, geo, Object.assign({ angle: 35 }, o)); m.position.fromArray(K.P(c[0], c[1], c[2] || 0)); return m;
  };
  K.bbox = function (S, g, a, b, color) {
    var geo = new THREE.BoxGeometry(Math.abs(b[0] - a[0]) || 1e-3, Math.abs(b[2] - a[2]) || 1e-3, Math.abs(b[1] - a[1]) || 1e-3);
    var l = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: color == null ? K.COL.select : color }));
    l.position.fromArray(K.P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)); g.add(l); return l;
  };
  K.man = function (S, g, p) {
    var G = new THREE.Group(), c = { color: 0x5b7db1, edges: false };
    K.box(S, G, [-0.16, -0.08, 0], [-0.02, 0.08, 0.85], { color: 0x3b4a63, edges: false }); K.box(S, G, [0.02, -0.08, 0], [0.16, 0.08, 0.85], { color: 0x3b4a63, edges: false });
    K.box(S, G, [-0.22, -0.1, 0.85], [0.22, 0.1, 1.45], c);
    var h = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), S.mat(0xe0b08c, 1)); h.position.y = 1.62; G.add(h);
    G.position.fromArray(K.P(p[0], p[1], p[2] || 0)); g.add(G); return G;
  };
  K.dim = function (S, g, p, q, text, off) {
    off = off || [0, 0, 0]; var a = p.map(function (t, i) { return t + off[i]; }), b = q.map(function (t, i) { return t + off[i]; }), G = new THREE.Group();
    K.poly(S, G, [p, a], { color: 0x868e96 }); K.poly(S, G, [q, b], { color: 0x868e96 }); K.poly(S, G, [a, b], { color: 0x495057 });
    G.add(S.label(text, K.P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), 0.17)); g.add(G); return G;
  };
  GeoWidget.register('sk3d', function () {});
})();
