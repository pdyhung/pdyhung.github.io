/* Hoạt hình ch08 bài 5: hàm số ngược — điểm (a; b) trên f ứng với (b; a) trên f⁻¹, đối xứng qua y = x */
GeoAnim.register('ch08_nguoc_guong_y_x', {
  bbox: [-6, 4.5, 6, -4.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x * x / 3; }, g = function (x) { return Math.cbrt(3 * x); };
    var t = S.value(1.9);
    var gf = S.graph(f, -2.3, 2.3, { color: K.blue, width: 3.5 });
    var gg = S.graph(g, -4.4, 4.4, { color: K.green, width: 3.5 });
    var yx = S.line([-5, -5], [5, 5], { color: K.yellow, dash: 8, width: 2 });
    var P = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.blue, r: 6, label: 'P', labelDir: [-0.5, 0.45] });
    var Q = S.point(function () { return [f(t.s.v), t.s.v]; }, { color: K.green, r: 6, label: 'Q', labelDir: [0.45, -0.5] });
    var PQ = S.segment(function () { return [t.s.v, f(t.s.v)]; }, function () { return [f(t.s.v), t.s.v]; }, { color: K.muted, dash: 6, width: 2 });
    var tf = S.tex([-5.7, 3.7], 'f(x) = \\dfrac{x^3}{3}', { color: K.blue, anchor: 'left' });
    var l1 = S.tex([-5.7, 2.6], function () { return 'f(' + S.fmt(t.s.v, 2) + ') = ' + S.fmt(f(t.s.v), 3); }, { color: K.blue, anchor: 'left', size: 0.95 });
    var l2 = S.tex([-5.7, 1.7], function () { return 'f^{-1}(' + S.fmt(f(t.s.v), 3) + ') = ' + S.fmt(t.s.v, 2); }, { color: K.green, anchor: 'left', size: 0.95 });
    var law = S.tex([2.2, -3.7], 'f(a) = b \\iff f^{-1}(b) = a', { color: K.yellow, size: 1.05 });
    S.step('Hàm $f(x) = \\dfrac{x^3}{3}$ biến đầu vào $a$ thành đầu ra $b = f(a)$. Điểm $P(a;\\,b)$ nằm trên đồ thị (xanh dương).',
      [S.write(tf), S.create(gf, { dur: 1.6, delay: 0.5 }), S.create(P, { delay: 1.8 }), S.fadeIn(l1, { delay: 2 })]);
    S.step('Hàm ngược làm ngược lại: nhận $b$ và trả về $a$. Vai trò đầu vào và đầu ra <b>đổi chỗ</b>. Hãy vẽ đường $y = x$ làm “gương”.',
      [S.create(yx, { dur: 1.2 }), S.fadeIn(l2, { delay: 0.8 })]);
    S.step('Điểm $Q(b;\\,a)$ có hai tọa độ đổi chỗ so với $P$. Đoạn $PQ$ vuông góc và được đường $y = x$ chia đôi: $Q$ là ảnh đối xứng của $P$.',
      [S.fadeIn([Q, PQ])]);
    S.step('Cho $P$ chạy dọc đồ thị $f$: $Q$ chạy đối xứng với nó qua $y = x$, và các giá trị trong hai dòng chữ luôn khớp nhau.',
      [S.set(t, { v: -2.2, dur: 2.5, ease: 'inOut' }), S.set(t, { v: 2.2, dur: 3.5, delay: 2.5, ease: 'inOut' }), S.set(t, { v: 1.9, dur: 1.5, delay: 6, ease: 'inOut' })]);
    S.step('Đường mà $Q$ vạch ra chính là đồ thị của $f^{-1}$ (xanh lá): $f^{-1}(x) = \\sqrt[3]{3x}$, đối xứng với đồ thị $f$ qua $y = x$.',
      [S.create(gg, { dur: 2.2 })]);
    S.step('Tập xác định của $f^{-1}$ là tập giá trị của $f$, và ngược lại. Hai hàm <b>hủy</b> nhau: $f^{-1}(f(x)) = x$.',
      [S.write(law), S.indicate(law, { delay: 1.2 })], { wait: 1.5 });
  }
});
