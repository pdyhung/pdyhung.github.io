/* Hoạt hình ch05_cot_doi_tiet: cột đổi tiết diện: hai Extrusion, đoạn Blend và ràng buộc chiều cao tầng */
GeoAnim.register('ch05_cot_doi_tiet', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var OX = -4.4, OY = -4.3;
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

    var kxy = 0.005, kz = 0.0013, H1 = 2400, Hs = 3600;
    var Ht = S.value(0), H2 = S.value(1200);
    var yz = function (z) { return OY + z * kz - 0.3; };
    var rb = [-0.75, -1, 0.75, 1], ru = [-0.55, -0.75, 0.55, 0.75];
    var lower = solid(function () { return { b: rb, t: rb, z0: 0, z1: H1 * kz }; }, K.blue, 0.2);
    var blend = solid(function () { return { b: rb, t: ru, z0: H1 * kz, z1: (H1 + Ht.s.v) * kz }; }, K.green, 0.22);
    var upper = solid(function () { return { b: ru, t: ru, z0: (H1 + Ht.s.v) * kz, z1: (H1 + Ht.s.v + H2.s.v) * kz }; }, K.orange, 0.22);
    var lowP = lower.all, blP = blend.solidParts, upP = upper.solidParts;
    var sLine = S.segment([OX - 2.8, yz(Hs)], [OX + 2.8, yz(Hs)], { color: K.muted, width: 2, dash: 7 });
    var sLab = S.text([OX + 2.0, yz(Hs) + 0.4], 'cao độ tầng trên', { color: K.muted, size: 0.8 });
    var xd = -6.3;
    var dseg = function (z0, z1, col) { return S.segment(function () { return [xd, yz(z0())]; }, function () { return [xd, yz(z1())]; }, { color: col, width: 3 }); };
    var dtx = function (z0, z1, tx, col) { return S.tex(function () { return [xd - 0.6, yz((z0() + z1()) / 2)]; }, tx, { color: col, size: 0.85 }); };
    var zA = function () { return 0; }, zB = function () { return H1; }, zC = function () { return H1 + Ht.s.v; }, zD = function () { return H1 + Ht.s.v + H2.s.v; };
    var d1 = dseg(zA, zB, K.blue), d2 = dseg(zB, zC, K.green), d3 = dseg(zC, zD, K.orange);
    var t1 = dtx(zA, zB, 'H_1', K.blue), t2 = dtx(zB, zC, 'H_t', K.green), t3 = dtx(zC, zD, 'H_2', K.orange);
    var lw = S.tex(function () { return [OX, yz(H1 / 2) - 0.0]; }, '300\\times 400', { color: K.white, size: 0.8 });
    var lup = S.tex(function () { return [OX, yz(zD() - H2.s.v / 2)]; }, '220\\times 300', { color: K.orange, size: 0.7 });
    var Vcol = function () { var h2 = H2.s.v / 1000, ht = Ht.s.v / 1000; return [0.3 * 0.4 * 2.4, ht / 6 * (0.12 + 4 * 0.091 + 0.066), 0.22 * 0.3 * h2]; };
    var rw = { color: K.white, size: 0.9, anchor: 'left' };
    var rA = S.tex([-1.0, 3.4], function () { return 'H_1 = 2400,\\; H_t = ' + Math.round(Ht.s.v) + ',\\; H_2 = ' + Math.round(H2.s.v) + '\\ \\text{mm}'; }, rw);
    var rB = S.tex([-1.0, 2.2], function () { var s = H1 + Ht.s.v + H2.s.v; return 'H_1 + H_t + H_2 = ' + Math.round(s) + '\\ \\text{mm}\\;(H_s = 3600)'; }, { color: K.yellow, size: 0.9, anchor: 'left' });
    var rC = S.tex([-1.0, 1.0], function () { var v = Vcol(); return 'V = ' + S.fmt(v[0], 3) + ' + ' + S.fmt(v[1], 3) + ' + ' + S.fmt(v[2], 3) + ' = ' + S.fmt(v[0] + v[1] + v[2], 3) + '\\ \\text{m}^3'; }, rw);
    var Vt = 0.4 / 6 * (0.12 + 4 * 0.091 + 0.066);
    var rD = S.tex([-1.0, -0.4], 'V_t = \\dfrac{H_t}{6}(A_1 + 4A_m + A_2) = \\dfrac{0{,}4}{6}(0{,}12 + 4\\cdot 0{,}091 + 0{,}066) = ' + S.fmt(Vt, 3), { color: K.green, size: 0.8, anchor: 'left' });
    var gap = S.segment(function () { return [OX + 1.4, yz(zD())]; }, function () { return [OX + 1.4, yz(Hs)]; }, { color: K.red, width: 4 });
    var gapL = S.tex(function () { return [OX + 3.0, (yz(zD()) + yz(Hs)) / 2]; }, function () { return '\\text{thiếu } ' + Math.round(Hs - zD()) + '\\ \\text{mm}'; }, { color: K.red, size: 0.85 });
    var rE = S.tex([-1.0, -0.4], 'H_2 = H_s - H_1 - H_t = 3600 - 2400 - 300 = 900', { color: K.yellow, size: 0.8, anchor: 'left' });
    var sm = S.tex([-1.0, -1.8], 'V = b_1h_1H_1 + \\tfrac{H_t}{6}(A_1 + 4A_m + A_2) + b_2h_2H_2', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Cột góc tầng trệt chịu tải lớn nên to $300\\times 400$. Đoạn dưới này cao $H_1 = 2400$ mm; đường nét đứt là cao độ tầng trên, cách chân cột $3600$ mm.',
      [S.lag(S.create(lowP, { dur: 1 }), 0.1), S.create(sLine, { delay: 0.8 }), S.fadeIn([sLab, lw, d1, t1], { delay: 1.2 })], { wait: 2 });
    S.step('Lên phía trên tải nhỏ lại, đoạn trên thu về $220\\times 300$, cao $H_2 = 1200$ mm. Đổi đột ngột như vậy chỉ cần <b>hai Extrusion</b> chồng nhau.',
      [S.fadeIn(upP, { dur: 1 }), S.fadeIn([lup, d3, t3], { delay: 0.8 }), S.write([rA, rB], { delay: 1.2 }), S.write(rC, { delay: 1.8 })], { wait: 2 });
    S.step('Muốn chuyển êm, thêm đoạn <b>Blend</b> cao $H_t$. Khi $H_t$ tăng, $H_2$ giảm theo, tổng vẫn đúng $3600$ mm.',
      [S.fadeIn(blP, { dur: 0.3 }), S.fadeIn([d2, t2], { delay: 0.3 }), S.set(Ht, { v: 400 }, { dur: 2.5, delay: 0.5 }), S.set(H2, { v: 800 }, { dur: 2.5, delay: 0.5 })], { wait: 2 });
    S.step('Đoạn Blend là lăng trụ cụt nên dùng công thức quen thuộc với $A_m$ là diện tích mặt giữa.',
      [S.write(rD)], { wait: 2.2 });
    S.step('Nếu nhập tay mà tổng chỉ $3300$ mm, cột thiếu $300$ mm và lơ lửng cách cao độ tầng trên.',
      [S.fadeOut(rD, { dur: 0.4 }), S.set(Ht, { v: 300 }, { dur: 1.5 }), S.set(H2, { v: 600 }, { dur: 1.5 }), S.fadeIn([gap, gapL], { delay: 1.6 })], { wait: 2 });
    S.step('Cách tốt hơn là ràng buộc bằng <b>công thức</b>: $H_2 = H_s - H_1 - H_t$. Khi đó $H_2 = 900$ mm và cột chạm đúng cao độ tầng.',
      [S.write(rE), S.set(H2, { v: 900 }, { dur: 1.5, delay: 0.8 }), S.fadeOut([gap, gapL], { delay: 1.6 })], { wait: 2.2 });
    S.step('<b>Tổng kết:</b> ba đoạn, $H_1 + H_t + H_2 = H_s$ luôn khớp chiều cao tầng; thể tích là tổng ba đoạn.',
      [S.fadeOut(rE, { dur: 0.4 }), S.write(sm, { delay: 0.5 }), S.indicate(sm, { delay: 1.5 })], { wait: 2.2 });

  }
});
