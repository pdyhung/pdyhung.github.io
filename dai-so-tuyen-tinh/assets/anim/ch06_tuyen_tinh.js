/* Hoạt hình ch06 bài 2: T(a+b) = T(a)+T(b), T(ca) = cT(a); phản ví dụ tịnh tiến. */
GeoAnim.register('ch06_tuyen_tinh', {
  bbox: [-6, 5, 11, -5], axes: true, grid: false,
  build: function (S, K) {
    function T(p) { return [p[0] + p[1], p[1]]; }
    var O = [0, 0], a = [1, 2], b = [2, -1], s = [3, 1], Ta = T(a), Tb = T(b), Ts = T(s);
    var va = S.arrow(O, a, { color: K.blue, width: 5 }), vb = S.arrow(a, s, { color: K.orange, width: 5 }), vs = S.arrow(O, s, { color: K.green, width: 5 });
    var la = S.tex([0.1, 1.4], '\\vec a', { color: K.blue }), lb = S.tex([2.4, 2], '\\vec b', { color: K.orange }), ls = S.tex([1.9, 0.2], '\\vec a+\\vec b', { color: K.green, size: 0.85 });
    var t = S.value(0);
    function m(p) { var q = T(p); return [p[0] + t.s.v * (q[0] - p[0]), p[1] + t.s.v * (q[1] - p[1])]; }
    var A1 = S.arrow(O, function () { return m(a); }, { color: K.blue, width: 5 });
    var B1 = S.arrow(function () { return m(a); }, function () { return m(s); }, { color: K.orange, width: 5 });
    var S1 = S.arrow(O, function () { return m(s); }, { color: K.green, width: 5 });
    var rule = S.tex([8, 3.8], 'T(x;\\ y) = (x+y;\\ y)', { color: K.white });
    var e1 = S.tex([8, 2], 'T(\\vec a) = (3;\\ 2)', { color: K.blue }), e2 = S.tex([8, 0.9], 'T(\\vec b) = (1;\\ -1)', { color: K.orange });
    var e3 = S.tex([8, -0.3], 'T(\\vec a + \\vec b) = (4;\\ 1)', { color: K.green, size: 0.95 });
    var e4 = S.tex([8, -1.8], 'T(\\vec a+\\vec b) = T(\\vec a) + T(\\vec b)', { color: K.yellow, size: 0.9 });
    var c = S.value(1);
    var ln = S.segment([-3.6, -2.4], [3.9, 2.6], { color: K.grey, width: 1.5, dash: 6 });
    var C1 = S.arrow(O, function () { return [c.s.v * Ta[0], c.s.v * Ta[1]]; }, { color: K.purple, width: 6 });
    var e5 = S.tex([8, -1.8], function () { return 'T(' + S.fmt(c.s.v, 1) + '\\,\\vec a) = ' + S.fmt(c.s.v, 1) + '\\,T(\\vec a)'; }, { color: K.purple });
    var bad = S.tex([8, 3.8], 'U(x;\\ y) = (x+2;\\ y)', { color: K.red });
    var z = S.point([2, 0], { color: K.red, r: 8, label: 'U(\\vec 0)', labelDir: [0.3, -0.6] });
    var o = S.point(O, { color: K.white, r: 6, label: '\\vec 0', labelDir: [-0.4, -0.45] });
    var mv = S.arrow(O, [2, 0], { color: K.red, width: 4 });
    var e6 = S.tex([8, 1.6], 'U(\\vec 0) = (2;\\ 0) \\neq \\vec 0', { color: K.red });
    S.step('Lấy hai vectơ $\\vec a$, $\\vec b$, nối đuôi nhau được tổng $\\vec a + \\vec b$.', [S.create(va), S.write(la), S.create(vb, { delay: 1 }), S.write(lb, { delay: 1 }), S.create(vs, { delay: 2 }), S.write(ls, { delay: 2 })]);
    S.step('Cho cả hình đi qua phép trượt $T(x;\\ y) = (x+y;\\ y)$.', [S.write(rule), S.fadeOut([la, lb, ls], { dur: 0.4 }), S.show([A1, B1, S1], { delay: 0.4 }), S.hide([va, vb, vs]), S.set(t, { v: 1 }, { delay: 0.6, dur: 2.5 })]);
    S.step('Tam giác vẫn khép kín: ảnh của tổng đúng bằng tổng của hai ảnh.', [S.write(e1), S.write(e2, { delay: 0.6 }), S.write(e3, { delay: 1.2 }), S.write(e4, { delay: 2.2 })]);
    S.step('Nhân với một số cũng vậy: kéo dài hay đảo chiều $\\vec a$ thì ảnh kéo dài, đảo chiều đúng như thế.', [S.fadeOut([A1, B1, S1, e1, e2, e3, e4], { dur: 0.5 }), S.create(ln, { delay: 0.5 }), S.create(C1, { delay: 0.7 }), S.write(e5, { delay: 0.7 }), S.set(c, { v: 1.3 }, { delay: 1.6, dur: 1 }), S.set(c, { v: -1 }, { delay: 3, dur: 2 })]);
    S.step('Phản ví dụ: tịnh tiến $U$ đẩy cả gốc tọa độ đi chỗ khác.', [S.fadeOut([ln, C1, e5, rule], { dur: 0.5 }), S.write(bad, { delay: 0.5 }), S.create(o, { delay: 0.8 }), S.create(mv, { delay: 1.3 }), S.create(z, { delay: 2 })]);
    S.step('Mà biến đổi tuyến tính bắt buộc có $T(\\vec 0) = \\vec 0$. Vậy $U$ <b>không</b> tuyến tính.', [S.write(e6), S.indicate(z, { delay: 0.8 })], { wait: 1 });
  }
});
