/* Hoạt hình ch23 bài 2: độ dài vectơ = căn(a² + b²) (tam giác vuông 3-4-5), xoay vectơ giữ nguyên độ dài */
GeoAnim.register('ch23_do_dai_vecto', {
  bbox: [-9, 6.5, 9, -6.5], grid: true, axes: true,
  build: function (S, K) {
    var a = 3, b = 4, L = Math.hypot(a, b);
    var O = [0, 0], P = [a, 0], Q = [a, b];
    var s1 = S.arrow(O, P, { color: K.green, width: 4 });
    var s2 = S.arrow(P, Q, { color: K.red, width: 4 });
    var l1 = S.text([1.5, -0.8], '3 bước', { color: K.green });
    var l2 = S.text([4.5, 2], '4 bước', { color: K.red });
    var tot = S.tex([-5.5, 5.4], '\\text{Đã đi: } 3 + 4 = 7', { color: K.white, size: 1 });
    var v = S.arrow(O, Q, { color: K.yellow, width: 4 });
    var q = S.tex([-5.5, 4.2], '\\text{Thẳng: } |\\vec{v}| = ?', { color: K.yellow, size: 1 });
    var ra = S.angle(Q, P, O, { right: true, r: 0.5, color: K.white, width: 2 });
    var e1 = S.tex([-6.4, 2.6], 'a^2 + b^2 = 3^2 + 4^2 = ' + (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b), { color: K.white, size: 1, anchor: 'left' });
    var e2 = S.tex([-6.4, 1.4], '|\\vec{v}| = \\sqrt{a^2 + b^2} = \\sqrt{' + (a * a + b * b) + '} = ' + L, { color: K.yellow, size: 1.1, anchor: 'left' });
    var th = S.value(Math.atan2(b, a) * 180 / Math.PI);
    var tip = function () { var t = th.s.v * Math.PI / 180; return [L * Math.cos(t), L * Math.sin(t)]; };
    var rot = S.arrow(O, tip, { color: K.yellow, width: 4 });
    var circ = S.circle(O, L, { color: K.muted, width: 2, dash: 6 });
    var co = S.tex([-6.4, -3.4], function () { var p = tip(); return '\\vec{v} = (' + S.fmt(p[0], 1) + ';\\; ' + S.fmt(p[1], 1) + ')'; }, { color: K.white, size: 1, anchor: 'left' });
    var cl = S.tex([-6.4, -4.7], function () { var p = tip(); return '|\\vec{v}| = \\sqrt{' + S.fmt(p[0] * p[0], 1) + ' + ' + S.fmt(p[1] * p[1], 1) + '} = ' + S.fmt(Math.hypot(p[0], p[1]), 1); }, { color: K.yellow, size: 1, anchor: 'left' });

    S.step('Con kiến bò <b>3 bước sang phải</b> rồi <b>4 bước lên trên</b>. Nó đã đi tổng cộng $7$ bước.',
      [S.create(s1, { dur: 1.2 }), S.write(l1), S.create(s2, { delay: 1.4, dur: 1.2 }), S.write(l2, { delay: 1.4 }), S.write(tot, { delay: 2.2 })]);
    S.step('Nhưng khoảng cách <b>thẳng</b> từ chỗ xuất phát đến chỗ dừng là bao nhiêu? Đó là <b>độ dài</b> của vectơ độ dịch chuyển.',
      [S.create(v, { dur: 1.4 }), S.write(q, { delay: 1.2 })]);
    S.step('Hai thành phần là hai cạnh góc vuông, vectơ là <b>cạnh huyền</b> của một tam giác vuông.',
      [S.create(ra), S.indicate([s1, s2], { delay: 0.5 }), S.indicate(v, { delay: 1.2 })]);
    S.step('Theo định lý Pythagore: $a^2 + b^2 = 9 + 16 = 25$, nên độ dài là $\\sqrt{25} = 5$.',
      [S.write(e1), S.write(e2, { delay: 1.6 })]);
    S.step('Công thức: $|\\vec{v}| = \\sqrt{a^2 + b^2}$. Với $A$, $B$ bất kì: $|\\overrightarrow{AB}| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.',
      [S.indicate(e2, { dur: 1.2 })]);
    S.step('Xoay vectơ quanh gốc: các thành phần đổi, kể cả đổi dấu, nhưng độ dài vẫn bằng $5$.',
      [S.fadeOut([s1, s2, l1, l2, tot, q, v, ra, e1, e2]), S.fadeIn([rot, circ, co, cl], { delay: 0.5 }), S.set(th, { v: Math.atan2(b, a) * 180 / Math.PI + 340, dur: 6, delay: 1, ease: 'inOut' })], { wait: 1 });
    S.step('Dấu âm biến mất khi bình phương, nên <b>độ dài luôn không âm</b>; chỉ bằng $0$ khi vectơ là $\\vec{0}$.',
      [S.indicate(cl, { dur: 1.3 }), S.indicate(rot, { delay: 0.4 })], { wait: 1.5 });
  }
});
