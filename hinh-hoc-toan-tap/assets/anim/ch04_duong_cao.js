/* Hoạt hình ch04 b6: ba đường cao đồng quy tại trực tâm H, vị trí H theo loại tam giác, đường thẳng Euler */
GeoAnim.register('ch04_duong_cao', {
  bbox: [-8, 6.5, 8, -4],
  build: function (S, K) {
    var B = [-5, -2], C = [4, -2], ax = -1;
    var tY = S.value(3.5);
    function Ap() { return [ax, tY.s.v]; }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function proj(P, X, Y) { var dx = Y[0] - X[0], dy = Y[1] - X[1], t = ((P[0] - X[0]) * dx + (P[1] - X[1]) * dy) / (dx * dx + dy * dy); return [X[0] + t * dx, X[1] + t * dy]; }
    function Hp() { var A = Ap(); return [A[0], -2 + (A[0] - B[0]) * (C[0] - A[0]) / (A[1] + 2)]; }
    function Gp() { var A = Ap(); return [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; }
    function Op() {
      var A = Ap(), ux = B[0] - A[0], uy = B[1] - A[1], vx = C[0] - A[0], vy = C[1] - A[1];
      var d = 2 * (ux * vy - uy * vx), u2 = ux * ux + uy * uy, v2 = vx * vx + vy * vy;
      return [A[0] + (vy * u2 - uy * v2) / d, A[1] + (ux * v2 - vx * u2) / d];
    }
    var FA = function () { return [ax, -2]; }, FB = function () { return proj(B, Ap(), C); }, FC = function () { return proj(C, Ap(), B); };
    var pA = S.point(Ap, { color: K.blue, label: 'A', labelDir: [-0.45, 0.3] });
    var pB = S.point(B, { color: K.blue, label: 'B', labelDir: [-0.4, -0.35] });
    var pC = S.point(C, { color: K.blue, label: 'C', labelDir: [0.4, -0.35] });
    var tri = S.polygon([pA, pB, pC], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.05 });
    var hA = S.segment(pA, FA, { color: K.orange, width: 3 });
    var hB = S.segment(pB, FB, { color: K.green, width: 3 }), hC = S.segment(pC, FC, { color: K.purple, width: 3 });
    var rA = S.angle(pC, FA, pA, { r: 0.4, right: true, color: K.orange });
    var pH = S.point(Hp, { color: K.yellow, r: 6, label: 'H', labelDir: [0.45, 0.35] });
    var extB = S.line(pA, pC, { color: K.grey, dash: 6, width: 1.5 }), extC = S.line(pA, pB, { color: K.grey, dash: 6, width: 1.5 });
    var xB = S.segment(FB, pH, { color: K.green, dash: 6, width: 2 }), xC = S.segment(FC, pH, { color: K.purple, dash: 6, width: 2 });
    var th = S.tex([5.2, 5.4], function () { var h = tY.s.v + 2; return 'h_a = ' + S.fmt(h, 2); }, { color: K.orange });
    var ts = S.tex([5.2, 4.4], function () { var h = tY.s.v + 2; return 'S = \\tfrac{1}{2}\\cdot 9 \\cdot h_a = ' + S.fmt(4.5 * h, 2); }, { color: K.yellow });
    var kA = S.text([0, -3.2], 'Tam giác nhọn: $H$ nằm bên trong', { color: K.yellow });
    var kB = S.text([0, -3.2], 'Vuông tại $A$: $H$ trùng đỉnh góc vuông $A$', { color: K.yellow });
    var kC = S.text([0, -3.2], 'Tam giác tù: $H$ nằm bên ngoài', { color: K.yellow });
    var pO = S.point(Op, { color: K.purple, label: 'O', labelDir: [-0.45, -0.4] });
    var pG = S.point(Gp, { color: K.orange, label: 'G', labelDir: [0.35, -0.45] });
    var eul = S.line(pO, pH, { color: K.yellow, dash: 8, width: 2 });
    var tOG = S.tex([5.4, 5.4], function () { return 'OG = ' + S.fmt(dist(Op(), Gp()), 2); }, { color: K.orange });
    var tGH = S.tex([5.4, 4.4], function () { return 'GH = ' + S.fmt(dist(Gp(), Hp()), 2); }, { color: K.yellow });
    var tRt = S.tex([5.4, 3.4], function () { return '\\dfrac{GH}{OG} = ' + S.fmt(dist(Gp(), Hp()) / dist(Op(), Gp()), 2); }, { color: K.yellow, size: 1.1 });
    var fin = S.tex([0, -3.3], 'GH = 2\\,OG \\qquad H = A + B + C - 2O', { color: K.yellow, size: 1.1 });

    S.step('Cho tam giác $ABC$. Đường cao kẻ từ $A$ là đoạn vuông góc từ $A$ xuống đường thẳng $BC$.',
      [S.create(tri, { dur: 1.4 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.25), S.create(hA, { delay: 1.4 }), S.create(rA, { delay: 2.2 })]);
    S.step('Độ dài đường cao $h_a$ cho diện tích $S = \\tfrac{1}{2} a\\, h_a$. Hạ thấp $A$: $h_a$ nhỏ đi, $S$ cũng nhỏ đi.',
      [S.write([th, ts]), S.set(tY, { v: 2.5 }, { dur: 1.6, delay: 1 }), S.set(tY, { v: 3.5 }, { dur: 1.6, delay: 2.8 })], { wait: 0.5 });
    S.step('Vẽ thêm hai đường cao từ $B$ và $C$. Ba đường cao cắt nhau tại một điểm $H$: trực tâm.',
      [S.fadeOut([th, ts], { dur: 0.5 }), S.create([hB, hC], { delay: 0.5, dur: 1.4 }), S.create(pH, { delay: 2 }), S.write(kA, { delay: 2 })]);
    S.step('Nâng $A$ lên rồi hạ xuống: ba đường cao vẫn luôn đồng quy tại $H$.',
      [S.set(tY, { v: 4.6 }, { dur: 1.8 }), S.set(tY, { v: 3.5 }, { dur: 1.8, delay: 2 })], { wait: 0.4 });
    S.step('Hạ $A$ xuống đến khi góc $A$ vuông: $H$ trùng với đỉnh góc vuông $A$.',
      [S.fadeOut(kA, { dur: 0.4 }), S.set(tY, { v: Math.sqrt(20) - 2 }, { dur: 2.4 }), S.fadeIn(kB, { delay: 2.4 })], { wait: 0.5 });
    S.step('Hạ $A$ thấp hơn nữa, góc $A$ tù: trực tâm $H$ chạy ra ngoài tam giác, các đường cao rơi lên phần kéo dài của cạnh.',
      [S.fadeOut(kB, { dur: 0.4 }), S.create([extB, extC]), S.show([xB, xC]), S.set(tY, { v: 1.2 }, { dur: 2.4, delay: 0.4 }), S.fadeIn(kC, { delay: 2.8 })], { wait: 0.8 });
    S.step('Trả $A$ về vị trí cũ, thêm tâm ngoại tiếp $O$ và trọng tâm $G$: ba điểm $O$, $G$, $H$ thẳng hàng trên đường thẳng Euler.',
      [S.fadeOut([kC, extB, extC, xB, xC], { dur: 0.4 }), S.set(tY, { v: 3.5 }, { dur: 2 }), S.create([pO, pG], { delay: 2 }), S.create(eul, { delay: 2.4, dur: 1.4 })], { wait: 0.5 });
    S.step('Số đo cho thấy $GH = 2\\,OG$: $G$ nằm giữa $O$ và $H$ và chia đoạn theo tỉ lệ $1 : 2$.',
      [S.write([tOG, tGH, tRt]), S.write(fin, { delay: 0.8 }), S.set(tY, { v: 4.4 }, { dur: 1.8, delay: 1.5 }), S.set(tY, { v: 3.5 }, { dur: 1.8, delay: 3.5 })], { wait: 1.2 });
  }
});
