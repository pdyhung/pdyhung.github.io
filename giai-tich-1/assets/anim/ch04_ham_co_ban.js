/* Hoạt hình ch04 bài 3: độ dốc của sin x vẽ thành cos x; độ dốc của cos x vẽ thành −sin x */
GeoAnim.register('ch04_ham_co_ban', {
  bbox: [-1, 3.4, 7.6, -3.4], axes: 'numbers',
  build: function (S, K) {
    var PI = Math.PI;
    var t = S.value(0), u = S.value(0);
    var gs = S.graph(Math.sin, 0, 2 * PI, { color: K.blue, width: 3 });
    var gc = S.graph(Math.cos, 0, 2 * PI, { color: K.green, width: 3 });
    var gm = S.graph(function (x) { return -Math.sin(x); }, 0, 2 * PI, { color: K.purple, width: 3 });
    var P = S.point(function () { return [t.s.v, Math.sin(t.s.v)]; }, { color: K.blue, r: 6 });
    var tan = S.segment(function () { return [t.s.v - 0.8, Math.sin(t.s.v) - 0.8 * Math.cos(t.s.v)]; }, function () { return [t.s.v + 0.8, Math.sin(t.s.v) + 0.8 * Math.cos(t.s.v)]; }, { color: K.orange, width: 3 });
    var D = S.point(function () { return [t.s.v, Math.cos(t.s.v)]; }, { color: K.green, r: 6 });
    var vs = S.segment(function () { return [t.s.v, Math.sin(t.s.v)]; }, function () { return [t.s.v, Math.cos(t.s.v)]; }, { color: K.green, dash: 6, width: 1.5 });
    var Pc = S.point(function () { return [u.s.v, Math.cos(u.s.v)]; }, { color: K.green, r: 6 });
    var tanc = S.segment(function () { return [u.s.v - 0.8, Math.cos(u.s.v) + 0.8 * Math.sin(u.s.v)]; }, function () { return [u.s.v + 0.8, Math.cos(u.s.v) - 0.8 * Math.sin(u.s.v)]; }, { color: K.orange, width: 3 });
    var Dc = S.point(function () { return [u.s.v, -Math.sin(u.s.v)]; }, { color: K.purple, r: 6 });
    var ls = S.tex([5.3, 1.35], '\\sin x', { color: K.blue, size: 1, anchor: 'left' });
    var info = S.tex([3.2, 3.0], function () { return 'x = ' + S.fmt(t.s.v, 2) + ',\\ \\text{độ dốc} = ' + S.fmt(Math.cos(t.s.v), 2); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var infc = S.tex([3.2, 3.0], function () { return 'x = ' + S.fmt(u.s.v, 2) + ',\\ \\text{độ dốc} = ' + S.fmt(-Math.sin(u.s.v), 2); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var r1 = S.tex([0.2, -2.1], "(\\sin x)' = \\cos x", { color: K.green, size: 1.15, anchor: 'left' });
    var r2 = S.tex([0.2, -2.9], "(\\cos x)' = -\\sin x", { color: K.purple, size: 1.15, anchor: 'left' });
    var r3 = S.tex([4.4, -2.1], "(e^x)' = e^x", { color: K.yellow, size: 1.05, anchor: 'left' });
    var r4 = S.tex([4.4, -2.9], "(\\ln x)' = \\dfrac1x", { color: K.yellow, size: 1.05, anchor: 'left' });

    S.step('Vẽ đồ thị $y = \\sin x$ trên một chu kì (đơn vị <b>radian</b>).', [S.create(gs, { dur: 2 }), S.write(ls, { delay: 1.5 })]);
    S.step('Tại $x = 0$ tiếp tuyến dốc lên với độ dốc $1$. Ta sẽ ghi lại độ dốc này ở từng điểm.', [S.create(P), S.create(tan, { delay: 0.4 }), S.fadeIn(info, { delay: 0.6 })]);
    S.step('Đẩy điểm tiếp xúc tới đỉnh $x = \\dfrac{\\pi}{2}$: tiếp tuyến nằm ngang, độ dốc bằng $0$.', [S.set(t, { v: PI / 2, dur: 2.5, ease: 'inOut' })]);
    S.step('Cho điểm chạy hết một chu kì. Mỗi độ dốc đo được thành một điểm xanh lá <b>cùng hoành độ</b>, và nối lại thành một đường cong mới.', [S.fadeIn([D, vs]), S.create(gc, { dur: 6, ease: 'linear', delay: 0.4 }), S.set(t, { v: 2 * PI, dur: 6, ease: 'linear', delay: 0.4 })]);
    S.step('Đường xanh lá chính là đồ thị $y = \\cos x$. Vậy $(\\sin x)\' = \\cos x$.', [S.fadeOut([tan, D, vs, P, info], { dur: 0.6 }), S.write(r1, { delay: 0.6 }), S.indicate(gc, { delay: 1.2 })]);
    S.step('Làm tương tự với $y = \\cos x$: tại $x = 0$ tiếp tuyến nằm ngang; sau đó dốc xuống, độ dốc là $-\\sin x$.', [S.fadeIn([Pc, tanc, infc]), S.create(gm, { dur: 6, ease: 'linear', delay: 0.4 }), S.fadeIn(Dc), S.set(u, { v: 2 * PI, dur: 6, ease: 'linear', delay: 0.4 })]);
    S.step('Đường tím là $y = -\\sin x$, nên $(\\cos x)\' = -\\sin x$. Dấu trừ rất dễ quên!', [S.fadeOut([tanc, Pc, Dc, infc], { dur: 0.6 }), S.write(r2, { delay: 0.6 })]);
    S.step('Còn hai hàm nữa: $(e^x)\' = e^x$ (đạo hàm bằng chính nó) và $(\\ln x)\' = \\dfrac{1}{x}$ với $x > 0$.', [S.write(r3), S.write(r4, { delay: 0.8 })], { wait: 1.5 });
  }
});
