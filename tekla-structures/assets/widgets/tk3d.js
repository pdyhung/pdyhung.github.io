/* tk3d.js — Thư viện dựng hình kết cấu thép dùng chung cho các widget 3D của sách Tekla (không phải widget).
   Nạp TRƯỚC widget của chương: widgets: ['tk3d', 'ch02_cot_dam', …], libs: ['3d'].
   Tọa độ theo Tekla: x, y (mặt bằng), z (lên), đơn vị MÉT trong cảnh. TK.P(x,y,z) đổi sang Three.js (x, z, −y).
   Tiết diện nhập bằng mm (giống Tekla).
   TK.prof('H-300X150X6.5X9')  → {type:'H', h, b, tw, tf, A (mm²), kg (kg/m)}; hỗ trợ H, I, C (CC/C), Z (ZZ/Z), L, PL (PL10*200 / PLT6), RB/D (thanh tròn), TUBE/RHS (h*b*t)
   TK.member(S, g, [x,y,z], [x,y,z], 'H-300X150X6.5X9', {rot: độ, color, opacity, depth:'middle'|'front'|'behind', plane:'middle'|'left'|'right'})
        → thanh có tiết diện thật (I, C, Z, L, hộp, tròn, tấm) dọc theo đoạn thẳng; trả về Mesh.
   TK.taper(S, g, p0, p1, h0, h1, b, tw, tf, o) → dầm/cột tổ hợp vát (H thay đổi tuyến tính).
   TK.plate(S, g, [[x,y,z],…], t_mm, color) → tấm (contour plate) từ đa giác phẳng, dày t theo pháp tuyến.
   TK.box(S, g, a, b, color, opacity)  → khối hộp (móng, cổ cột BTCT).
   TK.bolt(S, g, [x,y,z], [dx,dy,dz], d_mm, L_mm, color) → bu lông (thân + đầu + đai ốc).
   TK.weld(S, g, [[x,y,z],…], color) → đường hàn (đa tuyến tô đậm).
   TK.grids(S, g, xs, ys, {z, namesX, namesY, ext, size}) → lưới trục; TK.level(S, g, z, tên, [x0,y0,x1,y1]).
   TK.f(x, d) định dạng số kiểu Việt Nam; TK.COL bảng màu; TK.selectIn(ui, o, group) đặt ô chọn vào nhóm.
   LƯU Ý: gọi S.setView(...) TRƯỚC khi tạo nhãn (S.label lấy cỡ theo S.K hiện hành). */
