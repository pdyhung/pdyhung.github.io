/* Hoạt hình ch04 bài 4: hình chữ nhật u·v, x tăng h → diện tích tăng Δu·v + u·Δv + Δu·Δv; h → 0 cho (uv)' = u'v + uv' */
GeoAnim.register('ch04_quy_tac_tich', {
  bbox: [-1.2, 7.5, 12.5, -1.2],
  build: function (S, K) {
    var u = 3, v = 2.5, du = 0.8, dv = 1.0;      // u, v và u', v' tại điểm đang xét
    var h = S.value(1.2);
    var Du = function () { return du * h.s.v; }, Dv = function () { return dv * h.s.v; };
    var base = S.polygon([[0, 0], [u, 0], [u, v], [0, v]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 });
    var sr = S.polygon(function () { return [[u, 0], [u + Du(), 0], [u + Du(), v], [u, v]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var st = S.polygon(function () { return [[0, v], [u, v], [u, v + Dv()], [0, v + Dv()]]; }, { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var sc = S.polygon(function () { return [[u, v], [u + Du(), v], [u + Du(), v + Dv()], [u, v + Dv()]]; }, { color: K.red, fill: K.red, fillOpacity: 0.6, width: 2 });
    var lu = S.tex([u / 2, -0.55], 'u', { color: K.blue, size: 1.1 });
    var lv = S.tex([-0.55, v / 2], 'v', { color: K.blue, size: 1.1 });
    var luv = S.tex([u / 2, v / 2], 'u\\cdot v', { color: K.blue, size: 1.1 });
    var ldu = S.tex(function () { return [u + Du() + 0.15, v / 2]; }, '\\Delta u\\cdot v', { color: K.orange, size: 0.85, anchor: 'left' });
    var ldv = S.tex(function () { return [u / 2, v + Dv() + 0.45]; }, 'u\\cdot\\Delta v', { color: K.green, size: 0.85 });
    var lc = S.tex(function () { return [u + Du() / 2 + 0.55, v + Dv() + 0.45]; }, '\\Delta u\\Delta v', { color: K.red, size: 0.85 });
    var e1 = S.tex([5.0, 6.0], '\\Delta(uv) =', { color: K.text, size: 0.95, anchor: 'left' });
    var e2 = S.tex([5.0, 5.3], '\\Delta u\\cdot v', { color: K.orange, size: 0.95, anchor: 'left' });
    var e3 = S.tex([5.0, 4.6], '+\\ u\\cdot \\Delta v', { color: K.green, size: 0.95, anchor: 'left' });
    var e4 = S.tex([5.0, 3.9], '+\\ \\Delta u\\cdot\\Delta v', { color: K.red, size: 0.95, anchor: 'left' });
    var d1 = S.tex([5.0, 2.8], '\\dfrac{\\Delta(uv)}{h} = \\dfrac{\\Delta u}{h}\\,v + u\\,\\dfrac{\\Delta v}{h} + \\Delta u\\cdot\\dfrac{\\Delta v}{h}', { color: K.text, size: 0.8, anchor: 'left' });
    var d2 = S.tex([5.0, 1.6], function () { var q = ((u + Du()) * (v + Dv()) - u * v) / h.s.v; return 'h = ' + S.fmt(h.s.v, 2) + ':\\quad \\dfrac{\\Delta(uv)}{h} = ' + S.fmt(q, 3); }, { color: K.orange, size: 0.95, anchor: 'left' });
    var fin = S.tex([5.0, 0.4], "(uv)' = u'v + uv'", { color: K.yellow, size: 1.35, anchor: 'left' });
    var num = S.tex([5.0, -0.5], function () { return "u' = " + S.fmt(du, 1) + ",\\ v' = " + S.fmt(dv, 1) + ":\\ u'v + uv' = " + S.fmt(du * v + u * dv, 2); }, { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Một hình chữ nhật có hai cạnh $u$ và $v$; diện tích là $u \\cdot v$. Cả hai cạnh đều thay đổi theo $x$.', [S.create(base, { dur: 1.2 }), S.write([lu, lv], { delay: 0.8 }), S.write(luv, { delay: 1.2 })]);
    S.step('Cho $x$ tăng thêm $h$: cạnh $u$ dài thêm $\\Delta u$, cạnh $v$ dài thêm $\\Delta v$. Phần diện tích tăng thêm gồm <b>ba mảnh</b>.', [S.fadeIn(sr, { shift: [-0.3, 0] }), S.fadeIn(st, { shift: [0, -0.3], delay: 0.4 }), S.fadeIn(sc, { delay: 0.8 }), S.write([ldu, ldv, lc], { delay: 1.1 })]);
    S.step('Cộng ba mảnh: $\\Delta(uv) = \\Delta u \\cdot v + u \\cdot \\Delta v + \\Delta u \\cdot \\Delta v$.', [S.write(e1), S.write(e2, { delay: 0.6 }), S.write(e3, { delay: 1.2 }), S.write(e4, { delay: 1.8 })]);
    S.step('Chia hai vế cho $h$ để có tốc độ thay đổi trung bình của diện tích.', [S.write(d1), S.fadeIn(d2, { delay: 1.2 })]);
    S.step('Cho $h \\to 0$: mảnh đỏ nhỏ <b>nhanh hơn</b> $h$ (cỡ $h^2$) nên chia cho $h$ vẫn dần về $0$. Hai mảnh còn lại dần tới $u\'v$ và $uv\'$.', [S.set(h, { v: 0.05, dur: 5, ease: 'inOut' })]);
    S.step('Kết luận: $(uv)\' = u\'v + uv\'$. Đạo hàm của tích <b>không</b> bằng tích các đạo hàm.', [S.write(fin), S.indicate(fin, { delay: 1 })]);
    S.step('Kiểm tra bằng số: với các giá trị trên, $u\'v + uv\'$ chính là số mà $\\dfrac{\\Delta(uv)}{h}$ đang tiến tới.', [S.write(num), S.indicate(d2, { delay: 1 })], { wait: 1.5 });
  }
});
