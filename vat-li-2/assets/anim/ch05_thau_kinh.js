/* Hoạt hình ch05 bài 4: thấu kính — tiêu điểm, ba tia đặc biệt, công thức thấu kính, ảnh thay đổi theo d; thấu kính phân kì, độ tụ */
GeoAnim.register('ch05_thau_kinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var u = 0.16, h = 0.9, Hl = 3.4;   // 1 cm = 0,16 đơn vị; f = 15 cm
    var D = S.value(40), fv = S.value(15);
    function sg() { return fv.s.v > 0 ? 1 : -1; }
    function Fpx() { return fv.s.v * u; }          // tiêu điểm ảnh F'
    function dp() { return D.s.v * fv.s.v / (D.s.v - fv.s.v); }
    function ok() { var q = dp(); return isFinite(q) && q < 46 && q > -26; }
    function xo() { return -D.s.v * u; }
    function hi() { return -dp() / D.s.v * h; }
    function itip() { return [dp() * u, hi()]; }
    function tip() { return [xo(), h]; }
    function hit1() { return [0, h]; }
    function hit2() { var Fx = -fv.s.v * u; return [0, h * (0 - Fx) / (xo() - Fx)]; }
    function real() { return ok() && dp() > 0; }
    function virt() { return ok() && dp() < 0; }
    function end1() {
      if (dp() > 0) return itip();
      var dx = sg() * Fpx(), dy = -sg() * h;
      return [6, h + dy * 6 / dx];
    }
    function end2() { return dp() > 0 ? itip() : [6, hit2()[1]]; }
    function end3() { return dp() > 0 ? itip() : [6, h * 6 / xo()]; }

    var axis = S.segment([-8, 0], [8, 0], { color: K.grey, width: 1.5, dash: 6 });
    var lensC = S.segment([0, -Hl], [0, Hl], { color: K.white, width: 4 });
    var arC = [S.polyline([[-0.3, Hl - 0.5], [0, Hl], [0.3, Hl - 0.5]], { color: K.white, width: 4 }),
               S.polyline([[-0.3, -Hl + 0.5], [0, -Hl], [0.3, -Hl + 0.5]], { color: K.white, width: 4 })];
    var lensD = S.segment([0, -Hl], [0, Hl], { color: K.white, width: 4 });
    var arD = [S.polyline([[-0.3, Hl], [0, Hl - 0.5], [0.3, Hl]], { color: K.white, width: 4 }),
               S.polyline([[-0.3, -Hl], [0, -Hl + 0.5], [0.3, -Hl]], { color: K.white, width: 4 })];
    var Op = S.point([0, 0], { color: K.white, r: 4, label: 'O', labelDir: [0.3, -0.5] });
    var Fp = S.point(function () { return [-Fpx(), 0]; }, { color: K.yellow, r: 5, label: 'F', labelDir: [0, -0.55] });
    var Fq = S.point(function () { return [Fpx(), 0]; }, { color: K.yellow, r: 5, label: "F'", labelDir: [0, -0.55] });
    var fTex = S.tex([-7.6, 3.3], 'f = 15\\ \\text{cm},\\quad D = \\dfrac{1}{f} = ' + S.fmt(100 / 15, 2) + '\\ \\text{dp}', { color: K.yellow, size: 1.05, anchor: 'left' });

    var par = [];
    [0.5, 1.1, -0.8].forEach(function (y) {
      var fx = 15 * u;
      par.push(S.arrow([-6, y], [0, y], { color: K.blue, width: 2.5 }));
      par.push(S.arrow([0, y], [fx * 1.6, y * (1 - 1.6)], { color: K.orange, width: 2.5 }));
    });

    var obj = S.arrow(function () { return [xo(), 0]; }, tip, { color: K.green, width: 4 });
    var imgR = S.arrow(function () { return [itip()[0], 0]; }, itip, { color: K.teal, width: 4, visible: real });
    var imgV = S.arrow(function () { return [itip()[0], 0]; }, itip, { color: K.teal, width: 4, dash: 7, visible: virt });
    var ray1 = S.polyline(function () { return [tip(), hit1(), end1()]; }, { color: K.blue, width: 2.5, visible: ok });
    var ray2 = S.polyline(function () { return [tip(), hit2(), end2()]; }, { color: K.orange, width: 2.5, visible: ok });
    var ray3 = S.polyline(function () { return [tip(), [0, 0], end3()]; }, { color: K.purple, width: 2.5, visible: ok });
    var ext1 = S.segment(hit1, itip, { color: K.blue, width: 2, dash: 6, visible: virt });
    var ext2 = S.segment(hit2, itip, { color: K.orange, width: 2, dash: 6, visible: virt });
    var rd = S.tex([-7.6, 3.5], function () { return 'd = ' + S.fmt(D.s.v, 0) + '\\ \\text{cm}'; }, { color: K.green, size: 0.9, anchor: 'left' });
    var rdp = S.tex([-7.6, 2.7], function () { return ok() ? "d' = " + S.fmt(dp(), 1) + '\\ \\text{cm}' : "d' \\to \\infty"; }, { color: K.teal, size: 0.9, anchor: 'left' });
    var rk = S.tex([-7.6, 1.9], function () { return ok() ? 'k = ' + S.fmt(-dp() / D.s.v, 2) : 'k \\to \\infty'; }, { color: K.orange, size: 0.9, anchor: 'left' });
    var rn = S.text([-7.6, 4.3], function () {
      var d = D.s.v, f = fv.s.v;
      if (f < 0) return 'ảnh ảo, cùng chiều, nhỏ hơn vật';
      if (!ok()) return d > f ? 'ảnh rất xa' : '';
      if (d < f) return 'ảnh ảo, cùng chiều, lớn hơn vật';
      var k = Math.abs(dp() / d);
      return 'ảnh thật, ngược chiều, ' + (Math.abs(k - 1) < 0.02 ? 'bằng vật' : k > 1 ? 'lớn hơn vật' : 'nhỏ hơn vật');
    }, { color: K.text, size: 0.85, anchor: 'left' });
    var shared = [obj, imgR, imgV, ray1, ray2, ray3, ext1, ext2, Fp, Fq, rd, rdp, rk, rn];
    var f1 = S.tex([-7.6, -4.1], "\\dfrac{1}{f} = \\dfrac{1}{d} + \\dfrac{1}{d'}", { color: K.white, size: 1.05, anchor: 'left' });
    var f2 = S.tex([-3.4, -4.1], "k = -\\dfrac{d'}{d} = \\dfrac{h'}{h}", { color: K.orange, size: 0.95, anchor: 'left' });
    var fD = S.tex([3.2, -4.1], 'D = \\dfrac{1}{f}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var gD = S.tex([-7.6, -3.1], 'D = \\dfrac{1}{-0{,}15\\ \\text{m}} = ' + S.fmt(-100 / 15, 2) + '\\ \\text{dp}', { color: K.yellow, size: 0.95, anchor: 'left' });

    var s1 = S.tex([0, 3.3], "\\dfrac{1}{f} = \\dfrac{1}{d} + \\dfrac{1}{d'},\\quad k = -\\dfrac{d'}{d},\\quad D = \\dfrac{1}{f}", { color: K.yellow, size: 1.25 });
    var s2 = S.text([0, 1.5], 'Thấu kính hội tụ ($f > 0$): $d > f$ cho ảnh <b>thật, ngược chiều</b>; $d < f$ cho ảnh <b>ảo, lớn hơn vật</b> (kính lúp).', { color: K.teal, size: 0.8 });
    var s3 = S.text([0, 0.3], 'Thấu kính phân kì ($f < 0$): ảnh luôn <b>ảo, cùng chiều, nhỏ hơn vật</b>.', { color: K.orange, size: 0.85 });
    var s4 = S.text([0, -0.9], 'Ba tia đặc biệt: song song trục, qua tiêu điểm, qua quang tâm $O$.', { color: K.muted, size: 0.8 });

    S.step('Thấu kính <b>hội tụ</b> có rìa mỏng hơn giữa. Quang tâm $O$, trục chính, tiêu điểm vật $F$ và tiêu điểm ảnh $F\'$ đối xứng qua $O$; tiêu cự $f = OF\' = 15$ cm.',
      [S.create(axis), S.create([lensC].concat(arC), { dur: 1.2 }), S.fadeIn([Op, Fp, Fq], { delay: 1 }), S.write(fTex, { delay: 1.6 })]);
    S.step('Chùm tia tới <b>song song</b> trục chính cho chùm ló <b>hội tụ</b> tại $F\'$. Độ tụ $D = 1/f$ đo bằng điốp (dp).',
      [S.lag(S.create(par, { dur: 1.2 }), 0.2, 0.2), S.indicate(Fq, { delay: 2 })]);
    S.step('Đặt vật cách thấu kính $d = 40$ cm. Ba tia: song song trục → qua $F\'$; qua $F$ → song song trục; qua $O$ → truyền thẳng. Chúng gặp nhau ở ảnh <b>thật, ngược chiều, nhỏ hơn</b>.',
      [S.fadeOut(par.concat([fTex]), { dur: 0.5 }), S.fadeIn(obj, { delay: 0.6 }), S.create([ray1, ray2, ray3], { delay: 1.2, dur: 1.5 }), S.fadeIn([imgR, imgV, ext1, ext2, rd, rdp, rk, rn], { delay: 2.6 })]);
    S.step('Số liệu tuân theo công thức thấu kính: $\\dfrac{1}{f} = \\dfrac{1}{d} + \\dfrac{1}{d\'}$ và $k = -\\dfrac{d\'}{d}$ ($k < 0$: ngược chiều).',
      [S.write(f1), S.write(f2, { delay: 0.8 }), S.indicate([rdp, rk], { delay: 1.6 })]);
    S.step('Đưa vật lại gần. Tại $d = 2f = 30$ cm ảnh <b>bằng vật</b> ($d\' = 30$ cm, $k = -1$); gần hơn nữa, ảnh <b>lớn dần</b> và lùi ra xa.',
      [S.set(D, { v: 30 }, { dur: 2.5, ease: 'inOut' }), S.set(D, { v: 23 }, { dur: 3, delay: 4, ease: 'inOut' })], { wait: 1.2 });
    S.step('Tại $d = f = 15$ cm, chùm ló song song: <b>không có ảnh</b>. Trong tiêu cự ($d < f$), ảnh <b>ảo, cùng chiều, lớn hơn vật</b>: đó là kính lúp.',
      [S.set(D, { v: 9 }, { dur: 3, ease: 'inOut' })], { wait: 1.5 });
    S.step('Thấu kính <b>phân kì</b> (rìa dày hơn giữa) có $f < 0$, tiêu điểm ảo; $D = 1/f < 0$. Với mọi $d$, ảnh đều <b>ảo, cùng chiều, nhỏ hơn vật</b>.',
      [S.fadeOut(shared.concat([lensC, f1, f2], arC), { dur: 0.6 }), S.set(fv, { v: -15 }, { dur: 0.01, delay: 0.7 }), S.set(D, { v: 40 }, { dur: 0.01, delay: 0.7 }),
       S.fadeIn([lensD].concat(arD), { delay: 0.9 }), S.fadeIn([obj, ray1, ray2, ray3, imgV, ext1, ext2, Fp, Fq, rd, rdp, rk, rn, gD], { delay: 1.2 }),
       S.set(D, { v: 22 }, { dur: 3, delay: 3, ease: 'inOut' })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $\\dfrac{1}{f} = \\dfrac{1}{d} + \\dfrac{1}{d\'}$, $k = -\\dfrac{d\'}{d}$, $D = \\dfrac{1}{f}$; dấu của $f$ và $d\'$ cho biết loại thấu kính và ảnh thật hay ảo.',
      [S.fadeOut(shared.concat([lensD, axis, Op, gD], arD), { dur: 0.6 }), S.write(s1, { delay: 0.6 }), S.fadeIn([s2, s3, s4], { delay: 1.6 }), S.indicate(s1, { delay: 2.6 })], { wait: 1.2 });
  }
});
