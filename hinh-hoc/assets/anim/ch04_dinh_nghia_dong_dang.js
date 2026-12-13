/* Hoạt hình ch04: phép đồng dạng = phép vị tự rồi phép dời hình; tỉ số cạnh k, diện tích k^2 */
GeoAnim.register('ch04_dinh_nghia_dong_dang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-6.2, -3.4];
    var A = [-4.7, -2.9], B = [-2.7, -3.4], C = [-3.7, -1.0];
    var tk = S.value(1), tp = S.value(0);
    function img(P) {
      var k = tk.s.v, a = tp.s.v * Math.PI / 180;
      var x = k * (P[0] - O[0]), y = k * (P[1] - O[1]);
      return [O[0] + x * Math.cos(a) - y * Math.sin(a), O[1] + x * Math.sin(a) + y * Math.cos(a)];
    }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function area(p, q, r) { return Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2; }
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.3, -0.35] });
    var tri = S.polygon([A, B, C], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var pa = S.point(A, { color: K.blue, label: 'A', labelDir: [-0.4, 0.1] });
    var pb = S.point(B, { color: K.blue, label: 'B', labelDir: [0.1, -0.4] });
    var pc = S.point(C, { color: K.blue, label: 'C', labelDir: [-0.4, 0.2] });
    var A2 = S.point(function () { return img(A); }, { color: K.yellow, label: "A'", labelDir: [-0.45, 0.15] });
    var B2 = S.point(function () { return img(B); }, { color: K.yellow, label: "B'", labelDir: [0.2, -0.4] });
    var C2 = S.point(function () { return img(C); }, { color: K.yellow, label: "C'", labelDir: [0.1, 0.4] });
    var tri2 = S.polygon(function () { return [img(A), img(B), img(C)]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.18, width: 3 });
    var rays = [A, B, C].map(function (P) {
      return S.line(O, function () { return img(P); }, { color: K.grey, width: 1.5, dash: 6 });
    });
    var angA = S.angle(B, A, C, { r: 0.5, color: K.blue, fill: K.blue });
    var angA2 = S.angle(B2, A2, C2, { r: 0.8, color: K.yellow, fill: K.yellow });
    var X = 4.2;
    var tK = S.tex([X, 3.8], function () { return 'k = ' + S.fmt(tk.s.v, 2); }, { color: K.orange, size: 1.2 });
    var tR1 = S.tex([X, 2.5], function () { return "\\dfrac{A'B'}{AB} = " + S.fmt(dist(img(A), img(B)) / dist(A, B), 2); }, { color: K.yellow });
    var tR2 = S.tex([X, 1.3], function () { return "\\dfrac{B'C'}{BC} = " + S.fmt(dist(img(B), img(C)) / dist(B, C), 2); }, { color: K.yellow });
    var tR3 = S.tex([X, 0.1], function () { return "\\dfrac{C'A'}{CA} = " + S.fmt(dist(img(C), img(A)) / dist(C, A), 2); }, { color: K.yellow });
    var tAng = S.tex([X, -1.3], function () { return "\\hat A' = " + S.fmt(angA2.measure(), 1) + '^\\circ = \\hat A'; }, { color: K.green });
    var tS = S.tex([X, -2.8], function () {
      return "\\dfrac{S'}{S} = " + S.fmt(area(img(A), img(B), img(C)) / area(A, B, C), 2) + ' = k^2';
    }, { color: K.purple, size: 1.05 });
    var tSim = S.tex([X, -4.1], "\\triangle A'B'C' \\backsim \\triangle ABC", { color: K.white, size: 1.1 });

    S.step('Lấy một tam giác $ABC$ và một điểm $O$ làm tâm. Ta sẽ phóng to nó rồi xem điều gì được giữ nguyên.',
      [S.create(Op), S.create(tri, { delay: 0.3, dur: 1.4 }), S.lag([S.create(pa), S.create(pb), S.create(pc)], 0.2, 1)]);
    S.step('<b>Phép vị tự</b> tâm $O$ tỉ số $k$: mỗi điểm $M$ chạy trên tia $OM$ tới $M\'$ sao cho $\\overrightarrow{OM\'} = k\\,\\overrightarrow{OM}$.',
      [S.fadeIn(rays, { dur: 1 }), S.create([A2, B2, C2], { delay: 0.5 }), S.create(tri2, { delay: 0.5 }), S.write(tK, { delay: 1 })]);
    S.step('Tăng $k$ từ 1 lên 2: ảnh $A\'B\'C\'$ to dần, mọi cạnh đều dài gấp đôi.',
      [S.set(tk, { v: 2 }, { dur: 2.5 }), S.write(tR1, { delay: 1 }), S.write(tR2, { delay: 1.3 }), S.write(tR3, { delay: 1.6 })], { wait: 0.5 });
    S.step('Các góc không đổi, còn ba tỉ số cạnh luôn bằng nhau: đó là hai tam giác <b>đồng dạng</b> với tỉ số đồng dạng $k$.',
      [S.create(angA), S.create(angA2, { delay: 0.4 }), S.write(tAng, { delay: 0.8 }), S.write(tSim, { delay: 1.3 })]);
    S.step('Đổi $k$ thì ba tỉ số cùng đổi theo, nhưng vẫn bằng nhau, và bằng $k$.',
      [S.set(tk, { v: 1.4 }, { dur: 1.6 }), S.set(tk, { v: 2.4 }, { dur: 1.8, delay: 2 }), S.set(tk, { v: 2 }, { dur: 1.2, delay: 4 })], { wait: 0.5 });
    S.step('Quay ảnh quanh $O$ là một <b>phép dời hình</b>: hình xoay đi nhưng độ dài và góc vẫn thế. Vậy phép vị tự rồi phép dời hình vẫn cho hình đồng dạng.',
      [S.set(tp, { v: 40 }, { dur: 2.5 }), S.set(tp, { v: 15 }, { dur: 1.5, delay: 2.7 })], { wait: 0.5 });
    S.step('Còn diện tích? Đáy và chiều cao đều nhân $k$, nên diện tích nhân $k^2$. Với $k = 2$ ta được $4$ lần.',
      [S.write(tS), S.indicate(tS, { delay: 0.8 })]);
    S.step('<b>Tổng kết:</b> hai hình đồng dạng tỉ số $k$ thì cạnh, chu vi tỉ lệ $k$; góc bằng nhau; diện tích tỉ lệ $k^2$.',
      [S.indicate(tK), S.indicate(tR1, { delay: 0.4 }), S.indicate(tS, { delay: 0.8 })], { wait: 1.2 });
  }
});
