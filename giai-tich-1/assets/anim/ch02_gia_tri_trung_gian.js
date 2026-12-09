/* Hoạt hình ch02 bài 6: định lý giá trị trung gian, chia đôi để tìm c với f(c) = 3 */
GeoAnim.register('ch02_gia_tri_trung_gian', {
  bbox: [-3, 7.4, 9, -2], axes: true,
  build: function (S, K) {
    var f = function (x) { return 0.5 * x * x - 1; };
    var kk = 3, a = 0, b = 4;
    /* chia đôi: tính trước các bước bằng JS */
    var seq = [], lo = a, hi = b;
    for (var i = 0; i < 4; i++) {
      var m = (lo + hi) / 2, fm = f(m), left = fm < kk;
      seq.push({ m: m, fm: fm, left: left, lo: left ? m : lo, hi: left ? hi : m });
      if (left) lo = m; else hi = m;
    }
    var c = Math.sqrt(2 * (kk + 1));
    var vlo = S.value(a), vhi = S.value(b), vm = S.value(2);
    var G = S.graph(f, 0, 4, { color: K.blue, width: 3 });
    var A = S.point([a, f(a)], { color: K.blue, r: 6 }), B = S.point([b, f(b)], { color: K.blue, r: 6 });
    var tA = S.tex([a + 0.45, f(a) - 0.55], 'A', { color: K.blue, size: 0.8 });
    var tB = S.tex([b + 0.35, f(b) - 0.5], 'B', { color: K.blue, size: 0.8 });
    var Lk = S.segment([0, kk], [4.3, kk], { color: K.yellow, dash: 8, width: 2.5 });
    var tk = S.tex([-0.5, kk + 0.5], 'y = k', { color: K.yellow, size: 0.75 });
    var ivL = S.segment(function () { return [vlo.s.v, 0]; }, function () { return [vlo.s.v, f(vlo.s.v)]; }, { color: K.orange, width: 2.5 });
    var ivH = S.segment(function () { return [vhi.s.v, 0]; }, function () { return [vhi.s.v, f(vhi.s.v)]; }, { color: K.green, width: 2.5 });
    var pm = S.point(function () { return [vm.s.v, f(vm.s.v)]; }, { color: K.purple, r: 6 });
    var X = 4.8;
    var e1 = S.tex([X, 6.4], 'f(0) = ' + S.fmt(f(a), 0) + ' < 3 < ' + S.fmt(f(b), 0) + ' = f(4)', { size: 0.72, anchor: 'left' });
    var th = S.tex([X, 5.3], '\\exists\\, c \\in [0; 4]:\\ f(c) = 3', { color: K.yellow, size: 0.75, anchor: 'left' });
    var info = S.tex([X, 3.9], function () { var m = vm.s.v; return 'm = ' + S.fmt(m, 4) + ',\\ f(m) = ' + S.fmt(f(m), 4); }, { color: K.purple, size: 0.66, anchor: 'left' });
    var rng = S.tex([X, 2.7], function () { return 'c \\in [' + S.fmt(vlo.s.v, 4) + ';\\ ' + S.fmt(vhi.s.v, 4) + ']'; }, { size: 0.66, anchor: 'left' });
    var fin = S.tex([X, 1.4], 'c \\approx ' + S.fmt(c, 3) + ',\\ f(c) = 3', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Hàm $f(x) = \\tfrac{1}{2}x^2 - 1$ liên tục trên $[0; 4]$, với $f(0) = -1$ và $f(4) = 7$. Điểm $A$ nằm dưới, điểm $B$ nằm trên.',
      [S.create(G, { dur: 2 }), S.fadeIn([A, B, tA, tB], { delay: 1.5 }), S.write(e1, { delay: 1.5 })]);
    S.step('Chọn một mức $k = 3$ nằm giữa $f(0)$ và $f(4)$ và vẽ đường ngang $y = k$.',
      [S.create(Lk), S.write(tk, { delay: 0.8 })]);
    S.step('Đồ thị liền nét đi từ $A$ lên $B$ thì bắt buộc phải cắt đường $y = k$. Đó là <b>định lý giá trị trung gian</b>: tồn tại $c \\in [0; 4]$ với $f(c) = 3$.',
      [S.fadeIn([ivL, ivH]), S.write(th, { delay: 0.8 }), S.indicate(Lk, { delay: 1.2 })]);
    seq.forEach(function (q, j) {
      var upd = q.left ? S.set(vlo, { v: q.lo, dur: 1.4, delay: 1.6, ease: 'inOut' }) : S.set(vhi, { v: q.hi, dur: 1.4, delay: 1.6, ease: 'inOut' });
      var why = q.left ? '$f(m) = ' + S.fmt(q.fm, 3) + ' < 3$ nên $c$ nằm bên phải $m$: giữ nửa phải.' : '$f(m) = ' + S.fmt(q.fm, 3) + ' > 3$ nên $c$ nằm bên trái $m$: giữ nửa trái.';
      var head = j === 0 ? 'Cách tìm $c$: <b>chia đôi</b>. ' : 'Chia đôi tiếp. ';
      S.step(head + 'Lấy trung điểm $m = ' + S.fmt(q.m, 4) + '$, ' + why,
        [S.set(vm, { v: q.m, dur: 1.2, ease: 'inOut' }), j === 0 ? S.write(info, { delay: 0.3 }) : S.indicate(info, { delay: 0.3 }), upd, j === 0 ? S.write(rng, { delay: 0.5 }) : S.indicate(rng, { delay: 1.6 })]);
    });
    S.step('Cứ chia đôi mãi, khoảng chứa $c$ thu nhỏ về một điểm: $c = \\sqrt{8} \\approx ' + S.fmt(c, 3) + '$, và $f(c) = 3$ đúng như định lý khẳng định.',
      [S.set(vm, { v: c, dur: 1.5, ease: 'inOut' }), S.write(fin, { delay: 1 }), S.indicate(pm, { delay: 1.5 })]);
    S.step('<b>Ghi nhớ:</b> $f$ liên tục trên $[a; b]$ và $k$ nằm giữa $f(a)$, $f(b)$ thì tồn tại $c \\in [a; b]$ để $f(c) = k$. Thiếu tính liên tục, kết luận có thể sai.',
      [S.indicate([th, fin], { dur: 1.2 })], { wait: 1.5 });
  }
});
