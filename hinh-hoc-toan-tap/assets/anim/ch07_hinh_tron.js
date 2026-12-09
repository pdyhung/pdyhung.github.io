/* Hoạt hình ch07 bài 6: lăn đường tròn -> C = πd; cắt quạt xếp xen kẽ -> S = πr² */
GeoAnim.register('ch07_hinh_tron', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI, r = 1.5, d = 2 * r, x0 = -6.5, gy = -3, cy = gy + r, Ct = 2 * PI * r;
    var th = S.value(0);
    var cen = function () { return [x0 + r * th.s.v, cy]; };
    var circ = S.circle(cen, r, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.08 });
    var ctr = S.point(cen, { color: K.white, r: 4 });
    var mark = S.point(function () { return [x0 + r * th.s.v - r * Math.sin(th.s.v), cy - r * Math.cos(th.s.v)]; }, { color: K.yellow, r: 7 });
    var diam = S.segment([x0 - r, cy], [x0 + r, cy], { color: K.blue, width: 4 });
    var ld = S.tex([x0, cy + 0.6], 'd', { color: K.blue, size: 1.1 });
    var ground = S.segment([-7.5, gy], [4.8, gy], { color: K.grey, width: 2 });
    var trail = S.segment([x0, gy], function () { return [x0 + r * th.s.v, gy]; }, { color: K.yellow, width: 6 });
    var lc = S.tex(function () { return [x0 + r * th.s.v / 2, gy - 0.5]; }, 'C', { color: K.yellow, size: 1.1 });
    var dseg = [], dlab = [], k;
    for (k = 0; k < 3; k++) {
      dseg.push(S.segment([x0 + d * k + 0.04, gy - 0.9], [x0 + d * (k + 1) - 0.04, gy - 0.9], { color: K.blue, width: 6 }));
      dlab.push(S.tex([x0 + d * (k + 0.5), gy - 1.5], 'd', { color: K.blue, size: 1.0 }));
    }
    var rest = S.segment([x0 + 3 * d + 0.04, gy - 0.9], [x0 + Ct, gy - 0.9], { color: K.red, width: 6 });
    var lr = S.tex([x0 + 3 * d + 0.6, gy - 1.5], S.fmt(Ct / d - 3, 2) + 'd', { color: K.red, size: 0.9 });
    var e1 = S.tex([1.6, 3.3], 'C \\approx ' + S.fmt(Ct / d, 2) + '\\, d', { size: 1.4, color: K.yellow });
    var e2 = S.tex([1.6, 1.7], 'C = \\pi d = 2 \\pi r', { size: 1.5, color: K.yellow });
    var e0 = S.tex([1.6, 3.3], 'C : d = ' + S.fmt(Ct / d, 3) + '\\ldots = \\pi', { size: 1.3, color: K.yellow });
    /* phần diện tích */
    var n = 16, al = 2 * PI / n, R = 2.4, ox = -4.5, oy = 1.6, xs = -1.5, yb = -3.8, w = R * al;
    function sector(cx, cyy, phi) {
      var pts = [[cx, cyy]], q;
      for (q = 0; q <= 6; q++) { var t = phi - al / 2 + al * q / 6; pts.push([cx + R * Math.cos(t), cyy + R * Math.sin(t)]); }
      return pts;
    }
    var circ2 = S.circle([ox, oy], R, { color: K.white, width: 3 });
    var secs = [], ends = [];
    for (k = 0; k < n; k++) {
      var col = k % 2 ? K.teal : K.blue;
      secs.push(S.polygon(sector(ox, oy, k * al + al / 2), { color: col, fill: col, fillOpacity: 0.5, width: 1.5 }));
      ends.push(k % 2 ? sector(xs + k * w / 2, yb + R, -PI / 2) : sector(xs + k * w / 2, yb, PI / 2));
    }
    var rad = S.segment([ox, oy], [ox + R, oy], { color: K.green, width: 4 });
    var lrad = S.tex([ox + R / 2, oy + 0.5], 'r', { color: K.green, size: 1.1 });
    var half = S.tex([xs + 3.8, -0.8], '\\pi r', { color: K.yellow, size: 1.3 });
    var hbr = S.segment([xs - 0.3, -1.1], [xs + 7.5, -1.1], { color: K.yellow, width: 3 });
    var rr = S.tex([xs + 8.4, yb + R / 2], 'r', { color: K.green, size: 1.2 });
    var rbr = S.segment([xs + 7.9, yb], [xs + 7.9, yb + R], { color: K.green, width: 3 });
    var s1 = S.tex([3.2, 3.6], 'S \\approx \\pi r \\cdot r', { size: 1.3, color: K.white });
    var s2 = S.tex([3.2, 2.2], 'S = \\pi r^2', { size: 1.7, color: K.yellow });
    var partA = [circ, ctr, mark, diam, ld, ground, trail, lc, e0, e1, e2].concat(dseg, dlab, [rest, lr]);

    S.step('Một hình tròn có đường kính $d$. Ta sẽ đo chu vi của nó bằng cách <b>lăn</b> trên một đường thẳng.',
      [S.fadeIn([circ, ctr]), S.create(diam, { delay: 0.5 }), S.write(ld, { delay: 0.8 }), S.create(ground, { delay: 0.5 })]);
    S.step('Lăn đúng một vòng: điểm đánh dấu chạm đất trở lại, quãng đường đi được chính là <b>chu vi</b> $C$.',
      [S.fadeOut([diam, ld], { dur: 0.4 }), S.show([mark, trail]), S.fadeIn(lc, { delay: 0.3 }), S.set(th, { v: 2 * PI }, { dur: 5, delay: 0.5, ease: 'linear' })], { wait: 0.6 });
    S.step('Đem đường kính $d$ đặt dọc theo đoạn đó: vừa đủ <b>ba lần</b> và còn thừa một chút.',
      [S.lag(S.create(dseg, { dur: 0.6 }), 0.8), S.lag(S.fadeIn(dlab, { delay: 0.6 }), 0.8), S.create(rest, { delay: 3 }), S.write(lr, { delay: 3.3 })], { wait: 0.5 });
    S.step('Phần thừa khoảng $0{,}14 d$: chu vi gấp đường kính khoảng $3{,}14$ lần. Tỉ số này luôn bằng <b>số pi</b>, với mọi hình tròn.',
      [S.write(e0), S.indicate(rest, { delay: 0.4 })]);
    S.step('Vậy $C = \\pi d = 2\\pi r$.', [S.retex(e0, 'C = \\pi d'), S.write(e2, { delay: 0.5 }), S.indicate(e2, { delay: 1.2 })], { wait: 0.8 });
    S.step('Còn <b>diện tích</b>? Cắt hình tròn bán kính $r$ thành $' + n + '$ hình quạt bằng nhau.',
      [S.fadeOut(partA, { dur: 0.6 }), S.create(circ2, { delay: 0.7 }), S.fadeIn(secs, { delay: 1.2, dur: 0.8 }), S.create(rad, { delay: 1.8 }), S.write(lrad, { delay: 2 })]);
    S.step('Xếp các quạt <b>xen kẽ</b> (một quạt hướng lên, một quạt hướng xuống).',
      [S.fadeOut([circ2, rad, lrad], { dur: 0.4 })].concat(secs.map(function (m, i) { return S.set(m, { pts: ends[i] }, { dur: 2.4, delay: 0.5 + i * 0.1 }); })), { wait: 0.6 });
    S.step('Hình xếp gần như một <b>hình chữ nhật</b>: dài bằng nửa chu vi, $\\pi r$, và rộng $r$.',
      [S.create(hbr), S.write(half, { delay: 0.4 }), S.create(rbr, { delay: 0.8 }), S.write(rr, { delay: 1 }), S.write(s1, { delay: 1.6 })]);
    S.step('<b>Tóm lại:</b> hình tròn bán kính $r$ có $C = 2\\pi r$ và $S = \\pi r^2$.',
      [S.write(s2), S.indicate(s2, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
