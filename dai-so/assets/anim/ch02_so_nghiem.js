/* Hoạt hình ch02 bài 4: số nghiệm của ax + b = cx + d — hai đường cắt nhau, song song, trùng nhau */
GeoAnim.register('ch02_so_nghiem', {
  bbox: [-8, 6.6, 8, -4.4], axes: true,
  build: function (S, K) {
    var c = 1, d = 1;
    var av = S.value(-0.5), bv = S.value(2.5);
    var f = function (x) { return av.s.v * x + bv.s.v; }, g = function (x) { return c * x + d; };
    function lin(a, b) {
      var s = 'y = ' + (Math.abs(a) < 0.005 ? '' : (Math.abs(a - 1) < 0.005 ? '' : S.fmt(a, 2)) + 'x') ;
      if (Math.abs(a) < 0.005) return s + S.fmt(b, 2);
      return s + (b < 0 ? ' - ' + S.fmt(-b, 2) : ' + ' + S.fmt(b, 2));
    }
    var L1 = S.path(function () { return [[-4, f(-4)], [4, f(4)]]; }, { color: K.blue, width: 3 });
    var L2 = S.path([[-4, g(-4)], [4, g(4)]], { color: K.orange, width: 3 });
    var t1 = S.tex([4.5, 4.6], function () { return lin(av.s.v, bv.s.v); }, { color: K.blue, size: 0.75, anchor: 'left' });
    var t2 = S.tex([4.5, 3.6], lin(c, d), { color: K.orange, size: 0.75, anchor: 'left' });
    var ok = function () { return Math.abs(av.s.v - c) > 0.005; };
    var xs = function () { return ok() ? (d - bv.s.v) / (av.s.v - c) : 0; };
    var P = S.point(function () { return [xs(), f(xs())]; }, { color: K.yellow, r: 8, visible: function () { return ok() && Math.abs(xs()) < 6 && Math.abs(f(xs())) < 6; } });
    var top = S.tex([0, 5.7], function () { return S.fmt(av.s.v - c, 2) + 'x = ' + S.fmt(d - bv.s.v, 2); }, { size: 1.1 });
    var verdict = S.tex([0, -3.8], function () {
      if (ok()) return '\\text{một nghiệm: } x = ' + S.fmt(xs(), 2);
      return Math.abs(bv.s.v - d) < 0.005 ? '0 = 0 \\;\\Rightarrow\\; \\text{vô số nghiệm}' : '0 = ' + S.fmt(d - bv.s.v, 2) + ' \\;\\Rightarrow\\; \\text{vô nghiệm}';
    }, { color: K.yellow, size: 1.2 });
    var sum = S.tex([0, -3.8], '\\text{cắt nhau: 1 nghiệm}\\quad \\text{song song: vô nghiệm}\\quad \\text{trùng nhau: vô số}', { color: K.yellow, size: 0.7 });

    S.step('Mỗi vế của $ax + b = cx + d$ là một đường thẳng. Nghiệm của phương trình là hoành độ điểm chung của hai đường.',
      [S.create(L1, { dur: 1.3 }), S.create(L2, { dur: 1.3, delay: 0.5 }), S.write([t1, t2], { delay: 1.5 })]);
    S.step('Hai đường <b>cắt nhau</b> tại một điểm: phương trình có <b>đúng một nghiệm</b>.',
      [S.fadeIn(P, { scale: 0.3 }), S.write(top, { delay: 0.5 }), S.write(verdict, { delay: 1 })]);
    S.step('Xoay đường xanh cho cùng độ dốc với đường cam: điểm cắt chạy ra xa rồi biến mất, hệ số của $x$ bằng $0$.',
      [S.set(av, { v: c, dur: 4, ease: 'inOut', delay: 0.4 })]);
    S.step('Hai đường <b>song song</b> (cùng độ dốc, khác tung độ gốc): $0 = ' + S.fmt(d - 2.5, 1) + '$ sai, nên <b>vô nghiệm</b>. Ví dụ $3x + 5 = 3x + 8$.',
      [S.indicate([L1, L2], { dur: 1.2 })]);
    S.step('Tịnh tiến đường xanh xuống cho trùng đường cam: mọi điểm đều chung.',
      [S.set(bv, { v: d, dur: 3, ease: 'inOut', delay: 0.4 })]);
    S.step('Hai đường <b>trùng nhau</b>: $0 = 0$ luôn đúng, nên <b>vô số nghiệm</b>. Ví dụ $2(x + 3) = 2x + 6$.',
      [S.indicate([L1, L2], { dur: 1.2 })]);
    S.step('<b>Tóm lại:</b> $a \\ne c$: một nghiệm; $a = c$, $b \\ne d$: vô nghiệm; $a = c$, $b = d$: vô số nghiệm.',
      [S.fadeOut(verdict, { dur: 0.4 }), S.fadeIn(sum, { delay: 0.5 }), S.indicate(top, { delay: 0.8 })], { wait: 1.5 });
  }
});
