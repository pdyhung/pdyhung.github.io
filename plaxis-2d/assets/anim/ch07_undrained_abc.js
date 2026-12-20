/* Ba cách mô phỏng Undrained trên mặt phẳng p′–q và độ cứng Eu. Số liệu: lớp bùn sét của đồ án 3 tại độ sâu 4,5 m. Đơn vị vẽ: 10 kN/m² */
GeoAnim.register('ch07_undrained_abc', {
  bbox: [-1.4, 7.2, 14.6, -2.9],
  build: function (S, K) {
    var c = 7, phi = 18, sv = 46.75, suB = 18, E = 3000, nu = 0.35, D = Math.PI / 180, sn = Math.sin(phi * D), cs = Math.cos(phi * D), K0 = 1 - sn, sh = K0 * sv, p0 = (sv + sh) / 2, q0 = (sv - sh) / 2, suA = c * cs + p0 * sn, u = 0.1;
    var Eu = 1.5 * E / (1 + nu), Kp = E / (3 * (1 - 2 * nu)), Eu2 = E * 1.495 / (1 + nu), Ku = Eu2 / (3 * 0.01), ratio = (Ku - Kp) / Kp, B = (Ku - Kp) / Ku;
    var w = S.value(0.001), ax = S.arrow([0, 0], [8.4, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 4.4], { color: K.grey, width: 2 });
    var tx = S.tex([8.6, -0.55], "p'", { color: K.muted }), ty = S.tex([-0.6, 4.2], 'q', { color: K.muted });
    var pm = 8, fl = S.segment([0, c * cs * u], [pm, (c * cs + pm * 10 * sn) * u], { color: K.red, width: 4 }), tf = S.text([5.2, 3.7], 'đường phá hoại', { color: K.red });
    var P0 = S.point([p0 * u, q0 * u], { color: K.white, r: 7 });
    var Pa = S.point(function () { return [p0 * u, (q0 + (suA - q0) * w.s.v) * u]; }, { color: K.green, r: 7 }), pathA = S.polyline(function () { return [[p0 * u, q0 * u], [p0 * u, (q0 + (suA - q0) * w.s.v) * u]]; }, { color: K.green, width: 4 });
    var tA = S.tex([p0 * u - 2.6, suA * u + 2.9], "s_u = c'\\cos\\varphi' + p'_0\\sin\\varphi' = " + S.fmt(suA, 1), { color: K.green, size: 0.85, anchor: 'left' });
    var tp = S.tex([p0 * u + 0.35, q0 * u], "p'_0 = " + S.fmt(p0, 1), { color: K.white, size: 0.85, anchor: 'left' });
    var lB = S.segment([0, suB * u], [7.6, suB * u], { color: K.blue, width: 4, dash: 9 }), tB = S.tex([7.6, suB * u - 0.5], "s_u = " + S.fmt(suB, 0) + ",\\ \\varphi = 0", { color: K.blue, size: 0.85, anchor: 'right' });
    var tE = S.tex([5.6, -1.6], "E_u = \\dfrac{1{,}5E'}{1+\\nu'} = \\dfrac{1{,}5\\cdot" + S.fmt(E, 0) + "}{" + S.fmt(1 + nu, 2) + "} = " + S.fmt(Eu, 0), { color: K.yellow, size: 0.85 });
    var tK = S.tex([5.6, -2.45], "K_w/n \\approx " + S.fmt(ratio, 0) + "K',\\quad B \\approx " + S.fmt(B, 2), { color: K.teal, size: 0.85 });
    var rA = S.tex([11.6, 6.4], '\\text{A: } c\',\\ \\varphi\',\\ E\'', { color: K.green, size: 0.9 }), rB = S.tex([11.6, 5.3], '\\text{B: } s_u,\\ \\varphi=0,\\ E\'', { color: K.blue, size: 0.9 }), rC = S.tex([11.6, 4.2], '\\text{C: } s_u,\\ E_u,\\ \\nu_u', { color: K.purple, size: 0.9 });
    var rA2 = S.text([11.6, 5.85], 'hữu hiệu cả hai', { color: K.green }), rB2 = S.text([11.6, 4.75], 'độ cứng hữu hiệu', { color: K.blue }), rC2 = S.text([11.6, 3.65], 'ứng suất tổng', { color: K.purple });
    S.step('Nước không thoát kịp thì <b>thể tích đất không đổi</b>. Phần tăng của ứng suất trung bình do nước lỗ rỗng nhận ($\\Delta u$), nên $p\'$ gần như <b>không đổi</b>. Điểm xuất phát là bùn sét ở độ sâu 4,5 m (đồ án 3).', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.4 }), S.create(fl, { delay: 0.5 }), S.fadeIn(tf, { delay: 1.1 }), S.create(P0, { delay: 1.2 }), S.write(tp, { delay: 1.4 })]);
    S.step('<b>Undrained (A)</b>: dùng $c\'$, $\\varphi\'$ và độ cứng hữu hiệu. Khi cắt, điểm đi thẳng đứng lên (p′ không đổi) cho tới đường phá hoại.', [S.show([pathA, Pa]), S.set(w, { v: 1 }, { dur: 2.4 })]);
    S.step('Chỗ chạm cho cường độ không thoát nước <b>sinh ra từ phép tính</b>: $s_u = c\'\\cos\\varphi\' + p\'_0\\sin\\varphi\'$.', [S.write(tA), S.indicate(Pa, { delay: 0.5 })]);
    S.step('<b>Undrained (B)</b>: ta nhập thẳng $s_u$ đo được (cắt cánh, nén UU) và $\\varphi = 0$. Giới hạn là đường nằm ngang, không phụ thuộc $p\'$. Độ cứng vẫn là hữu hiệu.', [S.create(lB), S.write(tB, { delay: 0.6 })]);
    S.step('Cả hai đều cho nước lỗ rỗng một độ cứng thể tích $K_w/n$ lớn (với $\\nu_u = 0{,}495$), nên $\\Delta u$ gần bằng phần tăng ứng suất trung bình. B Skempton $\\approx 1$.', [S.write(tK)]);
    S.step('Độ cứng không thoát nước suy ra từ mô đun cắt $G$ không đổi, vì nước không chịu cắt: $E_u = 2G(1+\\nu_u)$ với $\\nu_u = 0{,}5$.', [S.write(tE)]);
    S.step('<b>Undrained (C)</b> bỏ hẳn nước: phân tích theo ứng suất tổng, đất coi như vật liệu không thấm (Non-porous), nhập $s_u$, $E_u$ và $\\nu_u \\approx 0{,}495$. Không có $u$, không có ứng suất hữu hiệu.', [S.fadeIn([rC, rC2])]);
    S.step('Tóm lại: A và B còn cho biết $u$ và $\\sigma\'$ nhưng A dễ cho $s_u$ quá lớn với sét mềm cố kết thường; C đơn giản nhất nhưng không biết ứng suất hữu hiệu.', [S.fadeIn([rA, rA2, rB, rB2]), S.indicate([rA, rB, rC], { delay: 0.8 })], { wait: 1 });
  }
});
