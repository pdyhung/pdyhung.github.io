/* Lộ trình ứng suất hữu hiệu khi đào, phân tích Drained, trên mặt phẳng p′–q (p′ = (σ′1+σ′3)/2, q = (σ1−σ3)/2). Đơn vị vẽ: 10 kN/m² */
GeoAnim.register('ch07_drained', {
  bbox: [-1.4, 7.4, 13.2, -1.6],
  build: function (S, K) {
    var phi = 30, c = 1, D = Math.PI / 180, sn = Math.sin(phi * D), cs = Math.cos(phi * D), sv = 108, K0 = 1 - sn, sh = K0 * sv, p0 = (sv + sh) / 2, q0 = (sv - sh) / 2;
    var xD = (c * cs + p0 * sn - q0) / (1 + sn), pD = p0 - xD, qD = q0 + xD, shD = sh - 2 * xD, xN = (c * cs + p0 * sn - q0) / (1 - sn), pN = p0 + xN, qN = q0 + xN;
    var u = 0.1, d = S.value(0.001), dn = S.value(0.001);
    var ax = S.arrow([0, 0], [12.6, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 7], { color: K.grey, width: 2 });
    var tx = S.tex([12.4, -0.8], "p'", { color: K.muted }), ty = S.tex([-0.7, 6.8], 'q', { color: K.muted });
    var pm = 12.2, fl = S.segment([0, c * cs * u], [pm, (c * cs + pm * 10 * sn) * u], { color: K.red, width: 4 }), tf = S.tex([7.4, 6.5], "q = c'\\cos\\varphi' + p'\\sin\\varphi'", { color: K.red, size: 0.9 });
    var P0 = S.point([p0 * u, q0 * u], { color: K.white, r: 7 }), t0 = S.tex([p0 * u + 0.1, q0 * u - 0.8], "\\sigma'_v = " + S.fmt(sv, 0) + ",\\ \\sigma'_h = " + S.fmt(sh, 0), { color: K.white, size: 0.85, anchor: 'left' });
    var Pd = S.point(function () { return [(p0 - d.s.v) * u, (q0 + d.s.v) * u]; }, { color: K.orange, r: 7 });
    var pathD = S.polyline(function () { return [[p0 * u, q0 * u], [(p0 - d.s.v) * u, (q0 + d.s.v) * u]]; }, { color: K.orange, width: 4 });
    var Pn = S.point(function () { return [(p0 + dn.s.v) * u, (q0 + dn.s.v) * u]; }, { color: K.teal, r: 7 });
    var pathN = S.polyline(function () { return [[p0 * u, q0 * u], [(p0 + dn.s.v) * u, (q0 + dn.s.v) * u]]; }, { color: K.teal, width: 4 });
    var tu = S.tex([3.6, 3.6], '\\Delta u_{thừa} = 0', { color: K.blue });
    var res = S.tex([6.4, 0.8], function () { return "\\sigma'_h = " + S.fmt(sh - 2 * d.s.v, 1) + "\\ \\mathrm{kN/m^2}"; }, { color: K.orange, size: 0.95 });
    var eq = S.tex([6.6, -0.9], "p'_a = K_a\\sigma'_v - 2c'\\sqrt{K_a} = " + S.fmt(shD, 1) + "\\ \\mathrm{kN/m^2}", { color: K.yellow, size: 0.95 });
    var tn = S.tex([10.6, 2.6], "\\text{Nén: } \\Delta p' = +\\Delta q", { color: K.teal, size: 0.85 }), td = S.tex([2.6, 6.5], "\\text{Dỡ ngang: } \\Delta p' = -\\Delta q", { color: K.orange, size: 0.85 });
    S.step('Mặt phẳng $p\'$–$q$: trục ngang là ứng suất hữu hiệu trung bình, trục đứng là độ lệch ứng suất. Đường đỏ là giới hạn Mohr–Coulomb: điểm chạm vào là đất phá hoại.', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 }), S.create(fl, { delay: 0.6 }), S.write(tf, { delay: 1.4 })]);
    S.step('Điểm xuất phát là trạng thái ban đầu của cát ở độ sâu 8 m trong đồ án 1, với $K_0 = 1 - \\sin\\varphi\'$: $\\sigma\'_h$ nhỏ hơn $\\sigma\'_v$ một nửa.', [S.create(P0), S.write(t0, { delay: 0.5 })]);
    S.step('Hố đào lấy đi đất phía trước tường: $\\sigma\'_h$ giảm, $\\sigma\'_v$ không đổi. Cát thấm nhanh nên <b>nước không có thời gian tích áp</b>: $\\Delta u = 0$.', [S.write(tu), S.show([pathD, Pd]), S.set(d, { v: xD * 0.5 }, { dur: 1.8 }), S.write(res, { delay: 0.8 })]);
    S.step('Tiếp tục dỡ: $p\'$ giảm 1 đơn vị thì $q$ tăng 1 đơn vị. Đường đi dốc xuống trái, tiến dần tới đường phá hoại.', [S.set(d, { v: xD }, { dur: 1.8 })]);
    S.step('Chạm đường phá hoại ở $\\sigma\'_h$ = giá trị áp lực chủ động hữu hiệu. Đất đã huy động hết sức chống cắt hữu hiệu của nó.', [S.indicate(Pd), S.write(eq, { delay: 0.5 })]);
    S.step('So sánh: nếu thay vì dỡ, ta <b>nén</b> thêm $\\sigma_1$ (đặt tải trên mặt), đường đi dốc lên phải và phá hoại ở $q$ lớn hơn nhiều. Đất chịu nén tốt hơn chịu dỡ.', [S.show([pathN, Pn]), S.write([tn, td], { delay: 0.4 }), S.set(dn, { v: xN }, { dur: 2.2 })]);
    S.step('Phân tích <b>Drained</b> luôn dùng $c\'$, $\\varphi\'$ và độ cứng hữu hiệu; áp lực nước chỉ do mực nước hoặc dòng thấm quyết định. Áp lực tổng lên tường = $p\'_a$ cộng với $u$.', [S.indicate([pathD, Pd]), S.indicate(tu, { delay: 0.5 })], { wait: 1 });
  }
});
