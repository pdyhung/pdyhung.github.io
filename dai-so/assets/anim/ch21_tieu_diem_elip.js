/* Hoạt hình ch21 bài 4: elip là tập điểm có MF1+MF2=2a; c^2=a^2-b^2; tâm sai */
GeoAnim.register('ch21_tieu_diem_elip', {
  bbox: [-9, 5.8, 9, -5.8],
  build: function (S, K) {
  var rad = Math.PI / 180;
  function nf(v) { return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : S.fmt(v, 1); }
  function sh(v, n) { if (Math.abs(v) < 0.05) return n; return '(' + n + (v > 0 ? ' - ' : ' + ') + nf(Math.abs(v)) + ')'; }

    var a = 5, tb = S.value(3), tt = S.value(50);
    function c() { return Math.sqrt(a * a - tb.s.v * tb.s.v); }
    var el = S.path(function () { var r = [], i, t; for (i = 0; i <= 140; i++) { t = 2 * Math.PI * i / 140; r.push([a * Math.cos(t), tb.s.v * Math.sin(t)]); } return r; }, { color: K.teal, width: 3.5 });
    var F1 = S.point(function () { return [-c(), 0]; }, { color: K.red, r: 6, label: 'F_1', labelDir: [-0.2, -0.55] });
    var F2 = S.point(function () { return [c(), 0]; }, { color: K.red, r: 6, label: 'F_2', labelDir: [0.2, -0.55] });
    var O = S.point([0, 0], { color: K.white, r: 3 });
    var M = S.point(function () { return [a * Math.cos(tt.s.v * rad), tb.s.v * Math.sin(tt.s.v * rad)]; }, { color: K.yellow, label: 'M', labelDir: [0.1, 0.5] });
    var s1 = S.segment(F1, M, { color: K.orange, width: 3 }), s2 = S.segment(F2, M, { color: K.green, width: 3 });
    function d1() { return Math.hypot(M.s.pos[0] + c(), M.s.pos[1]); }
    var sum = S.tex([0, 4.7], function () { var x = a * Math.cos(tt.s.v * rad), y = tb.s.v * Math.sin(tt.s.v * rad), u = Math.hypot(x + c(), y), v = Math.hypot(x - c(), y); return 'MF_1 + MF_2 = ' + S.fmt(u, 2) + ' + ' + S.fmt(v, 2) + ' = ' + S.fmt(u + v, 2); }, { color: K.yellow, size: 0.95 });
    var oc = S.segment(O, F2, { color: K.red, width: 3.5 }), ob = S.segment(O, M, { color: K.purple, width: 3.5 });
    var lc = S.tex(function () { return [c() / 2, -0.5]; }, 'c', { color: K.red, size: 0.9 });
    var lb = S.tex(function () { return [-0.5, tb.s.v / 2]; }, 'b', { color: K.purple, size: 0.9 });
    var la = S.tex(function () { return [c() / 2 + 0.55, tb.s.v / 2 + 0.35]; }, 'a', { color: K.green, size: 0.9 });
    var rel = S.tex([0, -4.7], function () { return 'c^2 = a^2 - b^2 = 25 - ' + nf(tb.s.v * tb.s.v) + ' = ' + nf(c() * c()) + '\\;\\Rightarrow\\; c = ' + S.fmt(c(), 2); }, { color: K.red, size: 0.95 });
    var ecc = S.tex([5.6, -3.6], function () { return 'e = \\dfrac{c}{a} = ' + S.fmt(c() / a, 2); }, { color: K.pink, size: 0.95 });

    S.step('Cắm hai đinh $F_1$, $F_2$ lên tấm bìa, buộc một sợi dây dài $2a = 10$ vào hai đinh rồi căng dây bằng bút: nét bút vẽ nên một <b>elip</b>.',
      [S.create([F1, F2]), S.create(el, { delay: 0.6, dur: 2 })]);
    S.step('Gọi $M$ là đầu bút. Sợi dây gồm hai đoạn $MF_1$ và $MF_2$, nên tổng độ dài của chúng chính là độ dài dây.',
      [S.create(M), S.create([s1, s2], { delay: 0.4 }), S.write(sum, { delay: 0.8 })]);
    S.step('Cho $M$ đi vòng quanh elip: hai đoạn thay đổi nhưng tổng <b>luôn bằng $2a = 10$</b>. Đó là định nghĩa elip qua hai <b>tiêu điểm</b>.',
      [S.set(tt, { v: 160 }, { dur: 2.2 }), S.set(tt, { v: 280 }, { dur: 2.4, delay: 2.3 }), S.set(tt, { v: 90 }, { dur: 2, delay: 4.8 })], { wait: 0.5 });
    S.step('Đặt $M$ ở đỉnh trên: hai đoạn bằng nhau nên mỗi đoạn bằng $a$. Tam giác vuông $OF_2M$ có cạnh huyền $a$, hai cạnh góc vuông $b$ và $c$.',
      [S.create([oc, ob]), S.fadeIn([la, lb, lc], { delay: 0.6 })]);
    S.step('Pythagore cho $c^2 = a^2 - b^2$: với $a = 5$, $b = 3$ ta được $c = 4$, tiêu điểm $(\\pm 4;\\,0)$.',
      [S.write(rel)]);
    S.step('Làm elip “béo” lên ($b$ tăng): hai tiêu điểm xích lại gần nhau, $c$ giảm. Tỉ số $e = \\dfrac{c}{a}$ gọi là <b>tâm sai</b>.',
      [S.fadeOut([la, lb, lc], { dur: 0.3 }), S.write(ecc, { delay: 0.2 }), S.set(tb, { v: 4.6 }, { dur: 3.2, delay: 0.4 })]);
    S.step('Khi $b \\to a$ thì $c \\to 0$: hai tiêu điểm trùng tâm và elip trở thành <b>đường tròn</b> ($e = 0$).',
      [S.indicate(ecc), S.indicate(rel, { delay: 0.5 })], { wait: 1.5 });
    S.step('Tóm lại: $MF_1 + MF_2 = 2a$ và $c^2 = a^2 - b^2$; tiêu điểm nằm trên trục lớn, cách tâm $c$.',
      [S.set(tb, { v: 3 }, { dur: 2.4 }), S.indicate(sum, { delay: 2.5 })], { wait: 1.5 });
  }
});
