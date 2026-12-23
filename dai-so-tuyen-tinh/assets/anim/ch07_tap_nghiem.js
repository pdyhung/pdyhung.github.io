/* Hoạt hình ch07 bài 6: tập nghiệm của Ax = b là N(A) tịnh tiến. */
GeoAnim.register('ch07_tap_nghiem', {
  bbox: [-6, 5, 13, -5], axes: true, grid: true,
  build: function (S, K) {
    var n = [-2, 1], t = S.value(0), c = S.value(0), s = S.value(0);
    var tA = S.tex([9.6, 4], 'A=' + LA.texM([[1, 2], [2, 4]]) + ',\\;\\vec b=' + LA.texV([4, 8]), { size: 0.9 });
    var nl = S.segment([-6, 3], [6, -3], { color: K.blue, width: 4 }), ln = S.tex([-4.6, 1.4], 'N(A)', { color: K.blue });
    var z = S.point(function () { return [t.s.v * n[0], t.s.v * n[1]]; }, { color: K.blue, r: 8 });
    var tz = S.tex([9.6, 2.2], function () { return '\\vec x_h=' + LA.texV([t.s.v * n[0], t.s.v * n[1]], 1) + ',\\;A\\vec x_h=\\vec 0'; }, { color: K.blue, size: 0.9 });
    var xp = S.arrow([0, 0], [4, 0], { color: K.purple, width: 5 }), lx = S.tex([4.2, 0.55], '\\vec x_p', { color: K.purple });
    var sl = S.segment(function () { return [-6, 3 + 2 * s.s.v]; }, function () { return [6, -3 + 2 * s.s.v]; }, { color: K.green, width: 4 });
    var moving = S.point(function () { return [4 * s.s.v + t.s.v * n[0], t.s.v * n[1]]; }, { color: K.orange, r: 9 });
    var vm = S.arrow([0, 0], function () { return [4 + t.s.v * n[0], t.s.v * n[1]]; }, { color: K.orange, width: 4 });
    var tm = S.tex([9.6, 0.4], function () { var x = [4 + t.s.v * n[0], t.s.v * n[1]]; return '\\vec x=' + LA.texV(x, 1) + ',\\;A\\vec x=' + LA.texV([x[0] + 2 * x[1], 2 * x[0] + 4 * x[1]], 1); }, { color: K.orange, size: 0.9 });
    var f = S.tex([9.6, -1.8], '\\{\\vec x: A\\vec x=\\vec b\\}=\\vec x_p+N(A)', { color: K.yellow, size: 0.95 });
    var no = S.tex([9.6, -3.4], '\\vec b=' + LA.texV([4, 2]) + '\\notin C(A):\\;\\varnothing', { color: K.red, size: 0.9 });

    S.step('Ma trận này ép mặt phẳng: hai cột cùng phương. Trước hết xét phương trình thuần nhất $A\\vec x=\\vec 0$.', [S.write(tA)]);
    S.step('Nghiệm của nó là cả đường thẳng $N(A)$ đi qua gốc: $x_1+2x_2=0$.', [S.create(nl), S.write(ln, { delay: 0.8 }), S.fadeIn(z, { delay: 1.2 }), S.write(tz, { delay: 1.2 }), S.set(t, { v: 1.5 }, { delay: 2, dur: 1.2 }), S.set(t, { v: -1 }, { delay: 3.4, dur: 1.4 })], { wait: 0.6 });
    S.step('Với $\\vec b=(4;8)$, tìm <b>một</b> nghiệm riêng, ví dụ $\\vec x_p=(4;0)$.', [S.set(t, { v: 0 }, { dur: 0.8 }), S.create(xp, { delay: 0.8 }), S.write(lx, { delay: 1.4 })]);
    S.step('Đẩy cả đường $N(A)$ đi theo $\\vec x_p$: ta được tập nghiệm của $A\\vec x=\\vec b$.', [S.show(sl), S.set(s, { v: 1 }, { dur: 2.2 }), S.fadeOut([z, tz])], { wait: 0.6 });
    S.step('Điểm chạy trên đường xanh lá luôn là nghiệm: đầu ra $A\\vec x$ không hề đổi.', [S.fadeIn(vm), S.fadeIn(moving), S.write(tm), S.set(t, { v: 2 }, { delay: 1, dur: 1.6 }), S.set(t, { v: -1 }, { delay: 3, dur: 2.2 })], { wait: 0.6 });
    S.step('Đó là cấu trúc chung: <b>nghiệm riêng cộng không gian nghiệm</b>.', [S.write(f), S.indicate(f, { delay: 1 })]);
    S.step('Còn nếu $\\vec b$ nằm ngoài không gian cột thì không có đường nào cả: hệ vô nghiệm.', [S.write(no), S.indicate(no, { delay: 1 })], { wait: 1 });
  }
});
