/* Hoạt hình ch05_cong_cu_khoi: Extrusion, Blend, Revolve, Sweep, Void (sơ đồ minh họa) */
GeoAnim.register('ch05_cong_cu_khoi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var OX = -6.8, OY = -3;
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

    var PI = Math.PI, ang = function (d) { return d * PI / 180; };
    var A1e = 0.3 * 0.2, De = 1.0, Ve = A1e * De;
    /* Extrusion */
    var Dv = S.value(0);
    var prof = S.polygon([P(0, 0, 0), P(2.4, 0, 0), P(2.4, 1.6, 0), P(0, 1.6, 0)], { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 3 });
    var profL = S.text([OX + 1.8, OY - 0.55], 'profile 300×200', { color: K.yellow, size: 0.85 });
    var ex = solid(function () { return { b: [0, 0, 2.4, 1.6], t: [0, 0, 2.4, 1.6], z0: 0, z1: Dv.s.v }; }, K.blue, 0.2);
    var exAll = ex.all;
    var exD = S.tex(function () { return [OX + 6.0, OY + 0.8 + Dv.s.v / 2]; }, function () { return 'D = ' + Math.round(Dv.s.v / 3.6 * 1000) + '\\ \\text{mm}'; }, { color: K.orange, size: 0.85 });
    var exF1 = S.tex([4.3, 2.4], 'V = A\\cdot D', { color: K.yellow, size: 1.3 });
    var exF2 = S.tex([4.3, 1.1], 'V = 0{,}3\\cdot 0{,}2\\cdot ' + S.fmt(De, 0) + ' = ' + S.fmt(Ve, 2) + '\\ \\text{m}^3', { color: K.white, size: 1.0 });
    var tName = S.text([4.3, 4.0], 'Extrusion', { color: K.blue, size: 1.2 });
    /* Blend */
    var Fv = S.value(0);
    var bB = [0, 0, 3.2, 2.4], tB = [0.8, 0.6, 2.4, 1.8], Hb = 3;
    var bl = solid(function () { var f = Fv.s.v; return { b: bB, t: [lerp(0, tB[0], f), lerp(0, tB[1], f), lerp(3.2, tB[2], f), lerp(2.4, tB[3], f)], z0: 0, z1: Hb }; }, K.blue, 0.2);
    var baseP = S.polygon([P(0, 0, 0), P(3.2, 0, 0), P(3.2, 2.4, 0), P(0, 2.4, 0)], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 3 });
    var topP = S.polygon(function () { var f = Fv.s.v; return [P(lerp(0, 0.8, f), lerp(0, 0.6, f), Hb), P(lerp(3.2, 2.4, f), lerp(0, 0.6, f), Hb), P(lerp(3.2, 2.4, f), lerp(2.4, 1.8, f), Hb), P(lerp(0, 0.8, f), lerp(2.4, 1.8, f), Hb)]; }, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var bLb = S.text([OX + 2.3, OY - 0.55], 'profile đáy 400×300', { color: K.yellow, size: 0.85 });
    var bLt = S.text([OX + 5.6, OY + 3.9], 'profile đỉnh 200×150', { color: K.green, size: 0.85 });
    var A1b = 0.4 * 0.3, A2b = 0.2 * 0.15, Amb = 0.3 * 0.225, Vb = 0.6 / 6 * (A1b + 4 * Amb + A2b);
    var tNameB = S.text([4.6, 4.0], 'Blend', { color: K.blue, size: 1.2 });
    var bF1 = S.tex([4.6, 2.7], 'V = \\dfrac{D}{6}\\,(A_1 + 4A_m + A_2)', { color: K.yellow, size: 1.0 });
    var bF2 = S.tex([4.4, 1.5], 'A_1 = ' + S.fmt(A1b, 3) + ',\\; A_m = ' + S.fmt(Amb, 4) + ',\\; A_2 = ' + S.fmt(A2b, 3), { color: K.white, size: 0.8 });
    var bF3 = S.tex([4.6, 0.4], 'V = 0{,}1\\cdot ' + S.fmt(A1b + 4 * Amb + A2b, 2) + ' = ' + S.fmt(Vb, 3) + '\\ \\text{m}^3', { color: K.white, size: 1.0 });
    /* Revolve */
    var Tv = S.value(0);
    var sc = 1 / 230, R0 = 500 * sc, a0 = 150 * sc, b0 = 300 * sc, axX = -6.6, pc = [1.9, 0.5];
    var axis = S.segment([axX, -1.6], [axX, 1.6], { color: K.grey, width: 2, dash: 7 });
    var axisL = S.text([axX, -2.0], 'trục', { color: K.grey, size: 0.85 });
    var rprof = S.polygon([[axX + R0, -b0 / 2], [axX + R0 + a0, -b0 / 2], [axX + R0 + a0, b0 / 2], [axX + R0, b0 / 2]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    var rprofL = S.text([axX + R0 + a0 / 2, -1.0], 'profile', { color: K.yellow, size: 0.85 });
    var rR = S.segment([axX, 1.0], [axX + R0, 1.0], { color: K.orange, width: 2 });
    var rRL = S.tex([axX + R0 / 2, 1.4], 'R = 500', { color: K.orange, size: 0.8 });
    var sector = S.polygon(function () {
      var th = Tv.s.v, n = 70, i, pts = [], a;
      for (i = 0; i <= n; i++) { a = ang(th * i / n); pts.push([pc[0] + (R0 + a0) * Math.cos(a), pc[1] + (R0 + a0) * Math.sin(a)]); }
      for (i = n; i >= 0; i--) { a = ang(th * i / n); pts.push([pc[0] + R0 * Math.cos(a), pc[1] + R0 * Math.sin(a)]); }
      return pts;
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 });
    var cen = S.point(pc, { color: K.grey, r: 4 });
    var thL = S.tex(function () { return [pc[0], pc[1] - 3.55]; }, function () { return '\\theta = ' + Math.round(Tv.s.v) + '^\\circ'; }, { color: K.orange, size: 1.0 });
    var Vr = 2 * PI * (0.5 + 0.075) * 0.15 * 0.3, Vr2 = PI * (0.65 * 0.65 - 0.5 * 0.5) * 0.3;
    var rF1 = S.tex([0, -4.15], 'V = \\theta\\,(R + a/2)\\,a\\,b = 2\\pi\\cdot 0{,}575\\cdot 0{,}15\\cdot 0{,}3 = ' + S.fmt(Vr, 3) + '\\ \\text{m}^3', { color: K.yellow, size: 0.95 });
    var rF2 = S.tex([0, -4.8], '\\text{kiểm tra: }\\pi(0{,}65^2 - 0{,}5^2)\\cdot 0{,}3 = ' + S.fmt(Vr2, 3) + '\\ \\text{m}^3', { color: K.white, size: 0.85 });
    /* Sweep */
    var Sv = S.value(0), cs = [-5.3, -3.5], Rs = 3.2, hw = 0.45;
    var spath = S.path(S.circlePts(cs, Rs, 0, PI / 2, 40), { color: K.orange, width: 3, dash: 8 });
    var spL = S.text([cs[0] + 0.9, cs[1] + 0.9], 'path R = 800', { color: K.orange, size: 0.85 });
    var sprof = S.segment([cs[0] + Rs - hw, cs[1]], [cs[0] + Rs + hw, cs[1]], { color: K.yellow, width: 6 });
    var sprofL = S.text([cs[0] + Rs + 0.1, cs[1] - 0.55], 'profile 120×200', { color: K.yellow, size: 0.85 });
    var sband = S.polygon(function () {
      var th = Sv.s.v, n = 50, i, pts = [], a;
      for (i = 0; i <= n; i++) { a = ang(th * i / n); pts.push([cs[0] + (Rs + hw) * Math.cos(a), cs[1] + (Rs + hw) * Math.sin(a)]); }
      for (i = n; i >= 0; i--) { a = ang(th * i / n); pts.push([cs[0] + (Rs - hw) * Math.cos(a), cs[1] + (Rs - hw) * Math.sin(a)]); }
      return pts;
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 });
    var As = 0.12 * 0.2, Vs = PI / 2 * 0.8 * As;
    var sF1 = S.tex([3.6, 2.2], 'V = \\theta\\,R\\,A', { color: K.yellow, size: 1.3 });
    var sF2 = S.tex([3.6, 0.9], 'V = \\dfrac{\\pi}{2}\\cdot 0{,}8\\cdot 0{,}024 = ' + S.fmt(Vs, 4) + '\\ \\text{m}^3', { color: K.white, size: 0.95 });
    /* Void */
    var vs = box(0, 0, 0, 3, 2, 3, K.blue, 0.18);
    var vv = box(1, 0.5, -0.4, 1, 1, 3.8, K.red, 0.3);
    var hole = S.polygon([P(1, 0.5, 3), P(2, 0.5, 3), P(2, 1.5, 3), P(1, 1.5, 3)], { color: K.red, fill: K.red, fillOpacity: 0.5, width: 3 });
    var Vv = (0.3 * 0.2 - 0.1 * 0.1) * 1;
    var vF1 = S.tex([4.4, 2.5], 'V = V_{\\text{đặc}} - V_{\\text{void}}', { color: K.yellow, size: 1.1 });
    var vF2 = S.tex([3.9, 1.2], 'V = (0{,}3\\cdot 0{,}2 - 0{,}1\\cdot 0{,}1)\\cdot 1 = ' + S.fmt(Vv, 2) + '\\ \\text{m}^3', { color: K.white, size: 0.8 });
    var tNameV = S.text([4.4, 4.0], 'Void Form', { color: K.red, size: 1.2 });
    /* Tổng kết */
    var sm = [
      S.tex([0, 3.4], '\\text{Extrusion}\\;:\\; V = A\\cdot D', { color: K.blue, size: 1.0 }),
      S.tex([0, 2.2], '\\text{Blend}\\;:\\; V = \\tfrac{D}{6}(A_1 + 4A_m + A_2)', { color: K.green, size: 1.0 }),
      S.tex([0, 1.0], '\\text{Revolve}\\;:\\; V = \\theta\\,(R + a/2)\\,a\\,b', { color: K.orange, size: 1.0 }),
      S.tex([0, -0.2], '\\text{Sweep}\\;:\\; V = \\theta\\,R\\,A', { color: K.purple, size: 1.0 }),
      S.tex([0, -1.4], '\\text{Void}\\;:\\; \\text{trừ phần giao}', { color: K.red, size: 1.0 })];

    S.step('Khối trong family được tạo từ vài công cụ cơ bản. Đầu tiên là <b>Extrusion</b>: phác một hình kín (profile) rồi kéo thẳng.',
      [S.create(prof, { dur: 1.2 }), S.fadeIn(profL, { delay: 0.8 }), S.fadeIn(tName, { delay: 0.8 })]);
    S.step('Đặt chiều sâu $D = 1000$ mm: profile trở thành khối đặc. Thể tích bằng diện tích profile nhân chiều sâu.',
      [S.show(exAll), S.set(Dv, { v: 3.6 }, { dur: 2 }), S.fadeIn(exD, { delay: 0.5 }), S.write(exF1, { delay: 1.5 }), S.write(exF2, { delay: 2.2 })], { wait: 1.5 });
    S.step('<b>Blend</b> cần hai profile: đáy $400\\times 300$ và đỉnh $200\\times 150$. Khối chuyển dần từ profile này sang profile kia, như phần vát của móng; thể tích tính từ diện tích đáy, đỉnh và mặt giữa $A_m$.',
      [S.fadeOut(A(exAll, [prof, profL, tName, exD, exF1, exF2]), { dur: 0.6 }), S.fadeIn(A(bl.solidParts, bl.hid), { delay: 0.8 }), S.create(baseP, { delay: 0.8 }), S.fadeIn(tNameB, { delay: 1 }),
        S.fadeIn(bLb, { delay: 1.2 }), S.fadeIn(topP, { delay: 1.5 }), S.set(Fv, { v: 1 }, { dur: 2.2, delay: 1.5 }), S.fadeIn(bLt, { delay: 3 }), S.write(bF1, { delay: 3.4 }), S.fadeIn(bF2, { delay: 4 }), S.write(bF3, { delay: 4.6 })], { wait: 1.5 });
    S.step('<b>Revolve</b> cần profile và <b>trục quay</b>. Profile $150\\times 300$ mm, cạnh trong cách trục $R = 500$ mm.',
      [S.fadeOut(A(bl.solidParts, bl.hid, [baseP, topP, bLb, bLt, tNameB, bF1, bF2, bF3]), { dur: 0.6 }), S.create([axis, rprof], { delay: 0.7 }), S.fadeIn([axisL, rprofL, rR, rRL], { delay: 1.4 }), S.fadeIn([sector, cen], { delay: 1.4 })]);
    S.step('Quay profile quanh trục: góc $\\theta$ tăng đến $360^\\circ$, nhìn từ trên xuống ta được một vành tròn.',
      [S.fadeIn(thL), S.set(Tv, { v: 360 }, { dur: 3.5, delay: 0.3 })], { wait: 1 });
    S.step('$V = \\theta(R + a/2)\\,a\\,b$ với $\\theta = 2\\pi$. Kiểm tra bằng hiệu hai hình trụ: hai cách cho cùng kết quả.',
      [S.write(rF1), S.fadeIn(rF2, { delay: 1 })], { wait: 1.2 });
    S.step('<b>Sweep</b> cần đường dẫn (path) và một profile. Profile $120\\times 200$ quét theo cung bán kính $800$ mm, góc $90^\\circ$.',
      [S.fadeOut(A([axis, rprof, axisL, rprofL, rR, rRL, sector, cen, thL, rF1, rF2]), { dur: 0.6 }), S.create(spath, { delay: 0.7 }), S.fadeIn([spL, sprofL], { delay: 1.2 }), S.create(sprof, { delay: 1.2 }),
        S.fadeIn(sband, { delay: 1.8 }), S.set(Sv, { v: 90 }, { dur: 2.5, delay: 1.8 }), S.write(sF1, { delay: 3 }), S.write(sF2, { delay: 3.6 })], { wait: 1.2 });
    S.step('<b>Void</b> là khối rỗng: nó khoét phần khối đặc mà nó giao nhau. Lỗ vuông $100\\times 100$ xuyên qua khối $300\\times 200\\times 1000$.',
      [S.fadeOut([spath, spL, sprof, sprofL, sband, sF1, sF2], { dur: 0.6 }), S.fadeIn(A(vs.all), { delay: 0.7 }), S.fadeIn(A(vv.all), { delay: 1.4 }), S.fadeIn(tNameV, { delay: 1.4 })], { wait: 1.2 });
    S.step('Sau khi khoét, thể tích còn lại bằng thể tích khối đặc trừ phần giao với Void.',
      [S.fadeOut(A(vv.all), { dur: 0.7 }), S.fadeIn(hole, { delay: 0.7 }), S.write(vF1, { delay: 1 }), S.write(vF2, { delay: 1.8 })], { wait: 1.2 });
    S.step('<b>Tổng kết:</b> chọn công cụ theo "nguyên liệu": một profile, hai profile, profile + trục, profile + đường dẫn; Void để khoét.',
      [S.fadeOut(A(vs.all, [hole, tNameV, vF1, vF2]), { dur: 0.6 }), S.lag(S.write(sm), 0.35, 0.7), S.indicate(sm[0], { delay: 3 })], { wait: 1.5 });

  }
});
