/* Hoạt hình ch08 bài 3: tịnh tiến, co giãn, phản xạ đồ thị — g(x) = a·f(b(x − h)) + k */
GeoAnim.register('ch08_bien_doi_do_thi', {
  bbox: [-6, 5, 6, -4], axes: 'numbers',
  build: function (S, K) {
    var f = function (t) { return (t - 1) * (t - 1); };
    var h = S.value(0), k = S.value(0), cx = S.value(1), cy = S.value(1);
    var base = S.graph(f, -1.3, 3.3, { color: K.blue, width: 3 });
    var G = S.path(function () {
      var pts = [];
      for (var t = -5; t <= 7.001; t += 0.1) pts.push([h.s.v + cx.s.v * t, cy.s.v * f(t) + k.s.v]);
      return pts;
    }, { color: K.orange, width: 3.5 });
    var P0 = S.point([2, f(2)], { color: K.blue, r: 6, label: 'P', labelDir: [0.45, -0.35] });
    var P1 = S.point(function () { return [h.s.v + cx.s.v * 2, cy.s.v * f(2) + k.s.v]; }, { color: K.orange, r: 6, label: "P'", labelDir: [0.45, 0.35] });
    var lab = S.tex([-3.5, -2.9], 'y = f(x)', { color: K.blue, size: 1.1 });
    var gen = S.tex([-5.9, 4.2], 'g(x) = a\\,f\\bigl(b(x-h)\\bigr) + k', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Cho đồ thị hàm số $y = f(x) = (x-1)^2$ (màu xanh) và điểm $P(2;\\,1)$ trên đồ thị. Ta sẽ “nắn” đồ thị này theo từng cách.',
      [S.create(base, { dur: 1.5 }), S.create(P0, { delay: 1.3 }), S.write(lab, { delay: 1 })]);
    S.step('Cộng thêm $2$ <b>bên ngoài</b>: $g(x) = f(x) + 2$. Mọi điểm đi <b>lên</b> $2$ đơn vị: $P(2;1)$ thành $P\'(2;3)$.',
      [S.fadeIn([G, P1], { dur: 0.3 }), S.set(k, { v: 2, dur: 2, delay: 0.5, ease: 'inOut' }), S.retex(lab, 'g(x) = f(x) + 2')]);
    S.step('Trừ $2$ <b>bên trong</b>: $g(x) = f(x-2)$. Đồ thị dịch sang <b>phải</b> $2$ đơn vị — ngược với cảm giác ban đầu.',
      [S.set(k, { v: 0, dur: 1.8, ease: 'inOut' }), S.set(h, { v: 2, dur: 1.8, ease: 'inOut' }), S.retex(lab, 'g(x) = f(x-2)')]);
    S.step('Nhân $2$ bên ngoài: $g(x) = 2f(x)$. Tung độ mọi điểm gấp đôi: đồ thị <b>giãn dọc</b> theo trục Oy.',
      [S.set(h, { v: 0, dur: 1.8, ease: 'inOut' }), S.set(cy, { v: 2, dur: 1.8, ease: 'inOut' }), S.retex(lab, 'g(x) = 2f(x)')]);
    S.step('Nhân $2$ bên trong: $g(x) = f(2x)$. Hoành độ mọi điểm giảm một nửa: đồ thị <b>co ngang</b>, $P\'$ chạy về $(1;1)$.',
      [S.set(cy, { v: 1, dur: 1.8, ease: 'inOut' }), S.set(cx, { v: 0.5, dur: 1.8, ease: 'inOut' }), S.retex(lab, 'g(x) = f(2x)')]);
    S.step('Dấu trừ ngoài: $g(x) = -f(x)$. Đồ thị <b>lật</b> qua trục hoành, $(x;y)$ thành $(x;-y)$.',
      [S.set(cx, { v: 1, dur: 1.8, ease: 'inOut' }), S.set(cy, { v: -1, dur: 1.8, ease: 'inOut' }), S.retex(lab, 'g(x) = -f(x)')]);
    S.step('Dấu trừ trong: $g(x) = f(-x)$. Đồ thị lật qua trục tung, $(x;y)$ thành $(-x;y)$.',
      [S.set(cy, { v: 1, dur: 1.8, ease: 'inOut' }), S.set(cx, { v: -1, dur: 1.8, ease: 'inOut' }), S.retex(lab, 'g(x) = f(-x)')]);
    S.step('Kết hợp: $g(x) = -f(x-2) + 3$ — lật, rồi dịch phải $2$ và lên $3$. Điểm $P(2;1)$ thành $P\'(4;2)$.',
      [S.set(cx, { v: 1, dur: 2, ease: 'inOut' }), S.set(cy, { v: -1, dur: 2, ease: 'inOut' }), S.set(h, { v: 2, dur: 2, ease: 'inOut' }), S.set(k, { v: 3, dur: 2, ease: 'inOut' }), S.retex(lab, 'g(x) = -f(x-2) + 3')]);
    S.step('Tóm lại: biến đổi <b>ngoài</b> hàm tác động lên $y$ đúng như dấu; biến đổi <b>trong</b> hàm tác động lên $x$ theo chiều <b>ngược lại</b>.',
      [S.write(gen), S.indicate(gen, { delay: 1.2 })], { wait: 1.5 });
  }
});
