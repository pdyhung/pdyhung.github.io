/* Hoạt hình ch05_dam_mong_dai_coc: dầm móng băng chữ T ngược và đài cọc: diện tích, kích thước bao, thể tích */
GeoAnim.register('ch05_dam_mong_dai_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var OX = -3.8, OY = -3.8;
    var P = function (x, y, z) { return [x + 0.5 * y + OX, z + 0.3 * y + OY]; };
    function A() { var o = []; for (var i = 0; i < arguments.length; i++) o = o.concat(arguments[i]); return o; }
    /* khối lăng trụ cụt: g() -> {b:[x0,y0,x1,y1] đáy, t:[...] đỉnh, z0, z1}; mặt khuất nét đứt */
    function solid(g, col, fo) {
      fo = fo || 0.16;
      var F = function (f) { return function () { return f(g()); }; };
      var o = { color: col, fill: col, fillOpacity: fo, width: 2.5 };
      var front = S.polygon(F(function (s) { return [P(s.b[0], s.b[1], s.z0), P(s.b[2], s.b[1], s.z0), P(s.t[2], s.t[1], s.z1), P(s.t[0], s.t[1], s.z1)]; }), o);
      var right = S.polygon(F(function (s) { return [P(s.b[2], s.b[1], s.z0), P(s.b[2], s.b[3], s.z0), P(s.t[2], s.t[3], s.z1), P(s.t[2], s.t[1], s.z1)]; }), o);
      var top = S.polygon(F(function (s) { return [P(s.t[0], s.t[1], s.z1), P(s.t[2], s.t[1], s.z1), P(s.t[2], s.t[3], s.z1), P(s.t[0], s.t[3], s.z1)]; }),
        { color: col, fill: col, fillOpacity: fo + 0.12, width: 2.5 });
      var h = { color: col, width: 1.5, dash: 6 };
      var h1 = S.segment(function () { var s = g(); return P(s.b[0], s.b[3], s.z0); }, function () { var s = g(); return P(s.b[2], s.b[3], s.z0); }, h);
      var h2 = S.segment(function () { var s = g(); return P(s.b[0], s.b[1], s.z0); }, function () { var s = g(); return P(s.b[0], s.b[3], s.z0); }, h);
      var h3 = S.segment(function () { var s = g(); return P(s.b[0], s.b[3], s.z0); }, function () { var s = g(); return P(s.t[0], s.t[3], s.z1); }, h);
      return { all: [front, right, top, h1, h2, h3], solidParts: [front, right, top], hid: [h1, h2, h3] };
    }
    function box(x0, y0, z0, dx, dy, dz, col, fo) {
      var s = { b: [x0, y0, x0 + dx, y0 + dy], t: [x0, y0, x0 + dx, y0 + dy], z0: z0, z1: z0 + dz };
      return solid(function () { return s; }, col, fo);
    }
    function dim(a, b, tx, col, off, sz) {
      var l = S.segment(a, b, { color: col, width: 2 });
      var t = S.tex([(a[0] + b[0]) / 2 + off[0], (a[1] + b[1]) / 2 + off[1]], tx, { color: col, size: sz || 0.8 });
      return [l, t];
    }
    function lerp(a, b, f) { return a + (b - a) * f; }

    var kx = 0.0035, Lm = 4.5;
    var bB = 1000 * kx, h1 = 300 * kx, bW = 300 * kx, h2 = 500 * kx;
    var base = box(-bB / 2, 0, 0, bB, Lm, h1, K.blue, 0.2);
    var web = box(-bW / 2, 0, h1, bW, Lm, h2, K.green, 0.22);
    var baseF = base.solidParts[0], webF = web.solidParts[0];
    var baseR = base.all.slice(1), webR = web.solidParts.slice(1);
    var tx = function (p, s, col, sz, dx, dy) { return S.tex([p[0] + (dx || 0), p[1] + (dy || 0)], s, { color: col, size: sz || 0.85 }); };
    var lB = tx(P(0, 0, 0), 'B = 1000', K.blue, 0.85, 0, -0.5);
    var lh1 = tx(P(-bB / 2, 0, h1 / 2), 'h_1 = 300', K.blue, 0.85, -1.0, 0);
    var lh2 = tx(P(-bW / 2, 0, h1 + h2 / 2), 'h_2 = 500', K.green, 0.85, -1.5, 0);
    var lb = tx(P(0, 0, h1 + h2 / 2), 'b = 300', K.white, 0.7, 0, 0);
    var Asec = 1.0 * 0.3 + 0.3 * 0.5, Lstrip = 3.6 + 4.2 + 3.6, Vs = Asec * Lstrip;
    var fA = S.tex([-1.5, 3.0], 'A = B\\,h_1 + b\\,h_2 = 1\\cdot 0{,}3 + 0{,}3\\cdot 0{,}5 = ' + S.fmt(Asec, 2) + '\\ \\text{m}^2', { color: K.yellow, size: 0.85, anchor: 'left' });
    var lL = tx(P(bB / 2, Lm / 2, 0), 'L = 11{,}4\\ \\text{m}', K.orange, 0.85, 0.9, -0.1);
    var fV = S.tex([-1.5, 1.7], 'V = A\\cdot L = ' + S.fmt(Asec, 2) + '\\cdot 11{,}4 = ' + S.fmt(Vs, 2) + '\\ \\text{m}^3', { color: K.yellow, size: 0.95, anchor: 'left' });
    var tNote = S.text([2.4, 4.1], 'Dầm móng băng chữ T ngược', { color: K.blue, size: 0.95 });
    /* đài cọc: mặt bằng */
    var u = 1 / 300, d = 300 * u, s = 900 * u, c = 200 * u, cx = -3.4, h = s / 2, half = h + d / 2 + c;
    var sq = function (x, y, w, hh) { return [[x - w, y - hh], [x + w, y - hh], [x + w, y + hh], [x - w, y + hh]]; };
    var piles = [[-h, h], [h, h], [-h, -h], [h, -h]].map(function (q) { return S.polygon(sq(cx + q[0], q[1], d / 2, d / 2), { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 }); });
    var cap = S.polygon(sq(cx, 0, half, half), { color: K.orange, fill: K.orange, fillOpacity: 0.1, width: 3 });
    var cl = S.text([cx, 0], 'đài', { color: K.orange, size: 0.85 });
    var ld = S.tex([cx - 3.6, h], 'd = 300', { color: K.blue, size: 0.85 });
    var dS = [S.segment([cx - h, 3.45], [cx + h, 3.45], { color: K.yellow, width: 2.5 }), S.segment([cx - h, 3.3], [cx - h, 3.6], { color: K.yellow, width: 2 }), S.segment([cx + h, 3.3], [cx + h, 3.6], { color: K.yellow, width: 2 }),
      S.tex([cx, 4.0], 's = 3d = 900', { color: K.yellow, size: 0.85 })];
    var dC = [S.segment([cx + h + d / 2, 0], [cx + half, 0], { color: K.orange, width: 3 }), S.tex([cx + half - c / 2, 0.5], 'c', { color: K.orange, size: 0.85 })];
    var dBx = [S.segment([cx - half, -3.3], [cx + half, -3.3], { color: K.white, width: 2.5 }), S.segment([cx - half, -3.15], [cx - half, -3.45], { color: K.white, width: 2 }), S.segment([cx + half, -3.15], [cx + half, -3.45], { color: K.white, width: 2 }),
      S.tex([cx, -3.95], 'B_x = 900 + 300 + 2\\cdot 200 = 1600', { color: K.white, size: 0.85 })];
    var Vc4 = 1.6 * 1.6 * 0.8, Vp4 = 4 * 0.3 * 0.3 * 12, Vc2 = 1.6 * 0.7 * 0.8;
    var q1 = S.tex([0.6, 2.4], 'B_x = B_y = s + d + 2c = 1600\\ \\text{mm}', { color: K.white, size: 0.9, anchor: 'left' });
    var q2 = S.tex([0.6, 1.2], 'V_{\\text{đài}} = 1{,}6\\cdot 1{,}6\\cdot 0{,}8 = ' + S.fmt(Vc4, 3) + '\\ \\text{m}^3', { color: K.orange, size: 0.9, anchor: 'left' });
    var q3 = S.tex([0.6, 0.0], 'V_{\\text{cọc}} = 4\\cdot 0{,}3^2\\cdot 12 = ' + S.fmt(Vp4, 2) + '\\ \\text{m}^3', { color: K.blue, size: 0.9, anchor: 'left' });
    var p2a = S.tex([0.6, 2.4], 'B_x = 1600,\\quad B_y = d + 2c = 700\\ \\text{mm}', { color: K.white, size: 0.9, anchor: 'left' });
    var p2b = S.tex([0.6, 1.2], 'V_{\\text{đài}} = 1{,}6\\cdot 0{,}7\\cdot 0{,}8 = ' + S.fmt(Vc2, 3) + '\\ \\text{m}^3', { color: K.orange, size: 0.9, anchor: 'left' });
    var capPts2 = sq(cx, 0, half, d / 2 + c);
    var sm = [S.tex([0, 2.6], 'A = B\\,h_1 + b\\,h_2,\\qquad V = A\\cdot L', { color: K.blue, size: 1.1 }),
      S.tex([0, 1.0], 'B_x = (x_{\\max} - x_{\\min}) + d + 2c', { color: K.orange, size: 1.1 }),
      S.tex([0, -0.6], 'V_{\\text{đài}} = B_x\\,B_y\\,H', { color: K.yellow, size: 1.1 })];

    S.step('Dầm móng băng có tiết diện <b>chữ T ngược</b>: bản đế $B\\times h_1$ ở dưới, sườn $b\\times h_2$ đặt giữa. Diện tích $A = Bh_1 + bh_2$.',
      [S.create([baseF, webF], { dur: 1.2 }), S.fadeIn([lB, lh1, lh2, lb, tNote], { delay: 1 }), S.write(fA, { delay: 1.8 })], { wait: 1.2 });
    S.step('Kéo tiết diện dọc chiều dài $L$ (tham số Instance) thì được khối băng. Thể tích $V = A\\cdot L$, với ba nhịp $3{,}6 + 4{,}2 + 3{,}6 = 11{,}4$ m.',
      [S.fadeIn(A(baseR, webR), { dur: 1 }), S.fadeIn(lL, { delay: 0.8 }), S.write(fV, { delay: 1.4 })], { wait: 1.5 });
    S.step('Trên nền đất yếu, móng đặt trên cọc. Cọc nối vào một khối bê tông gọi là <b>đài cọc</b>. Xét mặt bằng đài 4 cọc vuông $d = 300$ mm.',
      [S.fadeOut(A(baseF, webF, baseR, webR, [lB, lh1, lh2, lb, tNote, lL, fA, fV]), { dur: 0.7 }), S.lag(S.create(piles, { dur: 0.8 }), 0.2, 0.8), S.fadeIn(ld, { delay: 1.6 })], { wait: 1.2 });
    S.step('Khoảng cách tim cọc lấy $s = k\\cdot d$ với $k \\ge 3$: ở đây $s = 3d = 900$ mm.',
      [S.create(dS, { dur: 1 })]);
    S.step('Mép đài cách mép cọc ngoài cùng $c = 200$ mm. Đài bao các cọc nên $B_x = s + d + 2c = 1600$ mm.',
      [S.create(cap, { dur: 1 }), S.fadeIn(cl, { delay: 0.8 }), S.create(dC, { delay: 1 }), S.create(dBx, { delay: 1.6 }), S.write(q1, { delay: 2.2 })], { wait: 1.2 });
    S.step('Đài cao $H = 800$ mm nên $V_{\\text{đài}} = B_xB_yH = 2{,}048$ m³. Mỗi cọc dài 12 m: bốn cọc có thể tích riêng, thống kê riêng.',
      [S.write(q2), S.write(q3, { delay: 0.8 })], { wait: 1.5 });
    S.step('Đổi số cọc thì đổi hình: với 2 cọc, $B_x$ vẫn 1600 nhưng $B_y = d + 2c = 700$ mm, thể tích giảm còn $0{,}896$ m³.',
      [S.fadeOut(A(dS, dC, [piles[2], piles[3], q1, q2, q3]), { dur: 0.7 }), S.shift(piles[0], [0, -h], { delay: 0.7, dur: 1 }), S.shift(piles[1], [0, -h], { delay: 0.7, dur: 1 }),
        S.transform(cap, capPts2, { delay: 0.7, dur: 1 }), S.write(p2a, { delay: 1.8 }), S.write(p2b, { delay: 2.4 })], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> băng chữ T ngược có $V = A\\cdot L$; đài cọc có $B_x$, $B_y$ bao các cọc cộng mép $c$, thể tích $B_xB_yH$.',
      [S.fadeOut(A(piles, [cap, cl, ld, p2a, p2b], dBx), { dur: 0.7 }), S.lag(S.write(sm), 0.4, 0.8), S.indicate(sm[2], { delay: 3 })], { wait: 1.5 });

  }
});
