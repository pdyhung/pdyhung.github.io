/* Hoạt hình ch03 bài 3: định nghĩa đạo hàm bằng giới hạn, tính cho f(x) = x²/2 rồi cho điểm a chạy */
GeoAnim.register('ch03_dinh_nghia', {
  bbox: [-5.6, 6.9, 5.6, -0.9], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x / 2; };
    var g = S.graph(f, -2.4, 2.4, { color: K.blue, width: 3.5 });
    var gl = S.tex([3.2, 0.9], 'f(x) = \\dfrac{x^2}{2}', { color: K.blue, size: 0.95, anchor: 'left' });
    var ta = S.value(1), th = S.value(1.5);
    var P = S.point(function () { return [ta.s.v, f(ta.s.v)]; }, { color: K.yellow, r: 6, label: 'a', labelDir: [-0.3, 0.6] });
    var Q = S.point(function () { return [ta.s.v + th.s.v, f(ta.s.v + th.s.v)]; }, { color: K.orange, r: 6, label: 'a+h', labelDir: [0.55, -0.4] });
    var sec = S.line(P, Q, { color: K.orange, width: 2.5 });
    var tr1 = S.segment(P, function () { return [ta.s.v + th.s.v, f(ta.s.v)]; }, { color: K.green, width: 3 });
    var tr2 = S.segment(function () { return [ta.s.v + th.s.v, f(ta.s.v)]; }, Q, { color: K.purple, width: 3 });
    var dqv = function () { return (f(ta.s.v + th.s.v) - f(ta.s.v)) / th.s.v; };
    var f1 = S.tex([-5.4, 6.5], function () { return '\\dfrac{f(a+h) - f(a)}{h} = ' + S.fmt(dqv(), 3) + '\\quad (a = ' + S.fmt(ta.s.v, 1) + ',\\ h = ' + S.fmt(th.s.v, 3) + ')'; }, { color: K.orange, size: 0.75, anchor: 'left' });
    var def = S.tex([-5.4, 5.4], "f'(a) = \\lim_{h \\to 0} \\dfrac{f(a+h) - f(a)}{h}", { color: K.yellow, size: 0.8, anchor: 'left' });
    var al1 = S.tex([-5.4, 4.5], '\\dfrac{f(a+h) - f(a)}{h} = \\dfrac{(a+h)^2 - a^2}{2h} = \\dfrac{2ah + h^2}{2h} = a + \\dfrac{h}{2}', { color: K.orange, size: 0.62, anchor: 'left' });
    var al2 = S.tex([-5.4, 3.4], "f'(a) = \\lim_{h \\to 0}\\left(a + \\dfrac{h}{2}\\right) = a", { color: K.yellow, size: 0.8, anchor: 'left' });
    var tang = S.line(P, function () { return [ta.s.v + 1, f(ta.s.v) + ta.s.v]; }, { color: K.yellow, width: 3 });
    var fp = S.tex([-5.4, 1.3], function () { return "f'(" + S.fmt(ta.s.v, 1) + ') = ' + S.fmt(ta.s.v, 1); }, { color: K.yellow, size: 1, anchor: 'left' });

    S.step('Xét $f(x) = \\dfrac{x^2}{2}$ và một điểm $a$ bất kì. Lấy điểm thứ hai có hoành độ $a + h$: $h$ là &lt;b&gt;số gia&lt;/b&gt; của $x$.',
      [S.create(g, { dur: 1.4 }), S.write(gl, { delay: 1 }), S.create([P, Q], { delay: 1.4 })]);
    S.step('Cát tuyến $PQ$ có hệ số góc là &lt;b&gt;thương số gia&lt;/b&gt;: độ tăng của $f$ (tím) chia cho độ tăng của $x$ (xanh lá), tức $h$.',
      [S.create([sec, tr1, tr2], { dur: 1 }), S.write(f1, { delay: 0.8 })]);
    S.step('Cho $h$ giảm dần về $0$: $h = 1,\\ 0{,}3,\\ 0{,}05\\ldots$ Hệ số góc cát tuyến ổn định lại quanh một giá trị.',
      [S.set(th, { v: 0.05, dur: 3.5, ease: 'inOut' })]);
    S.step('Giới hạn đó (nếu tồn tại) gọi là &lt;b&gt;đạo hàm của $f$ tại $a$&lt;/b&gt;, kí hiệu $f\'(a)$.',
      [S.write(def)]);
    S.step('Tính cho $f(x) = \\dfrac{x^2}{2}$: rút gọn $h$ ở tử và mẫu, ta được $a + \\dfrac{h}{2}$, rồi cho $h \\to 0$.',
      [S.write(al1), S.write(al2, { delay: 1.6 })]);
    S.step('Đạo hàm $f\'(a) = a$ cho biết độ dốc tại mọi điểm. Cho $a$ chạy dọc đồ thị: tiếp tuyến xoay theo, hệ số góc luôn bằng hoành độ.',
      [S.fadeOut([sec, tr1, tr2, Q, f1], { dur: 0.5 }), S.create(tang, { delay: 0.4 }), S.write(fp, { delay: 0.6 }),
       S.set(ta, { v: -2, dur: 3, delay: 1.2, ease: 'inOut' }), S.set(ta, { v: 2, dur: 4, delay: 4.4, ease: 'inOut' })]);
    S.step('Ghi nhớ: $f\'(a) = \\lim\\limits_{h \\to 0}\\dfrac{f(a+h) - f(a)}{h}$, là hệ số góc của tiếp tuyến và tốc độ thay đổi tức thời của $f$ tại $a$.',
      [S.indicate(def, { dur: 1.2 })], { wait: 1.5 });
  }
});
