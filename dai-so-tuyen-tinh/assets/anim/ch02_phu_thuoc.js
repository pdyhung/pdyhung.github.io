/* Hoạt hình ch02 bài 3: phụ thuộc = có vectơ thừa = đi một vòng khép kín với hệ số không đồng thời bằng 0. */
GeoAnim.register('ch02_phu_thuoc', {
  bbox: [-3, 6, 12, -3], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], u = [3, 1], v = [1, 2], s = [4, 3];
    var vu = S.arrow(O, u, { color: K.blue, width: 5 }), vv = S.arrow(O, v, { color: K.orange, width: 5 }), vw = S.arrow(O, s, { color: K.green, width: 5 });
    var lu = S.tex([2.6, 0.35], '\\vec u', { color: K.blue }), lv = S.tex([0.3, 1.7], '\\vec v', { color: K.orange }), lw = S.tex([4.4, 3.25], '\\vec w', { color: K.green });
    var v2 = S.arrow(u, s, { color: K.orange, width: 4, dash: 8 });
    var e1 = S.tex([8.8, 4.6], '\\vec w = \\vec u + \\vec v', { color: K.green, size: 1.1 });
    var back = S.arrow(s, O, { color: K.pink, width: 3 });
    var e2 = S.tex([8.8, 3], '\\vec u + \\vec v - \\vec w = \\vec 0', { color: K.pink, size: 1.1 });
    var m = S.value(0);
    var q = function () { var k = m.s.v; return [v[0] + k * (1.8 - v[0]), v[1] + k * (0.6 - v[1])]; };
    var par = S.polygon(function () { var p = q(); return [O, u, [u[0] + p[0], u[1] + p[1]], p]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 2 });
    var vm = S.arrow(O, q, { color: K.orange, width: 5 });
    var area = S.tex([8.8, 0.8], function () { var p = q(); return '\\text{diện tích} = ' + S.fmt(Math.abs(u[0] * p[1] - u[1] * p[0]), 2); }, { color: K.purple, size: 1 });
    var e3 = S.tex([8.8, -0.8], '\\vec v = \\tfrac{3}{5}\\,\\vec u', { color: K.orange, size: 1.1 });
    var fin = S.tex([7.5, -2.1], 'c_1\\vec v_1 + \\dots + c_k\\vec v_k = \\vec 0,\\ \\text{có } c_i \\neq 0', { color: K.yellow, size: 0.9 });

    S.step('Ba vectơ $\\vec u, \\vec v, \\vec w$ trong mặt phẳng. Có vectơ nào <b>thừa</b> không?', [S.create(vu), S.create(vv, { delay: 0.4 }), S.create(vw, { delay: 0.8 }), S.write([lu, lv, lw], { delay: 1.2 })]);
    S.step('Đi theo $\\vec u$ rồi $\\vec v$ là tới ngọn của $\\vec w$: $\\vec w$ không mở ra hướng nào mới.', [S.create(v2, { dur: 1.2 }), S.write(e1, { delay: 1 })]);
    S.step('Đi tiếp ngược theo $\\vec w$ thì về lại gốc. Một <b>vòng khép kín</b> với các hệ số $1, 1, -1$.', [S.create(back, { dur: 1.2 }), S.write(e2, { delay: 0.8 })]);
    S.step('Khi có vòng khép kín như thế, ta nói ba vectơ <b>phụ thuộc tuyến tính</b>.', [S.indicate(e2), S.indicate(vw, { delay: 0.8 })]);
    S.step('Còn riêng $\\vec u$ và $\\vec v$? Chúng dựng nên một hình bình hành có diện tích khác $0$: <b>độc lập</b>.', [S.fadeOut([vw, lw, v2, back, e1, e2]), S.hide(vv, { delay: 0.6 }), S.show(vm, { delay: 0.6 }), S.fadeIn(par, { delay: 0.8 }), S.write(area, { delay: 1 })]);
    S.step('Xoay và co $\\vec v$ về phương của $\\vec u$: hình bình hành <b>bẹp dần</b>.', [S.fadeOut(lv), S.set(m, { v: 1 }, { dur: 3 })]);
    S.step('Diện tích bằng $0$ đúng lúc $\\vec v$ là bội của $\\vec u$: hai vectơ trở nên phụ thuộc.', [S.write(e3), S.indicate(vm, { delay: 0.8 })]);
    S.step('Tổng quát: phụ thuộc tuyến tính khi có một tổ hợp bằng $\\vec 0$ mà <b>không phải mọi hệ số đều bằng 0</b>.', [S.write(fin), S.indicate(fin, { delay: 1.4 })], { wait: 1 });
  }
});
