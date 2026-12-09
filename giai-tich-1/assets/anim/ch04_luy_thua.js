/* Hoạt hình ch04 bài 1: độ dốc của y = x² vẽ thành y = 2x, rồi quy tắc (xⁿ)′ = n·xⁿ⁻¹ */
GeoAnim.register('ch04_luy_thua', {
  bbox: [-4.6, 5.2, 4.6, -1.4], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x; }, d = function (x) { return 2 * x; };
    var gf = S.graph(f, -2.2, 2.2, { color: K.blue, width: 3 });
    var gd = S.graph(d, -0.6, 2.4, { color: K.green, width: 3 });
    var t = S.value(1);
    var P = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.blue, r: 6 });
    var tan = S.segment(function () { return [t.s.v - 0.8, f(t.s.v) - 0.8 * d(t.s.v)]; }, function () { return [t.s.v + 0.8, f(t.s.v) + 0.8 * d(t.s.v)]; }, { color: K.orange, width: 3 });
    var D = S.point(function () { return [t.s.v, d(t.s.v)]; }, { color: K.green, r: 6 });
    var vs = S.segment(function () { return [t.s.v, f(t.s.v)]; }, function () { return [t.s.v, d(t.s.v)]; }, { color: K.green, dash: 6, width: 1.5 });
    var lf = S.tex([-4.3, 4.6], 'y = x^2', { color: K.blue, size: 1, anchor: 'left' });
    var slope = S.tex([2.25, 1.4], function () { return '\\text{độ dốc} = ' + S.fmt(d(t.s.v), 2); }, { color: K.orange, size: 0.95, anchor: 'left' });
    var l1 = S.tex([-4.3, 3.6], "(x)' = 1\\cdot x^{0}", { color: K.text, size: 0.95, anchor: 'left' });
    var l2 = S.tex([-4.3, 2.8], "(x^2)' = 2\\cdot x^{1}", { color: K.green, size: 0.95, anchor: 'left' });
    var l3 = S.tex([-4.3, 2.0], "(x^3)' = 3\\cdot x^{2}", { color: K.green, size: 0.95, anchor: 'left' });
    var l4 = S.tex([-4.3, 1.0], "(x^n)' = n\\cdot x^{n-1}", { color: K.yellow, size: 1.2, anchor: 'left' });
    var l5 = S.tex([-4.3, -0.85], "(\\sqrt{x})' = \\tfrac12 x^{-1/2}", { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Xét hàm số $y = x^2$. Ta sẽ đo <b>độ dốc</b> của đồ thị ở từng điểm.', [S.create(gf, { dur: 1.4 }), S.write(lf, { delay: 1 })]);
    S.step('Tại điểm $x = 1$ vẽ tiếp tuyến: nó dốc lên với độ dốc $2$. Độ dốc của tiếp tuyến chính là đạo hàm.', [S.create(P), S.create(tan, { delay: 0.5 }), S.fadeIn(slope, { delay: 0.8 })]);
    S.step('Trượt điểm tiếp xúc sang trái: độ dốc giảm dần, bằng $0$ tại gốc rồi âm.', [S.set(t, { v: -1.6, dur: 3, ease: 'inOut' })]);
    S.step('Đánh dấu mỗi độ dốc đo được thành một điểm xanh lá <b>cùng hoành độ</b>, rồi cho điểm chạy sang phải.', [S.fadeIn([D, vs]), S.create(gd, { dur: 4.5, ease: 'linear', delay: 0.4 }), S.set(t, { v: 2.2, dur: 4.5, ease: 'linear', delay: 0.4 })]);
    S.step('Các điểm xanh lá nằm trên đường thẳng $y = 2x$. Vậy $(x^2)\' = 2x$: <b>số mũ hạ xuống làm hệ số</b>, số mũ giảm 1.', [S.write(l2), S.indicate(gd, { delay: 0.6 })]);
    S.step('Làm tương tự với các hàm khác ta thấy cùng một quy luật: $(x)\' = 1$, $(x^3)\' = 3x^2$.', [S.write(l1), S.write(l3, { delay: 0.8 })]);
    S.step('Tổng quát: $(x^n)\' = n x^{n-1}$ (quy tắc lũy thừa).', [S.write(l4), S.indicate(l4, { delay: 1, color: K.yellow })]);
    S.step('Quy tắc đúng cả với số mũ phân số và âm, vì $\\sqrt{x} = x^{1/2}$ nên $(\\sqrt{x})\' = \\tfrac12 x^{-1/2}$.', [S.write(l5)], { wait: 1.5 });
  }
});
