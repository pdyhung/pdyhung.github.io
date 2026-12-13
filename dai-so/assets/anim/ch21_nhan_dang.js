/* Hoạt hình ch21 bài 8: nhận dạng conic từ hệ số A, C rồi hoàn thành bình phương 4x^2 + 9y^2 - 16x + 18y - 11 = 0 */
GeoAnim.register('ch21_nhan_dang', {
  bbox: [-9, 5.6, 9, -5.6], axes: true,
  build: function (S, K) {
  var rad = Math.PI / 180;
  function nf(v) { return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : S.fmt(v, 1); }
  function sh(v, n) { if (Math.abs(v) < 0.05) return n; return '(' + n + (v > 0 ? ' - ' : ' + ') + nf(Math.abs(v)) + ')'; }

    var Cv = S.value(1);
    function cl(y) { return Math.max(-4.2, Math.min(4.2, y)); }
    function fam(sg) { return function () {
      var c = Cv.s.v, r = [], i, t;
      if (c > 0.001) { if (sg < 0) return [[0, 0], [0, 0.001]]; for (i = 0; i <= 160; i++) { t = 2 * Math.PI * i / 160; r.push([3 * Math.cos(t), cl(3 * Math.sin(t) / Math.sqrt(c))]); } return r; }
      if (c > -0.001) return [[0, 0], [0, 0.001]];
      var T = Math.min(1.6, Math.asinh(4.2 * Math.sqrt(-c) / 3)); for (i = 0; i <= 120; i++) { t = -T + 2 * T * i / 120; r.push([sg * 3 * Math.cosh(t), cl(3 * Math.sinh(t) / Math.sqrt(-c))]); } return r; }; }
    var c1 = S.path(fam(1), { color: function () { return Cv.s.v > 0 ? (Math.abs(Cv.s.v - 1) < 0.02 ? K.blue : K.green) : K.purple; }, width: 3.5 });
    var c2 = S.path(fam(-1), { color: K.purple, width: 3.5, show: true, visible: function () { return Cv.s.v < -0.001; } });
    var cap = S.tex([-4.6, -4.8], function () { var c = Cv.s.v; return 'x^2 ' + (c >= 0 ? '+ ' : '- ') + (Math.abs(Math.abs(c) - 1) < 0.02 ? '' : S.fmt(Math.abs(c), 1)) + 'y^2 = 9'; }, { color: K.yellow, size: 1.05 });
    var t1 = S.text([5.6, -4.8], 'A = C: đường tròn', { color: K.blue, size: 0.95 });
    var t2 = S.text([5.6, -4.8], 'A, C cùng dấu, khác nhau: elip', { color: K.green, size: 0.95 });
    var t3 = S.text([5.6, -4.8], 'A, C trái dấu: hypebol', { color: K.purple, size: 0.95 });
    var par = S.graph(function (x) { return x * x / 4; }, -4.6, 4.6, { color: K.orange, width: 3.5 });
    var t4 = S.text([5.6, -4.8], 'chỉ có x², không có y²: parabol', { color: K.orange, size: 0.95 });
    var pe = S.tex([-4.6, -4.8], 'x^2 - 4y = 0', { color: K.yellow, size: 1.05 });
    var e0 = S.tex([0, 4.8], '4x^2 + 9y^2 - 16x + 18y - 11 = 0', { color: K.yellow, size: 1.05 });
    var e0t = S.text([0, 3.9], '$A = 4$, $C = 9$: cùng dấu, khác nhau, nên là elip', { color: K.green, size: 0.9 });
    var e1 = S.tex([0, 3.1], '4(x^2 - 4x) + 9(y^2 + 2y) = 11', { color: K.muted, size: 0.95 });
    var e2 = S.tex([0, 2.3], '4(x-2)^2 + 9(y+1)^2 = 11 + 16 + 9 = 36', { color: K.orange, size: 0.95 });
    var e3 = S.tex([0, -4.7], '\\dfrac{(x-2)^2}{9} + \\dfrac{(y+1)^2}{4} = 1', { color: K.yellow, size: 1.1 });
    var ell = S.path(function () { var r = [], i, t; for (i = 0; i <= 160; i++) { t = 2 * Math.PI * i / 160; r.push([2 + 3 * Math.cos(t), -1 + 2 * Math.sin(t)]); } return r; }, { color: K.green, width: 3.5 });
    var I = S.point([2, -1], { color: K.white, r: 5, label: 'I(2;\\,-1)', labelDir: [-0.6, -0.8] });
    var vs = [S.point([5, -1], { color: K.blue, r: 5 }), S.point([-1, -1], { color: K.blue, r: 5 }), S.point([2, 1], { color: K.red, r: 5 }), S.point([2, -3], { color: K.red, r: 5 })];
    var ha = S.segment([2, -1], [5, -1], { color: K.blue, width: 3 }), hb = S.segment([2, -1], [2, 1], { color: K.red, width: 3 });
    var ta = S.tex([3.5, -0.55], 'a = 3', { color: K.blue, size: 0.9 }), tb = S.tex([2.9, 0.1], 'b = 2', { color: K.red, size: 0.9 });

    S.step('Phương trình $x^2 + Cy^2 = 9$ với $C = 1$: hai hệ số $A = 1$ và $C = 1$ <b>bằng nhau</b>, ta được <b>đường tròn</b> bán kính $3$.',
      [S.create(c1, { dur: 1.4 }), S.write(cap, { delay: 0.6 }), S.fadeIn(t1, { delay: 1 })]);
    S.step('Cho $C$ tăng lên $2$: hai hệ số cùng dấu nhưng khác nhau, đường tròn bị nén theo chiều dọc thành <b>elip</b>.',
      [S.fadeOut(t1, { dur: 0.3 }), S.set(Cv, { v: 2 }, { dur: 2.2 }), S.fadeIn(t2, { delay: 2.2 })]);
    S.step('Đổi $C$ sang số âm: hai hệ số <b>trái dấu</b>. Elip bị “xé” ra thành <b>hypebol</b> hai nhánh.',
      [S.fadeOut(t2, { dur: 0.3 }), S.set(Cv, { v: -1 }, { dur: 2.8 }), S.fadeIn(t3, { delay: 2.8 })]);
    S.step('Nếu chỉ có một biến bình phương, chẳng hạn $x^2 - 4y = 0$, ta được <b>parabol</b>.',
      [S.fadeOut([t3, cap, c1, c2], { dur: 0.4 }), S.create(par, { delay: 0.4, dur: 1.5 }), S.write(pe, { delay: 0.6 }), S.fadeIn(t4, { delay: 1.4 })]);
    S.step('Bài toán thật: $4x^2 + 9y^2 - 16x + 18y - 11 = 0$. Vì $A = 4$, $C = 9$ cùng dấu và khác nhau, đây là elip. Tìm tâm và bán kính bằng cách hoàn thành bình phương.',
      [S.fadeOut([par, pe, t4], { dur: 0.4 }), S.write(e0, { delay: 0.5 }), S.fadeIn(e0t, { delay: 1.5 })]);
    S.step('Nhóm $x$ với $x$, $y$ với $y$, chuyển hằng số sang phải; rồi cộng $16$ và $9$ vào cả hai vế để được hai bình phương: $4(x-2)^2 + 9(y+1)^2 = 36$.',
      [S.write(e1), S.write(e2, { delay: 1.8 })]);
    S.step('Chia hai vế cho $36$: $\\dfrac{(x-2)^2}{9} + \\dfrac{(y+1)^2}{4} = 1$. Tâm $I(2;\\,-1)$, bán trục ngang $a = 3$, bán trục dọc $b = 2$.',
      [S.create(ell, { dur: 1.6 }), S.create(I, { delay: 0.5 }), S.write(e3, { delay: 1 }), S.create([ha, hb], { delay: 1.8 }), S.fadeIn([ta, tb], { delay: 2.2 }), S.create(vs, { delay: 2 })]);
    S.step('Tóm lại: nhìn hệ số $A$, $C$ để biết loại conic, rồi <b>hoàn thành bình phương</b> để đọc tâm và các bán trục.',
      [S.indicate(e3), S.indicate(ell, { delay: 0.4 })], { wait: 1.5 });
  }
});
