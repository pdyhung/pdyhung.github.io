/* Hoạt hình ch04 bài 1: từ trường, đường sức từ, kim la bàn, không có đơn cực từ */
GeoAnim.register('ch04_tu_truong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var NP = [1.6, 0], SP = [-1.6, 0];
    function Bv(x, y) {
      var bx = 0, by = 0;
      [[NP, 1], [SP, -1]].forEach(function (q) {
        var dx = x - q[0][0], dy = y - q[0][1], r2 = dx * dx + dy * dy, r3 = r2 * Math.sqrt(r2);
        bx += q[1] * dx / r3; by += q[1] * dy / r3;
      });
      return [bx, by];
    }
    function inMag(p) { return Math.abs(p[0]) <= 2.6 && Math.abs(p[1]) <= 0.55; }
    function trace(seed) {
      var p = seed.slice(), pts = [p.slice()], h = 0.07;
      for (var i = 0; i < 1200; i++) {
        var b = Bv(p[0], p[1]), m = Math.hypot(b[0], b[1]);
        var mx = p[0] + h / 2 * b[0] / m, my = p[1] + h / 2 * b[1] / m;
        var b2 = Bv(mx, my), m2 = Math.hypot(b2[0], b2[1]);
        p = [p[0] + h * b2[0] / m2, p[1] + h * b2[1] / m2];
        if (inMag(p) || Math.abs(p[0]) > 7.9 || Math.abs(p[1]) > 4.9) break;
        pts.push(p.slice());
      }
      return pts;
    }
    var magS = S.polygon([[-2.6, -0.55], [0, -0.55], [0, 0.55], [-2.6, 0.55]], { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2 });
    var magN = S.polygon([[0, -0.55], [2.6, -0.55], [2.6, 0.55], [0, 0.55]], { color: K.red, fill: K.red, fillOpacity: 0.55, width: 2 });
    var lblS = S.tex([-1.3, 0], 'S', { color: K.white, size: 1.1 }), lblN = S.tex([1.3, 0], 'N', { color: K.white, size: 1.1 });
    var lines = [], arrows = [];
    [0, 35, 70, 110, 150, -35, -70, -110, -150].forEach(function (d) {
      var a = d * Math.PI / 180, rad = d === 0 ? 1.2 : 1.2;
      var pts = trace([NP[0] + rad * Math.cos(a), NP[1] + rad * Math.sin(a)]);
      lines.push(S.path(pts, { color: K.teal, width: 2 }));
      var i = Math.floor(pts.length * 0.4);
      if (i + 4 < pts.length) arrows.push(S.arrow(pts[i], pts[i + 4], { color: K.teal, width: 2 }));
    });
    var inner = S.arrow([-1.9, 0], [1.9, 0], { color: K.teal, width: 2 });
    var th = S.value(0.35);
    function P() { return [5.1 * Math.cos(th.s.v), 3.3 * Math.sin(th.s.v)]; }
    function dir() { var p = P(), b = Bv(p[0], p[1]), m = Math.hypot(b[0], b[1]); return [b[0] / m, b[1] / m]; }
    function half(sg) {
      return S.polygon(function () {
        var p = P(), d = dir(), n = [-d[1], d[0]];
        return [[p[0] + sg * 0.6 * d[0], p[1] + sg * 0.6 * d[1]], [p[0] + 0.15 * n[0], p[1] + 0.15 * n[1]], [p[0] - 0.15 * n[0], p[1] - 0.15 * n[1]]];
      }, { color: sg > 0 ? K.red : K.blue, fill: sg > 0 ? K.red : K.blue, fillOpacity: 0.9, width: 1 });
    }
    var needN = half(1), needS = half(-1);
    var ring = S.circle(P, 0.8, { color: K.grey, width: 1.5 });
    var P1 = [3.4, 1.2], P2 = [-5.6, -3.4];
    var d1 = S.point(P1, { color: K.yellow, label: 'B_1', labelDir: [0.4, 0.4] }), d2 = S.point(P2, { color: K.yellow, label: 'B_2', labelDir: [0.4, 0.4] });
    var cmp = S.tex([0, -4.4], 'B_1 > B_2', { color: K.yellow, size: 1.2 });
    var cut = S.segment([0, -1.1], [0, 1.1], { color: K.yellow, width: 2, dash: 6 });
    function piece(x0, x1, c) { return S.polygon([[x0, -0.55], [x1, -0.55], [x1, 0.55], [x0, 0.55]], { color: c, fill: c, fillOpacity: 0.55, width: 2 }); }
    var m1S = piece(-4.4, -2.85, K.blue), m1N = piece(-2.85, -1.3, K.red), m2S = piece(1.3, 2.85, K.blue), m2N = piece(2.85, 4.4, K.red);
    var t1 = [S.tex([-3.6, 0], 'S', { color: K.white }), S.tex([-2.1, 0], 'N', { color: K.white }), S.tex([2.1, 0], 'S', { color: K.white }), S.tex([3.6, 0], 'N', { color: K.white })];
    var sum = S.tex([0, -3.2], String.raw`\vec B\ \text{ tiếp tuyến đường sức};\qquad 1\,\mathrm{T}=1\,\frac{\mathrm{N}}{\mathrm{A\cdot m}}`, { color: K.yellow, size: 1.1 });

    S.step('Một <b>thanh nam châm</b> có hai cực: cực bắc <b>N</b> (đỏ) và cực nam <b>S</b> (xanh).',
      [S.create([magS, magN], { dur: 1.2 }), S.write([lblS, lblN], { delay: 0.8 })]);
    S.step('Quanh nam châm có <b>từ trường</b>. Ta vẽ nó bằng các <b>đường sức từ</b>: ra từ cực N, vào cực S, và đi tiếp bên trong từ S sang N, nên chúng <b>khép kín</b>.',
      [S.lag(S.create(lines, { dur: 1.2 }), 0.12), S.fadeIn(arrows, { delay: 1.6 }), S.create(inner, { delay: 1.8 })]);
    S.step('Kim la bàn đi dọc quanh nam châm: cực N của kim luôn chỉ theo <b>tiếp tuyến</b> của đường sức, tức là hướng của $\\vec B$.',
      [S.fadeIn([ring, needN, needS]), S.set(th, { v: 0.35 + 2 * Math.PI }, { dur: 7, delay: 0.8, ease: 'linear' })], { wait: 0.5 });
    S.step('Nơi đường sức <b>dày</b> (gần cực), từ trường <b>mạnh</b>: $B_1 > B_2$. Nơi đường sức thưa, $B$ nhỏ.',
      [S.fadeOut([ring, needN, needS]), S.create([d1, d2], { delay: 0.3 }), S.write(cmp, { delay: 0.8 })]);
    S.step('Bẻ đôi nam châm có được cực N và cực S riêng không? Không: mỗi mảnh lại có <b>đủ cả hai cực</b>. Không tồn tại đơn cực từ.',
      [S.fadeOut([d1, d2, cmp, magS, magN, lblS, lblN, inner].concat(lines, arrows), { dur: 0.6 }), S.create(cut, { delay: 0.5 }),
       S.fadeIn([m1S, m1N, m2S, m2N].concat(t1), { delay: 1.3, dur: 0.8 })], { wait: 1 });
    S.step('Độ lớn của $\\vec B$ đo bằng <b>tesla</b> (T). Đường sức từ khép kín, tiếp tuyến cho hướng của $\\vec B$.',
      [S.fadeOut(cut), S.write(sum, { delay: 0.5 }), S.indicate(sum, { delay: 2 })], { wait: 1.5 });
  }
});
