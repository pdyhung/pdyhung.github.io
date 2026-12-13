/* Hoạt hình ch07 bài 5: diện tích hình tròn và hình quạt */
GeoAnim.register('ch07_hinh_quat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = 2.5, PI = Math.PI, O = [-5, 1.8], yb = -4.3, tx = 3.2;
    var circ = S.circle(O, R, { color: K.blue, width: 3 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.3] });
    function norm(a) { while (a > PI) a -= 2 * PI; while (a <= -PI) a += 2 * PI; return a; }
    /* n hình quạt bằng nhau; u = 0: nằm trong hình tròn, u = 1: xếp xen kẽ thành dải */
    function pieces(n, u) {
      var w = 2 * PI / n, xs = -(n - 1) * R * w / 4, arr = [];
      for (var k = 0; k < n; k++) (function (k) {
        var beta = (k + 0.5) * w, bf = (k % 2 === 0) ? PI / 2 : -PI / 2, dl = norm(bf - beta);
        var ap = [xs + k * R * w / 2, yb + (k % 2 === 0 ? 0 : R)];
        arr.push(S.polygon(function () {
          var t = u.s.v, a0 = [O[0] + (ap[0] - O[0]) * t, O[1] + (ap[1] - O[1]) * t], pts = [a0], m = 8;
          for (var j = 0; j <= m; j++) { var a = beta - w / 2 + w * j / m + dl * t; pts.push([a0[0] + R * Math.cos(a), a0[1] + R * Math.sin(a)]); }
          return pts;
        }, { color: K.white, width: 1.5, fill: (k % 2 === 0) ? K.blue : K.teal, fillOpacity: 0.6 }));
      })(k);
      return arr;
    }
    var u8 = S.value(0), u24 = S.value(0);
    var p8 = pieces(8, u8), p24 = pieces(24, u24);
    var n8 = S.tex([tx, 3.4], 'n = 8', { color: K.yellow, size: 1.2 });
    S.step('Một chiếc pizza (hình tròn bán kính $r$) được cắt thành $8$ miếng bằng nhau. Mỗi miếng là một <b>hình quạt</b>.',
      [S.create(circ), S.create(Op), S.lag(p8.map(function (p) { return S.create(p, { dur: 0.6 }); }), 0.12, 0.6), S.write(n8, { delay: 1.8 })]);
    S.step('Tách các miếng ra, rồi xếp <b>xen kẽ</b>: một miếng úp, một miếng ngửa. Ta được một dải hơi lượn sóng.',
      [S.fadeOut([circ, Op]), S.set(u8, { v: 1 }, { dur: 3.5, delay: 0.5, ease: 'inOut' })], { wait: 0.5 });
    var n24 = S.tex([tx, 3.4], 'n = 24', { color: K.yellow, size: 1.2 });
    S.step('Cắt nhỏ hơn: $24$ miếng. Dải xếp được bớt lượn sóng đi rất nhiều và trông gần như một <b>hình chữ nhật</b>.',
      [S.fadeOut(p8.concat([n8])), S.fadeIn(p24, { delay: 0.8, dur: 0.1 }), S.write(n24, { delay: 0.8 }),
       S.set(u24, { v: 1 }, { dur: 3.5, delay: 1.2, ease: 'inOut' })], { wait: 0.5 });
    var rect = S.polygon([[-PI * R / 2, yb], [PI * R / 2, yb], [PI * R / 2, yb + R], [-PI * R / 2, yb + R]], { color: K.yellow, width: 3, dash: 8, fill: K.yellow, fillOpacity: 0.05 });
    var lw = S.tex([0, yb + R + 0.5], '\\pi r', { color: K.orange, size: 1.15 });
    var lh = S.tex([-PI * R / 2 - 0.6, yb + R / 2], 'r', { color: K.green, size: 1.15 });
    var sr = S.tex([tx, 1.9], 'S \\approx \\pi r \\cdot r = \\pi r^2', { color: K.yellow, size: 1.35 });
    S.step('Dải ấy là hình chữ nhật có chiều dài bằng <b>nửa chu vi</b> $\\pi r$ và chiều rộng bằng <b>bán kính</b> $r$. Vậy diện tích hình tròn là $S = \\pi r^2$.',
      [S.create(rect), S.write([lw, lh], { delay: 0.6 }), S.write(sr, { delay: 1.4 }), S.indicate(sr, { delay: 2.4 })], { wait: 0.8 });

    /* hình quạt */
    var O2 = [-4.4, 0.4];
    var tn = S.value(0);
    var Op2 = S.point(O2, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.3] });
    var c2 = S.circle(O2, R, { color: K.grey, width: 2.5 });
    var A2 = S.point([O2[0] + R, O2[1]], { color: K.blue, label: 'A', labelDir: [0.35, -0.2] });
    var B2 = S.point(function () { var a = tn.s.v * PI / 180; return [O2[0] + R * Math.cos(a), O2[1] + R * Math.sin(a)]; }, { color: K.blue, label: 'B', labelDir: [0.3, 0.35] });
    var sec = S.polygon(function () { return [O2].concat(S.circlePts(O2, R, 0, Math.max(tn.s.v, 0.01) * PI / 180, 48)); }, { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.3 });
    var ang = S.angle(A2, Op2, B2, { r: 0.7, color: K.purple, ccw: true });
    var fr = S.tex([tx, 3.4], function () { return '\\dfrac{n}{360} = \\dfrac{' + S.fmt(tn.s.v, 0) + '}{360} = ' + S.fmt(tn.s.v / 360, 3); }, { color: K.purple, size: 1.15 });
    var sq = S.tex([tx, 2.0], function () { return 'S_q = \\dfrac{n}{360}\\cdot \\pi r^2 = ' + S.fmt(PI * R * R * tn.s.v / 360, 2); }, { color: K.yellow, size: 1.1 });
    S.step('Hình quạt có cung $n^\\circ$ chiếm $\\dfrac{n}{360}$ hình tròn. Cho góc ở tâm tăng dần: $90^\\circ$ là $\\tfrac14$ hình tròn, $180^\\circ$ là $\\tfrac12$.',
      [S.fadeOut([rect, lw, lh, sr, p24, n24]), S.create([c2, Op2, A2], { delay: 0.6 }), S.create([B2, sec, ang], { delay: 1 }), S.write([fr, sq], { delay: 1.4 }),
       S.set(tn, { v: 90 }, { dur: 2, delay: 1.4 }), S.set(tn, { v: 180 }, { dur: 2, delay: 4 }), S.set(tn, { v: 60 }, { dur: 2, delay: 6.6 })], { wait: 0.5 });

    var ll = S.tex([tx, 0.6], function () { return 'l = \\dfrac{\\pi r n}{180} = ' + S.fmt(PI * R * tn.s.v / 180, 2); }, { color: K.orange, size: 1.1 });
    var lr = S.tex([tx, -0.8], function () { var l = PI * R * tn.s.v / 180; return '\\dfrac{l\\, r}{2} = \\dfrac{' + S.fmt(l, 2) + ' \\cdot ' + S.fmt(R, 1) + '}{2} = ' + S.fmt(l * R / 2, 2); }, { color: K.green, size: 1.1 });
    S.step('Độ dài cung $l = \\dfrac{\\pi r n}{180}$. Tính $\\dfrac{l\\,r}{2}$ rồi so với $S_q$: hai kết quả luôn bằng nhau, vì $S_q = \\dfrac{\\pi r^2 n}{360} = \\dfrac{l\\, r}{2}$.',
      [S.write([ll, lr]), S.set(tn, { v: 135 }, { dur: 2, delay: 1.2 }), S.set(tn, { v: 250 }, { dur: 2.4, delay: 3.4 }), S.indicate([sq, lr], { delay: 5.8 })], { wait: 0.5 });

    var fin1 = S.tex([tx, -2.3], 'S = \\pi r^2', { color: K.yellow, size: 1.3 });
    var fin2 = S.tex([tx, -3.5], 'S_q = \\dfrac{\\pi r^2 n}{360} = \\dfrac{l\\, r}{2}', { color: K.yellow, size: 1.3 });
    S.step('Tổng kết: hình tròn có $S = \\pi r^2$; hình quạt cung $n^\\circ$ có $S_q = \\dfrac{\\pi r^2 n}{360} = \\dfrac{l r}{2}$.',
      [S.write([fin1, fin2]), S.set(tn, { v: 100 }, { dur: 1.6 }), S.indicate([fin1, fin2], { delay: 1.8 })], { wait: 1.5 });
  }
});
