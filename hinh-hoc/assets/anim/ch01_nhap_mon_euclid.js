/* Hoạt hình ch01: nhập môn hình học Euclid — điểm, đường thẳng, đoạn, tia, góc, trung điểm */
GeoAnim.register('ch01_nhap_mon_euclid', {
  bbox: [-8, 5, 8, -5],
  grid: true, axes: true,
  build: function (S, K) {
    var A0 = [-5, -2], B0 = [3, 2];
    var d = [B0[0] - A0[0], B0[1] - A0[1]];
    var len = Math.sqrt(d[0] * d[0] + d[1] * d[1]);
    var th0 = Math.atan2(d[1], d[0]) * 180 / Math.PI;
    var M0 = [(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2];
    var A = S.point(A0, { color: K.blue, label: 'A', labelDir: [-0.4, -0.4] });
    var B = S.point(B0, { color: K.blue, label: 'B', labelDir: [0.4, 0.4] });
    var ln = S.line(A, B, { color: K.grey, width: 2.5 });
    var seg = S.segment(A, B, { color: K.yellow, width: 5 });
    var far = [A0[0] + d[0] * 3, A0[1] + d[1] * 3];
    var ray = S.segment(A, far, { color: K.orange, width: 4 });
    var phi = S.value(40);
    var C = S.point(function () { var a = (th0 + phi.s.v) * Math.PI / 180; return [A0[0] + 3.2 * Math.cos(a), A0[1] + 3.2 * Math.sin(a)]; }, { color: K.green, label: 'C', labelDir: [0.4, 0.3] });
    var rayC = S.segment(A, function () { var a = (th0 + phi.s.v) * Math.PI / 180; return [A0[0] + 7 * Math.cos(a), A0[1] + 7 * Math.sin(a)]; }, { color: K.green, width: 3 });
    var ang = S.angle(B, A, C, { r: 1.1, color: K.green, fill: K.green, fillOpacity: 0.25 });
    var kind = function (v) { return v < 89.5 ? 'góc nhọn' : v < 90.5 ? 'góc vuông' : v < 179.5 ? 'góc tù' : 'góc bẹt'; };
    var angTx = S.tex([4.6, -3.2], function () { var v = Math.min(phi.s.v, 179.99); return '\\widehat{BAC} = ' + S.fmt(Math.min(phi.s.v, 180), 0) + '^\\circ'; }, { color: K.green, size: 1.1 });
    var angKind = S.text([4.6, -4.1], function () { return kind(Math.round(phi.s.v)); }, { color: K.yellow });
    var M = S.point(M0, { color: K.yellow, label: 'M', labelDir: [0.2, -0.5] });
    var t1 = S.ticks(A, M0, 1, { color: K.yellow }), t2 = S.ticks(M0, B, 1, { color: K.yellow });
    var f1 = S.tex([-4.6, 3.8], 'AB = \\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}', { color: K.white, anchor: 'left' });
    var f2 = S.tex([-4.6, 2.8], 'AB = \\sqrt{' + (d[0]) + '^2 + ' + (d[1]) + '^2} = ' + S.fmt(len, 2), { color: K.yellow, anchor: 'left' });
    var f3 = S.tex([-4.6, 1.8], 'M\\left(\\tfrac{' + A0[0] + '+' + B0[0] + '}{2};\\ \\tfrac{' + A0[1] + '+' + B0[1] + '}{2}\\right) = (' + S.fmt(M0[0], 0) + ';\\ ' + S.fmt(M0[1], 0) + ')', { color: K.yellow, anchor: 'left' });
    var lblLine = S.tex([-6.4, -3.6], '\\text{đường thẳng } AB', { color: K.grey, anchor: 'left' });
    var lblSeg = S.tex([-1.4, -0.3], '\\text{đoạn } AB', { color: K.yellow, anchor: 'left' });
    var lblRay = S.tex([4.4, 3.9], '\\text{tia } AB', { color: K.orange, anchor: 'left' });

    S.step('Hình học bắt đầu từ <b>điểm</b>: chỉ một vị trí, không có kích thước. Ta có hai điểm $A$ và $B$.',
      [S.create([A, B])]);
    S.step('Qua hai điểm phân biệt có <b>một và chỉ một</b> đường thẳng. Nó kéo dài vô hạn về cả hai phía.',
      [S.create(ln, { dur: 1.6 }), S.write(lblLine, { delay: 1.2 })]);
    S.step('Phần của đường thẳng nằm giữa $A$ và $B$ (kể cả hai đầu mút) là <b>đoạn thẳng</b> $AB$. Đoạn thẳng có độ dài.',
      [S.fadeOut(lblLine), S.create(seg, { dur: 1.2 }), S.write(lblSeg, { delay: 0.8 })]);
    S.step('Còn <b>tia</b> $AB$ có gốc $A$, đi qua $B$ rồi kéo dài mãi một phía. Gốc luôn viết trước.',
      [S.fadeOut(lblSeg), S.create(ray, { dur: 1.4 }), S.write(lblRay, { delay: 1 })]);
    S.step('Hai tia chung gốc tạo thành một <b>góc</b>. Thêm tia $AC$: góc $\\widehat{BAC}$ có đỉnh $A$ ở giữa.',
      [S.fadeOut([ln, lblRay]), S.set(seg, { opacity: 0.35 }), S.create([C, rayC], { delay: 0.3 }), S.create(ang, { delay: 1 }), S.write(angTx, { delay: 1.2 })]);
    S.step('Mở rộng dần tia $AC$: góc nhọn, rồi góc vuông $90^\\circ$, góc tù, và cuối cùng góc bẹt $180^\\circ$ (hai tia đối nhau).',
      [S.write(angKind), S.set(phi, { v: 90 }, { dur: 2.2 }), S.set(phi, { v: 135 }, { dur: 1.5, delay: 3 }), S.set(phi, { v: 180 }, { dur: 1.5, delay: 5 })], { wait: 0.8 });
    S.step('Trở lại đoạn $AB$. <b>Trung điểm</b> $M$ nằm giữa $A$, $B$ và $MA = MB$.',
      [S.fadeOut([ray, rayC, C, ang, angTx, angKind]), S.set(seg, { opacity: 1 }), S.create(M, { delay: 0.6 }), S.create([t1, t2], { delay: 1.2 })]);
    S.step('Với tọa độ, độ dài và trung điểm tính được ngay. Ở đây $AB = ' + S.fmt(len, 2) + '$ và $M(' + S.fmt(M0[0], 0) + ';\\ ' + S.fmt(M0[1], 0) + ')$.',
      [S.write(f1), S.write(f2, { delay: 1.2 }), S.write(f3, { delay: 2.4 }), S.indicate(seg, { delay: 3.6 })], { wait: 1.2 });
  }
});
