/* Hoạt hình ch05_mong_don_tham_so: móng đơn: đế, phần vát, cổ móng và thể tích theo tham số */
GeoAnim.register('ch05_mong_don_tham_so', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var OX = -3.4, OY = -3.2;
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

    var k = 0.0019, kz = 0.0030, bc = 400, lc = 500, H1 = 400, H2 = 300, Hc = 600, HH = H1 + H2 + Hc;
    var Bv = S.value(1600), Lv = S.value(2000);
    var BB = function () { return Bv.s.v; }, LL = function () { return Lv.s.v; };
    var base = solid(function () { var B = BB() * k / 2, L = LL() * k / 2; return { b: [-B, -L, B, L], t: [-B, -L, B, L], z0: 0, z1: H1 * kz }; }, K.blue, 0.2);
    var blend = solid(function () { var B = BB() * k / 2, L = LL() * k / 2; return { b: [-B, -L, B, L], t: [-bc * k / 2, -lc * k / 2, bc * k / 2, lc * k / 2], z0: H1 * kz, z1: (H1 + H2) * kz }; }, K.green, 0.2);
    var neck = solid(function () { var s = [-bc * k / 2, -lc * k / 2, bc * k / 2, lc * k / 2]; return { b: s, t: s, z0: (H1 + H2) * kz, z1: HH * kz }; }, K.orange, 0.22);
    var bP = base.all, blP = blend.solidParts, nP = neck.solidParts;
    var lB = S.tex(function () { var p = P(0, -LL() * k / 2, 0); return [p[0], p[1] - 0.45]; }, function () { return 'B = ' + Math.round(BB()); }, { color: K.blue, size: 0.85 });
    var lL = S.tex(function () { var p = P(BB() * k / 2, 0, 0); return [p[0] + 0.75, p[1] - 0.15]; }, function () { return 'L = ' + Math.round(LL()); }, { color: K.blue, size: 0.85 });
    var xd = function () { return P(-BB() * k / 2, -LL() * k / 2, 0)[0] - 0.55; };
    var dim1 = S.segment(function () { return [xd(), P(0, -LL() * k / 2, 0)[1]]; }, function () { return [xd(), P(0, -LL() * k / 2, H1 * kz)[1]]; }, { color: K.blue, width: 3 });
    var dim2 = S.segment(function () { return [xd(), P(0, -LL() * k / 2, H1 * kz)[1]]; }, function () { return [xd(), P(0, -LL() * k / 2, (H1 + H2) * kz)[1]]; }, { color: K.green, width: 3 });
    var dim3 = S.segment(function () { return [xd(), P(0, -LL() * k / 2, (H1 + H2) * kz)[1]]; }, function () { return [xd(), P(0, -LL() * k / 2, HH * kz)[1]]; }, { color: K.orange, width: 3 });
    var dl = function (z0, z1, tx, col) { return S.tex(function () { return [xd() - 0.65, P(0, -LL() * k / 2, (z0 + z1) / 2 * kz)[1]]; }, tx, { color: col, size: 0.85 }); };
    var dl1 = dl(0, H1, 'H_1', K.blue), dl2 = dl(H1, H1 + H2, 'H_2', K.green), dl3 = dl(H1 + H2, HH, 'H_c', K.orange);
    var lbc = S.tex(function () { var p = P(0, lc * k / 2, HH * kz); return [p[0], p[1] + 0.45]; }, 'b_c\\times l_c = 400\\times 500', { color: K.orange, size: 0.8 });
    var hTot = S.tex([0.5, 3.9], 'H = ' + H1 + ' + ' + H2 + ' + ' + Hc + ' = ' + HH + '\\ \\text{mm}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var vols = function () {
      var B = BB() / 1000, L = LL() / 1000, a1 = B * L, a2 = bc * lc / 1e6, am = (B + bc / 1000) / 2 * (L + lc / 1000) / 2;
      return [a1 * H1 / 1000, H2 / 1000 / 6 * (a1 + 4 * am + a2), bc * lc * Hc / 1e9, a1, am, a2];
    };
    var rowOpt = function (c, s) { return { color: c, size: s || 0.85, anchor: 'left' }; };
    var r1 = S.tex([0.5, 2.7], function () { var v = vols(); return 'V_1 = B\\,L\\,H_1 = ' + S.fmt(BB() / 1000, 1) + '\\cdot ' + S.fmt(LL() / 1000, 1) + '\\cdot 0{,}4 = ' + S.fmt(v[0], 2); }, rowOpt(K.blue));
    var r2 = S.tex([0.5, 1.5], function () { var v = vols(); return 'V_2 = \\tfrac{0{,}3}{6}(' + S.fmt(v[3], 2) + ' + 4\\cdot ' + S.fmt(v[4], 2) + ' + ' + S.fmt(v[5], 2) + ') = ' + S.fmt(v[1], 2); }, rowOpt(K.green));
    var r3 = S.tex([0.5, 0.3], function () { var v = vols(); return 'V_3 = b_c\\,l_c\\,H_c = 0{,}4\\cdot 0{,}5\\cdot 0{,}6 = ' + S.fmt(v[2], 2); }, rowOpt(K.orange));
    var r4 = S.tex([0.5, -1.1], function () { var v = vols(); return 'V = V_1 + V_2 + V_3 = ' + S.fmt(v[0] + v[1] + v[2], 2) + '\\ \\text{m}^3'; }, rowOpt(K.yellow, 1.0));
    /* cao độ */
    var qTop = function () { return P(0, 0, HH * kz)[1]; }, qBot = function () { return P(0, -LL() * k / 2, 0)[1]; };
        var lvT = S.segment(function () { return [P(bc * k / 2, 0, 0)[0] + 0.3, qTop()]; }, function () { return [0.4, qTop()]; }, { color: K.muted, width: 2, dash: 6 });
    var lvB = S.segment(function () { return [P(BB() * k / 2, -LL() * k / 2, 0)[0], qBot()]; }, function () { return [0.4, qBot()]; }, { color: K.muted, width: 2, dash: 6 });
    var zT = S.tex(function () { return [0.6, qTop() + 0.35]; }, '\\text{đỉnh cổ: } -600\\ \\text{mm}', { color: K.orange, size: 0.85, anchor: 'left' });
    var zB = S.tex(function () { return [0.6, qBot() + 0.35]; }, '\\text{đáy móng: } -600 - ' + HH + ' = ' + (-600 - HH) + '\\ \\text{mm}', { color: K.blue, size: 0.85, anchor: 'left' });
    var zF = S.tex([0.6, 2.0], '\\text{cao độ đáy} = \\text{cao độ đỉnh cổ} - H', { color: K.yellow, size: 0.85, anchor: 'left' });
    var sm = S.tex([0.5, 2.0], 'V = BLH_1 + \\tfrac{H_2}{6}(A_1 + 4A_m + A_2) + b_cl_cH_c', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Móng đơn gồm ba khối chồng nhau. Dưới cùng là <b>đế</b> chữ nhật $B\\times L$ cao $H_1$, tạo bằng Extrusion.',
      [S.lag(S.create(bP, { dur: 1 }), 0.1), S.fadeIn([lB, lL], { delay: 1 })]);
    S.step('Trên đế là phần <b>vát</b> cao $H_2$, thu từ $B\\times L$ về cổ móng. Đây là một khối Blend.',
      [S.fadeIn(blP, { dur: 1.2 }), S.indicate(blP, { color: K.green, delay: 1 })]);
    S.step('Trên cùng là <b>cổ móng</b> $b_c\\times l_c$ cao $H_c$, lại là Extrusion.',
      [S.fadeIn(nP, { dur: 1.2 }), S.fadeIn(lbc, { delay: 0.8 })]);
    S.step('Ba chiều cao nối tiếp nhau nên tổng chiều cao móng là $H = H_1 + H_2 + H_c = 1300$ mm.',
      [S.create([dim1, dim2, dim3], { dur: 1 }), S.lag(S.fadeIn([dl1, dl2, dl3]), 0.3, 0.8), S.write(hTot, { delay: 1.8 })], { wait: 1.2 });
    S.step('Thể tích là tổng ba khối: đế, phần vát (công thức lăng trụ cụt) và cổ móng.',
      [S.fadeOut(hTot, { dur: 0.4 }), S.lag(S.write([r1, r2, r3]), 0.5, 0.4), S.write(r4, { delay: 2.3 })], { wait: 1.5 });
    S.step('Đây là family <b>có tham số</b>: tăng $B$ lên 2000 và $L$ lên 2400, hình co giãn và thể tích tự tính lại.',
      [S.set(Bv, { v: 2000 }, { dur: 3 }), S.set(Lv, { v: 2400 }, { dur: 3 })], { wait: 1.5 });
    S.step('Móng còn có tham số vị trí. Cao độ đáy móng bằng cao độ đỉnh cổ trừ tổng chiều cao $H$.',
      [S.fadeOut([r1, r2, r3, r4], { dur: 0.5 }), S.create([lvT, lvB], { delay: 0.5 }), S.fadeIn([zT, zB], { delay: 1 }), S.write(zF, { delay: 1.6 })], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> ba khối, ba nhóm tham số; $V = BLH_1 + \\frac{H_2}{6}(A_1 + 4A_m + A_2) + b_cl_cH_c$.',
      [S.fadeOut([lvT, lvB, zT, zB, zF], { dur: 0.5 }), S.write(sm, { delay: 0.6 }), S.indicate(sm, { delay: 1.6 })], { wait: 1.5 });

  }
});
