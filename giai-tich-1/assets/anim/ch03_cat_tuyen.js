/* Hoạt hình ch03 bài 2: cát tuyến PQ quay thành tiếp tuyến tại P khi Q → P, f(x) = x²/8, P(2 ; 0,5) */
GeoAnim.register('ch03_cat_tuyen', {
  bbox: [-1.8, 6.4, 8.8, -1.4], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x / 8; };
    var a = 2;
    var g = S.graph(f, -1.7, 6.6, { color: K.blue, width: 3.5 });
    var gl = S.tex([-1.5, 5.9], 'f(x) = \\dfrac{x^2}{8}', { color: K.blue, size: 1, anchor: 'left' });
    var P = S.point([a, f(a)], { color: K.yellow, r: 6, label: 'P', labelDir: [-0.4, 0.4] });
    var xq = S.value(6);
    var Q = S.point(function () { return [xq.s.v, f(xq.s.v)]; }, { color: K.orange, r: 6, label: 'Q', labelDir: [0.35, -0.45] });
    var sec = S.line(P, Q, { color: K.orange, width: 2.5 });
    var tr1 = S.segment(P, function () { return [xq.s.v, f(a)]; }, { color: K.green, width: 3 });
    var tr2 = S.segment(function () { return [xq.s.v, f(a)]; }, Q, { color: K.purple, width: 3 });
    var m = function (x) { return (f(x) - f(a)) / (x - a); };
    var f1 = S.tex([-1.5, 5.0], function () { return 'm_{PQ} = \\dfrac{f(' + S.fmt(xq.s.v, 2) + ') - f(2)}{' + S.fmt(xq.s.v, 2) + ' - 2} = ' + S.fmt(m(xq.s.v), 3); }, { color: K.orange, size: 0.95, anchor: 'left' });
    var tang = S.line(P, [a + 2, f(a) + 2 * (a / 4)], { color: K.yellow, width: 3 });
    var f2 = S.tex([-1.5, 4.0], 'm_{PQ} = \\dfrac{x + 2}{8} \\ \\xrightarrow{\\ x \\to 2\\ }\\ \\dfrac{4}{8} = ' + S.fmt(a / 4, 1), { color: K.yellow, size: 0.95, anchor: 'left' });
    var f3 = S.tex([-1.5, 3.0], 'y - 0{,}5 = 0{,}5\\,(x - 2) \\iff y = 0{,}5x - 0{,}5', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Cho đồ thị $f(x) = \\dfrac{x^2}{8}$ và điểm $P(2;\\,0{,}5)$ trên đó. Câu hỏi: đường thẳng nào “chỉ chạm” đồ thị tại $P$, tức là tiếp tuyến?',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 }), S.create(P, { delay: 1.5 })]);
    S.step('Chọn thêm điểm $Q$ trên đồ thị, ví dụ $x_Q = 6$. Đường thẳng $PQ$ cắt đồ thị tại hai điểm gọi là &lt;b&gt;cát tuyến&lt;/b&gt;.',
      [S.create(Q), S.create(sec, { delay: 0.5 })]);
    S.step('Hệ số góc cát tuyến là tỉ số giữa &lt;b&gt;độ cao&lt;/b&gt; (tím) và &lt;b&gt;độ dài ngang&lt;/b&gt; (xanh lá): $m_{PQ} = \\dfrac{\\Delta y}{\\Delta x}$.',
      [S.create([tr1, tr2], { dur: 1 }), S.write(f1, { delay: 1 })]);
    S.step('Cho $Q$ trượt dọc đồ thị về phía $P$: $x_Q = 5,\\ 4,\\ 3$. Cát tuyến quay quanh $P$, hệ số góc giảm dần.',
      [S.set(xq, { v: 3, dur: 3.2, ease: 'inOut' })]);
    S.step('Cho $Q$ tới sát $P$ ($x_Q = 2{,}05$): cát tuyến gần như trùng với một vị trí giới hạn. Phía bên kia của $P$ cũng cho kết quả như vậy.',
      [S.set(xq, { v: 2.05, dur: 3, ease: 'inOut' })]);
    S.step('Vị trí giới hạn đó là &lt;b&gt;tiếp tuyến&lt;/b&gt; tại $P$. Hệ số góc của nó là giới hạn của $m_{PQ}$ khi $Q \\to P$.',
      [S.create(tang, { dur: 1 }), S.fadeOut([sec, tr1, tr2, f1], { delay: 0.4 })]);
    S.step('Tính: $m_{PQ} = \\dfrac{x^2/8 - 1/2}{x - 2} = \\dfrac{x + 2}{8}$ (với $x \\ne 2$), nên khi $x \\to 2$ hệ số góc tiến tới $\\dfrac{4}{8} = 0{,}5$.',
      [S.write(f2)]);
    S.step('Tiếp tuyến đi qua $P(2;\\,0{,}5)$ với hệ số góc $0{,}5$ nên có phương trình $y = 0{,}5x - 0{,}5$.',
      [S.write(f3), S.indicate(tang, { delay: 1.2 })], { wait: 1.5 });
  }
});
