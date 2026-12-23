/* Hoạt hình ch08 bài 7: mọi hình bị nhân diện tích với |det A|. */
GeoAnim.register('ch08_co_gian', {
  bbox: [-8, 5, 8, -5], axes: true, grid: true,
  build: function (S, K) {
    var m = [S.value(1), S.value(0), S.value(0), S.value(1)];
    function M(p) { return [m[0].s.v * p[0] + m[1].s.v * p[1], m[2].s.v * p[0] + m[3].s.v * p[1]]; }
    function det() { return m[0].s.v * m[3].s.v - m[1].s.v * m[2].s.v; }
    function to(a, b, c, d, o) { return [a, b, c, d].map(function (x, i) { return S.set(m[i], { v: x }, o); }); }
    var cells = [], i, j;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) (function (i, j) {
      cells.push(S.polygon(function () { return [M([i, j]), M([i + 1, j]), M([i + 1, j + 1]), M([i, j + 1])]; }, { color: K.blue, fill: K.blue, fillOpacity: (i + j) % 2 ? 0.2 : 0.4, width: 2 }));
    })(i, j);
    var blob = [];
    for (i = 0; i < 60; i++) { var a = i * Math.PI / 30, r = 0.9 + 0.25 * Math.sin(3 * a); blob.push([-2 + r * Math.cos(a), 1 + r * Math.sin(a)]); }
    var bl = [[K.pink, false], [K.red, true]].map(function (c) {
      return S.polygon(function () { return blob.map(M); }, { color: c[0], fill: c[0], fillOpacity: 0.35, width: 3, visible: function () { return (det() < 0) === c[1]; } });
    });
    var d = S.tex([-5.6, 4.1], function () { return '\\det = ' + S.fmt(det(), 2); }, { color: K.yellow, size: 1.3 });
    var t1 = S.tex([4.8, 4.1], function () { return '\\text{diện tích 4 ô} = ' + S.fmt(4 * Math.abs(det()), 2); }, { color: K.blue, size: 1.1 });
    var fin = S.tex([1.6, -3.9], '\\text{diện tích ảnh} = |\\det A| \\cdot \\text{diện tích gốc}', { color: K.yellow, size: 1.15 });

    S.step('Bốn ô vuông đơn vị (diện tích $4$) và một hình cong bất kỳ.', [S.create(cells), S.create(bl, { delay: 0.6 }), S.write(d, { delay: 1.2 }), S.write(t1, { delay: 1.4 })]);
    S.step('Nhân mọi điểm với $A = \\begin{bmatrix} 2 & 1 \\\\ 0 & 1{,}5 \\end{bmatrix}$. Mỗi ô vuông thành một hình bình hành diện tích $3$.', to(2, 1, 0, 1.5, { dur: 2.4 }), { wait: 1 });
    S.step('Hình cong được lát bằng vô số ô nhỏ, ô nào cũng phóng $3$ lần, nên cả hình cũng phóng $3$ lần.', [S.indicate(bl), S.indicate(t1, { delay: 0.8 })]);
    S.step('Bóp ma trận lại: $\\det$ càng gần $0$, ảnh càng mỏng.', to(1, 1, 0.5, 0.75, { dur: 2.2 }), { wait: 0.6 });
    S.step('Với $\\det A < 0$, hình bị <b>lật mặt</b> (chuyển đỏ), còn diện tích vẫn nhân với $|\\det A|$.', to(-1.5, 0, 0, 1.5, { dur: 2.4 }), { wait: 0.8 });
    S.step('Định thức chính là <b>hệ số co giãn diện tích</b> (có dấu).', [S.write(fin), S.indicate(fin, { delay: 1.4 })], { wait: 1 });
  }
});
