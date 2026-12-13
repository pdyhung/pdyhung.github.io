/* Hoạt hình ch20 bài 4: môđun = độ dài (Pythagore), argument = góc, khoảng cách |z1 - z2|, đường tròn */
GeoAnim.register('ch20_modun_argument', {
  bbox: [-7, 7, 9, -3], axes: 'numbers', grid: true,
  build: function (S, K) {
    var RAD = Math.PI / 180, z1 = [3, 4], z2 = [6, 1];
    var dx = z1[0] - z2[0], dy = z1[1] - z2[1], dist = Math.hypot(dx, dy);
    var phi = Math.atan2(z1[1], z1[0]) / RAD;
    var cx = S.value(0), cy = S.value(0), cr = S.value(5), tt = S.value(phi);
    var lRe = S.tex([8.5, -0.6], '\\text{Re}', { color: K.muted, size: 0.8, show: true });
    var lIm = S.tex([0.6, 6.6], '\\text{Im}', { color: K.muted, size: 0.8, show: true });
    var v1 = S.arrow([0, 0], z1, { color: K.yellow, width: 3.5 });
    var p1 = S.point(z1, { color: K.yellow, r: 6, label: 'z_1', labelDir: [0.1, 0.45] });
    var la = S.segment([0, 0], [3, 0], { color: K.blue, width: 4 });
    var lb = S.segment([3, 0], z1, { color: K.green, width: 4 });
    var ta = S.tex([1.5, -0.75], 'a = 3', { color: K.blue, size: 0.85 });
    var tb = S.tex([3.95, 2], 'b = 4', { color: K.green, size: 0.85 });
    var ra = S.angle([3, 0], [3, 0], [3, 4], { r: 0.01, show: false });
    var tm = S.tex([-6.7, 6.2], '|z| = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + 4^2} = 5', { color: K.yellow, size: 1, anchor: 'left' });
    var circ = S.circle(function () { return [cx.s.v, cy.s.v]; }, function () { return cr.s.v; }, { color: K.orange, width: 2.5, dash: 8 });
    var pm = S.point(function () { return [cx.s.v + cr.s.v * Math.cos(tt.s.v * RAD), cy.s.v + cr.s.v * Math.sin(tt.s.v * RAD)]; }, { color: K.orange, r: 6 });
    var tc = S.tex([-6.7, 5.2], '|z| = 5 \\ \\Rightarrow\\ z \\text{ nằm trên đường tròn tâm } O,\\ R = 5', { color: K.orange, size: 0.85, anchor: 'left' });
    var arg = S.angle([1, 0], [0, 0], z1, { r: 1.1, color: K.pink, label: '\\varphi', width: 2.5 });
    var ta2 = S.tex([-6.7, 5.2], '\\varphi = \\arg z \\approx ' + S.fmt(phi, 1) + '^{\\circ}\\quad (\\tan\\varphi = \\tfrac{4}{3})', { color: K.pink, size: 0.9, anchor: 'left' });
    var p2 = S.point(z2, { color: K.teal, r: 6, label: 'z_2', labelDir: [0.3, -0.5] });
    var sd = S.segment(z1, z2, { color: K.red, width: 4 });
    var h = S.segment(z1, [z2[0], z1[1]], { color: K.muted, dash: 6, width: 2 });
    var v = S.segment([z2[0], z1[1]], z2, { color: K.muted, dash: 6, width: 2 });
    var td = S.tex([-6.7, 4.2], '|z_1 - z_2| = |{-3} + 3i| = \\sqrt{9 + 9} = ' + S.fmt(dist, 2), { color: K.red, size: 0.9, anchor: 'left' });
    var tl = S.tex([-6.7, 3.2], '|z - z_2| = R \\ \\Leftrightarrow\\ \\text{đường tròn tâm } z_2', { color: K.orange, size: 0.85, anchor: 'left' });
    var fin = S.tex([-6.7, 2.2], '|z| = \\sqrt{a^2+b^2},\\quad d = |z_1 - z_2|', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Số phức $z_1 = 3 + 4i$ là điểm $(3;\\,4)$. Hai thành phần $a = 3$ (thực) và $b = 4$ (ảo) tạo thành một tam giác vuông.',
      [S.create(v1), S.create(p1, { delay: 0.7 }), S.create(la, { delay: 0.8 }), S.create(lb, { delay: 1.3 }), S.write([ta, tb], { delay: 1.8 })]);
    S.step('<b>Môđun</b> $|z|$ là độ dài vectơ — cạnh huyền, tính theo Pythagore: $|z| = \\sqrt{3^2 + 4^2} = 5$.',
      [S.write(tm), S.indicate(v1, { delay: 0.8 })]);
    S.step('Mọi số phức cùng môđun $5$ nằm trên <b>một đường tròn</b> tâm $O$, bán kính $5$. Điểm cam chạy khắp đường tròn mà $|z|$ không đổi.',
      [S.create(circ, { dur: 1.5 }), S.fadeIn(pm, { delay: 1.2 }), S.set(tt, { v: phi + 360, dur: 3.2, delay: 1.5, ease: 'linear' }), S.fadeIn(tc, { delay: 1 })]);
    S.step('<b>Argument</b> $\\varphi$ là góc từ tia $Ox$ tới vectơ: $\\tan\\varphi = \\dfrac{b}{a} = \\dfrac43$, nên $\\varphi \\approx ' + S.fmt(phi, 1) + '^{\\circ}$.',
      [S.fadeOut([tc, tm, pm], { dur: 0.5 }), S.create(arg, { delay: 0.6 }), S.write(ta2, { delay: 1 })]);
    S.step('<b>Khoảng cách</b> giữa hai số phức: $d = |z_1 - z_2|$. Với $z_2 = 6 + i$, vectơ hiệu có độ dài $\\sqrt{9 + 9} = 3\\sqrt2$.',
      [S.fadeOut([arg, ta2, ta, tb, la, lb], { dur: 0.5 }), S.create(p2, { delay: 0.6 }), S.create([h, v], { delay: 1 }), S.create(sd, { delay: 1.4 }), S.write(td, { delay: 2 })]);
    S.step('Vậy $|z - z_2| = R$ mô tả <b>đường tròn tâm $z_2$</b> bán kính $R$. Đây là đường tròn tâm $z_2$ đi qua $z_1$.',
      [S.fadeOut([h, v], { dur: 0.4 }), S.set(cx, { v: z2[0], dur: 2, ease: 'inOut' }), S.set(cy, { v: z2[1], dur: 2, ease: 'inOut' }), S.set(cr, { v: dist, dur: 2, ease: 'inOut' }),
       S.set(tt, { v: phi + 360 + 135, dur: 0.01 }), S.fadeIn([circ, pm], { delay: 0.1 }), S.write(tl, { delay: 1.8 })]);
    S.step('<b>Tổng kết:</b> môđun là độ dài $\\sqrt{a^2+b^2}$, argument là góc, khoảng cách hai số phức là môđun của hiệu.',
      [S.write(fin), S.indicate(sd, { delay: 0.6 })], { wait: 1.5 });
  }
});
