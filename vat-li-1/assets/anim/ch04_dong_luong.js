/* Hoạt hình ch04 bài 1: động lượng p = mv của từng vật, của hệ, khối tâm và liên hệ với động năng */
GeoAnim.register('ch04_dong_luong', {
  bbox: [-8.5, 5.3, 8.5, -5.3],
  build: function (S, K) {
    var m1 = 2, v1 = 4, m2 = 3, v2 = -1, M = m1 + m2;
    var p1 = m1 * v1, p2 = m2 * v2, p = p1 + p2, vcm = p / M;
    var K1 = 0.5 * m1 * v1 * v1, K2 = 0.5 * m2 * v2 * v2, Kt = K1 + K2;
    var G = -1, H = 1.2, kx = 0.8, w1 = 0.5 + 0.25 * m1, w2 = 0.5 + 0.25 * m2;
    var t = S.value(0);
    function x1() { return -6 + v1 * kx * t.s.v; }
    function x2() { return 5 + v2 * kx * t.s.v; }
    function xc() { return (m1 * x1() + m2 * x2()) / M; }
    function box(x, w) { return function () { var c = x(); return [[c - w / 2, G], [c + w / 2, G], [c + w / 2, G + H], [c - w / 2, G + H]]; }; }
    var ground = S.segment([-8, G], [8, G], { color: K.grey, width: 2 });
    var b1 = S.polygon(box(x1, w1), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var b2 = S.polygon(box(x2, w2), { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var l1 = S.tex(function () { return [x1(), G + H / 2]; }, m1 + '\\,\\text{kg}', { color: K.blue, size: 0.8 });
    var l2 = S.tex(function () { return [x2(), G + H / 2]; }, m2 + '\\,\\text{kg}', { color: K.green, size: 0.8 });
    var va1 = S.arrow(function () { return [x1(), 0.9]; }, function () { return [x1() + 0.5 * v1, 0.9]; }, { color: K.blue, width: 4 });
    var va2 = S.arrow(function () { return [x2(), 0.9]; }, function () { return [x2() + 0.5 * v2, 0.9]; }, { color: K.green, width: 4 });
    var vl1 = S.tex(function () { return [x1() + 0.5 * v1 + 0.2, 1.35]; }, '\\vec v_1', { color: K.blue, size: 0.85 });
    var vl2 = S.tex(function () { return [x2() + 0.5 * v2 - 0.25, 1.35]; }, '\\vec v_2', { color: K.green, size: 0.85 });
    var vt = S.tex([0, 4.5], 'v_1 = +4\\ \\text{m/s},\\qquad v_2 = -1\\ \\text{m/s}', { size: 0.95 });
    var pa1 = S.arrow(function () { return [x1(), 2.1]; }, function () { return [x1() + 0.3 * p1, 2.1]; }, { color: K.blue, width: 6 });
    var pa2 = S.arrow(function () { return [x2(), 2.1]; }, function () { return [x2() + 0.3 * p2, 2.1]; }, { color: K.green, width: 6 });
    var pl1 = S.tex(function () { return [x1() + 0.15 * p1, 2.65]; }, 'p_1 = ' + p1, { color: K.blue, size: 0.9 });
    var pl2 = S.tex(function () { return [x2() + 0.15 * p2, 2.65]; }, 'p_2 = ' + p2, { color: K.green, size: 0.9 });
    var pform = S.tex([0, 4.5], 'p = mv', { color: K.white, size: 1.3 });
    var sumA = S.arrow([-6, 3.6], [-6 + 0.3 * p, 3.6], { color: K.yellow, width: 6 });
    var sumT = S.tex([-4.0, 3.6], 'p = p_1 + p_2 = ' + p1 + ' + (' + p2 + ') = ' + p + '\\ \\text{kg}\\cdot\\text{m/s}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var cm = S.point(function () { return [xc(), G - 0.75]; }, { color: K.yellow, r: 7, label: 'G', labelDir: [0, -0.5] });
    var cva = S.arrow(function () { return [xc(), G - 0.75]; }, function () { return [xc() + 0.8 * vcm, G - 0.75]; }, { color: K.yellow, width: 4 });
    var e1 = S.tex([0, -3.0], 'p = Mv_{cm}\\ \\Rightarrow\\ v_{cm} = \\dfrac{p}{M} = \\dfrac{' + p + '}{' + M + '} = ' + S.fmt(vcm, 1) + '\\ \\text{m/s}', { color: K.yellow, size: 1.05 });
    var k1 = S.tex([0, -3.0], 'K_1 = \\dfrac{p_1^2}{2m_1} = ' + S.fmt(K1, 1) + '\\ \\text{J},\\qquad K_2 = \\dfrac{p_2^2}{2m_2} = ' + S.fmt(K2, 1) + '\\ \\text{J}', { color: K.orange, size: 1.0 });
    var k2 = S.tex([0, -4.2], 'K = ' + S.fmt(Kt, 1) + '\\ \\text{J} \\neq 0\\quad\\text{dù}\\ p \\text{ nhỏ hơn}', { color: K.orange, size: 1.0 });
    var fin = S.tex([0, -4.2], 'p = mv\\ \\text{(vectơ)},\\qquad p_{hệ} = \\sum p_i = Mv_{cm},\\qquad K = \\dfrac{p^2}{2m}', { color: K.yellow, size: 1.0 });

    S.step('Hai chiếc xe trên đường ray: xe 1 nặng $2$ kg, xe 2 nặng $3$ kg. Ta chọn chiều dương sang phải.',
      [S.create(ground), S.fadeIn([b1, b2, l1, l2], { shift: [0, 0.4] })]);
    S.step('Xe 1 chạy sang phải $4$ m/s, xe 2 chạy ngược lại $1$ m/s. Mũi tên là <b>vận tốc</b> — một vectơ có hướng.',
      [S.create([va1, va2]), S.write([vl1, vl2], { delay: 0.5 }), S.write(vt, { delay: 0.6 })]);
    S.step('Cho các xe chạy: mỗi xe giữ vận tốc không đổi, khối lượng càng lớn thì càng "khó dừng".',
      [S.set(t, { v: 1, dur: 2.5, ease: 'linear' })]);
    S.step('Để đo "độ khó dừng", ta lấy <b>khối lượng nhân vận tốc</b>: động lượng $\\vec p = m\\vec v$. Cùng hướng với $\\vec v$, nhưng dài hơn khi $m$ lớn.',
      [S.fadeOut([vl1, vl2, vt, va1, va2], { dur: 0.5 }), S.create([pa1, pa2], { delay: 0.5 }), S.write([pl1, pl2, pform], { delay: 1 })]);
    S.step('Động lượng của hệ là <b>tổng vectơ</b>: $p = p_1 + p_2 = ' + p1 + ' - ' + (-p2) + ' = ' + p + '$ kg·m/s. Hai động lượng ngược chiều nên trừ bớt cho nhau.',
      [S.fadeOut(pform, { dur: 0.4 }), S.create(sumA, { delay: 0.3 }), S.write(sumT, { delay: 0.8 })]);
    S.step('Điểm vàng $G$ là <b>khối tâm</b>. Nó chuyển động với $v_{cm} = p/M = ' + S.fmt(vcm, 1) + '$ m/s: động lượng hệ bằng động lượng của một chất điểm khối lượng $M = ' + M + '$ kg đặt tại $G$.',
      [S.fadeIn([cm, cva]), S.write(e1, { delay: 0.5 }), S.set(t, { v: 1.5, dur: 2, ease: 'linear', delay: 0.5 })]);
    S.step('Động năng thì khác: $K = \\dfrac{p^2}{2m}$ là đại lượng vô hướng, luôn dương, nên <b>không triệt tiêu</b> dù $p$ của hệ nhỏ.',
      [S.fadeOut(e1, { dur: 0.4 }), S.write(k1, { delay: 0.5 }), S.write(k2, { delay: 1.3 })]);
    S.step('<b>Tổng kết:</b> động lượng $\\vec p = m\\vec v$ là vectơ, cộng như vectơ cho cả hệ, $p_{hệ} = Mv_{cm}$; còn $K = p^2/(2m)$ là vô hướng.',
      [S.fadeOut([k1, k2], { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate([sumA, sumT], { delay: 1.2 })], { wait: 1.5 });
  }
});
