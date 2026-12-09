/* Hoạt hình ch06 bài 5: phóng to quanh điểm, đường cong gần như trùng tiếp tuyến */
GeoAnim.register('ch06_tuyen_tinh_hoa', {
  bbox: [-5.5, 3.4, 5.5, -2.8],
  build: function (S, K) {
    var a = 4, fa = 2, d = 0.25, x1 = 4.1;
    var f = Math.sqrt;
    var z = S.value(3);
    var curve = S.path(function () {
      var zz = z.s.v, u0 = Math.max(-5, -(a - 0.001) / zz), p = [];
      for (var i = 0; i <= 120; i++) { var u = u0 + (5 - u0) * i / 120; p.push([u, (f(a + zz * u) - fa) / zz]); }
      return p;
    }, { color: K.blue, width: 3 });
    var tan = S.line([0, 0], [1, d], { color: K.yellow, width: 2.5 });
    var A = S.point([0, 0], { color: K.white, r: 6, label: "A(4;\\,2)", labelDir: [0.5, -0.5] });
    var uu = function () { return (x1 - a) / z.s.v; };
    var P1 = S.point(function () { return [uu(), (f(x1) - fa) / z.s.v]; }, { color: K.orange, r: 5 });
    var P2 = S.point(function () { return [uu(), d * uu()]; }, { color: K.green, r: 5 });
    var gap = S.segment(P1, P2, { color: K.red, width: 3 });
    var fn = S.tex([-5.2, 2.7], "f(x) = \\sqrt{x}", { color: K.blue, size: 0.95, anchor: "left" });
    var zl = S.tex([-5.2, -2.2], function () { return "\\text{cửa sổ: } x \\in [" + S.fmt(a - 5 * z.s.v, 2) + ";\\," + S.fmt(a + 5 * z.s.v, 2) + "]"; }, { color: K.muted, size: 0.8, anchor: "left" });
    var el = S.tex([-5.2, 1.7], "f'(x) = \\dfrac{1}{2\\sqrt{x}} \\Rightarrow f'(4) = \\dfrac{1}{4}", { color: K.yellow, size: 0.85, anchor: "left" });
    var Lx = S.tex([-5.2, 0.8], "L(x) = 2 + \\dfrac{1}{4}(x - 4)", { color: K.yellow, size: 0.95, anchor: "left" });
    var est = S.tex([1.3, -1.5], "\\sqrt{4{,}1} \\approx L(4{,}1) = " + S.fmt(2 + d * 0.1, 3), { color: K.green, size: 0.9 });
    var tru = S.tex([1.3, -2.2], "\\text{thật: } \\sqrt{4{,}1} = " + S.fmt(f(4.1), 5), { color: K.orange, size: 0.8 });

    S.step("Xét $f(x) = \\sqrt{x}$ quanh điểm $A(4;\\,2)$. Ta nhìn đồ thị qua một “kính lúp” đặt tại $A$; hiện cửa sổ rất rộng nên đường cong còn cong rõ.",
      [S.create(curve, { dur: 1.5 }), S.create(A, { delay: 1 }), S.write(fn, { delay: 0.5 }), S.fadeIn(zl, { delay: 1.2 })]);
    S.step("Đạo hàm $f'(4) = \\dfrac{1}{4}$ cho tiếp tuyến tại $A$: $y = 2 + \\dfrac{1}{4}(x - 4)$. Đặt $L(x)$ là hàm bậc nhất này.",
      [S.write(el), S.create(tan, { delay: 0.8 }), S.write(Lx, { delay: 1.6 })]);
    S.step("Phóng to dần quanh $A$ (thu nhỏ cửa sổ). Đường cong càng lúc càng “thẳng” và áp sát tiếp tuyến.",
      [S.set(z, { v: 0.6, dur: 4, ease: 'inOut' })]);
    S.step("Phóng to nữa: khoảng cách giữa đường cong và tiếp tuyến (đoạn đỏ giữa hai điểm tại $x = 4{,}1$) co lại rất nhanh.",
      [S.fadeIn([P1, P2, gap]), S.set(z, { v: 0.1, dur: 4, delay: 0.5, ease: 'inOut' })]);
    S.step("Vì vậy, gần $a$ ta dùng đường thẳng thay cho đường cong: $f(x) \\approx L(x)$. Đây là <b>xấp xỉ tuyến tính</b>.",
      [S.indicate([tan, curve], { dur: 1.2 })]);
    S.step("Ví dụ: $\\sqrt{4{,}1} \\approx L(4{,}1) = 2 + \\dfrac{1}{4}\\cdot 0{,}1$. Giá trị thật chỉ lệch khoảng $0{,}00015$.",
      [S.write(est), S.write(tru, { delay: 0.8 })]);
    S.step("<b>Ghi nhớ:</b> $f(x) \\approx f(a) + f'(a)(x - a)$ khi $x$ gần $a$; $x$ càng gần $a$ thì sai số càng nhỏ.",
      [S.indicate(Lx, { dur: 1.2 })], { wait: 1.5 });
  }
});
