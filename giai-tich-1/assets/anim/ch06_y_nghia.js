/* Hoạt hình ch06 bài 1: tốc độ trung bình → tốc độ tức thời (nước chảy vào bể) */
GeoAnim.register('ch06_y_nghia', {
  bbox: [-1.3, 13.5, 11.5, -2.2], axes: 'numbers',
  build: function (S, K) {
    var V = function (t) { return 3 * t - 0.2 * t * t; };
    var dV = function (t) { return 3 - 0.4 * t; };
    var t0 = 2, h = S.value(3);
    var curve = S.graph(V, 0, 7.5, { color: K.blue, width: 3 });
    var lt = S.text([10.4, -1.2], "$t$ (phút)", { color: K.muted, size: 0.8 });
    var lv = S.text([-0.2, 12.9], "$V$ (m³)", { color: K.muted, size: 0.8, anchor: "left" });
    var fn = S.tex([8.6, 12], "V(t) = 3t - 0{,}2t^2", { color: K.blue, size: 0.9 });
    var A = S.point([t0, V(t0)], { color: K.orange, r: 6, label: "A", labelDir: [-0.45, 0.4] });
    var B = S.point(function () { return [t0 + h.s.v, V(t0 + h.s.v)]; }, { color: K.green, r: 6, label: "B", labelDir: [0.1, -0.7] });
    var sec = S.line(A, B, { color: K.green, width: 2.5 });
    var tan = S.line(A, [t0 + 1, V(t0) + dV(t0)], { color: K.yellow, width: 3 });
    var avg = S.tex([8.2, 9.6], function () { var hh = h.s.v; return "\\dfrac{\\Delta V}{\\Delta t} = \\dfrac{" + S.fmt(V(t0 + hh) - V(t0), 3) + "}{" + S.fmt(hh, 2) + "} = " + S.fmt((V(t0 + hh) - V(t0)) / hh, 3); }, { color: K.green, size: 0.85 });
    var ins = S.tex([8.2, 7.6], "V'(2) = 3 - 0{,}4 \\cdot 2 = " + S.fmt(dV(t0), 1), { color: K.yellow, size: 0.95 });
    var unit = S.tex([8.2, 6.2], "\\text{đơn vị: m}^3/\\text{phút}", { color: K.yellow, size: 0.8 });

    S.step("Nước chảy vào một bể. Thể tích nước theo thời gian là $V(t) = 3t - 0{,}2t^2$ (m³, $t$ tính bằng phút). Đồ thị cho thấy nước tăng nhưng càng lúc càng chậm.",
      [S.create(curve, { dur: 1.5 }), S.fadeIn([lt, lv], { delay: 1 }), S.write(fn, { delay: 1.2 })]);
    S.step("Ta muốn biết: <b>đúng lúc $t = 2$</b> nước đang chảy vào nhanh cỡ nào? Đánh dấu điểm $A$ trên đồ thị.",
      [S.create(A), S.indicate(A, { delay: 0.6 })]);
    S.step("Bước đầu, lấy điểm $B$ ứng với $t = 5$ và nối $AB$: đó là <b>cát tuyến</b>. Độ dốc của nó là tốc độ trung bình trên $[2;\\,5]$.",
      [S.create(B), S.create(sec, { delay: 0.5 }), S.write(avg, { delay: 1 })]);
    S.step("Cho $B$ tiến lại gần $A$ (bước $h$ nhỏ dần): cát tuyến quay, tốc độ trung bình thay đổi.",
      [S.set(h, { v: 0.8, dur: 3, ease: 'inOut' })]);
    S.step("Tiếp tục thu nhỏ $h$ tới sát $0$: cát tuyến gần như trùng một đường thẳng cố định.",
      [S.set(h, { v: 0.05, dur: 2.5, ease: 'inOut' })]);
    S.step("Đường thẳng đó là <b>tiếp tuyến</b> tại $A$. Độ dốc của nó chính là <b>tốc độ tức thời</b>, tức đạo hàm.",
      [S.create(tan, { dur: 1 }), S.write(ins, { delay: 0.8 }), S.fadeIn(unit, { delay: 1.2 })]);
    S.step("Ý nghĩa: tại thời điểm $t = 2$ nước đang chảy vào với tốc độ khoảng $" + S.fmt(dV(t0), 1) + "$ m³ mỗi phút. Đơn vị của $V'$ là (đơn vị của $V$) / (đơn vị của $t$).",
      [S.indicate([ins, unit], { dur: 1.2 })]);
    S.step("<b>Ghi nhớ:</b> tốc độ trung bình là độ dốc cát tuyến; tốc độ tức thời $= f'(a) = \\lim_{h \\to 0}\\dfrac{f(a + h) - f(a)}{h}$ là độ dốc tiếp tuyến.",
      [S.indicate(tan, { dur: 1.2 })], { wait: 1.5 });
  }
});
