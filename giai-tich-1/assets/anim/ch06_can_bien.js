/* Hoạt hình ch06 bài 3: chi phí cận biên là đạo hàm của chi phí */
GeoAnim.register('ch06_can_bien', {
  bbox: [-2.4, 9.8, 13.6, -1.8],
  build: function (S, K) {
    var C = function (q) { return 50 + 2 * q + 0.02 * q * q; };
    var dC = function (q) { return 2 + 0.04 * q; };
    var X = function (q) { return q / 10; }, Y = function (c) { return c / 50; };
    var q0 = 50, dq = S.value(10);
    var ax1 = S.segment([-0.3, 0], [11.3, 0], { color: K.muted, width: 1.5, show: true });
    var ax2 = S.segment([0, -0.3], [0, 9.4], { color: K.muted, width: 1.5, show: true });
    var lab = [];
    [0, 50, 100].forEach(function (q) { lab.push(S.text([X(q), -0.6], "$" + q + "$", { color: K.muted, size: 0.7, show: true })); });
    [100, 200, 300, 400].forEach(function (c) { lab.push(S.text([-0.6, Y(c)], "$" + c + "$", { color: K.muted, size: 0.7, show: true })); });
    lab.push(S.text([12, -0.6], "$q$ (sản phẩm)", { color: K.muted, size: 0.7, show: true }));
    lab.push(S.text([-2.2, 9.4], "$C$ (triệu đồng)", { color: K.muted, size: 0.7, anchor: "left", show: true }));
    var p = []; for (var i = 0; i <= 80; i++) { var q = 100 * i / 80; p.push([X(q), Y(C(q))]); }
    var curve = S.path(p, { color: K.blue, width: 3 });
    var fn = S.tex([0.3, 9.0], "C(q) = 50 + 2q + 0{,}02q^2", { color: K.blue, size: 0.8, anchor: "left" });
    var P = S.point([X(q0), Y(C(q0))], { color: K.orange, r: 6, label: "P", labelDir: [-0.5, 0.3] });
    var Qp = S.point(function () { return [X(q0 + dq.s.v), Y(C(q0 + dq.s.v))]; }, { color: K.green, r: 6 });
    var tri = S.polyline(function () { return [[X(q0), Y(C(q0))], [X(q0 + dq.s.v), Y(C(q0))], [X(q0 + dq.s.v), Y(C(q0 + dq.s.v))]]; }, { color: K.green, width: 2.5 });
    var tan = S.line(P, [X(q0 + 10), Y(C(q0) + dC(q0) * 10)], { color: K.yellow, width: 3 });
    var avg = S.tex([0.3, 8.0], function () { var d = dq.s.v; return "\\dfrac{\\Delta C}{\\Delta q} = \\dfrac{" + S.fmt(C(q0 + d) - C(q0), 2) + "}{" + S.fmt(d, 1) + "} = " + S.fmt((C(q0 + d) - C(q0)) / d, 3); }, { color: K.green, size: 0.8, anchor: "left" });
    var mc = S.tex([0.3, 6.9], "C'(50) = 2 + 0{,}04 \\cdot 50 = " + S.fmt(dC(q0), 1), { color: K.yellow, size: 0.85, anchor: "left" });
    var nx = S.tex([0.3, 5.9], "C(51) - C(50) = " + S.fmt(C(51) - C(50), 2), { color: K.green, size: 0.8, anchor: "left" });

    S.step("Một xưởng sản xuất $q$ sản phẩm thì tốn chi phí $C(q) = 50 + 2q + 0{,}02q^2$ (triệu đồng). Đồ thị chi phí cong lên vì sản xuất nhiều thì tốn thêm nhiều hơn.",
      [S.create([ax1, ax2]), S.fadeIn(lab, { delay: 0.3 }), S.create(curve, { delay: 0.3, dur: 1.5 }), S.write(fn, { delay: 1.2 })]);
    S.step("Xưởng đang làm $q = 50$ sản phẩm, chi phí $C(50) = " + S.fmt(C(50), 0) + "$ triệu. Hỏi: làm thêm <b>một</b> sản phẩm thì tốn thêm bao nhiêu?",
      [S.create(P), S.indicate(P, { delay: 0.6 })]);
    S.step("Thử làm thêm $\\Delta q = 10$ sản phẩm. Chi phí tăng $\\Delta C$; chia cho $\\Delta q$ được chi phí trung bình của mỗi sản phẩm thêm.",
      [S.create(Qp), S.create(tri, { delay: 0.4 }), S.write(avg, { delay: 1 })]);
    S.step("Giảm $\\Delta q$ xuống còn $1$: tỉ số $\\dfrac{\\Delta C}{\\Delta q}$ thay đổi và dần ổn định.",
      [S.set(dq, { v: 1, dur: 3.5, ease: 'inOut' })]);
    S.step("Giá trị ổn định đó là độ dốc tiếp tuyến tại $P$: <b>chi phí cận biên</b> $C'(50) = " + S.fmt(dC(q0), 1) + "$ triệu đồng mỗi sản phẩm.",
      [S.create(tan), S.write(mc, { delay: 0.8 })]);
    S.step("Kiểm tra: chi phí thật của sản phẩm thứ $51$ là $C(51) - C(50) = " + S.fmt(C(51) - C(50), 2) + "$, rất gần $C'(50)$.",
      [S.write(nx), S.indicate([mc, nx], { delay: 0.8 })]);
    S.step("<b>Ghi nhớ:</b> chi phí cận biên $C'(q) \\approx C(q + 1) - C(q)$. Tương tự: doanh thu cận biên $R'(q)$, mật độ khối lượng $m'(x)$, cường độ dòng điện $I = Q'(t)$.",
      [S.indicate(tan, { dur: 1.2 })], { wait: 1.5 });
  }
});
