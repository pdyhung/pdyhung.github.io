/* Hoạt hình ch07 bài 3: dựng vòng tròn Mohr cho σx = 50, σy = −10, τxy = 40 MPa, rồi xoay đường kính 2θ */
GeoAnim.register('ch07_vong_mohr', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var k = 0.05, ox = -2.2;                          // 1 MPa = 0,05 đơn vị; gốc σ = 0 tại x = −2,2
    var X = function (s) { return ox + s * k; }, Y = function (t) { return -t * k; };   // τ dương hướng xuống
    var sx = 50, sy = -10, txy = 40, C = 20, R = 50;
    var ax1 = S.arrow([X(-45), 0], [X(85), 0], { color: K.grey, width: 2 });
    var ax2 = S.arrow([ox, 3.2], [ox, -3.4], { color: K.grey, width: 2 });
    var ls = S.tex([X(85) + 0.3, 0.35], '\\sigma', { color: K.grey, size: 0.9 });
    var lt = S.tex([ox + 0.4, -3.4], '\\tau', { color: K.grey, size: 0.9 });
    var pX = S.point([X(sx), Y(txy)], { color: K.orange });
    var pY = S.point([X(sy), Y(-txy)], { color: K.blue });
    var lX = S.tex([X(sx) + 0.6, Y(txy) - 0.2], 'X(\\sigma_x,\\ \\tau_{xy})', { color: K.orange, size: 0.75 });
    var lY = S.tex([X(sy) - 0.4, Y(-txy) + 0.35], 'Y(\\sigma_y,\\ -\\tau_{xy})', { color: K.blue, size: 0.75 });
    var dXY = S.segment([X(sx), Y(txy)], [X(sy), Y(-txy)], { color: K.white, width: 2 });
    var pC = S.point([X(C), 0], { color: K.white });
    var lC = S.tex([X(C), 0.45], 'C', { color: K.white, size: 0.8 });
    var circ = S.circle([X(C), 0], R * k, { color: K.yellow, width: 2.5 });
    var p1 = S.point([X(C + R), 0], { color: K.red }), p2 = S.point([X(C - R), 0], { color: K.red });
    var l1 = S.tex([X(C + R) + 0.5, 0.4], '\\sigma_{max}', { color: K.red, size: 0.8 });
    var l2 = S.tex([X(C - R) - 0.5, 0.4], '\\sigma_{min}', { color: K.red, size: 0.8 });
    var lR = S.tex([X(C) + 0.2, -R * k - 0.35], '\\tau_{max} = R', { color: K.yellow, size: 0.8 });
    var pT = S.point([X(C), -R * k], { color: K.yellow });
    var rot = S.value(0);
    var ang0 = Math.atan2(Y(txy), (sx - C) * k);    // góc của CX trên màn hình
    var d2 = S.segment(function () { var a = ang0 + rot.s.v; return [X(C) + R * k * Math.cos(a), R * k * Math.sin(a)]; },
      function () { var a = ang0 + rot.s.v + Math.PI; return [X(C) + R * k * Math.cos(a), R * k * Math.sin(a)]; }, { color: K.orange, width: 3 });
    var lX2 = S.tex(function () { var a = ang0 + rot.s.v; return [X(C) + (R * k + 0.5) * Math.cos(a), (R * k + 0.5) * Math.sin(a)]; }, "X'", { color: K.orange, size: 0.85 });
    var f = S.tex([5.9, -3.2], '\\theta \\;\\to\\; 2\\theta', { color: K.orange, size: 1 });
    S.step('Trục hoành là $\\sigma$, trục tung là $\\tau$ với chiều dương hướng xuống.', [S.create([ax1, ax2]), S.write([ls, lt], { delay: 0.4 })], { wait: 0.2 });
    S.step('Mặt $x$ cho điểm $X(50;\\ 40)$, mặt $y$ cho điểm $Y(-10;\\ -40)$.', [S.create(pX), S.write(lX, { delay: 0.3 }), S.create(pY, { delay: 0.8 }), S.write(lY, { delay: 1.1 })]);
    S.step('Nối $XY$: cắt trục $\\sigma$ tại tâm $C$, hoành độ $(\\sigma_x + \\sigma_y)/2 = 20$ MPa.', [S.create(dXY), S.create(pC, { delay: 0.8 }), S.write(lC, { delay: 1 })]);
    S.step('Vẽ đường tròn tâm $C$ qua $X$ và $Y$. Bán kính $R = \\sqrt{30^2 + 40^2} = 50$ MPa.', [S.create(circ, { dur: 1.6 })]);
    S.step('Giao điểm với trục $\\sigma$ là hai ứng suất chính: 70 và −30 MPa. Điểm thấp nhất cho $\\tau_{max} = R = 50$ MPa.',
      [S.create([p1, p2]), S.write([l1, l2], { delay: 0.3 }), S.create(pT, { delay: 0.9 }), S.write(lR, { delay: 1.1 })]);
    S.step('Xoay phân tố góc $\\theta = 30°$ thì đường kính xoay $2\\theta = 60°$ cùng chiều. Điểm $X\'$ mới cho ứng suất trên mặt $x\'$.',
      [S.create(d2), S.write(lX2, { delay: 0.3 }), S.set(rot, { v: Math.PI / 3 }, { dur: 2.2, delay: 0.6 }), S.write(f, { delay: 2.8 })], { wait: 1 });
  }
});
