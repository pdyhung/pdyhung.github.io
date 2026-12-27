// Hoạt hình ch06 bài 1: ba trạng thái cân bằng (ổn định, phiếm định, không ổn định) và cột chịu nén.
GeoAnim.register('ch06_b1', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    function cup(cx, sgn) { var P = [], i; for (i = 0; i <= 30; i++) { var x = -1.6 + 3.2 * i / 30; P.push([cx + x, 1.2 + sgn * 0.45 * x * x]); } return P; }
    var c1 = S.polyline(cup(-5, 1), { color: K.white, width: 3 }), c2 = S.polyline([[-1.6, 1.2], [1.6, 1.2]], { color: K.white, width: 3 }), c3 = S.polyline(cup(5, -1), { color: K.white, width: 3 });
    var b1 = S.circle([-5, 1.55], 0.35, { color: K.green, width: 2, fill: K.green }), b2 = S.circle([0, 1.55], 0.35, { color: K.yellow, width: 2, fill: K.yellow }), b3 = S.circle([5, 1.55], 0.35, { color: K.red, width: 2, fill: K.red });
    var l1 = S.text([-5, 3.2], 'ổn định', { color: K.green }), l2 = S.text([0, 3.2], 'phiếm định', { color: K.yellow }), l3 = S.text([5, 3.2], 'không ổn định', { color: K.red });
    var p1 = S.tex([-5, 0.3], 'P < P_{cr}', { color: K.green }), p2 = S.tex([0, 0.3], 'P = P_{cr}', { color: K.yellow }), p3 = S.tex([5, 0.3], 'P > P_{cr}', { color: K.red });
    var col = S.polyline([[-1.2, -4.5], [-1.2, -1.7]], { color: K.blue, width: 5 });
    var bow = []; for (var i = 0; i <= 30; i++) { var s = i / 30; bow.push([-1.2 + 0.7 * Math.sin(Math.PI * s), -4.5 + 2.8 * s]); }
    var ar = S.arrow([-1.2, -0.75], [-1.2, -1.6], { color: K.red, width: 3.5 });
    var tP = S.tex([-0.6, -1.0], 'P', { color: K.red });
    var e = S.tex([3.2, -3.0], 'P_{cr} = \\frac{\\pi^2 EI}{L^2}', { color: K.yellow, size: 1.3 });
    S.step('Ba viên bi trên ba mặt. Đẩy nhẹ rồi buông: bi nào quay về chỗ cũ?', [S.create([c1, c2, c3]), S.fadeIn([b1, b2, b3], { delay: 0.5 }), S.write([l1, l2, l3], { delay: 0.8 })]);
    S.step('Trong lòng chảo: bi lăn về. <b>Cân bằng ổn định</b>.', [S.shift(b1, [0.9, 0.38], { dur: 0.6 }), S.shift(b1, [-0.9, -0.38], { delay: 0.6, dur: 0.8 })]);
    S.step('Trên mặt phẳng: bi đứng yên ở chỗ mới. <b>Phiếm định</b>, ranh giới.', [S.shift(b2, [1, 0], { dur: 0.8 })]);
    S.step('Trên đỉnh dốc: chỉ một chút lệch là bi lăn mất. <b>Không ổn định</b>.', [S.shift(b3, [0.6, -0.16], { dur: 0.4 }), S.shift(b3, [1.2, -1.4], { delay: 0.4, dur: 0.8 })]);
    S.step('Cột chịu nén cũng vậy. Lực $P$ nhỏ: cột bị đẩy ngang sẽ tự thẳng lại.', [S.write([p1, p2, p3]), S.create(col, { delay: 0.4 }), S.create(ar, { delay: 0.7 }), S.write(tP, { delay: 0.9 })]);
    S.step('Đến lực tới hạn $P_{cr}$, cột có thể cân bằng ở dạng cong. Lớn hơn nữa: võng ngang tăng vọt. Đó là <b>mất ổn định</b>.', [S.transform(col, bow, { dur: 1.4 }), S.shift([ar, tP], [0.0, 0], { dur: 0.1 }), S.write(e, { delay: 1 })], { wait: 1.5 });
  }
});
