/* Hoạt hình ch01: phép vị tự — IM' = k.IM, đồng dạng, diện tích nhân k^2 */
GeoAnim.register('ch01_vi_tu', {
  bbox: [-8, 5, 8, -5],
  grid: false, axes: false,
  build: function (S, K) {
    var I = [-1, -1], P = { A: [1, 0], B: [3, 0], C: [1, 1.5] };
    var k = S.value(1);
    function f(p) { return [I[0] + k.s.v * (p[0] - I[0]), I[1] + k.s.v * (p[1] - I[1])]; }
    var S0 = 0.5 * Math.abs((P.B[0] - P.A[0]) * (P.C[1] - P.A[1]) - (P.B[1] - P.A[1]) * (P.C[0] - P.A[0]));
    var cI = S.point(I, { color: K.white, r: 5, label: 'I', labelDir: [-0.4, -0.4] });
    var tri = S.polygon([P.A, P.B, P.C], { color: K.blue, fill: K.blue, fillOpacity: 0.25 });
    var pA = S.point(P.A, { color: K.blue, label: 'A', labelDir: [0.1, -0.5] });
    var pB = S.point(P.B, { color: K.blue, label: 'B', labelDir: [0.1, -0.5] });
    var pC = S.point(P.C, { color: K.blue, label: 'C', labelDir: [-0.4, 0.4] });
    var img = S.polygon(function () { return [f(P.A), f(P.B), f(P.C)]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.25 });
    var qA = S.point(function () { return f(P.A); }, { color: K.orange, label: "A'", labelDir: [0.45, 0.3] });
    var qB = S.point(function () { return f(P.B); }, { color: K.orange, label: "B'", labelDir: [0.1, -0.5] });
    var qC = S.point(function () { return f(P.C); }, { color: K.orange, label: "C'", labelDir: [-0.1, 0.5] });
    var lA = S.line(I, P.A, { color: K.muted, width: 1.5, dash: 6 });
    var lB = S.line(I, P.B, { color: K.muted, width: 1.5, dash: 6 });
    var lC = S.line(I, P.C, { color: K.muted, width: 1.5, dash: 6 });
    var kTx = S.tex([-4.6, 3.6], function () { return 'k = ' + S.fmt(k.s.v, 2); }, { color: K.yellow, size: 1.2 });
    var rel = S.tex([-4.6, 2.7], "\\overrightarrow{IM'} = k\\,\\overrightarrow{IM}", { color: K.white });
    var lenTx = S.tex([-4.6, 1.8], function () { var d = Math.hypot(P.B[0] - P.A[0], P.B[1] - P.A[1]); return "A'B' = " + S.fmt(Math.abs(k.s.v) * d, 2) + '\\ \\ (AB = ' + S.fmt(d, 2) + ')'; }, { color: K.orange, size: 0.9 });
    var areaTx = S.tex([-4.6, 0.9], function () { return "S' = k^2 S = " + S.fmt(k.s.v * k.s.v * S0, 2) + '\\ \\ (S = ' + S.fmt(S0, 2) + ')'; }, { color: K.orange, size: 0.9 });
    var kind = S.text([-4.6, 0.1], function () { var a = Math.abs(k.s.v), kk = k.s.v; return Math.abs(kk - 1) < 0.02 ? 'k = 1: đồng nhất' : kk < 0 ? 'k < 0: ngược phía so với tâm' : a > 1 ? 'k > 1: phóng to' : 'thu nhỏ'; }, { color: K.yellow, size: 0.9 });
    var summ = S.tex([-4.6, -0.7], "A'B' = |k|\\,AB,\\quad S' = k^2 S", { color: K.yellow, size: 1.05 });

    S.step('Cho tâm $I$ và tam giác $ABC$. Phép vị tự sẽ "kéo giãn" hình từ tâm $I$ với một tỉ số $k$.',
      [S.create(cI), S.create(tri, { delay: 0.5, dur: 1.2 }), S.create([pA, pB, pC], { delay: 1 })]);
    S.step('Nối $I$ với từng đỉnh. Ảnh của mỗi điểm nằm trên tia này: <b>$\\overrightarrow{IM\'} = k\\,\\overrightarrow{IM}$</b>.',
      [S.create([lA, lB, lC], { dur: 1.2 }), S.write(rel, { delay: 1 })]);
    S.step('Với $k = 2$: $IA\' = 2\\,IA$. Mỗi đỉnh bị đẩy ra xa $I$ gấp đôi, tam giác ảnh to gấp đôi nhưng <b>đồng dạng</b> với $ABC$.',
      [S.create([img, qA, qB, qC], { delay: 0.2 }), S.write(kTx, { delay: 0.5 }), S.set(k, { v: 2 }, { dur: 2.2, delay: 0.6 }), S.write(lenTx, { delay: 2 })], { wait: 0.8 });
    S.step('Các đường thẳng $AA\'$, $BB\'$, $CC\'$ luôn <b>đồng quy</b> tại tâm $I$. Diện tích nhân với $k^2$: ở đây gấp 4 lần.',
      [S.write(areaTx), S.indicate(cI, { delay: 0.5 }), S.indicate(img, { delay: 1 })], { wait: 0.8 });
    S.step('Thu nhỏ: cho $k$ giảm xuống $0{,}5$. Ảnh co lại về phía $I$, độ dài và diện tích đổi theo.',
      [S.set(k, { v: 0.5 }, { dur: 2.8 }), S.write(kind, { delay: 1 })], { wait: 0.8 });
    S.step('Khi $k < 0$, ảnh nằm <b>phía bên kia</b> tâm $I$: $I$ nằm giữa $M$ và $M\'$ (ảnh ngược chiều quay).',
      [S.set(k, { v: -1.2 }, { dur: 3.2 })], { wait: 1 });
    S.step('Tổng kết: phép vị tự $V_{(I,k)}$ giữ góc, nhân độ dài với $|k|$ và diện tích với $k^2$.',
      [S.write(summ), S.indicate(summ, { delay: 1 }), S.indicate(img, { delay: 1.2 })], { wait: 3.5 });
  }
});
