/* Hoạt hình ch08 bài 5: phép biến đổi dòng tác động lên hình bình hành của hai dòng. */
GeoAnim.register('ch08_truot', {
  bbox: [-8, 5, 8, -5], axes: true, grid: true,
  build: function (S, K) {
    var ux = S.value(3), uy = S.value(1), vx = S.value(1), vy = S.value(2);
    function U() { return [ux.s.v, uy.s.v]; } function V() { return [vx.s.v, vy.s.v]; }
    function det() { return ux.s.v * vy.s.v - uy.s.v * vx.s.v; }
    var O = [0, 0];
    function quad() { var u = U(), v = V(); return [O, u, [u[0] + v[0], u[1] + v[1]], v]; }
    var para = [S.polygon(quad, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 2, visible: function () { return det() >= 0; } }),
      S.polygon(quad, { color: K.red, fill: K.red, fillOpacity: 0.3, width: 2, visible: function () { return det() < 0; } })];
    var u = S.arrow(O, U, { color: K.blue, width: 5 }), v = S.arrow(O, V, { color: K.orange, width: 5 });
    var lu = S.tex(function () { var p = U(); return [p[0] + 0.55, p[1] - 0.35]; }, 'd_1', { color: K.blue });
    var lv = S.tex(function () { var p = V(); return [p[0] - 0.45, p[1] + 0.4]; }, 'd_2', { color: K.orange });
    var guide = S.line([1, 2], [4, 3], { color: K.grey, width: 2, dash: 8 });
    var d = S.tex([-5, 3.8], function () { return '\\det = ' + S.fmt(det(), 1); }, { color: K.yellow, size: 1.4 });
    var op = S.tex([-4.6, -3.6], 'd_2 \\to d_2 + k\\,d_1', { color: K.yellow, size: 1.2 });

    S.step('Hai <b>dòng</b> của ma trận, vẽ thành hai vectơ, tạo một hình bình hành. Diện tích có dấu của nó là $\\det$.', [S.create([u, v]), S.write([lu, lv], { delay: 0.5 }), S.create(para, { delay: 0.8 }), S.write(d, { delay: 1.4 })]);
    S.step('Cộng bội dòng 1 vào dòng 2: đỉnh trượt dọc đường song song với $d_1$. Đáy và chiều cao giữ nguyên.', [S.create(guide), S.write(op, { delay: 0.3 }), S.set(vx, { v: 4 }, { delay: 1, dur: 1.6 }), S.set(vy, { v: 3 }, { delay: 1, dur: 1.6 }), S.set(vx, { v: -2 }, { delay: 3, dur: 2 }), S.set(vy, { v: 1 }, { delay: 3, dur: 2 })], { wait: 0.6 });
    S.step('Trở về ban đầu. Vậy phép cộng bội dòng <b>không đổi</b> định thức.', [S.set(vx, { v: 1 }, { dur: 1.2 }), S.set(vy, { v: 2 }, { dur: 1.2 }), S.indicate(d, { delay: 1.3 })]);
    S.step('Nhân dòng 1 với $2$: một cạnh dài gấp đôi, định thức cũng gấp đôi: $5 \\to 10$.', [S.fadeOut([guide, op]), S.set(ux, { v: 6 }, { delay: 0.4, dur: 1.6 }), S.set(uy, { v: 2 }, { delay: 0.4, dur: 1.6 })], { wait: 0.6 });
    S.step('Trả dòng 1 về cũ rồi đổi chỗ hai dòng: hình bình hành vẫn thế nhưng thứ tự hai cạnh đảo lại, định thức <b>đổi dấu</b>.', [S.set(ux, { v: 3 }, { dur: 0.9 }), S.set(uy, { v: 1 }, { dur: 0.9 }), S.set(ux, { v: 1 }, { delay: 1.3, dur: 1.8 }), S.set(uy, { v: 2 }, { delay: 1.3, dur: 1.8 }), S.set(vx, { v: 3 }, { delay: 1.3, dur: 1.8 }), S.set(vy, { v: 1 }, { delay: 1.3, dur: 1.8 })], { wait: 0.8 });
    S.step('Nếu hai dòng trùng nhau, hình bình hành bẹp thành một đoạn: $\\det = 0$.', [S.set(vx, { v: 1 }, { dur: 1.8 }), S.set(vy, { v: 2 }, { dur: 1.8 }), S.indicate(d, { delay: 2 })], { wait: 1 });
  }
});
