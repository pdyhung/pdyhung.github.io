/* Hoạt hình ch06 bài 3: phản xạ ở đầu cố định/tự do; phân cực, định luật Malus I = I0 cos^2(theta) */
GeoAnim.register('ch06_bien_va_phan_cuc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var RAD = Math.PI / 180;
    function G(x, xp, h, w) { var u = (x - xp) / w; return h * Math.exp(-u * u); }
    function out(a) { return S.fadeOut(a, { dur: 0.6 }); }
    /* --- phần A: dây có đầu phản xạ tại xw --- */
    var xw = 4.5, y0 = 0.5, xp = S.value(-5), sg = S.value(-1);
    var str = S.path(function () { var a = [], n = 200; for (var i = 0; i <= n; i++) { var x = -7.5 + (xw + 7.5) * i / n; a.push([x, y0 + G(x, xp.s.v, 1.5, 0.8) + sg.s.v * G(x, 2 * xw - xp.s.v, 1.5, 0.8)]); } return a; }, { color: K.blue, width: 3.5 });
    var wall = S.segment([xw, y0 - 1.6], [xw, y0 + 1.6], { color: K.red, width: 8 });
    var wallL = S.text([xw, y0 - 2.3], 'đầu <b>cố định</b>', { color: K.red, size: 0.95 });
    var ring = S.circle([xw, y0], 0.22, { color: K.green, width: 4 });
    var pole = S.segment([xw, y0 - 1.6], [xw, y0 + 1.6], { color: K.green, width: 3 });
    var ringL = S.text([xw, y0 - 2.3], 'đầu <b>tự do</b> (vòng trượt)', { color: K.green, size: 0.95 });
    var rFix = S.tex([-3, -3.3], 'r=-1:\\ \\text{xung phản xạ bị \\textbf{đảo}}', { color: K.red });
    var rFree = S.tex([-3, -3.3], 'r=+1:\\ \\text{xung phản xạ \\textbf{không đảo}}', { color: K.green });
    /* --- phần B: phân cực --- */
    var th = S.value(0), C = [0, 0.5], R = 2.3;
    var disc = S.circle(C, R, { color: K.grey, width: 3 });
    var axisL = S.segment([0, C[1] - R + 0.2], [0, C[1] + R - 0.2], { color: K.green, width: 4 });
    var axisT = S.text([2.9, C[1] + 1.9], 'trục của kính', { color: K.green, size: 0.9, anchor: 'left' });
    var E = S.arrow(C, function () { return [C[0] + 2.0 * Math.sin(th.s.v * RAD), C[1] + 2.0 * Math.cos(th.s.v * RAD)]; }, { color: K.yellow, width: 4 });
    var Pj = S.arrow(C, function () { return [C[0], C[1] + 2.0 * Math.cos(th.s.v * RAD)]; }, { color: K.orange, width: 4 });
    var dsh = S.segment(function () { return [C[0] + 2.0 * Math.sin(th.s.v * RAD), C[1] + 2.0 * Math.cos(th.s.v * RAD)]; }, function () { return [C[0], C[1] + 2.0 * Math.cos(th.s.v * RAD)]; }, { color: K.grey, width: 1.5, dash: 6 });
    var eT = S.tex([-4.6, 2.3], '\\vec E', { color: K.yellow, size: 1.1 });
    var pT = S.text([-4.6, 0.6], 'phần đi qua: $E\\cos\\theta$', { color: K.orange, size: 0.95, anchor: 'left' });
    var mal = S.tex([0, -3.0], function () { var c = Math.cos(th.s.v * RAD); return 'I=I_0\\cos^2\\theta=I_0\\cdot\\cos^2 ' + S.fmt(th.s.v, 0) + '^\\circ=' + S.fmt(c * c, 2) + '\\,I_0'; }, { color: K.white, size: 1.05 });
    /* ba kính */
    var X = [-4.5, 0, 4.5], ang = [90, 45, 0], Y3 = 0.5, plates = [], pax = [];
    X.forEach(function (x, i) {
      plates.push(S.circle([x, Y3], 1.1, { color: K.grey, width: 3 }));
      var a = ang[i] * RAD;
      pax.push(S.segment([x - 0.9 * Math.cos(a), Y3 - 0.9 * Math.sin(a)], [x + 0.9 * Math.cos(a), Y3 + 0.9 * Math.sin(a)], { color: K.green, width: 4 }));
    });
    var bIn = S.arrow([-7.7, Y3], [-5.7, Y3], { color: K.yellow, width: 4 });
    var bLong = S.arrow([-3.4, Y3], [3.4, Y3], { color: K.yellow, width: 4 });
    var b1 = S.arrow([-3.4, Y3], [-1.2, Y3], { color: K.yellow, width: 4 });
    var b2 = S.arrow([1.2, Y3], [3.4, Y3], { color: K.yellow, width: 4 });
    var b3 = S.arrow([5.7, Y3], [7.7, Y3], { color: K.yellow, width: 4 });
    var q = [S.tex([-6.7, 1.9], 'I_0', { color: K.yellow }), S.tex([0, 2.2], '\\dfrac{I_0}{2}', { color: K.yellow }),
      S.tex([-2.3, 2.2], '\\dfrac{I_0}{2}', { color: K.yellow }), S.tex([2.3, 2.2], function () { return '\\dfrac{I_0}{2}\\cos^2 45^\\circ=\\dfrac{I_0}{4}'; }, { color: K.yellow, size: 0.8 }),
      S.tex([6.7, 1.9], '0', { color: K.red, size: 1.2 }), S.tex([6.7, 1.9], function () { return S.fmt(0.5 * 0.5 * 0.5, 3) + 'I_0'; }, { color: K.yellow })];
    var oT = S.text([0, -2.4], 'hai kính <b>vuông góc</b>: không còn ánh sáng', { color: K.red, size: 1 });
    var oT2 = S.text([0, -2.4], 'thêm kính ở giữa lại cho ánh sáng đi qua!', { color: K.green, size: 1 });
    var fin = S.tex([0, -3.6], 'I=I_0\\cos^2\\theta', { color: K.yellow, size: 1.3 });

    S.step('Buộc chặt một đầu dây vào tường rồi giật: xung chạy tới đầu cố định.',
      [S.create(str, { dur: 1.2 }), S.create(wall, { delay: 0.5 }), S.write(wallL, { delay: 0.8 }), S.set(xp, { v: 1.5 }, { dur: 2.5, delay: 1.2, ease: 'linear' })]);
    S.step('Tường kéo dây xuống (định luật III Newton): xung phản xạ <b>cùng biên độ nhưng bị đảo ngược</b>.',
      [S.set(xp, { v: 12 }, { dur: 6, ease: 'linear' }), S.write(rFix, { delay: 3.2 })], { wait: 0.8 });
    S.step('Thay bằng đầu <b>tự do</b> (vòng trượt không ma sát): xung bật lại <b>không đảo</b>.',
      [out([wall, wallL, rFix]), S.set(sg, { v: 1 }, { dur: 0.5 }), S.set(xp, { v: -5 }, { dur: 0.5 }), S.create([ring, pole], { delay: 0.7 }), S.write(ringL, { delay: 0.8 }), S.set(xp, { v: 12 }, { dur: 7, delay: 1.5, ease: 'linear' }), S.write(rFree, { delay: 5 })], { wait: 0.8 });
    S.step('Sóng <b>ngang</b> còn có thể <b>phân cực</b>. Nhìn dọc tia sáng: vectơ điện trường $\\vec E$ (vàng) và trục của kính phân cực (xanh).',
      [out([str, ring, pole, ringL, rFree]), S.create(disc), S.create(axisL, { delay: 0.5 }), S.write(axisT, { delay: 0.7 }), S.create(E, { delay: 1.1 }), S.write(eT, { delay: 1.4 })]);
    S.step('Chỉ thành phần của $\\vec E$ <b>dọc theo trục</b> đi qua kính: $E\\cos\\theta$. Quay $\\vec E$ nghiêng đi, phần đi qua ngắn lại.',
      [S.create([Pj, dsh], { delay: 0.2 }), S.write(pT, { delay: 0.5 }), S.set(th, { v: 50 }, { dur: 2.5, delay: 1 })]);
    S.step('Cường độ tỉ lệ bình phương biên độ: <b>định luật Malus</b> $I = I_0\\cos^2\\theta$. Quay $\\theta$ từ $0^\\circ$ đến $90^\\circ$, ánh sáng tắt dần.',
      [S.write(mal, { delay: 0.3 }), S.set(th, { v: 90 }, { dur: 4, delay: 0.8 }), S.set(th, { v: 30 }, { dur: 2, delay: 5.2 })], { wait: 0.5 });
    S.step('Ánh sáng thường qua kính thứ nhất còn $I_0/2$. Đặt tiếp kính thứ hai có trục <b>vuông góc</b>: không còn tia nào qua.',
      [out([disc, axisL, axisT, E, Pj, dsh, eT, pT, mal]), S.create([plates[0], pax[0], plates[2], pax[2]], { delay: 0.7 }), S.create(bIn, { delay: 1.2 }), S.write(q[0], { delay: 1.3 }), S.create(bLong, { delay: 1.7 }), S.write(q[1], { delay: 2 }), S.write(q[4], { delay: 2.4 }), S.write(oT, { delay: 2.6 })], { wait: 0.8 });
    S.step('Nhưng chèn thêm kính <b>nghiêng $45^\\circ$</b> vào giữa: mỗi kính cho $\\cos^2 45^\\circ = 1/2$, ánh sáng qua lại được $I_0/8$!',
      [out([bLong, q[1], q[4], oT]), S.create([plates[1], pax[1]], { delay: 0.6 }), S.create([b1, b2, b3], { delay: 1.2 }), S.write([q[2], q[3]], { delay: 1.4 }), S.write(q[5], { delay: 1.8 }), S.write(oT2, { delay: 2.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> chỉ sóng ngang mới phân cực; qua kính phân cực cường độ giảm theo $\\cos^2\\theta$.',
      [out([oT2]), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.3 })], { wait: 1.5 });
  }
});
