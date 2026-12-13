/* Hoạt hình ch02 b5: sàn kết cấu: biên dạng kín, chiều dày, thể tích V = A·t, lỗ mở, tải bản thân g = γ·t */
GeoAnim.register('ch02_san_ket_cau', {
  bbox: [-0.5, 9.8, 16.5, -0.2],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var Lx = 4.5, Ly = 3.6, t = 0.12, p = 1.1, ox = 0.8, oy = 4.4;
    var hx0 = 0.6, hx1 = 1.8, hy0 = 0.6, hy1 = 3.0;
    var A = Lx * Ly, Ah = (hx1 - hx0) * (hy1 - hy0), A2 = A - Ah, gam = 25;
    function P(x, y) { return [ox + x * p, oy + y * p]; }
    var o3 = [9.0, 4.8], T = 0.5;
    function Q(x, y, z) { return [o3[0] + x * p + y * 0.4, o3[1] + y * 0.3 + z]; }
    function dm(a, bb, col) { return [S.arrow(a, bb, { color: col, width: 2 }), S.arrow(bb, a, { color: col, width: 2 })]; }
    var bound = S.polygon([P(0, 0), P(Lx, 0), P(Lx, Ly), P(0, Ly)], { color: K.teal, width: 3, fill: K.teal, fillOpacity: 0.28, dash: 9 });
    var dX = dm([ox, oy + Ly * p + 0.45], [ox + Lx * p, oy + Ly * p + 0.45], K.orange);
    var tX = S.tex([ox + Lx * p / 2, oy + Ly * p + 0.95], '4{,}5', { color: K.orange, size: 0.8 });
    var dY = dm([ox + Lx * p + 0.45, oy], [ox + Lx * p + 0.45, oy + Ly * p], K.orange);
    var tY = S.tex([ox + Lx * p + 0.75, oy + Ly * p / 2], '3{,}6', { color: K.orange, size: 0.8, anchor: 'left' });
    var pl = S.text([ox, oy - 0.45], 'Mặt bằng: biên dạng kín (Boundary)', { color: K.teal, anchor: 'left', size: 0.8 });
    var top = S.polygon([Q(0, 0, T), Q(Lx, 0, T), Q(Lx, Ly, T), Q(0, Ly, T)], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 3 });
    var front = S.polygon([Q(0, 0, 0), Q(Lx, 0, 0), Q(Lx, 0, T), Q(0, 0, T)], { color: K.teal, fill: K.teal, fillOpacity: 0.2, width: 3 });
    var side = S.polygon([Q(Lx, 0, 0), Q(Lx, Ly, 0), Q(Lx, Ly, T), Q(Lx, 0, T)], { color: K.teal, fill: K.teal, fillOpacity: 0.12, width: 3 });
    var hid = [S.segment(Q(0, 0, 0), Q(0, Ly, 0), { color: K.grey, width: 1.5, dash: 7 }),
      S.segment(Q(0, Ly, 0), Q(Lx, Ly, 0), { color: K.grey, width: 1.5, dash: 7 }),
      S.segment(Q(0, Ly, 0), Q(0, Ly, T), { color: K.grey, width: 1.5, dash: 7 })];
    var dT = dm([8.6, o3[1]], [8.6, o3[1] + T], K.orange);
    var tT = S.tex([8.4, o3[1] + T / 2], 'Hs = 120', { color: K.orange, size: 0.75, anchor: 'right' });
    var l3 = S.text([o3[0], o3[1] - 0.5], 'Khối sàn dày $t = 0{,}12$ m (vẽ phóng đại)', { color: K.teal, anchor: 'left', size: 0.8 });
    var hole = S.polygon([P(hx0, hy0), P(hx1, hy0), P(hx1, hy1), P(hx0, hy1)], { color: K.red, fill: '#0f1117', fillOpacity: 1, width: 3 });
    var hole3 = S.polygon([Q(hx0, hy0, T), Q(hx1, hy0, T), Q(hx1, hy1, T), Q(hx0, hy1, T)], { color: K.red, fill: K.red, fillOpacity: 0.25, width: 3, dash: 8 });
    var patch = S.polygon([P(3.0, 1.0), P(4.0, 1.0), P(4.0, 2.0), P(3.0, 2.0)], { color: K.yellow, fill: K.yellow, fillOpacity: 0.4, width: 3 });
    var pt = S.tex(P(3.5, 1.5), '1\\,\\mathrm{m^2}', { color: K.white, size: 0.7 });
    var fA = S.tex([0.8, 3.3], 'A = 4{,}5\\cdot 3{,}6 = ' + f(A, 1) + '\\ \\mathrm{m^2}', { color: K.teal, size: 0.85, anchor: 'left' });
    var fV = S.tex([0.8, 2.4], 'V = A\\,t = ' + f(A, 1) + '\\cdot 0{,}12 = ' + f(A * t, 3) + '\\ \\mathrm{m^3}', { color: K.white, size: 0.85, anchor: 'left' });
    var fH = S.tex([0.8, 1.5], 'A = ' + f(A, 1) + ' - 1{,}2\\cdot 2{,}4 = ' + f(A2, 2) + ';\\ V = ' + f(A2 * t, 3) + '\\ \\mathrm{m^3}', { color: K.red, size: 0.85, anchor: 'left' });
    var fg = S.tex([0.8, 0.6], 'g = \\gamma\\,t = ' + gam + '\\cdot 0{,}12 = 3{,}0\\ \\mathrm{kN/m^2}', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Sàn được vẽ từ một <b>biên dạng kín</b>: một vòng khép kín không nét thừa. Ví dụ ô sàn $4{,}5 \\times 3{,}6$ m.',
      [S.create(bound, { dur: 1.6 }), S.create(dX, { delay: 1 }), S.write(tX, { delay: 1.2 }), S.create(dY, { delay: 1.4 }), S.write(tY, { delay: 1.6 }), S.write(pl, { delay: 0.4 })]);
    S.step('Bấm Finish, vùng trong biên dạng trở thành sàn. Diện tích là tích hai cạnh.',
      [S.write(fA), S.indicate(bound)]);
    S.step('Sàn có <b>chiều dày</b> theo Type, ví dụ Hs = 120 mm. Nhìn xiên: một tấm phẳng mỏng, các nét khuất vẽ nét đứt.',
      [S.create(front, { dur: 1 }), S.create(side, { delay: 0.3, dur: 1 }), S.create(top, { delay: 0.6, dur: 1 }), S.create(hid, { delay: 1 }), S.create(dT, { delay: 1.4 }), S.write([tT, l3], { delay: 1.6 })]);
    S.step('Thể tích bê tông bằng diện tích nhân chiều dày: $V = A\\,t$.',
      [S.write(fV)]);
    S.step('Muốn chừa <b>lỗ thang</b> $1{,}2 \\times 2{,}4$ m, vẽ thêm một vòng kín nhỏ bên trong. Diện tích sàn giảm đúng bằng diện tích lỗ.',
      [S.create(hole, { dur: 1 }), S.create(hole3, { delay: 0.5 }), S.write(fH, { delay: 1.2 })]);
    S.step('Bê tông cốt thép nặng khoảng $25\\ \\mathrm{kN/m^3}$, nên mỗi mét vuông sàn dày 0,12 m tạo ra tải bản thân $g = \\gamma\\,t$.',
      [S.create(patch), S.write(pt, { delay: 0.5 }), S.write(fg, { delay: 0.9 })]);
    S.step('Tóm lại: biên dạng kín, $V = A\\,t$ (trừ lỗ), $g = \\gamma\\,t$. Đổi chiều dày hay biên dạng thì mọi số liệu đổi theo.',
      [S.indicate([fV, fH, fg], { dur: 1.2 })], { wait: 1.2 });
  }
});
