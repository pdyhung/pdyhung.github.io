/* Hoạt hình ch05 bài 1: nghiệm của hệ hai phương trình bậc nhất hai ẩn là giao điểm của hai đường thẳng */
GeoAnim.register('ch05_he_phuong_trinh', {
  bbox: [-3, 9, 13, -1], axes: 'numbers',
  build: function (S, K) {
    var X0 = 3, Y0 = 8 - 2 * X0;                       // nghiệm: 2x + y = 8, x - y = 1  =>  (3; 2)
    var m = S.value(1), b = S.value(-1);                // đường 2: y = m x + b
    var L1 = S.polyline([[-1, 10], [4.5, -1]], { color: K.blue, width: 3 });
    var L2 = S.polyline(function () { return [[-1, -m.s.v + b.s.v], [6.5, 6.5 * m.s.v + b.s.v]]; }, { color: K.green, width: 3 });
    var e1 = S.tex([10.2, 7.6], '2x + y = 8', { color: K.blue, size: 1.15 });
    var e2 = S.tex([10.2, 6.4], 'x - y = 1', { color: K.green, size: 1.15 });
    var t = S.value(0.5);
    var P = S.point(function () { return [t.s.v, 8 - 2 * t.s.v]; }, { color: K.orange, r: 6 });
    var pv = S.tex([10.2, 4.7], function () { return '(' + S.fmt(t.s.v, 1) + ';\\,' + S.fmt(8 - 2 * t.s.v, 1) + ')'; }, { color: K.orange, size: 1.05 });
    var I = S.point([X0, Y0], { color: K.yellow, r: 7 });
    var Il = S.tex([4.7, 1.2], '(3;\\,2)', { color: K.yellow, size: 1.1 });
    var c1 = S.tex([10.2, 4.7], '2\\cdot ' + X0 + ' + ' + Y0 + ' = ' + (2 * X0 + Y0) + '\\ \\checkmark', { color: K.blue, size: 1 });
    var c2 = S.tex([10.2, 3.6], X0 + ' - ' + Y0 + ' = ' + (X0 - Y0) + '\\ \\checkmark', { color: K.green, size: 1 });
    var cases = S.tex([10.2, 2.1], function () {
      var d = 2 + m.s.v;
      if (Math.abs(d) > 0.03) return '\\text{cắt nhau: 1 nghiệm}';
      if (Math.abs(b.s.v - 8) < 0.03) return '\\text{trùng nhau: vô số}';
      return '\\text{song song: vô nghiệm}';
    }, { color: K.yellow, size: 0.95 });
    var fin = S.tex([10.2, 0.5], '\\text{nghiệm} = \\text{giao điểm}', { color: K.yellow, size: 1.05 });

    S.step('Phương trình $2x + y = 8$ có đồ thị là một <b>đường thẳng</b>. Mỗi điểm trên đường thẳng là một cặp $(x; y)$ thỏa phương trình.',
      [S.create(L1, { dur: 1.6 }), S.write(e1, { delay: 0.6 })]);
    S.step('Cho $x$ chạy: $y = 8 - 2x$ luôn có giá trị tương ứng. Một phương trình hai ẩn có <b>vô số</b> nghiệm.',
      [S.fadeIn([P, pv]), S.set(t, { v: 4, dur: 2.5, ease: 'inOut' }), S.set(t, { v: 1, dur: 2, delay: 2.5, ease: 'inOut' })]);
    S.step('Thêm điều kiện thứ hai $x - y = 1$: ta được một <b>hệ phương trình</b>, đồ thị là đường thẳng thứ hai.',
      [S.fadeOut([P, pv], { dur: 0.4 }), S.create(L2, { dur: 1.6, delay: 0.3 }), S.write(e2, { delay: 0.8 })]);
    S.step('Cặp số thỏa <b>cả hai</b> phương trình phải nằm trên cả hai đường: đó là <b>giao điểm</b> $(3; 2)$.',
      [S.create(I), S.write(Il, { delay: 0.5 }), S.indicate(I, { delay: 0.8 })]);
    S.step('Thử lại: thay $x = 3$, $y = 2$ vào <b>từng</b> phương trình, cả hai đẳng thức đều đúng.',
      [S.write(c1), S.write(c2, { delay: 0.9 })]);
    S.step('Hai đường thẳng còn có thể <b>song song</b> (hệ vô nghiệm) hoặc <b>trùng nhau</b> (hệ vô số nghiệm). Hãy xem đường thứ hai xoay và dịch chuyển.',
      [S.fadeOut([I, Il, c1, c2, e2], { dur: 0.5 }), S.fadeIn(cases, { delay: 0.4 }),
       S.set(m, { v: -2, dur: 2, delay: 0.6, ease: 'inOut' }), S.set(b, { v: 3, dur: 2, delay: 0.6, ease: 'inOut' }),
       S.set(b, { v: 8, dur: 2, delay: 3.4, ease: 'inOut' })], { wait: 1 });
    S.step('<b>Tổng kết:</b> nghiệm của hệ là tọa độ giao điểm của hai đường thẳng. Cắt nhau: một nghiệm; song song: vô nghiệm; trùng nhau: vô số nghiệm.',
      [S.write(fin), S.indicate(fin, { delay: 1 })], { wait: 1.5 });
  }
});
