/* Hoạt hình ch03 bài 7: khoảng cách = độ dài hình chiếu của Q − P₀ lên pháp tuyến (nhìn mặt phẳng theo cạnh). */
GeoAnim.register('ch03_khoang_cach', {
  bbox: [-5, 6.5, 11, -3.6], axes: false, grid: false,
  build: function (S, K) {
    var P0 = [-2, 0], qx = S.value(3), qy = S.value(3.5);
    var Q = function () { return [qx.s.v, qy.s.v]; }, H = function () { return [qx.s.v, 0]; };
    var line = S.line([-4, 0], [5, 0], { color: K.blue, width: 4 }), ll = S.tex([-3.9, -0.6], '(P)', { color: K.blue });
    var p0 = S.point(P0, { color: K.white, label: 'P_0', labelDir: [-0.2, -0.6] });
    var q = S.point(Q, { color: K.orange, label: 'Q', labelDir: [0.45, 0.35] });
    var n = S.arrow([-3.2, 0], [-3.2, 2.2], { color: K.purple, width: 5 }), ln = S.tex([-3.75, 1.9], '\\vec n', { color: K.purple });
    var w = S.arrow(P0, Q, { color: K.green, width: 4 });
    var lw = S.tex(function () { return [(qx.s.v - 2) / 2 - 0.9, qy.s.v / 2 + 0.55]; }, '\\vec q - \\vec p_0', { color: K.green, size: 0.85 });
    var d = S.segment(H, Q, { color: K.red, width: 5 }), ld = S.tex(function () { return [qx.s.v + 0.45, qy.s.v / 2]; }, 'd', { color: K.red });
    var ra = S.angle(P0, H, Q, { r: 0.4, color: K.white, right: true });
    var pj = S.segment(P0, function () { return [-2, qy.s.v]; }, { color: K.yellow, width: 8 });
    var par = S.segment(function () { return [-2, qy.s.v]; }, Q, { color: K.grey, width: 1.5, dash: 6 });
    var f1 = S.tex([8, 5], 'd = \\dfrac{|\\vec n\\cdot(\\vec q - \\vec p_0)|}{\\|\\vec n\\|}', { color: K.yellow, size: 1 });
    var f2 = S.tex([8, 2.9], 'Ax + By + Cz = D', { size: 0.95 });
    var f3 = S.tex([8, 1.3], 'd = \\dfrac{|Ax_Q + By_Q + Cz_Q - D|}{\\sqrt{A^2+B^2+C^2}}', { color: K.yellow, size: 0.85 });
    var f4 = S.tex([3, -2.4], function () { return 'd = ' + S.fmt(Math.abs(qy.s.v), 2); }, { color: K.red, size: 1.1 });

    S.step('Nhìn mặt phẳng $(P)$ theo cạnh. Điểm $Q$ cách nó bao xa?', [S.create(line), S.write(ll, { delay: 0.5 }), S.create(q, { delay: 1 })]);
    S.step('Đường ngắn nhất là đoạn <b>vuông góc</b> với mặt phẳng.', [S.create(d), S.write(ld, { delay: 0.5 }), S.create(ra, { delay: 0.8 })]);
    S.step('Ta chỉ biết một điểm $P_0$ trên mặt phẳng và pháp tuyến $\\vec n$.', [S.create(p0), S.create(n, { delay: 0.4 }), S.write(ln, { delay: 0.9 }), S.create(w, { delay: 1.2 }), S.write(lw, { delay: 1.7 })]);
    S.step('Chiếu $\\vec q - \\vec p_0$ lên phương của $\\vec n$: phần vàng dài đúng bằng $d$.', [S.create(par), S.create(pj, { delay: 0.6 }), S.indicate(d, { delay: 1.6 })]);
    S.step('Độ dài hình chiếu tính bằng tích vô hướng.', [S.write(f1), S.write(f4, { delay: 0.8 })]);
    S.step('Trượt $Q$ song song với mặt phẳng: khoảng cách không đổi.', [S.set(qx, { v: 0 }, { dur: 1.3 }), S.set(qx, { v: 4 }, { delay: 1.5, dur: 1.5 })]);
    S.step('Với phương trình $Ax + By + Cz = D$, công thức gọn lại thành một phép thế.', [S.write(f2), S.write(f3, { delay: 0.8 }), S.indicate(f3, { delay: 2 })], { wait: 1.2 });
  }
});
