/* Hoạt hình ch09 bài 2: tổng Riemann trái, phải, trung điểm của f(x) = x^2 trên [0; 2] */
GeoAnim.register('ch09_riemann', {
  bbox: [-1.2, 4.8, 7, -1.4], axes: true,
  build: function (S, K) {
    var f = function (x) { return x * x; };
    var rects = function (f, a, b, n, mode) {
      var d = (b - a) / n, out = [], i, x0, x1, h;
      for (i = 0; i < n; i++) {
        x0 = a + i * d; x1 = x0 + d; h = f(mode === 'L' ? x0 : mode === 'R' ? x1 : x0 + d / 2);
        out.push(S.polygon([[x0, 0], [x0, h], [x1, h], [x1, 0]], { color: h >= 0 ? K.green : K.red, width: 1.2, fill: h >= 0 ? K.green : K.red, fillOpacity: 0.4 }));
      }
      return out;
    };
    var rsum = function (f, a, b, n, mode) { var d = (b - a) / n, s = 0, i, x0; for (i = 0; i < n; i++) { x0 = a + i * d; s += f(mode === 'L' ? x0 : mode === 'R' ? x0 + d : x0 + d / 2); } return s * d; };

    var ex = 8 / 3;
    var L4 = rsum(f, 0, 2, 4, 'L'), R4 = rsum(f, 0, 2, 4, 'R'), M4 = rsum(f, 0, 2, 4, 'M'), L16 = rsum(f, 0, 2, 16, 'L'), R16 = rsum(f, 0, 2, 16, 'R');
    var lb = [1, 2].map(function (k) { return S.tex([k, -0.4], String(k), { color: K.muted, size: 0.7 }); });
    var gr = S.graph(f, 0, 2.2, { color: K.blue, width: 3 });
    var gl = S.tex([2.5, 4.4], 'f(x) = x^2,\\ [0;\\,2]', { color: K.blue, size: 0.8, anchor: 'left' });
    var area = S.polygon(function () { var p = [[0, 0]], i; for (i = 0; i <= 60; i++) p.push([2 * i / 60, f(2 * i / 60)]); p.push([2, 0]); return p; }, { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.3 });
    var q = S.tex([3.3, 2.0], '?', { color: K.yellow, size: 1.4 });
    var rl = rects(f, 0, 2, 4, 'L'), rr = rects(f, 0, 2, 4, 'R'), rm = rects(f, 0, 2, 4, 'M'), rl16 = rects(f, 0, 2, 16, 'L'), rr16 = rects(f, 0, 2, 16, 'R');
    var tl = S.tex([2.5, 3.7], 'L_4 = ' + S.fmt(L4, 3) + ' < \\dfrac{8}{3}', { color: K.green, size: 0.8, anchor: 'left' });
    var tr = S.tex([2.5, 2.9], 'R_4 = ' + S.fmt(R4, 3) + ' > \\dfrac{8}{3}', { color: K.orange, size: 0.8, anchor: 'left' });
    var tm = S.tex([2.5, 2.1], 'M_4 = ' + S.fmt(M4, 3), { color: K.purple, size: 0.8, anchor: 'left' });
    var tl2 = S.tex([2.5, 1.4], 'L_{16} = ' + S.fmt(L16, 3), { color: K.green, size: 0.8, anchor: 'left' });
    var tr2 = S.tex([2.5, 0.7], 'R_{16} = ' + S.fmt(R16, 3), { color: K.orange, size: 0.8, anchor: 'left' });
    var tz = S.tex([4.7, 2.3], '\\dfrac{8}{3} \\approx ' + S.fmt(ex, 3), { color: K.yellow, size: 0.9, anchor: 'left' });
    var fin = S.tex([3.2, -0.9], 'L_n \\le \\int_0^2 x^2\\,dx \\le R_n', { color: K.yellow, size: 0.9 });
    S.step('Bài toán: tìm diện tích miền dưới parabol $y = x^2$ trên $[0; 2]$. Hình này không phải đa giác nên ta xấp xỉ.',
      [S.create(gr, { dur: 1.4 }), S.fadeIn(lb), S.fadeIn(gl, { delay: 1 }), S.fadeIn(area, { delay: 1.2 }), S.fadeIn(q, { delay: 1.5 })]);
    S.step('Chia $[0; 2]$ thành $4$ đoạn bằng nhau, $\\Delta x = 0{,}5$. Dựng hình chữ nhật có chiều cao là giá trị $f$ ở <b>đầu mút trái</b>: tổng trái $L_4$.',
      [S.fadeOut([q, area]), S.fadeIn(rl, { dur: 0.9 }), S.write(tl, { delay: 1 })]);
    S.step('Đổi sang <b>đầu mút phải</b>: hàm tăng nên các hình chữ nhật nhô lên trên đồ thị, tổng phải $R_4$ lớn hơn giá trị thật.',
      [S.fadeOut(rl, { dur: 0.5 }), S.fadeIn(rr, { delay: 0.4, dur: 0.9 }), S.write(tr, { delay: 1.2 })]);
    S.step('Lấy chiều cao tại <b>trung điểm</b> mỗi đoạn: phần thừa và phần thiếu gần bù nhau, $M_4$ khá sát.',
      [S.fadeOut(rr, { dur: 0.5 }), S.fadeIn(rm, { delay: 0.4, dur: 0.9 }), S.write(tm, { delay: 1.2 })]);
    S.step('Tăng lên $n = 16$ đoạn: tổng trái và tổng phải kẹp giá trị thật chặt hơn nhiều.',
      [S.fadeOut(rm, { dur: 0.5 }), S.fadeIn(rl16, { delay: 0.4, dur: 0.9 }), S.write([tl2, tr2], { delay: 1.2 })]);
    S.step('Hình chữ nhật phải ở $n = 16$: nhìn thấy phần thừa rất nhỏ so với lúc $n = 4$.',
      [S.fadeOut(rl16, { dur: 0.5 }), S.fadeIn(rr16, { delay: 0.4, dur: 0.9 })]);
    S.step('Cả hai dãy cùng tiến tới $\\dfrac{8}{3} \\approx 2{,}667$ khi $n$ tăng. Giá trị chung ấy chính là diện tích cần tìm.',
      [S.fadeOut(rr16, { dur: 0.5 }), S.fadeIn(area, { delay: 0.4 }), S.write(tz, { delay: 1 })]);
    S.step('<b>Ý chính:</b> tổng Riemann trái và phải kẹp diện tích thật; $n$ càng lớn thì kẹp càng chặt.',
      [S.write(fin), S.indicate(area, { delay: 1 })], { wait: 1.5 });
  }
});
