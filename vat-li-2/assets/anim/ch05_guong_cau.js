/* Hoạt hình ch05 bài 2: gương cầu — tiêu điểm f = R/2, tia đặc biệt, công thức gương, ảnh thay đổi theo d; gương lồi */
GeoAnim.register('ch05_guong_cau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var u = 0.16, Vx = 3.5, h = 0.9, R0 = 30 * u;   // 1 cm = 0,16 đơn vị; f = 15 cm, R = 30 cm
    var D = S.value(50), fv = S.value(15);
    function sg() { return fv.s.v > 0 ? 1 : -1; }
    function Fx() { return Vx - fv.s.v * u; }
    function Cx() { return Vx - 2 * fv.s.v * u; }
    function dp() { return D.s.v * fv.s.v / (D.s.v - fv.s.v); }
    function ok() { var q = dp(); return isFinite(q) && q < 60 && q > -26; }
    function xo() { return Vx - D.s.v * u; }
    function hi() { return -dp() / D.s.v * h; }
    function itip() { return [Vx - dp() * u, hi()]; }
    function tip() { return [xo(), h]; }
    function hit1() { return [Vx, h]; }
    function hit2() { return [Vx, h * (Vx - Fx()) / (xo() - Fx())]; }
    function end1() {
      if (dp() > 0) return itip();
      var dx = sg() * (Fx() - Vx), dy = -sg() * h, t = 4 / (-dx);
      return [Vx - 4, h + dy * t];
    }
    function end2() { return dp() > 0 ? itip() : [Vx - 4, hit2()[1]]; }
    function real() { return ok() && dp() > 0; }
    function virt() { return ok() && dp() < 0; }

    var axis = S.segment([-8, 0], [8, 0], { color: K.grey, width: 1.5, dash: 6 });
    var Cc = [Vx - R0, 0];
    var mirCc = S.arc(Cc, R0, -32, 32, { color: K.white, width: 5 });
    var mirCv = S.arc([Vx + R0, 0], R0, 148, 212, { color: K.white, width: 5 });
    var Vp = S.point([Vx, 0], { color: K.white, r: 4, label: 'V', labelDir: [0.3, -0.5] });
    var Fp = S.point(function () { return [Fx(), 0]; }, { color: K.yellow, r: 5, label: 'F', labelDir: [0, -0.55] });
    var Cp = S.point(function () { return [Cx(), 0]; }, { color: K.purple, r: 5, label: 'C', labelDir: [0, -0.55], visible: function () { return fv.s.v > 0; } });
    var fTex = S.tex([-4.6, 3.3], 'f = \\dfrac{R}{2} = \\dfrac{30}{2} = 15\\ \\text{cm}', { color: K.yellow, size: 1.1 });

    /* chùm song song hội tụ tại F */
    var par = [];
    [0.5, 1.1, -0.8].forEach(function (y) {
      var hx = Cc[0] + Math.sqrt(R0 * R0 - y * y), F = [Vx - 15 * u, 0];
      par.push(S.arrow([-6, y], [hx, y], { color: K.blue, width: 2.5 }));
      par.push(S.arrow([hx, y], [hx + (F[0] - hx) * 1.6, y * (1 - 1.6)], { color: K.orange, width: 2.5 }));
    });

    /* vật, ảnh, hai tia đặc biệt */
    var obj = S.arrow(function () { return [xo(), 0]; }, tip, { color: K.green, width: 4 });
    var imgR = S.arrow(function () { return [itip()[0], 0]; }, itip, { color: K.teal, width: 4, visible: real });
    var imgV = S.arrow(function () { return [itip()[0], 0]; }, itip, { color: K.teal, width: 4, dash: 7, visible: virt });
    var ray1 = S.polyline(function () { return [tip(), hit1(), end1()]; }, { color: K.blue, width: 2.5, visible: ok });
    var ray2 = S.polyline(function () { return [tip(), hit2(), end2()]; }, { color: K.orange, width: 2.5, visible: ok });
    var ext1 = S.segment(hit1, itip, { color: K.blue, width: 2, dash: 6, visible: virt });
    var ext2 = S.segment(hit2, itip, { color: K.orange, width: 2, dash: 6, visible: virt });
    var rd = S.tex([-7.6, 4.3], function () { return 'd = ' + S.fmt(D.s.v, 0) + '\\ \\text{cm}'; }, { color: K.green, size: 0.9, anchor: 'left' });
    var rdp = S.tex([-7.6, 3.5], function () { return ok() ? "d' = " + S.fmt(dp(), 1) + '\\ \\text{cm}' : "d' \\to \\infty"; }, { color: K.teal, size: 0.9, anchor: 'left' });
    var rk = S.tex([-7.6, 2.7], function () { return ok() ? 'k = ' + S.fmt(-dp() / D.s.v, 2) : 'k \\to \\infty'; }, { color: K.orange, size: 0.9, anchor: 'left' });
    var rn = S.text([-7.6, 1.9], function () {
      var d = D.s.v, f = fv.s.v;
      if (f < 0) return 'ảnh ảo, cùng chiều, nhỏ hơn vật';
      if (!ok()) return d > f ? 'ảnh rất xa' : '';
      if (d < f) return 'ảnh ảo, cùng chiều, lớn hơn vật';
      var k = Math.abs(dp() / d);
      return 'ảnh thật, ngược chiều, ' + (Math.abs(k - 1) < 0.02 ? 'bằng vật' : k > 1 ? 'lớn hơn vật' : 'nhỏ hơn vật');
    }, { color: K.text, size: 0.85, anchor: 'left' });
    var shared = [obj, imgR, imgV, ray1, ray2, ext1, ext2, Fp, Cp, rd, rdp, rk, rn];
    var f1 = S.tex([-7.6, -4.1], "\\dfrac{1}{f} = \\dfrac{1}{d} + \\dfrac{1}{d'}", { color: K.white, size: 1.05, anchor: 'left' });
    var f2 = S.tex([-3.4, -4.1], "k = -\\dfrac{d'}{d} = \\dfrac{h'}{h}", { color: K.orange, size: 0.95, anchor: 'left' });

    var s1 = S.tex([0, 3.1], "\\dfrac{1}{f} = \\dfrac{1}{d} + \\dfrac{1}{d'},\\qquad k = -\\dfrac{d'}{d}", { color: K.yellow, size: 1.3 });
    var s2 = S.text([0, 1.3], 'Gương lõm ($f > 0$): $d > f$ cho ảnh <b>thật, ngược chiều</b>; $d < f$ cho ảnh <b>ảo, lớn hơn vật</b>.', { color: K.teal, size: 0.85 });
    var s3 = S.text([0, 0], 'Gương lồi ($f < 0$): ảnh luôn <b>ảo, cùng chiều, nhỏ hơn vật</b>, trường nhìn rộng.', { color: K.orange, size: 0.85 });
    var s4 = S.text([0, -1.3], 'Đèn pha: bóng đèn đặt tại $F$ ($d = f$) cho chùm phản xạ song song.', { color: K.muted, size: 0.8 });

    S.step('Gương cầu <b>lõm</b>: tâm cong $C$, bán kính $R$, đỉnh $V$, trục chính $CV$. Tiêu điểm $F$ nằm giữa $C$ và $V$, tiêu cự $f = R/2$.',
      [S.create(axis), S.create(mirCc, { dur: 1.2 }), S.fadeIn([Vp, Cp, Fp], { delay: 1 }), S.write(fTex, { delay: 1.6 })]);
    S.step('Chùm tia tới <b>song song</b> trục chính, sau khi phản xạ, <b>hội tụ</b> tại tiêu điểm $F$.',
      [S.lag(S.create(par, { dur: 1.2 }), 0.2, 0.2), S.indicate(Fp, { delay: 2 })]);
    S.step('Đặt vật cách gương $d = 50$ cm. Hai tia đặc biệt: tia song song trục đi qua $F$; tia đi qua $F$ ra song song trục. Chúng gặp nhau tại ảnh: <b>thật, ngược chiều, nhỏ hơn</b>.',
      [S.fadeOut(par.concat([fTex]), { dur: 0.5 }), S.fadeIn(obj, { delay: 0.6 }), S.create([ray1, ray2], { delay: 1.2, dur: 1.5 }), S.fadeIn([imgR, imgV, ext1, ext2, rd, rdp, rk, rn], { delay: 2.6 })]);
    S.step('Con số cho ta công thức gương: $\\dfrac{1}{f} = \\dfrac{1}{d} + \\dfrac{1}{d\'}$ và độ phóng đại $k = -\\dfrac{d\'}{d}$ ($k < 0$: ngược chiều).',
      [S.write(f1), S.write(f2, { delay: 0.8 }), S.indicate([rdp, rk], { delay: 1.6 })]);
    S.step('Đưa vật lại gần. Tại $d = 2f = 30$ cm, ảnh cũng ở $30$ cm và <b>bằng vật</b> ($k = -1$); gần hơn nữa, ảnh <b>lớn dần</b> và lùi ra xa.',
      [S.set(D, { v: 30 }, { dur: 2.5, ease: 'inOut' }), S.set(D, { v: 21 }, { dur: 3, delay: 4, ease: 'inOut' })], { wait: 1.2 });
    S.step('Đến $d = f = 15$ cm, chùm phản xạ song song: <b>không có ảnh</b>. Vào trong tiêu cự ($d < f$), ảnh nằm sau gương, <b>ảo, cùng chiều, lớn hơn vật</b> (gương cạo râu).',
      [S.set(D, { v: 9 }, { dur: 3, ease: 'inOut' })], { wait: 1.5 });
    S.step('Gương cầu <b>lồi</b>: tiêu điểm $F$ ảo nằm sau gương, $f < 0$. Với mọi vị trí vật, ảnh đều <b>ảo, cùng chiều, nhỏ hơn vật</b>.',
      [S.fadeOut(shared.concat([mirCc, f1, f2]), { dur: 0.6 }), S.set(fv, { v: -15 }, { dur: 0.01, delay: 0.7 }), S.set(D, { v: 50 }, { dur: 0.01, delay: 0.7 }),
       S.fadeIn(mirCv, { delay: 0.9 }), S.fadeIn([obj, ray1, ray2, imgV, ext1, ext2, Fp, rd, rdp, rk, rn], { delay: 1.2 }),
       S.set(D, { v: 25 }, { dur: 3, delay: 3, ease: 'inOut' })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $f = R/2$; công thức gương và $k$ dùng cho cả gương lõm lẫn lồi với quy ước dấu của $f$, $d\'$.',
      [S.fadeOut(shared.concat([mirCv, axis, Vp, fTex]), { dur: 0.6 }), S.write(s1, { delay: 0.6 }), S.fadeIn([s2, s3, s4], { delay: 1.6 }), S.indicate(s1, { delay: 2.6 })], { wait: 1.2 });
  }
});
