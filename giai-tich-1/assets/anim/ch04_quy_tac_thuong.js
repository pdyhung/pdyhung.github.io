/* Hoạt hình ch04 bài 5: f = 4x/(x² + 1), tiếp tuyến trượt dọc đồ thị, độ dốc tính bằng (u'v − uv')/v² */
GeoAnim.register('ch04_quy_tac_thuong', {
  bbox: [-4.5, 3.2, 4.5, -3.2], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 4 * x / (x * x + 1); };
    var u = function (x) { return 4 * x; }, v = function (x) { return x * x + 1; };
    var num = function (x) { return 4 * v(x) - u(x) * 2 * x; };       // u'v − uv'
    var df = function (x) { return num(x) / (v(x) * v(x)); };
    var t = S.value(0);
    var gf = S.graph(f, -4.4, 4.4, { color: K.blue, width: 3 });
    var P = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.blue, r: 6 });
    var tan = S.segment(function () { return [t.s.v - 0.9, f(t.s.v) - 0.9 * df(t.s.v)]; }, function () { return [t.s.v + 0.9, f(t.s.v) + 0.9 * df(t.s.v)]; }, { color: K.orange, width: 3 });
    var title = S.tex([-4.3, 2.8], 'f(x) = \\dfrac{u}{v} = \\dfrac{4x}{x^2 + 1}', { color: K.blue, size: 1, anchor: 'left' });
    var lu = S.tex([-4.3, 1.8], "u = 4x,\\ u' = 4", { color: K.green, size: 0.9, anchor: 'left' });
    var lv = S.tex([-4.3, 1.1], "v = x^2 + 1,\\ v' = 2x", { color: K.purple, size: 0.9, anchor: 'left' });
    var rule = S.tex([-4.3, 0.35], "\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}", { color: K.yellow, size: 1.05, anchor: 'left' });
    var r1 = S.tex([0.6, -1.3], function () { return 'x = ' + S.fmt(t.s.v, 2); }, { color: K.text, size: 0.9, anchor: 'left' });
    var r2 = S.tex([0.6, -1.95], function () { return "u'v - uv' = " + S.fmt(num(t.s.v), 2); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var r3 = S.tex([0.6, -2.6], function () { return "f'(x) = \\dfrac{" + S.fmt(num(t.s.v), 2) + '}{' + S.fmt(v(t.s.v) * v(t.s.v), 2) + '} = ' + S.fmt(df(t.s.v), 3); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var zero = S.tex([-4.3, -2.8], "x = 1:\\ u'v - uv' = 0", { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Cho $f(x) = \\dfrac{4x}{x^2 + 1}$, một <b>thương</b> của hai hàm $u = 4x$ và $v = x^2 + 1$.', [S.create(gf, { dur: 1.5 }), S.write(title, { delay: 1 }), S.write([lu, lv], { delay: 1.8 })]);
    S.step('Muốn biết độ dốc ở mỗi điểm, ta dùng <b>quy tắc thương</b>: $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$ (với $v \\ne 0$).', [S.write(rule)]);
    S.step('Tại $x = 0$: $u\'v - uv\' = 4 \\cdot 1 - 0 = 4$ và $v^2 = 1$, nên độ dốc là $4$. Tiếp tuyến cam rất dốc.', [S.create(P), S.create(tan, { delay: 0.4 }), S.fadeIn([r1, r2, r3], { delay: 0.6 })]);
    S.step('Trượt điểm sang phải: tử số $u\'v - uv\'$ nhỏ dần, tiếp tuyến thoải dần.', [S.set(t, { v: 1, dur: 3, ease: 'inOut' })]);
    S.step('Tại $x = 1$ tử số bằng $0$: tiếp tuyến nằm ngang, đó là đỉnh của đồ thị.', [S.indicate(P), S.write(zero, { delay: 0.5 })]);
    S.step('Qua $x = 1$ tử số âm: đồ thị đi xuống, độ dốc âm, tiệm cận dần về trục hoành.', [S.set(t, { v: 3.5, dur: 3.5, ease: 'inOut' })]);
    S.step('Ghi nhớ: <b>tử</b> là "đạo hàm tử nhân mẫu trừ tử nhân đạo hàm mẫu", <b>mẫu</b> là bình phương mẫu.', [S.indicate(rule, { dur: 1.2 })], { wait: 1.5 });
  }
});
