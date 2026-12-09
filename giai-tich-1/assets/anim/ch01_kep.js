/* Hoạt hình ch01 bài 6: định lý kẹp với x·sin(1/x), −|x| ≤ f ≤ |x| */
GeoAnim.register('ch01_kep', {
  bbox: [-1.55, 1.75, 4.05, -1.75], axes: true,
  build: function (S, K) {
    var z = S.value(1);       // hệ số phóng to: khung nhìn hiện [−1,4z; 1,4z]
    var f = function (x) { return x * Math.sin(1 / x); };
    function curve(fx, n) {
      return function () { var p = [], Z = z.s.v; for (var i = 0; i <= n; i++) { var u = -1.4 + 2.8 * i / n; var x = u * Z, y = fx(x); if (!isFinite(y)) continue; p.push([u, y / Z]); } return p; };
    }
    var H = S.path(curve(Math.abs, 2), { color: K.green, width: 3 });
    var G = S.path(curve(function (x) { return -Math.abs(x); }, 2), { color: K.blue, width: 3 });
    var Fp = S.path(curve(f, 1600), { color: K.orange, width: 2 });
    var lh = S.tex([1.3, 1.05], 'h', { color: K.green, size: 0.85 });
    var lg = S.tex([1.3, -1.05], 'g', { color: K.blue, size: 0.85 });
    var t = S.value(1.2);
    var slice = S.segment(function () { return [t.s.v, -Math.abs(t.s.v)]; }, function () { return [t.s.v, Math.abs(t.s.v)]; }, { color: K.purple, dash: 6, width: 2 });
    var ph = S.point(function () { return [t.s.v, Math.abs(t.s.v)]; }, { color: K.green, r: 5 });
    var pg = S.point(function () { return [t.s.v, -Math.abs(t.s.v)]; }, { color: K.blue, r: 5 });
    var pf = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.orange, r: 5 });
    var X = 2.85;
    var i1 = S.tex([X, 1.35], '-|x| \\le x\\sin\\dfrac{1}{x} \\le |x|', { size: 0.62 });
    var gap = S.tex([X, 0.6], function () { return 'h - g = ' + S.fmt(2 * Math.abs(t.s.v), 3); }, { color: K.purple, size: 0.7 });
    var zl = S.tex([X, -0.15], function () { return '\\text{phóng to } \\times ' + S.fmt(1 / z.s.v, 0); }, { color: K.grey, size: 0.62 });
    var c1 = S.tex([X, -0.85], '\\lim g = \\lim h = 0', { size: 0.62 });
    var c2 = S.tex([X, -1.4], '\\Rightarrow\\ \\lim_{x \\to 0} x\\sin\\dfrac{1}{x} = 0', { color: K.yellow, size: 0.62 });

    S.step('Hàm $f(x) = x\\sin\\dfrac{1}{x}$ dao động ngày càng dày khi $x \\to 0$. Thay số hay đọc đồ thị đều khó.',
      [S.create(Fp, { dur: 2 })]);
    S.step('Vì $-1 \\le \\sin\\dfrac{1}{x} \\le 1$, nhân với $|x|$ ta được $-|x| \\le f(x) \\le |x|$: đồ thị $f$ bị <b>kẹp</b> giữa $g(x) = -|x|$ và $h(x) = |x|$.',
      [S.create([H, G]), S.fadeIn([lh, lg], { delay: 0.8 }), S.write(i1, { delay: 1 })]);
    S.step('Tại mỗi $x$, điểm của $f$ nằm trên đoạn thẳng đứng nối $g(x)$ và $h(x)$.',
      [S.create(slice), S.fadeIn([ph, pg, pf], { delay: 0.5 }), S.write(gap, { delay: 0.8 })]);
    S.step('Cho $x \\to 0$: đoạn kẹp ngắn dần về $0$, kéo theo $f(x)$ cũng bị ép về $0$.',
      [S.set(t, { v: 0.03, dur: 3.5, ease: 'inOut' })]);
    S.step('Phóng to $10$ lần quanh gốc tọa độ: hình vẫn như cũ, $f$ vẫn nằm gọn giữa $g$ và $h$.',
      [S.fadeOut([slice, ph, pg, pf, gap], { dur: 0.4 }), S.write(zl), S.set(z, { v: 0.1, dur: 3, delay: 0.3, ease: 'inOut' })]);
    S.step('Hai hàm chặn có cùng giới hạn $0$ tại $x = 0$, nên $f$ cũng có giới hạn $0$.',
      [S.write(c1), S.write(c2, { delay: 1 })]);
    S.step('<b>Định lý kẹp:</b> nếu $g(x) \\le f(x) \\le h(x)$ gần $a$ và $\\lim g = \\lim h = L$ thì $\\lim\\limits_{x \\to a} f(x) = L$.',
      [S.indicate(c2, { dur: 1.2 })], { wait: 1.5 });
  }
});