(function () {
  'use strict';
  var K = window.TK = {};
  K.f = function (x, d) { var s = (+(+x).toFixed(d == null ? 2 : d)).toString(); return s.replace('-', '−').replace('.', ','); };
  K.selectIn = function (ui, o, parent) { var s = ui.select(o); if (parent) parent.appendChild(s.parentNode); return s; };
  K.P = function (x, y, z) { return [x, z, -y]; };
  K.COL = { column: 0x5b7db1, beam: 0xd9822b, purlin: 0x2f9e44, plate: 0x8a63d2, bolt: 0x495057, weld: 0xe03131,
    concrete: 0xb8bec8, grid: 0x1f6feb, level: 0x8250df, pick: 0xf08c00, brace: 0x0c8599, stair: 0x868e96 };
  K.RHO = 7850; /* kg/m³ */

  /* ---- Đọc tên profile ---- */
  K.prof = function (s) {
    s = String(s || '').toUpperCase().replace(/\s/g, '').replace(/\*/g, 'X');
    var n = (s.match(/[0-9.]+/g) || []).map(Number), r = { name: s };
    if (/^PLT?/.test(s)) { r.type = 'PL'; r.t = n[0]; r.w = n[1] || 0; }
    else if (/^(ZZ|Z)/.test(s)) { r.type = 'Z'; if (/^ZZ/.test(s)) { r.h = n[0]; r.t = n[1]; r.c = n[2]; r.b = n[3]; r.c2 = n[4]; r.b2 = n[5] || n[3]; } else { r.h = n[0]; r.b = n[1]; r.b2 = n[2] || n[1]; r.c = n[3] || 20; r.t = n[4] || 2; } }
    else if (/^(CC|C)/.test(s)) { r.type = 'C'; if (/^CC/.test(s)) { r.h = n[0]; r.t = n[1]; r.c = n[2]; r.b = n[3]; } else { r.h = n[0]; r.b = n[1]; r.c = n[2] || 20; r.t = n[3] || 2; } }
    else if (/^L/.test(s)) { r.type = 'L'; r.h = n[0]; r.b = n.length > 2 ? n[1] : n[0]; r.t = n.length > 2 ? n[2] : n[1]; }
    else if (/^(RB|D|ROD|ROUND)/.test(s)) { r.type = 'RB'; r.d = n[0]; }
    else if (/^(TUBE|RHS|SHS|HOLLOW)/.test(s)) { r.type = 'BOX'; r.h = n[0]; r.b = n.length > 2 ? n[1] : n[0]; r.t = n.length > 2 ? n[2] : n[1]; }
    else { r.type = 'H'; r.h = n[0]; r.b = n[1]; r.tw = n[2]; r.tf = n[3]; }
    var A = 0;
    if (r.type === 'H') A = 2 * r.b * r.tf + (r.h - 2 * r.tf) * r.tw;
    else if (r.type === 'C') A = r.t * (r.h + 2 * r.b + 2 * r.c - 4 * r.t);
    else if (r.type === 'Z') A = r.t * (r.h + r.b + r.b2 + r.c + (r.c2 || r.c) - 4 * r.t);
    else if (r.type === 'L') A = r.t * (r.h + r.b - r.t);
    else if (r.type === 'PL') A = r.t * r.w;
    else if (r.type === 'RB') A = Math.PI * r.d * r.d / 4;
    else if (r.type === 'BOX') A = 2 * r.t * (r.h + r.b - 2 * r.t);
    r.A = A; r.kg = A * 1e-6 * K.RHO; return r;
  };

  /* ---- Đa giác tiết diện (mm), gốc tại trọng tâm hình bao; u = ngang (bề rộng), v = đứng (chiều cao) ---- */
  function outline(p) {
    var h = p.h / 2, b = p.b / 2, t = p.t;
    if (p.type === 'H') { var tw = p.tw / 2, tf = p.tf; return [[-b,-h],[b,-h],[b,-h+tf],[tw,-h+tf],[tw,h-tf],[b,h-tf],[b,h],[-b,h],[-b,h-tf],[-tw,h-tf],[-tw,-h+tf],[-b,-h+tf]]; }
    if (p.type === 'C') { var c = p.c; return [[b,-h],[-b,-h],[-b,h],[b,h],[b,h-c],[b-t,h-c],[b-t,h-t],[-b+t,h-t],[-b+t,-h+t],[b-t,-h+t],[b-t,-h+c],[b,-h+c]]; }
    if (p.type === 'Z') { var c1 = p.c, b2 = p.b2 || p.b; return [[-t/2,-h],[ -t/2 + b2, -h],[ -t/2 + b2, -h + c1],[ -t/2 + b2 - t, -h + c1],[ -t/2 + b2 - t, -h + t],[t/2,-h+t],[t/2,h],[t/2 - p.b,h],[t/2 - p.b,h - c1],[t/2 - p.b + t,h - c1],[t/2 - p.b + t,h - t],[-t/2,h - t]]; }
    if (p.type === 'L') return [[0,0],[p.b,0],[p.b,t],[t,t],[t,p.h],[0,p.h]].map(function (q) { return [q[0] - p.b / 4, q[1] - p.h / 4]; });
    if (p.type === 'BOX') return null;
    if (p.type === 'PL') return [[-p.w/2,-p.t/2],[p.w/2,-p.t/2],[p.w/2,p.t/2],[-p.w/2,p.t/2]];
    return null;
  }

  function lineFrame(T, a, b, rot) {
    var A = new T.Vector3().fromArray(K.P.apply(null, a)), B = new T.Vector3().fromArray(K.P.apply(null, b));
    var dir = B.clone().sub(A); var L = dir.length(); dir.normalize();
    var up = Math.abs(dir.y) > 0.99 ? new T.Vector3(0, 0, -1) : new T.Vector3(0, 1, 0); /* cột đứng: "lên" của tiết diện theo trục y Tekla */
    var side = new T.Vector3().crossVectors(up, dir).normalize(); var v = new T.Vector3().crossVectors(dir, side).normalize();
    if (rot) { var q = new T.Quaternion().setFromAxisAngle(dir, rot * Math.PI / 180); side.applyQuaternion(q); v.applyQuaternion(q); }
    return { A: A, B: B, L: L, dir: dir, u: side, v: v };
  }

  function extrude(T, pts, L) {
    var sh = new T.Shape(); pts.forEach(function (q, i) { if (i) sh.lineTo(q[0], q[1]); else sh.moveTo(q[0], q[1]); }); sh.closePath();
    return new T.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false });
  }

  function place(T, mesh, F, du, dv) {
    var m = new T.Matrix4().makeBasis(F.u, F.v, F.dir); mesh.quaternion.setFromRotationMatrix(m);
    mesh.position.copy(F.A).add(F.u.clone().multiplyScalar(du || 0)).add(F.v.clone().multiplyScalar(dv || 0));
  }

  function edges(T, geo, mesh) { mesh.add(new T.LineSegments(new T.EdgesGeometry(geo, 30), new T.LineBasicMaterial({ color: 0x1d2b44, transparent: true, opacity: 0.45 }))); }

  K.member = function (S, g, a, b, name, o) {
    var T = THREE; o = o || {}; var p = typeof name === 'string' ? K.prof(name) : name, F = lineFrame(T, a, b, o.rot || 0);
    var color = o.color == null ? K.COL.beam : o.color, mat = S.mat(color, o.opacity == null ? 1 : o.opacity), geo;
    if (p.type === 'RB') { geo = new T.CylinderGeometry(p.d / 2000, p.d / 2000, F.L, 12); geo.rotateX(Math.PI / 2); geo.translate(0, 0, F.L / 2); }
    else if (p.type === 'BOX') {
      var sh = new T.Shape(), H = p.h / 2000, B = p.b / 2000, t = p.t / 1000;
      sh.moveTo(-B, -H); sh.lineTo(B, -H); sh.lineTo(B, H); sh.lineTo(-B, H); sh.closePath();
      var hole = new T.Path(); hole.moveTo(-B + t, -H + t); hole.lineTo(-B + t, H - t); hole.lineTo(B - t, H - t); hole.lineTo(B - t, -H + t); hole.closePath(); sh.holes.push(hole);
      geo = new T.ExtrudeGeometry(sh, { depth: F.L, bevelEnabled: false });
    } else geo = extrude(T, outline(p).map(function (q) { return [q[0] / 1000, q[1] / 1000]; }), F.L);
    var mesh = new T.Mesh(geo, mat);
    var hh = (p.h || p.t || p.d || 0) / 2000, bb = (p.b || p.w || p.d || 0) / 2000;
    var dv = o.depth === 'top' ? -hh : o.depth === 'bottom' ? hh : 0, du = o.plane === 'left' ? bb : o.plane === 'right' ? -bb : 0;
    place(T, mesh, F, du, dv); if (o.edges !== false) edges(T, geo, mesh); g.add(mesh); mesh.userData.prof = p; mesh.userData.L = F.L; return mesh;
  };

  /* Thanh tổ hợp vát: h0 → h1 (mm), b, tw, tf (mm). Trả về {mesh, kg} */
  K.taper = function (S, g, a, b, h0, h1, bf, tw, tf, o) {
    var T = THREE; o = o || {}; var F = lineFrame(T, a, b, o.rot || 0), grp = new T.Group(), mat = S.mat(o.color == null ? K.COL.beam : o.color, o.opacity == null ? 1 : o.opacity);
    var L = F.L, B = bf / 2000, w = tw / 2000, f = tf / 1000, H0 = h0 / 2000, H1 = h1 / 2000;
    function quadGeo(pts) { /* lăng trụ từ 8 đỉnh (u,v,z) */
      var geo = new T.BufferGeometry(), idx = [0,1,2,0,2,3, 4,6,5,4,7,6, 0,4,5,0,5,1, 1,5,6,1,6,2, 2,6,7,2,7,3, 3,7,4,3,4,0];
      geo.setAttribute('position', new T.Float32BufferAttribute([].concat.apply([], pts), 3)); geo.setIndex(idx); geo.computeVertexNormals(); return geo;
    }
    var parts = [
      [[-B,-H0,0],[B,-H0,0],[B,-H0+f,0],[-B,-H0+f,0],[-B,-H1,L],[B,-H1,L],[B,-H1+f,L],[-B,-H1+f,L]],
      [[-B,H0-f,0],[B,H0-f,0],[B,H0,0],[-B,H0,0],[-B,H1-f,L],[B,H1-f,L],[B,H1,L],[-B,H1,L]],
      [[-w,-H0+f,0],[w,-H0+f,0],[w,H0-f,0],[-w,H0-f,0],[-w,-H1+f,L],[w,-H1+f,L],[w,H1-f,L],[-w,H1-f,L]]
    ];
    parts.forEach(function (pp) { var geo = quadGeo(pp), m = new T.Mesh(geo, mat); if (o.edges !== false) edges(T, geo, m); grp.add(m); });
    var dv = o.depth === 'top' ? -Math.max(H0, H1) : 0; place(T, grp, F, 0, dv); g.add(grp);
    var Aavg = 2 * bf * tf + ((h0 + h1) / 2 - 2 * tf) * tw; grp.userData.kg = Aavg * 1e-6 * K.RHO * L; return grp;
  };

  K.plate = function (S, g, pts, t, color, opacity) {
    var T = THREE, P = pts.map(function (q) { return new T.Vector3().fromArray(K.P.apply(null, q)); });
    var n = new T.Vector3().crossVectors(P[1].clone().sub(P[0]), P[2].clone().sub(P[0])).normalize();
    var u = P[1].clone().sub(P[0]).normalize(), v = new T.Vector3().crossVectors(n, u);
    var sh = new T.Shape(); P.forEach(function (p, i) { var d = p.clone().sub(P[0]); var x = d.dot(u), y = d.dot(v); if (i) sh.lineTo(x, y); else sh.moveTo(x, y); }); sh.closePath();
    var geo = new T.ExtrudeGeometry(sh, { depth: t / 1000, bevelEnabled: false }); geo.translate(0, 0, -t / 2000);
    var mesh = new T.Mesh(geo, S.mat(color == null ? K.COL.plate : color, opacity == null ? 1 : opacity));
    mesh.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u, v, n)); mesh.position.copy(P[0]); edges(T, geo, mesh); g.add(mesh); return mesh;
  };

  K.box = function (S, g, a, b, color, opacity) {
    var T = THREE, dx = Math.abs(b[0] - a[0]), dy = Math.abs(b[1] - a[1]), dz = Math.abs(b[2] - a[2]);
    var geo = new T.BoxGeometry(dx || 1e-4, dz || 1e-4, dy || 1e-4), m = new T.Mesh(geo, S.mat(color == null ? K.COL.concrete : color, opacity == null ? 1 : opacity));
    m.position.fromArray(K.P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)); edges(T, geo, m); g.add(m); return m;
  };

  K.bolt = function (S, g, p, dir, d, L, color) {
    var T = THREE, grp = new T.Group(), r = d / 2000, len = (L || 3 * d) / 1000, mat = S.mat(color == null ? K.COL.bolt : color, 1);
    var D = new T.Vector3().fromArray(K.P(dir[0], dir[1], dir[2])).normalize();
    var shaft = new T.Mesh(new T.CylinderGeometry(r, r, len, 10), mat);
    var head = new T.Mesh(new T.CylinderGeometry(r * 1.8, r * 1.8, r * 1.3, 6), mat), nut = head.clone();
    head.position.y = -len / 2; nut.position.y = len / 2 - r * 0.8; grp.add(shaft, head, nut);
    grp.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), D); grp.position.fromArray(K.P.apply(null, p)); g.add(grp); return grp;
  };

  K.weld = function (S, g, pts, color) {
    var T = THREE, mat = S.mat(color == null ? K.COL.weld : color, 1), grp = new T.Group();
    for (var i = 0; i < pts.length - 1; i++) {
      var p = new T.Vector3().fromArray(K.P.apply(null, pts[i])), q = new T.Vector3().fromArray(K.P.apply(null, pts[i + 1])), L = p.distanceTo(q); if (L < 1e-6) continue;
      var c = new T.Mesh(new T.CylinderGeometry(0.004, 0.004, L, 6), mat); c.position.copy(p).add(q).multiplyScalar(0.5);
      c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.clone().sub(p).normalize()); grp.add(c);
    }
    g.add(grp); return grp;
  };

  K.grids = function (S, g, xs, ys, o) {
    o = o || {}; var z = o.z || 0, e = o.ext == null ? 1 : o.ext;
    var x0 = xs[0], x1 = xs[xs.length - 1], y0 = ys[0], y1 = ys[ys.length - 1];
    xs.forEach(function (x, i) {
      g.add(S.line(K.P(x, y0 - e, z), K.P(x, y1 + e, z), { color: K.COL.grid, dashed: true, depthTest: true }));
      g.add(S.label((o.namesX || [])[i] || String.fromCharCode(65 + i), K.P(x, y0 - e - 0.3, z), o.size || 0.3));
    });
    ys.forEach(function (y, j) {
      g.add(S.line(K.P(x0 - e, y, z), K.P(x1 + e, y, z), { color: K.COL.grid, dashed: true, depthTest: true }));
      g.add(S.label((o.namesY || [])[j] || String(j + 1), K.P(x0 - e - 0.3, y, z), o.size || 0.3));
    });
  };

  K.level = function (S, g, z, name, bb) {
    var c = [[bb[0], bb[1]], [bb[2], bb[1]], [bb[2], bb[3]], [bb[0], bb[3]], [bb[0], bb[1]]];
    for (var i = 0; i < 4; i++) g.add(S.line(K.P(c[i][0], c[i][1], z), K.P(c[i + 1][0], c[i + 1][1], z), { color: K.COL.level, dashed: true, depthTest: true }));
    if (name) g.add(S.label(name, K.P(bb[2] + 0.4, bb[1], z), 0.2));
  };

  GeoWidget.register('tk3d', function () {});
})();
