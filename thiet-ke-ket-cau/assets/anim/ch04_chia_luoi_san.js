/* Chia lưới sàn (cookie cut, lưới 1 m) làm phản lực chân tường phân bố đều; sàn tuyệt đối cứng có 3 bậc tự do */
GeoAnim.register('ch04_chia_luoi_san', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var u = 1.2, xa = -7.0, ya = -2.7, Lx = 5.5, Ly = 4, i;
    function P(x, y) { return [xa + x * u, ya + y * u]; }
    var nx = Math.ceil(Ly / 1), ny = Math.ceil(Lx / 1);
    var nCell = nx * ny, nJ = (nx + 1) * (ny + 1);
    var nCell2 = 8 * 11, nJ2 = 9 * 12;
    var slab = S.polygon([P(0, 0), P(Lx, 0), P(Lx, Ly), P(0, Ly)], { color: K.white, fill: K.white, fillOpacity: 0.07, width: 2.5 });
    var beams = [S.segment(P(0, 0), P(Lx, 0), { color: K.blue, width: 5 }), S.segment(P(Lx, 0), P(Lx, Ly), { color: K.blue, width: 5 }),
      S.segment(P(Lx, Ly), P(0, Ly), { color: K.blue, width: 5 }), S.segment(P(0, Ly), P(0, 0), { color: K.blue, width: 5 })];
    var t1 = S.text([-3.7, 3.4], 'Một ô sàn 4 × 5,5 m', { color: K.text, size: 0.85 });
    var wallL = S.segment(P(Lx / 2, 0), P(Lx / 2, Ly), { color: K.orange, width: 4 });
    var wallT = S.text(P(Lx / 2 + 0.55, Ly + 0.28), 'tường', { color: K.orange, size: 0.6 });
    var big = [S.point(P(0, 0), { color: K.red, r: 13 }), S.point(P(Lx, 0), { color: K.red, r: 13 })];
    var small = [], dx = Lx / ny;
    for (i = 0; i <= ny; i++) small.push(S.point(P(i * dx, 0), { color: K.green, r: 6 }));
    var r1 = S.text([-3.7, -4.4], 'Không chia lưới: phản lực dồn vào 2 nút', { color: K.red, size: 0.7 });
    var r2 = S.text([-3.7, -4.4], 'Chia lưới: phản lực trải đều trên ' + (ny + 1) + ' nút', { color: K.green, size: 0.7 });
    var mesh = [];
    for (i = 1; i < ny; i++) mesh.push(S.segment(P(i * dx, 0), P(i * dx, Ly), { color: K.teal, width: 1.5 }));
    for (i = 1; i < nx; i++) mesh.push(S.segment(P(0, i * Ly / nx), P(Lx, i * Ly / nx), { color: K.teal, width: 1.5 }));
    var mesh2 = [];
    for (i = 1; i < 11; i++) if (i % 2) mesh2.push(S.segment(P(i * Lx / 11, 0), P(i * Lx / 11, Ly), { color: K.purple, width: 1, dash: 4 }));
    for (i = 1; i < 8; i++) if (i % 2) mesh2.push(S.segment(P(0, i * Ly / 8), P(Lx, i * Ly / 8), { color: K.purple, width: 1, dash: 4 }));
    var e1 = S.text([3.6, 3.2], 'Cạnh ô tối đa $1$ m', { color: K.teal, size: 0.8 });
    var e2 = S.tex([3.6, 2.2], nx + '\\times' + ny + ' = ' + nCell + '\\ \\text{ô},\\ ' + nJ + '\\ \\text{nút}', { color: K.teal, size: 0.85 });
    var e3 = S.tex([3.6, 0.8], '0{,}5\\ \\mathrm{m}:\\ 8\\times11 = ' + nCell2 + '\\ \\text{ô},\\ ' + nJ2 + '\\ \\text{nút}', { color: K.purple, size: 0.85 });
    var e4 = S.text([3.6, -0.3], 'mịn hơn: chạy lâu hơn', { color: K.purple, size: 0.65 });
    var v = S.value(0), cx = Lx / 2, cy = Ly / 2, th = 9 * Math.PI / 180;
    function T(x, y) {
      var a = th * v.s.v, X = x - cx, Y = y - cy;
      return P(cx + X * Math.cos(a) - Y * Math.sin(a) + 0.35 * v.s.v, cy + X * Math.sin(a) + Y * Math.cos(a) + 0.18 * v.s.v);
    }
    var ghost = S.polygon([P(0, 0), P(Lx, 0), P(Lx, Ly), P(0, Ly)], { color: K.muted, width: 1.5, dash: 6 });
    var rig = S.polygon(function () { return [T(0, 0), T(Lx, 0), T(Lx, Ly), T(0, Ly)]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 3 });
    var rg = [];
    for (i = 1; i < ny; i++) (function (i) { rg.push(S.polyline(function () { return [T(i * dx, 0), T(i * dx, Ly)]; }, { color: K.yellow, width: 1.2 })); })(i);
    for (i = 1; i < nx; i++) (function (i) { rg.push(S.polyline(function () { return [T(0, i * Ly / nx), T(Lx, i * Ly / nx)]; }, { color: K.yellow, width: 1.2 })); })(i);
    var c0 = S.point(function () { return T(cx, cy); }, { color: K.red, r: 6 });
    var d1 = S.tex([3.6, 3.4], 'u_x,\\ u_y,\\ r_z', { color: K.yellow, size: 1.1 });
    var d2 = S.text([3.6, 2.4], 'cả tầng chỉ có 3 bậc tự do', { color: K.text, size: 0.68 });
    var d3 = S.text([3.6, 1.5], 'lực ngang chia theo độ cứng cột, vách', { color: K.text, size: 0.62 });

    S.step('Một <b>ô sàn 4 × 5,5 m</b> tựa lên bốn dầm. Tải trên sàn sẽ truyền xuống dầm rồi xuống tường, cột bên dưới.',
      [S.create(slab), S.lag(beams.map(function (b) { return S.create(b); }), 0.2, 0.4), S.write(t1, { delay: 0.8 })]);
    S.step('Nếu <b>không chia lưới</b>, sàn chỉ nối vào dầm ở vài nút: phản lực chân tường dồn vào hai nút lớn, không giống thực tế.',
      [S.fadeOut(t1), S.create(big, { delay: 0.3 }), S.write(r1, { delay: 0.6 })]);
    S.step('<b>Cookie cut</b>: sàn được cắt đúng theo vị trí dầm, tường (cam) rồi chia ô tối đa 1 m. Phản lực trải ra ' + (ny + 1) + ' nút nhỏ.',
      [S.create(wallL), S.write(wallT, { delay: 0.3 }), S.lag(mesh.map(function (m) { return S.create(m); }), 0.12, 0.6),
        S.fadeOut([big[0], big[1], r1], { delay: 1.8 }), S.lag(small.map(function (p) { return S.create(p); }), 0.1, 2.2), S.write(r2, { delay: 2.4 }),
        S.write(e1, { delay: 1.5 }), S.write(e2, { delay: 2 })], { wait: 0.8 });
    S.step('Lưới càng mịn thì càng chính xác nhưng chạy càng lâu: lưới 0,5 m cho ' + nCell2 + ' ô, ' + nJ2 + ' nút, gấp hơn ' + Math.floor(nCell2 / nCell) + ' lần số ô.',
      [S.lag(mesh2.map(function (m) { return S.create(m); }), 0.08), S.write(e3, { delay: 0.6 }), S.write(e4, { delay: 1 })]);
    S.step('Còn <b>sàn tuyệt đối cứng</b>: mọi nút của sàn chuyển động như một vật rắn — tịnh tiến theo X, Y và xoay quanh trục đứng.',
      [S.fadeOut([slab, wallL, wallT, r2, e1, e2, e3, e4].concat(beams, mesh, mesh2, small), { dur: 0.6 }), S.create(ghost, { delay: 0.7 }),
        S.create(rig, { delay: 0.8 }), S.create(rg, { delay: 1 }), S.create(c0, { delay: 1.2 }), S.set(v, { v: 1 }, { dur: 2.2, delay: 1.6 }),
        S.write(d1, { delay: 1.6 }), S.write(d2, { delay: 2 }), S.write(d3, { delay: 2.4 })], { wait: 0.8 });
    S.step('Tóm lại: <b>chia lưới</b> để tải truyền xuống móng mượt (lưới ≤ 1 m), <b>diaphragm cứng</b> để cả tầng chỉ có 3 bậc tự do và lực ngang phân theo độ cứng.',
      [S.indicate(rig, { dur: 1.2 }), S.indicate(d1, { dur: 1.2, delay: 0.3 })], { wait: 1.5 });
  }
});
