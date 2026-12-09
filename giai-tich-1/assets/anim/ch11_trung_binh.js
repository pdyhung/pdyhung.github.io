/* Hoạt hình ch11 bài 1: giá trị trung bình = chiều cao hình chữ nhật cùng diện tích */
GeoAnim.register('ch11_trung_binh', {
  bbox: [-0.8, 4.7, 8.6, -1.0], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return -x * x / 2 + 2 * x + 1; };
    var a = 0, b = 4, n = 200, I = 0;
    for (var i = 0; i < n; i++) { var x = a + (i + 0.5) * (b - a) / n; I += f(x) * (b - a) / n; }
    var m = I / (b - a), dc = Math.sqrt(4 - 2 * (m - 1));   // f(c) = m ⇔ c = 2 ± √(4 − 2(m − 1))
    var t = S.value(0);
    var mix = function (x) { return (1 - t.s.v) * f(x) + t.s.v * m; };
    var reg = S.polygon(function () { var p = [[a, 0]]; for (var i = 0; i <= 60; i++) { var x = a + (b - a) * i / 60; p.push([x, mix(x)]); } p.push([b, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.35 });
    var gr = S.graph(f, -0.4, 4.4, { color: K.blue, width: 3 });
    var top = S.graph(mix, a, b, { color: K.green, width: 2.5 });
    var lab = S.tex([1.0, 3.55], 'y = f(x)', { color: K.blue, size: 0.85 });
    var e1 = S.tex([6.4, 4.0], '\\int_0^4 f(x)\\,dx = \\tfrac{28}{3}', { color: K.green, size: 0.9 });
    var e2 = S.tex([6.4, 2.9], '4 \\cdot h = \\tfrac{28}{3}', { color: K.orange, size: 0.9 });
    var e3 = S.tex([6.4, 1.9], 'h = \\tfrac{7}{3} \\approx ' + S.fmt(m, 2), { color: K.orange, size: 0.9 });
    var e4 = S.tex([6.4, 0.6], 'f_{tb} = \\dfrac{1}{b - a}\\int_a^b f(x)\\,dx', { color: K.yellow, size: 0.85 });
    var hl = S.segment([a, m], [b, m], { color: K.orange, width: 2.5, dash: 8 });
    var hlab = S.tex([4.35, m], 'h', { color: K.orange, size: 0.85, anchor: 'left' });
    var c1 = S.point([2 - dc, m], { color: K.yellow, label: 'c_1', labelDir: [-0.35, 0.35] });
    var c2 = S.point([2 + dc, m], { color: K.yellow, label: 'c_2', labelDir: [0.2, 0.35] });
    S.step('Hàm $f(x) = -\\tfrac{x^2}{2} + 2x + 1$ trên đoạn $[0; 4]$ lúc cao, lúc thấp. Ta muốn MỘT con số đại diện cho cả đoạn.',
      [S.create(gr, { dur: 1.5 }), S.fadeIn(lab, { delay: 1 })]);
    S.step('Phần dưới đồ thị có diện tích $\\int_0^4 f(x)\\,dx = \\dfrac{28}{3}$.',
      [S.fadeIn(reg), S.create(top), S.write(e1, { delay: 0.5 })]);
    S.step('Hãy “san phẳng” đồ thị: phần nhô lên lấp vào chỗ trũng, như san một đống cát. Diện tích không đổi.',
      [S.set(t, { v: 1 }, { dur: 2.5 })]);
    S.step('Ta được một hình chữ nhật đáy $4$, chiều cao $h$ với cùng diện tích: $4h = \\dfrac{28}{3}$.',
      [S.create(hl), S.fadeIn(hlab), S.write(e2, { delay: 0.4 })]);
    S.step('Vậy $h = \\dfrac{7}{3}$. Chiều cao đó gọi là <b>giá trị trung bình</b> của $f$ trên $[0; 4]$.',
      [S.write(e3), S.indicate(hl, { delay: 0.8 })]);
    S.step('Trả đồ thị về như cũ: đường ngang $y = h$ cắt đồ thị tại $c_1, c_2$, nơi $f(c) = f_{tb}$ đúng bằng giá trị trung bình.',
      [S.set(t, { v: 0 }, { dur: 1.5 }), S.create([c1, c2], { delay: 1.4 })]);
    S.step('<b>Tổng quát:</b> $f_{tb} = \\dfrac{1}{b - a}\\int_a^b f(x)\\,dx$: diện tích chia cho độ dài đáy.',
      [S.write(e4), S.indicate(e4, { delay: 1.3, dur: 1.2 })], { wait: 1.5 });
  }
});
