/* Hoạt hình ch05_cau_thang_2d: vế thang (r = H/n, 2r + t, thể tích) và family 2D theo tỉ lệ */
GeoAnim.register('ch05_cau_thang_2d', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var OX = 0, OY = 0;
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

    var Hh = 1800, t = 280, W = 1200, thick = 120, sx = 0.0019, sy = 0.0028, ox = -6.2, oy = -4.0, PI = Math.PI;
    var nv = S.value(11);
    var N = function () { return Math.max(2, Math.round(nv.s.v)); };
    var X = function (x) { return ox + x * sx; }, Y = function (y) { return oy + y * sy; };
    var rr = function () { return Hh / N(); };
    var chk = function () { return 2 * rr() + t; };
    var stairPts = function () {
      var n = N(), r = rr(), i, pts = [[X(0), Y(0)]];
      for (i = 0; i < n; i++) { pts.push([X(i * t), Y((i + 1) * r)]); if (i < n - 1) pts.push([X((i + 1) * t), Y((i + 1) * r)]); }
      pts.push([X((n - 1) * t + 700), Y(Hh)]);
      return pts;
    };
    var floorLo = S.segment([X(-300), Y(0)], [X(1500), Y(0)], { color: K.muted, width: 2.5 });
    var floorHi = S.segment(function () { return [X((N() - 1) * t), Y(Hh)]; }, function () { return [X((N() - 1) * t + 700), Y(Hh)]; }, { color: K.muted, width: 2.5 });
    var dimH = [S.segment([X(-250), Y(0)], [X(-250), Y(Hh)], { color: K.teal, width: 3 }), S.tex([X(-250) + 0.2, Y(Hh * 0.8)], 'H = 1800', { color: K.teal, size: 0.85, anchor: 'left' })];
    var stair = S.polyline(stairPts, { color: K.blue, width: 3.5 });
    var hyp = S.segment([X(0), Y(0)], function () { return [X((N() - 1) * t), Y(Hh)]; }, { color: K.pink, width: 2, dash: 7 });
    var alpha = S.tex(function () { return [X(0) + 1.5, Y(0) + 0.35]; }, function () { return '\\alpha = ' + S.fmt(Math.atan2(rr(), t) * 180 / PI, 1) + '^\\circ'; }, { color: K.pink, size: 0.85 });
    var rw = function (c, s) { return { color: c, size: s || 0.9, anchor: 'left' }; };
    var rowN = S.tex([1.0, 3.9], function () { return 'n = ' + N() + '\\ \\text{bậc}'; }, rw(K.blue));
    var rowR = S.tex([1.0, 2.8], function () { return 'r = H/n = 1800/' + N() + ' = ' + S.fmt(rr(), 1) + '\\ \\text{mm}'; }, rw(K.green));
    var rowT = S.tex([1.0, 1.7], function () { return 'n - 1 = ' + (N() - 1) + '\\ \\text{mặt bậc},\\; t = 280'; }, rw(K.orange));
    var rowL = S.tex([1.0, 0.6], function () { return 'L_m = (n-1)\\,t = ' + (N() - 1) * t + '\\ \\text{mm}'; }, rw(K.white));
    var gx = function (v) { return 1.0 + (v - 540) * 6.0 / 140; }, gy = -1.5;
    var gTrack = S.segment([gx(540), gy], [gx(680), gy], { color: K.grey, width: 6 });
    var gOk = S.segment([gx(600), gy], [gx(630), gy], { color: K.green, width: 8 });
    var gT = [S.tex([gx(600), gy - 0.5], '600', { color: K.green, size: 0.7 }), S.tex([gx(630), gy - 0.5], '630', { color: K.green, size: 0.7 })];
    var gP = S.point(function () { return [gx(Math.max(540, Math.min(680, chk()))), gy]; }, { color: function () { return chk() >= 600 && chk() <= 630 ? K.yellow : K.red; }, r: 8 });
    var gV = S.tex([1.0, -0.4], function () { var c = chk(); return '2r + t = ' + S.fmt(c, 1) + '\\ \\text{mm}\\;' + (c >= 600 && c <= 630 ? '\\checkmark' : '\\times'); }, { color: K.yellow, size: 0.95, anchor: 'left' });
    var gNote = S.text([4.0, -2.9], function () { var c = chk(); return c < 600 ? 'bậc thấp, bước chân lỡ nhịp' : (c > 630 ? 'bậc cao, mỏi chân' : 'êm chân'); }, { color: K.muted, size: 0.85 });
    var Ln = Math.hypot(10 * t, Hh), vb = W / 1000 * thick / 1000 * Ln / 1000, vs = 10 * 0.5 * (Hh / 11) * t * W / 1e9 * 1000;
    var vs2 = 10 * 0.5 * (Hh / 11 / 1000) * (t / 1000) * (W / 1000);
    var v1 = S.tex([1.0, 3.4], 'L_n = \\sqrt{2800^2 + 1800^2} \\approx ' + Math.round(Ln) + '\\ \\text{mm}', rw(K.pink, 0.85));
    var v2 = S.tex([1.0, 2.2], 'V_{\\text{bản}} = 1{,}2\\cdot 0{,}12\\cdot ' + S.fmt(Ln / 1000, 3) + ' = ' + S.fmt(vb, 3) + '\\ \\text{m}^3', rw(K.blue, 0.85));
    var v3 = S.tex([1.0, 1.0], 'V_{\\text{bậc}} = 10\\cdot\\tfrac12\\cdot 0{,}1636\\cdot 0{,}28\\cdot 1{,}2 = ' + S.fmt(vs2, 3), rw(K.green, 0.75));
    var v4 = S.tex([1.0, -0.4], 'V \\approx ' + S.fmt(vb + vs2, 2) + '\\ \\text{m}^3', rw(K.yellow, 1.2));
    /* family 2D */
    var Nv = S.value(50);
    var cD = [-3.6, -0.5], cA = [3.4, -0.5], uu = 0.35;
    var sqf = function (c, s) { return [[c[0] - s / 2, c[1] - s / 2], [c[0] + s / 2, c[1] - s / 2], [c[0] + s / 2, c[1] + s / 2], [c[0] - s / 2, c[1] + s / 2]]; };
    var sqD = S.polygon(function () { return sqf(cD, 600 / Nv.s.v * uu); }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var sqA = S.polygon(function () { return sqf(cA, 3 * uu); }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var ttD = S.text([cD[0], 2.9], 'Detail Component', { color: K.blue, size: 0.95 });
    var ttA = S.text([cA[0], 2.9], 'Annotation', { color: K.orange, size: 0.95 });
    var tD = S.tex([cD[0], -3.3], function () { return '600 / ' + Math.round(Nv.s.v) + ' = ' + S.fmt(600 / Nv.s.v, 1) + '\\ \\text{mm trên giấy}'; }, { color: K.blue, size: 0.85 });
    var tA = S.tex([cA[0], -3.3], '3\\ \\text{mm trên giấy (cố định)}', { color: K.orange, size: 0.85 });
    var tN = S.tex(function () { return [0, 4.2]; }, function () { return '\\text{tỉ lệ bản vẽ } 1:' + Math.round(Nv.s.v); }, { color: K.white, size: 1.0 });
    var sm = [S.tex([0, 2.4], '2r + t \\in [600;\\,630]\\ \\text{mm},\\quad r = H/n', { color: K.green, size: 1.05 }),
      S.tex([0, 0.8], 'V = V_{\\text{bản}} + V_{\\text{bậc}}', { color: K.blue, size: 1.05 }),
      S.tex([0, -0.8], '\\text{Detail: theo mô hình;}\\quad \\text{Annotation: theo giấy}', { color: K.yellow, size: 1.05 })];

    S.step('Một vế thang phải vượt chiều cao $H = 1800$ mm, từ sàn dưới lên sàn chiếu tới.',
      [S.create([floorLo, floorHi], { dur: 1 }), S.create(dimH, { delay: 0.8 })]);
    S.step('Chia $H$ thành $n = 11$ bậc bằng nhau: mỗi bậc cao $r = H/n \\approx 163{,}6$ mm.',
      [S.fadeIn(stair, { dur: 1.5 }), S.write([rowN, rowR], { delay: 1 })], { wait: 1.5 });
    S.step('Bậc cuối vào sàn chiếu tới nên chỉ có $n - 1 = 10$ mặt bậc rộng $t = 280$ mm. Chiều dài mặt bằng $L_m = 2800$ mm, góc dốc $\\tan\\alpha = r/t$.',
      [S.write([rowT, rowL], { dur: 1 }), S.fadeIn(hyp, { delay: 0.8 }), S.fadeIn(alpha, { delay: 1.2 })], { wait: 1.5 });
    S.step('Bậc có <b>êm chân</b> không? Quy ước thực hành: $600 \\le 2r + t \\le 630$ mm. Ở đây $2r + t \\approx 607$ mm, đạt.',
      [S.fadeOut([rowN, rowR, rowT, rowL], { dur: 0.5 }), S.create([gTrack, gOk], { delay: 0.5 }), S.fadeIn(gT, { delay: 1 }), S.fadeIn([gP, gV, gNote, rowR], { delay: 1.2 })], { wait: 1.5 });
    S.step('Thử tăng $n$ lên 13: bậc thấp hơn, $2r + t$ tụt dưới 600 và bậc không còn êm. Rồi quay về $n = 11$.',
      [S.set(nv, { v: 13 }, { dur: 2.5 }), S.set(nv, { v: 11 }, { dur: 2.5, delay: 4.5 })], { wait: 1.5 });
    S.step('Thể tích vế thang gồm bản nghiêng dày $120$ mm rộng $1200$ mm cộng các bậc tam giác.',
      [S.fadeOut([rowR, gTrack, gOk, gT, gP, gV, gNote, hyp, alpha], { dur: 0.6 }), S.write([v1, v2, v3], { delay: 0.7, dur: 1 }), S.write(v4, { delay: 2.5 })], { wait: 1.5 });
    S.step('Family 2D khác nhau về cách tính kích thước. <b>Detail Component</b> vẽ theo kích thước thật nên co lại khi đổi tỉ lệ bản vẽ; <b>Annotation</b> luôn cố định trên giấy.',
      [S.fadeOut([floorLo, floorHi, dimH, stair, v1, v2, v3, v4], { dur: 0.6 }), S.fadeIn([sqD, sqA, ttD, ttA, tD, tA, tN], { delay: 0.8 }), S.set(Nv, { v: 100 }, { dur: 3, delay: 2 })], { wait: 2 });
    S.step('<b>Tổng kết:</b> $r = H/n$ và kiểm tra $2r + t$; thể tích = bản + bậc; Detail theo mô hình, Annotation theo giấy.',
      [S.fadeOut([sqD, sqA, ttD, ttA, tD, tA, tN], { dur: 0.6 }), S.lag(S.write(sm), 0.4, 0.8), S.indicate(sm[0], { delay: 3 })], { wait: 2 });

  }
});
