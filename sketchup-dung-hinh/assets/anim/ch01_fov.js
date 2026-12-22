/* ch01_fov.js — Nhìn từ trên xuống: nón nhìn theo FOV, khoảng cách, và chiếu song song. */
GeoAnim.register('ch01_fov', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var fov = S.value(35), d = S.value(7), DX = 3;
    function half() { return d.s.v * Math.tan(fov.s.v * Math.PI / 360); }
    function eye() { return [DX - d.s.v, 0]; }
    var cam = S.point(eye, { color: K.yellow, r: 7 });
    var ct = S.text(function () { return [eye()[0], -0.55]; }, 'máy', { color: K.yellow, size: 0.75 });
    var up = S.segment(eye, function () { return [DX, half()]; }, { color: K.yellow, width: 2 });
    var dn = S.segment(eye, function () { return [DX, -half()]; }, { color: K.yellow, width: 2 });
    var frame = S.segment(function () { return [DX, half()]; }, function () { return [DX, -half()]; }, { color: K.green, width: 4 });
    var house = S.polygon([[DX - 0.7, -1], [DX + 0.7, -1], [DX + 0.7, 1], [DX - 0.7, 1]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 });
    var info = S.tex([-7.5, 4.2], function () { return '\\text{FOV} = ' + S.fmt(fov.s.v, 0) + '^\\circ,\\quad d = ' + S.fmt(d.s.v, 1); }, { anchor: 'left', size: 1 });
    var wt = S.tex([-7.5, -4.2], function () { return 'W = 2d\\tan\\dfrac{\\text{FOV}}{2} = ' + S.fmt(2 * half(), 2); }, { anchor: 'left', color: K.green, size: 1 });
    var par = [-1.5, -0.75, 0, 0.75, 1.5].map(function (y) { return S.arrow([-5, y], [1.8, y], { color: K.teal, width: 2 }); });
    var pt = S.text([0, 2.6], 'Song song: mọi tia cùng phương, không có điểm tụ', { color: K.teal, size: 0.85 });
    S.step('Nhìn từ bên hông. Máy ảnh thấy một nón nhìn; góc mở của nón là FOV (Field of View).', [S.create(house), S.create(cam, { delay: 0.3 }), S.write(ct, { delay: 0.5 }), S.create([up, dn], { delay: 0.6 }), S.create(frame, { delay: 1.2 }), S.write(info, { delay: 1.2 })]);
    S.step('Khung nhìn thấy được tại chỗ công trình là $W = 2d\\tan(\\text{FOV}/2)$. Khóa khuyên để FOV 35°–40° (mặc định 35°).', [S.write(wt)]);
    S.step('Tăng FOV lên 70°: thấy rộng hơn hẳn, nhưng đến gần sẽ méo hình.', [S.set(fov, { v: 70 }, { dur: 2 })]);
    S.step('Muốn công trình giữ độ lớn như cũ với FOV 70° thì phải tiến lại gần: cạnh gần phóng to, cạnh xa co nhỏ nhiều hơn.', [S.set(d, { v: 7 * Math.tan(35 * Math.PI / 360) / Math.tan(70 * Math.PI / 360) }, { dur: 2 })]);
    S.step('Ngược lại FOV nhỏ: lùi xa, hình "phẳng", gần giống chiếu song song.', [S.set(fov, { v: 14 }, { dur: 2 }), S.set(d, { v: 7 }, { dur: 2 })]);
    S.step('Parallel Projection (Camera ▸ Parallel Projection): tia chiếu song song. Dùng cho mặt bằng, mặt đứng đúng tỉ lệ.', [S.fadeOut([cam, ct, up, dn, frame, info, wt], { dur: 0.5 }), S.lag(par.map(function (p) { return S.create(p); }), 0.15, 0.5), S.write(pt, { delay: 1.2 })]);
  }
});
