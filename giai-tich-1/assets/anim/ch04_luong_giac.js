/* Hoạt hình ch04 bài 6: (tan x)' = 1/cos²x từ quy tắc thương; độ dốc của tan luôn ≥ 1 */
GeoAnim.register('ch04_luong_giac', {
  bbox: [-8, 5.8, 10.4, -5.8], axes: 'numbers',
  build: function (S, K) {
    var PI = Math.PI, T = Math.tan, sec2 = function (x) { return 1 / (Math.cos(x) * Math.cos(x)); };
    var gt = [-1, 0, 1].map(function (k) { return S.graph(T, k * PI - 1.3, k * PI + 1.3, { color: K.blue, width: 3 }); });
    var gd = S.graph(sec2, -1.1, 1.1, { color: K.green, width: 3 });
    var t = S.value(-1.1);
    var P = S.point(function () { return [t.s.v, T(t.s.v)]; }, { color: K.blue, r: 6 });
    var tan = S.segment(function () { return [t.s.v - 0.35, T(t.s.v) - 0.35 * sec2(t.s.v)]; }, function () { return [t.s.v + 0.35, T(t.s.v) + 0.35 * sec2(t.s.v)]; }, { color: K.orange, width: 3 });
    var D = S.point(function () { return [t.s.v, sec2(t.s.v)]; }, { color: K.green, r: 6 });
    var lt = S.tex([-7.7, 5.0], '\\tan x = \\dfrac{\\sin x}{\\cos x}', { color: K.blue, size: 1, anchor: 'left' });
    var q1 = S.tex([-7.7, 4.1], "(\\tan x)' = \\dfrac{\\cos x\\cos x - \\sin x(-\\sin x)}{\\cos^2 x}", { color: K.text, size: 0.62, anchor: 'left' });
    var q2 = S.tex([-7.7, 2.6], "= \\dfrac{\\cos^2 x + \\sin^2 x}{\\cos^2 x} = \\dfrac{1}{\\cos^2 x}", { color: K.green, size: 0.9, anchor: 'left' });
    var q3 = S.tex([-7.7, 1.4], '= 1 + \\tan^2 x', { color: K.green, size: 0.9, anchor: 'left' });
    var info = S.tex([5.2, 5.0], function () { return 'x = ' + S.fmt(t.s.v, 2); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var info2 = S.tex([5.2, 4.2], function () { return "\\tan' x = " + S.fmt(sec2(t.s.v), 2); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var c1 = S.tex([5.2, 3.0], "(\\cot x)' = -\\dfrac{1}{\\sin^2 x}", { color: K.purple, size: 0.8, anchor: 'left' });
    var c2 = S.tex([5.2, 1.8], "(\\sec x)' = \\sec x\\tan x", { color: K.orange, size: 0.8, anchor: 'left' });
    var c3 = S.tex([5.2, 0.6], "(\\csc x)' = -\\csc x\\cot x", { color: K.teal, size: 0.8, anchor: 'left' });

    S.step('Nhớ $\\tan x = \\dfrac{\\sin x}{\\cos x}$. Đồ thị tan có các tiệm cận đứng tại $x = \\dfrac{\\pi}{2} + k\\pi$.', [S.create(gt, { dur: 1.6 }), S.write(lt, { delay: 1 })]);
    S.step('Dùng quy tắc thương với $u = \\sin x$, $v = \\cos x$: tử là $\\cos x \\cdot \\cos x - \\sin x \\cdot (-\\sin x)$.', [S.write(q1)]);
    S.step('Vì $\\cos^2 x + \\sin^2 x = 1$ nên $(\\tan x)\' = \\dfrac{1}{\\cos^2 x} = 1 + \\tan^2 x$.', [S.write(q2), S.write(q3, { delay: 1 })]);
    S.step('Kiểm tra bằng hình: trượt tiếp tuyến dọc nhánh $\\tan x$ và vẽ độ dốc thành đường xanh lá $y = \\dfrac{1}{\\cos^2 x}$.', [S.fadeIn([P, tan, D, info, info2]), S.create(gd, { dur: 5, ease: 'linear', delay: 0.4 }), S.set(t, { v: 1.1, dur: 5, ease: 'linear', delay: 0.4 })]);
    S.step('Độ dốc luôn $\\ge 1$ (tại $x = 0$ bằng $1$): hàm tan luôn đồng biến trên mỗi khoảng xác định, không bao giờ có tiếp tuyến nằm ngang.', [S.indicate(gd, { dur: 1.2 })]);
    S.step('Cùng cách đó cho $\\cot x = \\dfrac{\\cos x}{\\sin x}$: $(\\cot x)\' = -\\dfrac{1}{\\sin^2 x}$.', [S.fadeOut([P, tan, D, info, info2], { dur: 0.5 }), S.write(c1, { delay: 0.5 })]);
    S.step('$\\sec x = \\dfrac{1}{\\cos x}$ và $\\csc x = \\dfrac{1}{\\sin x}$ cho $(\\sec x)\' = \\sec x\\tan x$ và $(\\csc x)\' = -\\csc x\\cot x$. Các hàm có tiền tố "co" đều mang dấu trừ.', [S.write(c2), S.write(c3, { delay: 1 })], { wait: 1.5 });
  }
});
