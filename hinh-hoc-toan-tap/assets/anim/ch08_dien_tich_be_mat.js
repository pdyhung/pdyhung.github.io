/* Hoạt hình ch08 bài 2: hình khai triển của hộp, diện tích xung quanh / toàn phần; hình trụ trải thành hình chữ nhật */
GeoAnim.register('ch08_dien_tich_be_mat', {
  bbox: [-3, 8.7, 16, -3.5],
  build: function (S, K) {
    var PI = Math.PI;
    var v = S.value(1);                       // 1 = hộp đã gấp, 0 = trải phẳng
    function th() { return v.s.v * PI / 2; }
    function Q(x, y, z) {
      var f = PI / 2 - 0.96 * v.s.v;          // góc nhìn: từ trên xuống (phẳng) -> nhìn xiên (gấp)
      return [x + 0.5 * y * Math.cos(f), y * Math.sin(f) + z * Math.cos(f)];
    }
    function F3(p) { return Q(p[0], p[1], p[2]); }
    function mk(list) { return function () { return list().map(F3); }; }
    var bottomF = mk(function () { return [[0, 0, 0], [4, 0, 0], [4, 3, 0], [0, 3, 0]]; });
    var frontF = mk(function () { var c = Math.cos(th()), s = Math.sin(th()); return [[0, 0, 0], [4, 0, 0], [4, -2 * c, 2 * s], [0, -2 * c, 2 * s]]; });
    var backF = mk(function () { var c = Math.cos(th()), s = Math.sin(th()); return [[0, 3, 0], [4, 3, 0], [4, 3 + 2 * c, 2 * s], [0, 3 + 2 * c, 2 * s]]; });
    var leftF = mk(function () { var c = Math.cos(th()), s = Math.sin(th()); return [[0, 0, 0], [0, 3, 0], [-2 * c, 3, 2 * s], [-2 * c, 0, 2 * s]]; });
    var rightF = mk(function () { var c = Math.cos(th()), s = Math.sin(th()); return [[4, 0, 0], [4, 3, 0], [4 + 2 * c, 3, 2 * s], [4 + 2 * c, 0, 2 * s]]; });
    var topF = mk(function () {
      var c = Math.cos(th()), s = Math.sin(th()), yb = 3 + 2 * c, zb = 2 * s, dy = 3 * Math.cos(2 * th()), dz = 3 * Math.sin(2 * th());
      return [[0, yb, zb], [4, yb, zb], [4, yb + dy, zb + dz], [0, yb + dy, zb + dz]];
    });
    function face(fn, col, op) { return S.polygon(fn, { color: col, fill: col, fillOpacity: op, width: 3 }); }
    var fBottom = face(bottomF, K.blue, 0.3), fTop = face(topF, K.blue, 0.3);
    // (thứ tự vẽ: đáy trước, mặt bên sau để thấy mặt khuất qua nét mờ)
    var fFront = face(frontF, K.green, 0.28), fBack = face(backF, K.green, 0.28);
    var fLeft = face(leftF, K.green, 0.2), fRight = face(rightF, K.green, 0.2);
    var sides = [fFront, fBack, fLeft, fRight], ends = [fBottom, fTop], all = [fBottom, fFront, fBack, fLeft, fRight, fTop];

    function lab(fn, s, col) { return S.tex(function () { return F3(fn()); }, s, { color: col, size: 0.95 }); }
    var aB = lab(function () { return [2, 1.5, 0]; }, '12', K.blue);
    var aT = lab(function () { var c = Math.cos(th()), s = Math.sin(th()); return [2, 3 + 2 * c + 1.5 * Math.cos(2 * th()), 2 * s + 1.5 * Math.sin(2 * th())]; }, '12', K.blue);
    var aF = lab(function () { return [2, -Math.cos(th()), Math.sin(th())]; }, '8', K.green);
    var aK = lab(function () { return [2, 3 + Math.cos(th()), Math.sin(th())]; }, '8', K.green);
    var aL = lab(function () { return [-Math.cos(th()), 1.5, Math.sin(th())]; }, '6', K.green);
    var aR = lab(function () { return [4 + Math.cos(th()), 1.5, Math.sin(th())]; }, '6', K.green);
    var areas = [aB, aT, aF, aK, aL, aR];
    var dims = S.tex([2.6, -1], '4 \\times 3 \\times 2', { color: K.white, size: 0.9 });

    var tx = 12.3;
    var e1 = S.tex([tx, 7.2], 'S_{xq} = 8 + 8 + 6 + 6 = 28', { color: K.green, size: 1 });
    var e2 = S.tex([tx, 5.7], '= 2(4 + 3) \\cdot 2 = P \\cdot h', { color: K.green, size: 1 });
    var e3 = S.tex([tx, 4.0], 'S_{\\text{đáy}} = 2 \\cdot 12 = 24', { color: K.blue, size: 1 });
    var e4 = S.tex([tx, 2.3], 'S_{tp} = 28 + 24 = 52', { color: K.yellow, size: 1.2 });

    // hình trụ
    var rr = 1.2, hh = 2.5, cc = [1.5, 5.6], y0 = 0.6, Lr = 2 * PI * rr, x0 = cc[0] - Lr / 2;
    var disc = S.circle(cc, rr, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var disc2 = S.circle([cc[0], -1.9], rr, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var circP = S.path(S.circlePts(cc, rr, -PI / 2, 3 * PI / 2, 90), { color: K.green, width: 5 });
    var linePts = []; for (var i = 0; i < 90; i++) linePts.push([x0 + Lr * i / 89, y0 + hh]);
    var rect = S.polygon([[x0, y0], [x0 + Lr, y0], [x0 + Lr, y0 + hh], [x0, y0 + hh]], { color: K.green, fill: K.green, fillOpacity: 0.25, width: 3 });
    var lr = S.tex([cc[0] + 2.1, cc[1]], 'r = 1{,}2', { color: K.blue, size: 0.9 });
    var lL = S.tex([cc[0], y0 - 0.5], '2\\pi r', { color: K.green, size: 0.95 });
    var lh = S.tex([x0 + Lr + 0.75, y0 + hh / 2], 'h = 2{,}5', { color: K.green, size: 0.9 });
    var sxq = 2 * PI * rr * hh, sd = 2 * PI * rr * rr, stp = sxq + sd;
    var c1 = S.tex([tx, 6.6], 'S_{xq} = 2\\pi r h', { color: K.green, size: 1.1 });
    var c2 = S.tex([tx, 5.1], '= 2\\pi \\cdot 1{,}2 \\cdot 2{,}5 = ' + S.fmt(sxq / PI, 0) + '\\pi \\approx ' + S.fmt(sxq, 2), { color: K.green, size: 1 });
    var c3 = S.tex([tx, 3.4], 'S_{tp} = S_{xq} + 2\\pi r^2', { color: K.yellow, size: 1.1 });
    var c4 = S.tex([tx, 1.9], '= ' + S.fmt(sxq, 2) + ' + ' + S.fmt(sd, 2) + ' \\approx ' + S.fmt(stp, 2), { color: K.yellow, size: 1 });

    S.step('Một hộp chữ nhật $4 \\times 3 \\times 2$ có $6$ mặt: hai đáy (xanh dương) và bốn mặt bên (xanh lá).',
      [S.lag(S.create(all, { dur: 0.9 }), 0.25), S.write(dims, { delay: 1.8 })]);
    S.step('Cắt dọc một số cạnh rồi trải các mặt lên mặt phẳng: ta được <b>hình khai triển</b>. Gấp lại đúng chỗ sẽ trở về cái hộp.',
      [S.fadeOut(dims, { dur: 0.3 }), S.set(v, { v: 0 }, { dur: 3.2, delay: 0.4 })], { wait: 0.5 });
    S.step('Tính diện tích từng mặt: hai đáy $4 \\times 3 = 12$, hai mặt $4 \\times 2 = 8$, hai mặt $3 \\times 2 = 6$.',
      [S.lag(S.write(areas), 0.25)]);
    S.step('Bốn mặt bên ghép lại cho <b>diện tích xung quanh</b>: $8 + 8 + 6 + 6 = 28$, cũng bằng chu vi đáy nhân chiều cao.',
      [S.set(ends, { fillOpacity: 0.06 }, { dur: 0.5 }), S.indicate(sides, { delay: 0.5, dur: 1.2 }), S.write(e1, { delay: 0.6 }), S.write(e2, { delay: 2 })]);
    S.step('Cộng thêm hai đáy $2 \\cdot 12 = 24$ ta được <b>diện tích toàn phần</b> $S_{tp} = 28 + 24 = 52$.',
      [S.set(ends, { fillOpacity: 0.3 }, { dur: 0.5 }), S.indicate(ends, { delay: 0.5, dur: 1.2 }), S.write(e3, { delay: 0.6 }), S.write(e4, { delay: 1.8 })]);
    S.step('Với hình trụ, ta cũng trải mặt xung quanh. Bắt đầu từ đáy là hình tròn bán kính $r = 1{,}2$; đường tròn đáy dài $2\\pi r$.',
      [S.fadeOut(areas.concat(all, [e1, e2, e3, e4]), { dur: 0.5 }), S.create(disc, { delay: 0.6 }), S.create(circP, { delay: 1.2, dur: 1.2 }), S.write(lr, { delay: 1.6 })]);
    S.step('Mở đường tròn đáy ra thành đoạn thẳng dài $2\\pi r$: mặt xung quanh trải ra là <b>hình chữ nhật</b> $2\\pi r \\times h$.',
      [S.transform(circP, linePts, { dur: 2 }), S.fadeIn(rect, { delay: 1.8, dur: 0.8 }), S.write(lL, { delay: 2 }), S.write(lh, { delay: 2.3 })]);
    S.step('Diện tích xung quanh bằng diện tích hình chữ nhật đó, còn toàn phần cộng thêm hai đáy hình tròn.',
      [S.create(disc2, { dur: 0.8 }), S.write(c1, { delay: 0.5 }), S.write(c2, { delay: 1.5 }), S.write(c3, { delay: 2.6 }), S.write(c4, { delay: 3.6 })]);
    S.step('<b>Tổng kết:</b> $S_{tp} = S_{xq} + S_{\\text{đáy}}$ (cộng cả hai đáy nếu có hai đáy); hình trụ: $S_{xq} = 2\\pi r h$, $S_{tp} = 2\\pi r(r + h)$.',
      [S.indicate(c1, { dur: 1 }), S.indicate(c3, { delay: 1, dur: 1 })], { wait: 1.5 });
  }
});
