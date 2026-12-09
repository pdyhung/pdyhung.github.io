/* Hoạt hình ch06 bài 6: quy tắc L'Hôpital — tỉ số hai hàm gần 0 bằng tỉ số hai độ dốc */
GeoAnim.register('ch06_lhopital', {
  bbox: [-5, 3.2, 5, -3.2],
  build: function (S, K) {
    var z = S.value(1.2), u0 = 0.8;
    var Yf = function (u) { return Math.sin(3 * z.s.v * u) / z.s.v; };
    var Yg = function (u) { return Math.sin(z.s.v * u) / z.s.v; };
    var mk = function (Y, col) { return S.path(function () { var p = []; for (var i = 0; i <= 80; i++) { var u = -1 + 2 * i / 80; p.push([u, Y(u)]); } return p; }, { color: col, width: 3 }); };
    var cf = mk(Yf, K.blue), cg = mk(Yg, K.orange);
    var ax = S.segment([-1.3, 0], [1.3, 0], { color: K.muted, width: 1.5 });
    var O = S.point([0, 0], { color: K.white, r: 5 });
    var lim = S.tex([-4.8, 2.6], "\\lim_{x \\to 0}\\dfrac{\\sin 3x}{\\sin x}", { size: 1, anchor: "left" });
    var f0 = S.tex([-4.8, 1.3], "\\dfrac{\\sin 0}{\\sin 0} = \\dfrac{0}{0}", { color: K.red, size: 0.9, anchor: "left" });
    var hf = S.segment([u0, 0], function () { return [u0, Yf(u0)]; }, { color: K.blue, width: 4 });
    var hg = S.segment([u0 + 0.12, 0], function () { return [u0 + 0.12, Yg(u0)]; }, { color: K.orange, width: 4 });
    var rat = S.tex([1.7, 1.6], function () { return "\\dfrac{f}{g} = \\dfrac{" + S.fmt(Yf(u0), 2) + "}{" + S.fmt(Yg(u0), 2) + "} = " + S.fmt(Yf(u0) / Yg(u0), 3); }, { color: K.green, size: 0.9, anchor: "left" });
    var sl = S.tex([1.7, 0.2], "f'(0) = 3,\\ g'(0) = 1", { color: K.yellow, size: 0.85, anchor: "left" });
    var lh = S.tex([1.7, -1.0], "\\lim \\dfrac{f}{g} = \\lim \\dfrac{f'}{g'}", { color: K.yellow, size: 0.85, anchor: "left" });
    var lh2 = S.tex([1.7, -2.0], "= \\dfrac{3\\cos 0}{\\cos 0} = 3", { color: K.yellow, size: 0.85, anchor: "left" });
    var cond = S.tex([1.7, -2.9], "\\text{cần: } \\tfrac{0}{0} \\text{ hoặc } \\tfrac{\\infty}{\\infty}", { color: K.muted, size: 0.8, anchor: "left" });

    S.step("Cần tính $\\lim\\limits_{x \\to 0}\\dfrac{\\sin 3x}{\\sin x}$. Thay $x = 0$ cho $\\dfrac{0}{0}$: dạng vô định, chưa kết luận được.",
      [S.write(lim), S.write(f0, { delay: 1.2 })]);
    S.step("Vẽ $f(x) = \\sin 3x$ (xanh dương) và $g(x) = \\sin x$ (cam). Cả hai đều đi qua gốc. Hình đang nhìn ở một cửa sổ khá rộng.",
      [S.create(ax), S.create([cf, cg], { delay: 0.3, dur: 1.5 }), S.create(O, { delay: 1.2 })]);
    S.step("Phóng to quanh gốc: cả hai đường cong dần thành <b>đường thẳng</b> qua gốc, có độ dốc lần lượt là $f'(0)$ và $g'(0)$.",
      [S.set(z, { v: 0.05, dur: 5, ease: 'inOut' })]);
    S.step("Với hai đường thẳng $y = f'(0)\\,u$ và $y = g'(0)\\,u$, tỉ số hai tung độ tại cùng một $u$ chính là $\\dfrac{f'(0)}{g'(0)}$.",
      [S.create([hf, hg]), S.write(sl, { delay: 0.6 })]);
    S.step("Hãy xem tỉ số hai độ cao $\\dfrac{f}{g}$ khi phóng to ngược lại rồi lại thu nhỏ: nó tiến về $3$.",
      [S.write(rat), S.set(z, { v: 1.2, dur: 2.5, delay: 0.5, ease: 'inOut' }), S.set(z, { v: 0.05, dur: 3, delay: 3.2, ease: 'inOut' })]);
    S.step("Đó là <b>quy tắc L’Hôpital</b>: nếu $\\dfrac{f}{g}$ có dạng $\\dfrac{0}{0}$ hoặc $\\dfrac{\\infty}{\\infty}$ thì $\\lim \\dfrac{f}{g} = \\lim \\dfrac{f'}{g'}$ (khi giới hạn bên phải tồn tại).",
      [S.write(lh), S.write(lh2, { delay: 1 }), S.fadeIn(cond, { delay: 1.8 })]);
    S.step("<b>Chú ý:</b> đạo hàm <i>từng hàm riêng</i> ở tử và mẫu, không dùng quy tắc thương. Chỉ áp dụng khi đúng dạng vô định.",
      [S.indicate([lh, lh2], { dur: 1.2 })], { wait: 1.5 });
  }
});
