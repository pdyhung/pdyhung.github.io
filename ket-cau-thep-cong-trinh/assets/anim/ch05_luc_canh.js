/* Hoạt hình ch05 bài 3: từ gió lên tháp T-40 đến lực trong bốn thanh cánh ở chân, gió theo mặt và gió chéo */
GeoAnim.register('ch05_luc_canh', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var cx = -5.6, y0 = -3.6, sy = 0.175, sx = 0.35;
    function T(x, z) { return [cx + sx * x, y0 + sy * z]; }
    function hw(z) { return (5 - 3.5 * z / 40) / 2; }
    var chords = [S.segment(T(-2.5, 0), T(-0.75, 40), { color: K.white, width: 4 }), S.segment(T(2.5, 0), T(0.75, 40), { color: K.white, width: 4 })];
    var web = [];
    for (var i = 0; i < 8; i++) {
      var z1 = 5 * i, z2 = z1 + 5;
      web.push(S.segment(T(-hw(z2), z2), T(hw(z2), z2), { color: K.grey, width: 1.5 }));
      web.push(S.segment(T(-hw(z1), z1), T(hw(z2), z2), { color: K.grey, width: 1.2 }));
      web.push(S.segment(T(hw(z1), z1), T(-hw(z2), z2), { color: K.grey, width: 1.2 }));
    }
    var ground = S.segment(T(-4, 0), T(4, 0), { color: K.white, width: 2.5 });
    var F = [10.40, 11.52, 11.36, 10.71, 9.80, 8.69, 7.45, 6.09];
    var winds = F.map(function (f, i) {
      var z = 5 * i + 2.5, p = T(-hw(z), z), len = 0.13 * f;
      return S.arrow([p[0] - 0.15 - len, p[1]], [p[0] - 0.12, p[1]], { color: K.red, width: 3 });
    });
    var ant = S.arrow([T(0, 40)[0] - 0.9, T(0, 40)[1] + 0.25], [T(0, 40)[0] - 0.1, T(0, 40)[1] + 0.25], { color: K.purple, width: 3 });
    var lW = S.tex([cx - 1.9, 3.75], 'F_i = W_0\\,k\\,\\gamma_Q\\,c_t\\,A_{n,i}', { color: K.red, size: 0.7 });
    /* mặt cắt chân và nội lực */
    var cut = S.segment([cx - 1.6, y0 + 0.12], [cx + 1.6, y0 + 0.12], { color: K.yellow, width: 2.5, dash: 6 });
    var Vt = S.arrow([cx + 1.9, y0 + 0.5], [cx + 0.9, y0 + 0.5], { color: K.orange, width: 3 });
    var Mt = S.arc([cx, y0 + 0.5], 1.25, 200, 340, { color: K.blue, width: 3, arrow: true });
    var lV = S.tex([cx + 2.75, y0 + 0.85], 'V_0 = 78{,}95', { color: K.orange, size: 0.65 });
    var lM = S.tex([cx + 2.9, y0 + 1.75], 'M_0 = 1489', { color: K.blue, size: 0.65 });
    /* mặt bằng chân tháp */
    var P0 = [3.6, 1.2], a = 1.35;
    var cor = [[-a, a], [a, a], [a, -a], [-a, -a]].map(function (d) { return [P0[0] + d[0], P0[1] + d[1]]; });
    var sq = S.polygon(cor, { color: K.grey, width: 2 });
    var tPlan = S.text([P0[0] + 0.8, P0[1] + a + 0.75], 'Mặt bằng chân tháp, b = 5 m', { color: K.text, size: 0.7 });
    var dots = cor.map(function (p) { return S.point(p, { color: K.white, r: 8 }); });
    var wFace = S.arrow([P0[0] - a - 2.0, P0[1]], [P0[0] - a - 0.45, P0[1]], { color: K.red, width: 4 });
    var axF = S.segment([P0[0], P0[1] - a - 0.4], [P0[0], P0[1] + a + 0.4], { color: K.yellow, width: 1.5, dash: 5 });
    var wDiag = S.arrow([P0[0] - a - 1.4, P0[1] + a + 1.0], [P0[0] - a - 0.35, P0[1] + a - 0.05], { color: K.red, width: 4 });
    var axD = S.segment([P0[0] - a - 0.3, P0[1] - a - 0.3], [P0[0] + a + 0.3, P0[1] + a + 0.3], { color: K.yellow, width: 1.5, dash: 5 });
    function lab(i, s, c, dx, dy) { return S.tex([cor[i][0] + dx, cor[i][1] + dy], s, { color: c, size: 0.62 }); }
    var f1 = [lab(0, '+148{,}9', K.orange, -0.75, 0.42), lab(3, '+148{,}9', K.orange, -0.75, -0.42), lab(1, '-148{,}9', K.blue, 0.8, 0.42), lab(2, '-148{,}9', K.blue, 0.8, -0.42)];
    var f2 = [lab(0, '+109{,}0', K.orange, -0.75, 0.42), lab(3, '+109{,}0', K.orange, -0.75, -0.42), lab(1, '-188{,}8', K.blue, 0.8, 0.42), lab(2, '-188{,}8', K.blue, 0.8, -0.42)];
    var f3 = [lab(0, '+170{,}7', K.orange, -0.8, 0.42), lab(3, '-39{,}9', K.blue, -0.6, -0.42), lab(1, '-39{,}9', K.blue, 0.6, 0.42), lab(2, '-250{,}5', K.blue, 0.85, -0.42)];
    var e1 = S.tex([2.2, -1.6], '\\textstyle N = \\pm\\dfrac{M_0}{2b} = \\pm\\dfrac{1489}{2\\cdot 5} = \\pm 148{,}9\\ \\text{kN}', { color: K.white, size: 0.78 });
    var e2 = S.tex([2.2, -2.9], '\\textstyle N = \\pm\\dfrac{M_0}{2b} - \\dfrac{G}{4} = \\pm 148{,}9 - 39{,}9', { color: K.white, size: 0.78 });
    var e3 = S.tex([2.2, -1.6], '\\textstyle N = \\pm\\dfrac{M_0}{\\sqrt{2}\\,b} - \\dfrac{G}{4} = \\pm 210{,}6 - 39{,}9', { color: K.white, size: 0.78 });
    var e4 = S.tex([2.2, -2.9], '\\text{Gió chéo: } N_{\\text{nén}} = 250{,}5\\ \\text{kN},\\ N_{\\text{kéo}} = 170{,}7\\ \\text{kN}', { color: K.yellow, size: 0.72 });
    S.step('Tháp T-40: cao 40 m, bốn mặt, chân rộng 5 m, đỉnh rộng 1,5 m. Thân tháp là một dàn không gian, làm việc như một công xôn ngàm ở móng.',
      [S.create(chords), S.create(web, { delay: 0.5 }), S.create(ground, { delay: 0.8 })], { wait: 0.3 });
    S.step('Gió thổi vào từng đoạn 5 m. Đoạn dưới rộng hơn nên đón gió nhiều hơn, đoạn trên ở cao nên áp lực lớn hơn. Lực của tám đoạn chỉ chênh nhau không nhiều, từ 6 đến 11,5 kN; thêm 2,9 kN lên anten ở đỉnh.',
      [S.create(winds, { dur: 0.8 }), S.create(ant, { delay: 0.6 }), S.write(lW, { delay: 1.0 })], { wait: 0.4 });
    S.step('Cắt ngang ngay trên móng. Phần tháp phía trên tác dụng lên mặt cắt một lực cắt $V_0 = 78{,}95$ kN và một mômen $M_0 = 1489$ kN·m. Mômen lớn vì tay đòn của các lực gió dài tới 40 m.',
      [S.create(cut), S.create(Vt, { delay: 0.5 }), S.create(Mt, { delay: 0.8 }), S.write([lV, lM], { delay: 1.2 })], { wait: 0.4 });
    S.step('Nhìn xuống mặt bằng chân tháp: bốn thanh cánh ở bốn góc của hình vuông cạnh 5 m. Gió thổi vuông góc một mặt, trục quay của mômen là đường nét đứt ở giữa.',
      [S.create(sq), S.create(dots, { delay: 0.4 }), S.write(tPlan, { delay: 0.6 }), S.create(wFace, { delay: 0.9 }), S.create(axF, { delay: 1.2 })], { wait: 0.3 });
    S.step('Mômen được chịu bằng một ngẫu lực: hai thanh cánh phía đón gió chịu kéo, hai thanh phía khuất gió chịu nén. Tay đòn là $b$, mỗi phía có hai thanh, nên mỗi thanh nhận $M_0/(2b) = 148{,}9$ kN.',
      [S.set([dots[0], dots[3]], { color: K.orange }), S.set([dots[1], dots[2]], { color: K.blue }), S.write(f1, { delay: 0.4 }), S.write(e1, { delay: 0.8 })], { wait: 0.5 });
    S.step('Trọng lượng tính toán của tháp và thiết bị $G = 159{,}5$ kN chia đều cho bốn chân, mỗi chân nén thêm 39,9 kN. Chân khuất gió bị nén 188,8 kN; chân đón gió vẫn bị kéo lên 109 kN: móng phải chống nhổ.',
      [S.fadeOut(f1), S.write(f2, { delay: 0.3 }), S.write(e2, { delay: 0.7 })], { wait: 0.6 });
    S.step('Bây giờ cho gió thổi theo đường chéo. Trục quay nằm dọc theo đường chéo kia, đi qua hai chân. Hai chân này không nhận lực do mômen, chỉ còn nén 39,9 kN do trọng lượng.',
      [S.fadeOut([wFace, axF]), S.fadeOut(f2), S.fadeOut([e1, e2]), S.create(wDiag, { delay: 0.3 }), S.create(axD, { delay: 0.6 }), S.set([dots[1], dots[3]], { color: K.white }, { delay: 0.8 })], { wait: 0.3 });
    S.step('Toàn bộ mômen dồn vào hai chân ở hai đầu đường chéo kia, với tay đòn $\\sqrt{2}\\,b = 7{,}07$ m nhưng chỉ có một thanh mỗi phía. Mỗi thanh nhận $M_0/(\\sqrt{2}\\,b) = 210{,}6$ kN, lớn hơn gió theo mặt 41 %.',
      [S.set(dots[0], { color: K.orange }), S.set(dots[2], { color: K.blue }), S.write(e3, { delay: 0.4 }), S.write(f3, { delay: 1.0 })], { wait: 0.5 });
    S.step('Kết luận: với tháp bốn mặt, gió chéo thường quyết định thanh cánh và móng. Lực nén lớn nhất ở chân là 250,5 kN, dùng để chọn thép góc thanh cánh ở Bài 4. Khi tính nhổ móng, trọng lượng phải lấy với hệ số nhỏ hơn 1, nên lực nhổ còn lớn hơn 170,7 kN, như Ví dụ 2 sẽ tính.',
      [S.write(e4)], { wait: 1.5 });
  }
});
