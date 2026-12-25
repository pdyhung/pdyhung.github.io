/* Hoạt hình ch01 bài 2: vì sao hai lực của thanh hai lực nằm trên đường nối hai khớp; hình dạng không quan trọng. */
GeoAnim.register('ch01_hai_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, q = S.value(0), c = S.value(0), fa = S.value(150), fb = S.value(-20), la = S.value(2), lb = S.value(3), h = 3.2, O = [0, 0.4];
    var A = function () { return [O[0] - h * Math.cos(q.s.v * D), O[1] - h * Math.sin(q.s.v * D)]; }, B = function () { return [O[0] + h * Math.cos(q.s.v * D), O[1] + h * Math.sin(q.s.v * D)]; };
    var dau = function (P, a, l) { return function () { var p = P(), g = (a.s.v + q.s.v) * D; return [p[0] + l.s.v * Math.cos(g), p[1] + l.s.v * Math.sin(g)]; }; };
    var ve = function (P, dx, dy) { return function () { var p = P(), g = q.s.v * D; return [p[0] + dx * Math.cos(g) - dy * Math.sin(g), p[1] + dx * Math.sin(g) + dy * Math.cos(g)]; }; };
    var th = S.path(function () { var a = A(), b = B(), n = [-Math.sin(q.s.v * D), Math.cos(q.s.v * D)], L = []; for (var i = 0; i <= 40; i++) { var t = i / 40, k = 4 * c.s.v * t * (1 - t); L.push([a[0] + (b[0] - a[0]) * t + k * n[0], a[1] + (b[1] - a[1]) * t + k * n[1]]); } return L; }, { color: K.white, width: 10 });
    var duong = S.segment(ve(A, -3.4, 0), ve(B, 3.4, 0), { color: K.muted, width: 2, dash: 8 });
    var pA = S.point(A, { color: K.yellow, r: 9 }), pB = S.point(B, { color: K.yellow, r: 9 }), nA = S.tex(ve(A, 0.1, -0.7), 'A', { color: K.white }), nB = S.tex(ve(B, -0.1, -0.7), 'B', { color: K.white });
    var FA = S.arrow(A, dau(A, fa, la), { color: K.orange, width: 7 }), FB = S.arrow(B, dau(B, fb, lb), { color: K.orange, width: 7 });
    var tip = function (P, a, l) { return function () { var p = P(), g = (a.s.v + q.s.v) * D, k = l.s.v > 0 ? l.s.v * 0.75 : l.s.v * 0.75; return [p[0] + k * Math.cos(g) - 0.85 * Math.sin(g) * (Math.cos(g) < 0 ? -1 : 1), p[1] + k * Math.sin(g) + 0.85 * Math.cos(g) * (Math.cos(g) < 0 ? -1 : 1)]; }; };
    var tA = S.tex(tip(A, fa, la), '\\vec F_A', { color: K.orange }), tB = S.tex(tip(B, fb, lb), '\\vec F_B', { color: K.orange });
    var e1 = S.tex([0, 4.2], '\\sum \\vec F = 0 \\;\\Rightarrow\\; \\vec F_B = -\\vec F_A', { color: K.green }), e2 = S.tex([0, -3.2], '\\sum M_A \\ne 0:\\ \\text{thanh bị quay!}', { color: K.red }), e3 = S.tex([0, -3.2], '\\sum M_A = 0 \\;\\Rightarrow\\; \\vec F_B \\text{ đi qua } A', { color: K.green });
    var kn = S.tex([0, -4.3], '\\text{bằng nhau} \\;\\cdot\\; \\text{ngược chiều} \\;\\cdot\\; \\text{trên đường } AB', { color: K.yellow });
    var xoay = S.path(S.circlePts([0, 0.4], 1.2, 2.6, 0.5, 30), { color: K.purple, width: 5 }), mui = S.arrow([1.03, 1.02], [1.25, 0.55], { color: K.purple, width: 5 });
    S.step('Một thanh chỉ bị giữ ở hai khớp $A$ và $B$, không có gì khác chạm vào.', [S.create(th), S.create([pA, pB], { delay: 0.8 }), S.write([nA, nB], { delay: 1 })]);
    S.step('Mỗi khớp tác dụng một lực. Thử vẽ hai lực bất kì: liệu thanh có đứng yên được không?', [S.create([FA, FB]), S.write([tA, tB], { delay: 0.8 })]);
    S.step('Tổng lực phải bằng 0. Vậy hai lực phải <b>bằng nhau</b> và <b>ngược chiều</b>.', [S.set(la, { v: 2.4 }, { dur: 1.2 }), S.set(lb, { v: 2.4 }, { dur: 1.2 }), S.set(fb, { v: -30 }, { dur: 1.2 }), S.write(e1, { delay: 1 })]);
    S.step('Như thế vẫn chưa đủ! Hai lực lệch nhau tạo thành ngẫu lực, làm thanh quay thuận kim.', [S.create(xoay), S.create(mui, { delay: 0.7 }), S.write(e2, { delay: 0.6 }), S.set(q, { v: -14 }, { dur: 1.8, delay: 0.6, ease: 'inOut' })]);
    S.step('Muốn mômen quanh $A$ bằng 0, lực ở $B$ phải có đường tác dụng đi qua $A$.', [S.fadeOut([xoay, mui, e2]), S.set(q, { v: 0 }, { dur: 1 }), S.set(fa, { v: 180 }, { dur: 1.6, delay: 0.8 }), S.set(fb, { v: 0 }, { dur: 1.6, delay: 0.8 }), S.create(duong, { delay: 1.6 }), S.write(e3, { delay: 2 })]);
    S.step('Bây giờ uốn cong thanh. Khớp vẫn ở chỗ cũ, nên lực <b>không đổi phương</b>.', [S.set(c, { v: 2.1 }, { dur: 2 }), S.set(c, { v: -2.1 }, { dur: 2.4, delay: 2.2 }), S.set(c, { v: 1.6 }, { dur: 1.6, delay: 4.8 })]);
    S.step('Xoay cả thanh, đường lực xoay theo: lúc nào cũng là đường nối $A$ với $B$.', [S.set(q, { v: 16 }, { dur: 1.6 }), S.set(q, { v: 0 }, { dur: 1.4, delay: 2 })]);
    S.step('Đó là <b>thanh hai lực</b>: biết hai khớp là biết phương lực, chỉ còn độ lớn phải tìm.', [S.write(kn), S.indicate([FA, FB], { delay: 1 })], { wait: 1.5 });
  }
});
