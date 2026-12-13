/* Hoạt hình ch21 bài 3: elip là đường tròn bị nén/giãn; bán trục p (ngang), q (dọc); phương trình chính tắc */
GeoAnim.register('ch21_elip_ban_truc', {
  bbox: [-9, 5.8, 9, -5.8], axes: 'numbers',
  build: function (S, K) {
  var rad = Math.PI / 180;
  function nf(v) { return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : S.fmt(v, 1); }
  function sh(v, n) { if (Math.abs(v) < 0.05) return n; return '(' + n + (v > 0 ? ' - ' : ' + ') + nf(Math.abs(v)) + ')'; }

    var th = S.value(0), tk = S.value(0), tp = S.value(3), tq = S.value(3), tt = S.value(40);
    function pts() { var a = [], i, t; for (i = 0; i <= 140; i++) { t = 2 * Math.PI * i / 140; a.push([th.s.v + tp.s.v * Math.cos(t), tk.s.v + tq.s.v * Math.sin(t)]); } return a; }
    var el = S.path(pts, { color: K.teal, width: 3.5 });
    var C = S.point(function () { return [th.s.v, tk.s.v]; }, { color: K.white, r: 4, label: 'I', labelDir: [-0.3, -0.4] });
    var V = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (d) { return S.point(function () { return [th.s.v + d[0] * tp.s.v, tk.s.v + d[1] * tq.s.v]; }, { color: K.yellow, r: 4 }); });
    var sp = S.segment(C, function () { return [th.s.v + tp.s.v, tk.s.v]; }, { color: K.green, width: 3 });
    var sq = S.segment(C, function () { return [th.s.v, tk.s.v + tq.s.v]; }, { color: K.orange, width: 3 });
    var lp = S.tex(function () { return [th.s.v + tp.s.v / 2, tk.s.v - 0.5]; }, function () { return 'p = ' + nf(tp.s.v); }, { color: K.green, size: 0.85 });
    var lq = S.tex(function () { return [th.s.v - 0.65, tk.s.v + tq.s.v / 2]; }, function () { return 'q = ' + nf(tq.s.v); }, { color: K.orange, size: 0.85 });
    var M = S.point(function () { return [th.s.v + tp.s.v * Math.cos(tt.s.v * rad), tk.s.v + tq.s.v * Math.sin(tt.s.v * rad)]; }, { color: K.blue, label: 'M', labelDir: [0.35, 0.3] });
    var eq = S.tex([-5.8, 4.3], function () { return '\\dfrac{' + sh(th.s.v, 'x') + '^2}{' + nf(tp.s.v * tp.s.v) + '} + \\dfrac{' + sh(tk.s.v, 'y') + '^2}{' + nf(tq.s.v * tq.s.v) + '} = 1'; }, { color: K.teal, size: 1 });
    var chk = S.tex([-5.8, -4.3], function () { var dx = (th.s.v + tp.s.v * Math.cos(tt.s.v * rad) - th.s.v) / tp.s.v, dy = Math.sin(tt.s.v * rad); return S.fmt(dx * dx, 2) + ' + ' + S.fmt(dy * dy, 2) + ' = ' + S.fmt(dx * dx + dy * dy, 2); }, { color: K.blue, size: 0.9 });
    var gen = S.tex([-5.8, -4.3], '\\dfrac{(x-h)^2}{p^2} + \\dfrac{(y-k)^2}{q^2} = 1', { color: K.yellow, size: 1 });

    S.step('Bắt đầu từ một <b>đường tròn</b> bán kính $3$ tâm gốc tọa độ: $\\dfrac{x^2}{9} + \\dfrac{y^2}{9} = 1$.',
      [S.create(C), S.create(el, { dur: 1.6, delay: 0.3 }), S.write(eq, { delay: 1.4 })]);
    S.step('<b>Nén</b> theo phương dọc: bán trục dọc $q$ giảm từ $3$ xuống $2$, hình tròn thành hình bầu dục.',
      [S.set(tq, { v: 2 }, { dur: 2.4 })]);
    S.step('<b>Giãn</b> theo phương ngang: bán trục ngang $p$ tăng lên $5$. Đây là <b>elip</b> $\\dfrac{x^2}{25} + \\dfrac{y^2}{4} = 1$.',
      [S.set(tp, { v: 5 }, { dur: 2.4 })]);
    S.step('Bốn <b>đỉnh</b> cách tâm $p$ theo chiều ngang và $q$ theo chiều dọc. Bán trục dài hơn là bán trục lớn $a = 5$, ngắn hơn là bán trục bé $b = 2$.',
      [S.create(V, { dur: 0.6 }), S.create([sp, sq], { delay: 0.5 }), S.fadeIn([lp, lq], { delay: 1 })]);
    S.step('Mọi điểm $M$ của elip đều thỏa $\\dfrac{x^2}{p^2} + \\dfrac{y^2}{q^2} = 1$: hai phân số luôn có tổng bằng $1$.',
      [S.create(M), S.fadeIn(chk, { delay: 0.5 }), S.set(tt, { v: 150 }, { dur: 2 }), S.set(tt, { v: 290 }, { dur: 2.4, delay: 2.1 }), S.set(tt, { v: 40 }, { dur: 2, delay: 4.6 })], { wait: 0.5 });
    S.step('Dời tâm tới $(2;\\,-1)$: elip tịnh tiến, phương trình thay $x$ bởi $x - 2$ và $y$ bởi $y + 1$.',
      [S.fadeOut(chk, { dur: 0.3 }), S.set(th, { v: 2 }, { dur: 2.6 }), S.set(tk, { v: -1 }, { dur: 2.6 })]);
    S.step('Đổi $p = 2$, $q = 4$: bây giờ bán trục dọc lớn hơn, <b>trục lớn nằm thẳng đứng</b>.',
      [S.set(tp, { v: 2 }, { dur: 2.6 }), S.set(tq, { v: 4 }, { dur: 2.6 }), S.set(tk, { v: 0 }, { dur: 2.6 })]);
    S.step('Dạng chính tắc: $\\dfrac{(x-h)^2}{p^2} + \\dfrac{(y-k)^2}{q^2} = 1$. Tâm $(h;\\,k)$, đỉnh $(h \\pm p;\\,k)$ và $(h;\\,k \\pm q)$.',
      [S.write(gen), S.indicate(el, { delay: 0.6 }), S.indicate(eq, { delay: 0.6 })], { wait: 1.5 });
  }
});
