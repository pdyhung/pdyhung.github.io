/* Hoạt hình ch07 bài 5: GTLN, GTNN trên đoạn. f(x) = x³/3 − x + 1 trên [−2,2 ; 1,8] */
GeoAnim.register('ch07_gtln_gtnn', {
  bbox: [-4, 3.6, 4.6, -2.2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x * x / 3 - x + 1; };
    var lo = -2.2, hi = 1.8;
    var g0 = S.graph(f, -2.3, 2.0, { color: K.blue, width: 2, opacity: 0.4 });
    var g = S.graph(f, lo, hi, { color: K.blue, width: 4 });
    var gl = S.tex([-3.8, 3.1], 'f(x) = \\dfrac{x^3}{3} - x + 1,\\ x \\in [-2{,}2;\\,1{,}8]', { color: K.blue, size: 0.85, anchor: 'left' });
    var vl = S.segment([lo, 0], [lo, f(lo)], { color: K.purple, width: 2, dash: 6 });
    var vr = S.segment([hi, 0], [hi, f(hi)], { color: K.purple, width: 2, dash: 6 });
    var pa = S.point([lo, f(lo)], { color: K.purple, r: 6, label: 'a', labelDir: [-0.4, 0.4] }), pb = S.point([hi, f(hi)], { color: K.purple, r: 6, label: 'b', labelDir: [0.35, 0.4] });
    var fd = S.tex([-3.8, 2.4], "f'(x) = x^2 - 1 = 0 \\iff x = \\pm 1", { color: K.white, size: 0.85, anchor: 'left' });
    var q1 = S.point([-1, f(-1)], { color: K.yellow, r: 6 }), q2 = S.point([1, f(1)], { color: K.yellow, r: 6 });
    var tb = S.tex([-1.6, -1.1], "\\begin{array}{c|cccc} x & -2{,}2 & -1 & 1 & 1{,}8 \\\\ \\hline f(x) & " + [f(lo), f(-1), f(1), f(hi)].map(function (v) { return S.fmt(v, 2); }).join(' & ') + " \\end{array}", { color: K.white, size: 0.85, anchor: 'left' });
    var mx = S.point([-1, f(-1)], { color: K.red, r: 9, label: 'max', labelDir: [-0.65, 0.35] });
    var mn = S.point([lo, f(lo)], { color: K.green, r: 9, label: 'min', labelDir: [0.15, -0.55] });
    var hmax = S.line([0, f(-1)], [1, f(-1)], { color: K.red, width: 2, dash: 8 });
    var hmin = S.line([0, f(lo)], [1, f(lo)], { color: K.green, width: 2, dash: 8 });
    var res = S.tex([0.9, 2.55], "\\max f = " + S.fmt(f(-1), 2) + ", \\ \\min f = " + S.fmt(f(lo), 2), { color: K.white, size: 0.75, anchor: 'left' });
    var rs = S.text([-3.8, -2.0], 'Max tại điểm tới hạn $x=-1$; min tại đầu mút $x=-2{,}2$.', { color: K.muted, size: 0.8, anchor: 'left' });

    S.step('Bài toán: tìm giá trị lớn nhất và nhỏ nhất của $f(x) = \\dfrac{x^3}{3} - x + 1$ trên đoạn $[-2{,}2;\\,1{,}8]$. Phần đồ thị ngoài đoạn bị bỏ qua.',
      [S.create(g0, { dur: 1.2 }), S.create(g, { dur: 1.6, delay: 0.6 }), S.write(gl, { delay: 1 }), S.create([vl, vr, pa, pb], { delay: 1.8 })]);
    S.step('Vì $f$ liên tục trên đoạn đóng nên giá trị lớn nhất và nhỏ nhất <b>chắc chắn tồn tại</b>. Vấn đề là chúng nằm ở đâu.',
      [S.indicate(g, { dur: 1.2 })]);
    S.step('Bước 1: tìm điểm tới hạn trong khoảng $(-2{,}2;\\,1{,}8)$. Giải $f\'(x) = x^2 - 1 = 0$ được $x = -1$ và $x = 1$, cả hai đều thuộc khoảng.',
      [S.write(fd), S.create([q1, q2], { delay: 1 })]);
    S.step('Bước 2: tính $f$ tại <b>hai đầu mút</b> và tại <b>các điểm tới hạn</b>, rồi lập bảng.',
      [S.write(tb)]);
    S.step('Bước 3: so sánh. Giá trị lớn nhất trong bảng là $f(-1) = ' + S.fmt(f(-1), 2) + '$ (đỏ), nhỏ nhất là $f(-2{,}2) = ' + S.fmt(f(lo), 2) + '$ (xanh lá).',
      [S.create([mx, mn], { delay: 0.4 })]);
    S.step('Hai đường nằm ngang qua hai giá trị này kẹp toàn bộ phần đồ thị trên đoạn: không điểm nào cao hơn đỏ hay thấp hơn xanh lá.',
      [S.create([hmax, hmin], { dur: 1.2 }), S.write(res, { delay: 0.8 })]);
    S.step('Lưu ý: giá trị lớn nhất xảy ra ở <b>điểm tới hạn</b>, còn giá trị nhỏ nhất xảy ra ở <b>đầu mút</b>; đừng bỏ sót đầu mút.',
      [S.fadeIn(rs), S.indicate([mx, mn], { delay: 0.6 })]);
    S.step('<b>Quy trình:</b> (1) tìm điểm tới hạn trong khoảng; (2) tính $f$ tại điểm tới hạn và hai đầu mút; (3) chọn số lớn nhất, nhỏ nhất.',
      [S.indicate([tb, res], { dur: 1.2 })], { wait: 1.5 });
  }
});
