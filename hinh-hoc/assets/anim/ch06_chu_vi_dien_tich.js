/* Hoạt hình ch06 bài 3: chu vi và diện tích đa giác trên mặt phẳng tọa độ */
GeoAnim.register('ch06_chu_vi_dien_tich', {
  bbox: [-6, 9, 17, -5.5], axes: 'numbers',
  build: function (S, K) {
    var V = [[-4, -2], [3, -3], [4, 2], [-2, 4]], nm = ['A', 'B', 'C', 'D'];
    var dirs = [[-0.6, -0.55], [0.1, -0.7], [0.4, 0.2], [-0.3, 0.55]];
    var quad = S.polygon(V, { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var pts = V.map(function (p, i) { return S.point(p, { color: K.white, label: nm[i], labelDir: dirs[i] }); });
    var len = [], per = 0;
    for (var i = 0; i < 4; i++) {
      var a = V[i], b = V[(i + 1) % 4], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      len.push(d); per += d;
    }
    var sides = V.map(function (p, i) { return S.segment(p, V[(i + 1) % 4], { color: K.orange, width: 4 }); });
    var off = [[0, -0.6], [0.9, 0], [0.4, 0.6], [-1.3, 0.2]];
    var lens = V.map(function (p, i) {
      var q = V[(i + 1) % 4];
      return S.tex([(p[0] + q[0]) / 2 + off[i][0], (p[1] + q[1]) / 2 + off[i][1]], S.fmt(len[i], 2), { color: K.orange, size: 0.75 });
    });
    var perT = S.tex([5.3, 6.4], 'P = AB + BC + CD + DA \\approx ' + S.fmt(per, 2), { color: K.orange, size: 0.9, anchor: 'left' });
    var x0 = -4, x1 = 4, y0 = -3, y1 = 4, W = x1 - x0, H = y1 - y0;
    var box = S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: K.blue, fill: K.blue, fillOpacity: 0.06, width: 2.5, dash: 8 });
    var boxT = S.tex([5.3, 5.2], 'S_{HCN} = ' + W + '\\cdot ' + H + ' = ' + (W * H), { color: K.blue, size: 0.95, anchor: 'left' });
    var cuts = [[V[0], [-4, -3], V[1]], [V[1], [4, -3], V[2]], [V[2], [4, 4], V[3]], [V[3], [-4, 4], V[0]]];
    var ca = cuts.map(function (c) { return Math.abs((c[1][0] - c[0][0]) * (c[2][1] - c[0][1]) - (c[2][0] - c[0][0]) * (c[1][1] - c[0][1])) / 2; });
    var tris = cuts.map(function (c) { return S.polygon(c, { color: K.red, fill: K.red, fillOpacity: 0.35, width: 2 }); });
    var cut = ca.reduce(function (s, v) { return s + v; }, 0);
    var subT = S.tex([5.3, 4.0], 'S = ' + (W * H) + ' - (' + ca.join(' + ') + ') = ' + (W * H - cut), { color: K.red, size: 0.95, anchor: 'left' });
    var sum = 0, terms = [];
    for (i = 0; i < 4; i++) { var u = V[i], w = V[(i + 1) % 4], c = u[0] * w[1] - w[0] * u[1]; terms.push(c); sum += c; }
    var shoe = S.tex([5.3, 2.3], 'S = \\tfrac{1}{2}\\left|' + terms.join(' + ') + '\\right| = \\tfrac{1}{2}\\cdot ' + Math.abs(sum) + ' = ' + Math.abs(sum) / 2, { color: K.yellow, size: 0.8, anchor: 'left' });
    var shoeF = S.tex([5.3, 3.2], 'S = \\tfrac{1}{2}\\left|\\sum (x_iy_{i+1} - x_{i+1}y_i)\\right|', { color: K.yellow, size: 0.85, anchor: 'left' });
    var fin = S.tex([5.3, 0.6], 'S = ' + (W * H - cut) + '\\ \\text{m}^2', { color: K.yellow, size: 1.3, anchor: 'left' });
    if (Math.abs(sum) / 2 !== W * H - cut) throw new Error('diện tích không khớp');

    S.step('Mảnh đất có bốn mốc $A(-4; -2)$, $B(3; -3)$, $C(4; 2)$, $D(-2; 4)$. Không cạnh nào nằm ngang hay thẳng đứng.',
      [S.create(quad, { dur: 1.5 }), S.fadeIn(pts, { delay: 0.8 })]);
    S.step('Chu vi: tính từng cạnh bằng công thức khoảng cách rồi cộng lại.',
      [S.lag(S.create(sides), 0.4), S.lag(S.write(lens), 0.4, 0.5), S.write(perT, { delay: 2.5 })], { wait: 0.5 });
    S.step('Diện tích: vẽ <b>hình chữ nhật bao</b> có cạnh song song với các trục, đi qua các đỉnh.',
      [S.fadeOut([sides, lens, perT]), S.create(box, { delay: 0.5, dur: 1.5 }), S.write(boxT, { delay: 1.5 })]);
    S.step('Phần thừa ngoài mảnh đất gồm bốn tam giác vuông, mỗi tam giác có diện tích $\\tfrac{1}{2}|\\Delta x|\\cdot|\\Delta y|$.',
      [S.lag(S.create(tris), 0.5)]);
    S.step('Trừ đi: diện tích mảnh đất là $S = 56 - 18 = 38$.',
      [S.write(subT), S.indicate(quad, { delay: 1 })]);
    S.step('Cách thứ hai, <b>công thức dây giày</b>: nhân chéo tọa độ các đỉnh liên tiếp, cộng lại, chia đôi, lấy trị tuyệt đối.',
      [S.fadeOut([tris, box, boxT, subT]), S.write(shoeF, { delay: 0.5 }), S.write(shoe, { delay: 1.5 })], { wait: 1 });
    S.step('Hai cách cho cùng kết quả: diện tích mảnh đất là $38\\ \\text{m}^2$.',
      [S.write(fin), S.indicate(quad, { delay: 0.8 }), S.indicate(fin, { delay: 1 })], { wait: 1.5 });
  }
});
