/* Hoạt hình ch02 bài 5: ba điều kiện của không gian con và hai phản ví dụ. */
GeoAnim.register('ch02_khong_gian_con', {
  bbox: [-6, 5, 10, -5], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], u = [2, 1], v = [-4, -2];
    var line = S.segment([-6, -3], [6, 3], { color: K.yellow, width: 6 });
    var o = S.point(O, { color: K.white, r: 7 });
    var vu = S.arrow(O, u, { color: K.blue, width: 5 }), vv = S.arrow(O, v, { color: K.orange, width: 5 });
    var sm = S.arrow(O, [-2, -1], { color: K.green, width: 9 }), cu = S.arrow(O, [-5, -2.5], { color: K.purple, width: 4 });
    var name = S.tex([7.8, 4], 'H:\\ y = \\tfrac12 x', { color: K.yellow });
    var c1 = S.tex([7.8, 2.2], '\\vec 0 \\in H', { size: 1 }), c2 = S.tex([7.8, 0.8], '\\vec u + \\vec v \\in H', { color: K.green }), c3 = S.tex([7.8, -0.6], 'c\\,\\vec u \\in H', { color: K.purple });
    var ok = S.text([7.8, -2.4], 'Không gian con ✓', { color: K.green, size: 1.1 });
    var quad = S.polygon([O, [6, 0], [6, 5], [0, 5]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.22, width: 0 });
    var a = [3, 2], va = S.arrow(O, a, { color: K.blue, width: 5 }), na = S.arrow(O, [-3, -2], { color: K.red, width: 5 });
    var q1 = S.tex([7.8, 4], 'Q:\\ x \\ge 0,\\ y \\ge 0', { color: K.yellow }), q2 = S.tex([7.8, 2], '(-1)\\,\\vec a \\notin Q', { color: K.red, size: 1.1 });
    var no = S.text([7.8, 0.3], 'Không phải ✗', { color: K.red, size: 1.1 });
    var sh = S.segment([-6, -1], [6, 5], { color: K.teal, width: 6 });
    var s1 = S.tex([7.8, 4], 'L:\\ y = \\tfrac12 x + 2', { color: K.teal }), s2 = S.tex([7.8, 2], '\\vec 0 \\notin L', { color: K.red, size: 1.1 });
    var fin = S.tex([7.8, -3.6], '\\vec 0,\\ \\ +,\\ \\ \\times c', { color: K.yellow, size: 1.3 });

    S.step('Xét tập $H$: các vectơ có ngọn nằm trên một đường thẳng <b>qua gốc</b>.', [S.create(line), S.write(name, { delay: 0.6 })]);
    S.step('Điều kiện 1: $H$ chứa vectơ không.', [S.create(o), S.write(c1, { delay: 0.4 })]);
    S.step('Điều kiện 2: cộng hai vectơ bất kỳ của $H$ vẫn được vectơ thuộc $H$.', [S.create(vu), S.create(vv, { delay: 0.6 }), S.create(sm, { delay: 1.6 }), S.write(c2, { delay: 1.8 })]);
    S.step('Điều kiện 3: nhân với số thực bất kỳ, kể cả số âm, vẫn không rời $H$.', [S.fadeOut([sm, vv]), S.create(cu, { delay: 0.5 }), S.write(c3, { delay: 0.8 }), S.write(ok, { delay: 1.6 })]);
    S.step('Phản ví dụ 1: góc phần tư thứ nhất $Q$ chứa $\\vec 0$ và đóng kín với phép cộng.', [S.fadeOut([line, vu, cu, name, c1, c2, c3, ok]), S.fadeIn(quad, { delay: 0.6 }), S.create(va, { delay: 1 }), S.write(q1, { delay: 1 })]);
    S.step('Nhưng nhân $\\vec a$ với $-1$ là văng ra ngoài: $Q$ <b>không</b> phải không gian con.', [S.create(na, { dur: 1.2 }), S.write(q2, { delay: 0.8 }), S.write(no, { delay: 1.4 })]);
    S.step('Phản ví dụ 2: đường thẳng $L$ <b>không qua gốc</b> hỏng ngay từ điều kiện đầu.', [S.fadeOut([quad, va, na, q1, q2, no]), S.create(sh, { delay: 0.6 }), S.write(s1, { delay: 0.8 }), S.write(s2, { delay: 1.6 }), S.indicate(o, { delay: 2 })]);
    S.step('Muốn là không gian con, tập phải chứa $\\vec 0$, đóng kín với <b>cộng</b> và với <b>nhân một số</b>.', [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1 });
  }
});
