/* Hoạt hình ch06 bài 2: vị trí, vận tốc, gia tốc của hạt chuyển động thẳng */
GeoAnim.register('ch06_chuyen_dong', {
  bbox: [-2.6, 8, 14.6, -4.6],
  build: function (S, K) {
    var kx = 2.4, ky = 0.25;
    var s = function (t) { return t * t * t - 6 * t * t + 9 * t; };
    var v = function (t) { return 3 * t * t - 12 * t + 9; };
    var a = function (t) { return 6 * t - 12; };
    var X = function (t) { return kx * t; }, Y = function (y) { return ky * y; };
    var pts = function (f) { var p = []; for (var i = 0; i <= 80; i++) { var t = 5 * i / 80; p.push([X(t), Y(f(t))]); } return p; };
    var tau = S.value(0);
    var ax1 = S.segment([-0.4, 0], [12.9, 0], { color: K.muted, width: 1.5, show: true });
    var ax2 = S.segment([0, -3.9], [0, 6.8], { color: K.muted, width: 1.5, show: true });
    var lab = [];
    for (var i = 1; i <= 5; i++) lab.push(S.text([X(i), -0.45], "$" + i + "$", { color: K.muted, size: 0.7, show: true }));
    [-10, 10, 20].forEach(function (y) { lab.push(S.text([-0.65, Y(y)], "$" + y + "$", { color: K.muted, size: 0.7, show: true })); });
    lab.push(S.text([13.3, -0.5], "$t$ (s)", { color: K.muted, size: 0.75, show: true }));
    var gs = S.path(pts(s), { color: K.blue, width: 3 });
    var gv = S.path(pts(v), { color: K.green, width: 3 });
    var ga = S.path(pts(a), { color: K.orange, width: 3 });
    var es = S.tex([0.8, 7.2], "s(t) = t^3 - 6t^2 + 9t", { color: K.blue, size: 0.8, anchor: "left" });
    var ev = S.tex([0.8, 6.4], "v(t) = s'(t) = 3t^2 - 12t + 9", { color: K.green, size: 0.8, anchor: "left" });
    var ea = S.tex([0.8, 5.6], "a(t) = v'(t) = 6t - 12", { color: K.orange, size: 0.8, anchor: "left" });
    var part = S.point(function () { return [0, Y(s(tau.s.v))]; }, { color: K.yellow, r: 8 });
    var plab = S.text([-2.4, 7.6], "hạt trên trục $s$", { color: K.yellow, size: 0.7, anchor: "left" });
    var vline = S.segment(function () { return [X(tau.s.v), -3.9]; }, function () { return [X(tau.s.v), 6.8]; }, { color: K.muted, width: 1.5, dash: 6 });
    var ps = S.point(function () { return [X(tau.s.v), Y(s(tau.s.v))]; }, { color: K.blue, r: 5 });
    var pv = S.point(function () { return [X(tau.s.v), Y(v(tau.s.v))]; }, { color: K.green, r: 5 });
    var pa = S.point(function () { return [X(tau.s.v), Y(a(tau.s.v))]; }, { color: K.orange, r: 5 });
    var z1 = S.polyline([[X(1), 0], [X(1), Y(4)]], { color: K.yellow, width: 2, dash: 6 });
    var z3 = S.polyline([[X(3), Y(v(3))], [X(3), 0]], { color: K.yellow, width: 2, dash: 6 });
    var z2 = S.polyline([[X(2), Y(a(2))], [X(2), Y(v(2))]], { color: K.yellow, width: 2, dash: 6 });
    var live = S.tex([8.6, -3.2], function () { var t = tau.s.v; return "t = " + S.fmt(t, 1) + ":\\ s = " + S.fmt(s(t), 1) + ",\\ v = " + S.fmt(v(t), 1) + ",\\ a = " + S.fmt(a(t), 1); }, { size: 0.75 });
    var kq = S.tex([8.6, -4.1], "v \\cdot a > 0: \\text{nhanh dần};\\ v \\cdot a < 0: \\text{chậm dần}", { color: K.yellow, size: 0.65 });

    S.step("Một hạt chuyển động trên một trục. Vị trí của nó theo thời gian là $s(t) = t^3 - 6t^2 + 9t$. Đồ thị xanh dương cho biết hạt ở đâu tại mỗi thời điểm.",
      [S.create([ax1, ax2]), S.fadeIn(lab, { delay: 0.3 }), S.create(gs, { delay: 0.3, dur: 1.5 }), S.write(es, { delay: 1 })]);
    S.step("Đặt hạt lên trục tung: nó trượt lên xuống theo giá trị $s(t)$. Cho $t$ chạy từ $0$ đến $5$ và quan sát hạt.",
      [S.create(part), S.fadeIn(plab, { delay: 0.3 }), S.fadeIn([vline, ps], { delay: 0.3 }), S.set(tau, { v: 5, dur: 4.5, delay: 0.8, ease: 'linear' })]);
    S.step("<b>Vận tốc</b> là đạo hàm của vị trí: $v = s'$. Đồ thị xanh lá là độ dốc của đường xanh dương tại từng thời điểm.",
      [S.set(tau, { v: 0, dur: 0.6 }), S.write(ev, { delay: 0.6 }), S.create(gv, { delay: 0.6, dur: 1.5 }), S.fadeIn(pv, { delay: 1 })]);
    S.step("Hạt đổi chiều khi $v = 0$: tại $t = 1$ ($s = 4$, điểm cao nhất) và $t = 3$ ($s = 0$). Ở đó tiếp tuyến của $s$ nằm ngang.",
      [S.create(z1), S.create(z3, { delay: 0.6 }), S.indicate([z1, z3], { delay: 1.2 })]);
    S.step("<b>Gia tốc</b> là đạo hàm của vận tốc: $a = v' = s''$. Đồ thị cam là độ dốc của đường xanh lá.",
      [S.write(ea), S.create(ga, { delay: 0.3, dur: 1.5 }), S.fadeIn(pa, { delay: 1 })]);
    S.step("Tại $t = 2$ gia tốc bằng $0$, và vận tốc đạt giá trị nhỏ nhất $v = -3$ (tiếp tuyến của $v$ nằm ngang).",
      [S.create(z2), S.indicate(z2, { delay: 0.5 })]);
    S.step("Cho $t$ chạy lại và theo dõi ba số $s, v, a$. Chú ý dấu của $v$ (chiều đi) và tích $v \\cdot a$ (nhanh hay chậm dần).",
      [S.fadeIn(live), S.fadeIn(kq, { delay: 0.5 }), S.set(tau, { v: 5, dur: 7, delay: 0.5, ease: 'linear' })]);
    S.step("<b>Ghi nhớ:</b> $v = s'$, $a = v' = s''$. $v > 0$: đi theo chiều dương; $v < 0$: đi ngược lại; tốc độ là $|v|$.",
      [S.indicate([ev, ea], { dur: 1.2 })], { wait: 1.5 });
  }
});
