/* Hoạt hình ch08 bài 6: phép thử đường ngang, thu hẹp tập xác định, hàm ngược của x² trên x ≥ 0 */
GeoAnim.register('ch08_nguoc_duong_ngang', {
  bbox: [-5, 4.5, 5, -3.5], axes: 'numbers',
  build: function (S, K) {
    var c = S.value(2.25), rs = S.value(0);
    var left = S.graph(function (x) { return x * x; }, -2.1, 0, { color: K.blue, width: 3.5 });
    var right = S.graph(function (x) { return x * x; }, 0, 2.1, { color: K.blue, width: 3.5 });
    var hl = S.line(function () { return [-5, c.s.v]; }, function () { return [5, c.s.v]; }, { color: K.red, width: 2.5 });
    var A1 = S.point(function () { return [Math.sqrt(Math.max(c.s.v, 0)), c.s.v]; }, { color: K.yellow, r: 6, visible: function () { return c.s.v >= 0; } });
    var A2 = S.point(function () { return [-Math.sqrt(Math.max(c.s.v, 0)), c.s.v]; }, { color: K.yellow, r: 6, visible: function () { return c.s.v > 0.001 && rs.s.v < 0.5; } });
    var cnt = S.tex([-4.8, 2.9], function () {
      var n = c.s.v < -0.001 ? 0 : (Math.abs(c.s.v) < 0.001 ? 1 : (rs.s.v < 0.5 ? 2 : 1));
      if (c.s.v < -0.001) n = 0;
      return '\\text{Số giao điểm: }' + n;
    }, { color: K.red, anchor: 'left', size: 0.95 });
    var tf = S.tex([-4.8, 3.8], 'f(x) = x^2', { color: K.blue, anchor: 'left' });
    var yx = S.line([-5, -5], [5, 5], { color: K.yellow, dash: 8, width: 2 });
    var sq = S.graph(function (x) { return Math.sqrt(x); }, 0, 5, { color: K.green, width: 3.5 });
    var nsq = S.graph(function (x) { return -Math.sqrt(x); }, 0, 5, { color: K.orange, width: 3.5 });
    var st = S.tex([0.2, -3.0], 'y = x^2 \\to x = y^2 \\to y = \\sqrt{x}', { color: K.green, anchor: 'left', size: 0.95 });
    var chk = S.tex([0.2, -3.0], '\\bigl(\\sqrt{x}\\bigr)^2 = x', { color: K.yellow, anchor: 'left', size: 0.95 });
    S.step('Hàm $f(x) = x^2$ có khả nghịch không? Hàm khả nghịch khi mỗi giá trị đầu ra ứng với <b>đúng một</b> đầu vào.',
      [S.write(tf), S.create([left, right], { dur: 1.6, delay: 0.5 })]);
    S.step('Phép thử đường ngang: đường $y = 2{,}25$ cắt đồ thị tại hai điểm $x = \\pm 1{,}5$. Hai đầu vào cho cùng một đầu ra, nên $f$ <b>không</b> một-một.',
      [S.fadeIn(hl), S.fadeIn([A1, A2], { delay: 0.4 }), S.fadeIn(cnt, { delay: 0.6 })]);
    S.step('Kéo đường ngang lên xuống: lúc cắt hai điểm, lúc một điểm (ở đỉnh), lúc không cắt. Chỉ cần một vị trí cắt hai điểm là đủ để kết luận.',
      [S.set(c, { v: 0, dur: 2.2, ease: 'inOut' }), S.set(c, { v: -1.5, dur: 1.5, delay: 2.4, ease: 'inOut' }), S.set(c, { v: 2.25, dur: 2, delay: 4, ease: 'inOut' })]);
    S.step('Cách cứu: <b>thu hẹp tập xác định</b> về $x \\ge 0$ (cắt tại hoành độ đỉnh). Nhánh trái mờ đi, mọi đường ngang cắt tối đa một điểm.',
      [S.set(left, { color: K.muted, opacity: 0.35, dur: 0.8 }), S.set(rs, { v: 1, dur: 0.6 })]);
    S.step('Tìm hàm ngược: đổi chỗ $x$ và $y$ được $x = y^2$, với $y \\ge 0$ suy ra $y = \\sqrt{x}$. Đồ thị (xanh lá) đối xứng với nhánh phải qua $y = x$.',
      [S.create(yx), S.create(sq, { dur: 2, delay: 0.6 }), S.write(st, { delay: 0.8 })]);
    S.step('Nếu chọn nhánh trái ($x \\le 0$), ta được hàm ngược khác: $y = -\\sqrt{x}$ (màu cam). Mỗi cách thu hẹp cho một hàm ngược riêng.',
      [S.create(nsq, { dur: 2 }), S.set(left, { color: K.blue, opacity: 1, dur: 0.8, delay: 0.3 }), S.set(right, { color: K.muted, opacity: 0.35, dur: 0.8, delay: 0.3 })]);
    S.step('Kiểm tra bằng hàm hợp: $f(g(x)) = x$ và $g(f(x)) = x$ trên miền phù hợp. Tóm lại: một-một thì có hàm ngược; chưa một-một thì thu hẹp trước.',
      [S.fadeOut(st, { dur: 0.3 }), S.set(left, { color: K.muted, opacity: 0.35, dur: 0.6 }), S.set(right, { color: K.blue, opacity: 1, dur: 0.6 }), S.write(chk, { delay: 0.5 }), S.indicate(sq, { delay: 1.5 })], { wait: 1.5 });
  }
});
