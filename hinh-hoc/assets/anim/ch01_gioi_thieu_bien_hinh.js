/* Hoạt hình ch01: giới thiệu phép biến hình — phép dời hình giữ độ dài, phép vị tự giữ góc, kéo xiên làm méo */
GeoAnim.register('ch01_gioi_thieu_bien_hinh', {
  bbox: [-8, 5, 8, -5],
  grid: true, axes: false,
  build: function (S, K) {
    var A0 = [-3, -1], B0 = [0, -1], C0 = [-2, 1];
    var I = [-5, -3.5], k = 1.6, sh = 0.9, v = [5, -1];
    var tT = S.value(0), tK = S.value(0), tS = S.value(0);
    function ang(P, Q, R) { var a = Math.atan2(P[1] - Q[1], P[0] - Q[0]), b = Math.atan2(R[1] - Q[1], R[0] - Q[0]); var d = Math.abs(a - b) * 180 / Math.PI; return d > 180 ? 360 - d : d; }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function T(P) { return [P[0] + tT.s.v * v[0], P[1] + tT.s.v * v[1]]; }
    function Kf(P) { var kk = 1 + tK.s.v * (k - 1); return [I[0] + kk * (P[0] - I[0]), I[1] + kk * (P[1] - I[1])]; }
    function Sf(P) { return [P[0] + tS.s.v * sh * (P[1] - A0[1]), P[1]]; }
    var base = S.polygon([A0, B0, C0], { color: K.blue, fill: K.blue, fillOpacity: 0.25 });
    var pA = S.point(A0, { color: K.blue, label: 'A', labelDir: [-0.4, -0.4] });
    var pB = S.point(B0, { color: K.blue, label: 'B', labelDir: [0.1, -0.5] });
    var pC = S.point(C0, { color: K.blue, label: 'C', labelDir: [-0.2, 0.45] });
    var M = S.point([-1.7, -0.3], { color: K.yellow, label: 'M', labelDir: [-0.4, 0.15] });
    var Mi = S.point(function () { return T([-1.7, -0.3]); }, { color: K.yellow, label: "M'", labelDir: [0.4, 0.4] });
    var arrM = S.arrow(M, Mi, { color: K.yellow, width: 2.5 });
    var imT = S.polygon(function () { return [T(A0), T(B0), T(C0)]; }, { color: K.green, fill: K.green, fillOpacity: 0.25 });
    var imK = S.polygon(function () { return [Kf(A0), Kf(B0), Kf(C0)]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.25 });
    var imS = S.polygon(function () { return [Sf(A0), Sf(B0), Sf(C0)]; }, { color: K.red, fill: K.red, fillOpacity: 0.25 });
    var cI = S.point(I, { color: K.white, r: 4, label: 'I', labelDir: [-0.4, 0.3] });
    var rule = S.tex([3, -3.6], 'F(x;y) = (x+5;\\ y-1)', { color: K.yellow });
    var mT = S.tex([3, -4.4], function () { return "A'B' = " + S.fmt(dist(T(A0), T(B0)), 2) + ' = AB'; }, { color: K.green });
    var mK = S.tex([3, -3.6], function () { return "A'B' = " + S.fmt(dist(Kf(A0), Kf(B0)), 2) + '\\ \\ (AB = ' + S.fmt(dist(A0, B0), 2) + ')'; }, { color: K.orange, anchor: 'center' });
    var gK = S.tex([3, -4.4], function () { return "\\widehat{C'A'B'} = " + S.fmt(ang(Kf(C0), Kf(A0), Kf(B0)), 1) + '^\\circ\\ (= \\widehat{CAB})'; }, { color: K.orange });
    var gS = S.tex([3, -4.4], function () { return "\\widehat{C'A'B'} = " + S.fmt(ang(Sf(C0), Sf(A0), Sf(B0)), 1) + '^\\circ'; }, { color: K.red });
    var gS0 = S.tex([3, -3.6], function () { return '\\widehat{CAB} = ' + S.fmt(ang(C0, A0, B0), 1) + '^\\circ'; }, { color: K.blue });
    var sum1 = S.tex([3, 1.8], '\\text{dời hình: giữ độ dài}', { color: K.green });
    var sum2 = S.tex([3, 0.8], '\\text{vị tự: giữ góc, đổi độ dài}', { color: K.orange });
    var sum3 = S.tex([3, -0.2], '\\text{kéo xiên: méo hình}', { color: K.red });

    S.step('Đây là tam giác $ABC$. Một <b>phép biến hình</b> sẽ "đưa" mọi điểm của mặt phẳng sang vị trí mới.',
      [S.create(base, { dur: 1.4 }), S.create([pA, pB, pC], { delay: 0.8 })]);
    S.step('Quy tắc: mỗi điểm $M$ có <b>đúng một</b> ảnh $M\'$. Ví dụ $F(x;y) = (x+5;\\ y-1)$ đưa $M$ sang $M\'$.',
      [S.create(M), S.write(rule, { delay: 0.6 }), S.create(Mi, { delay: 1.4 }), S.create(arrM, { delay: 1.6 }), S.set(tT, { v: 1 }, { dur: 1.2, delay: 1.2 })]);
    S.step('Áp dụng cho cả tam giác: ảnh $A\'B\'C\'$ vẫn có các cạnh <b>bằng</b> cạnh cũ. Phép biến hình giữ khoảng cách như vậy gọi là <b>phép dời hình</b>.',
      [S.fadeOut([rule, M, Mi, arrM]), S.set(tT, { v: 0 }, { dur: 0.01 }), S.create(imT, { delay: 0.3 }), S.set(tT, { v: 1 }, { dur: 1.6, delay: 0.8 }), S.write(mT, { delay: 2.2 })], { wait: 1 });
    S.step('Bây giờ phóng to tâm $I$, tỉ số $k = ' + S.fmt(k, 1) + '$. Hình dạng giữ nguyên nhưng kích thước đổi: đây <b>không</b> phải phép dời hình.',
      [S.fadeOut([imT, mT]), S.create(cI, { delay: 0.4 }), S.create(imK, { delay: 0.6 }), S.set(tK, { v: 1 }, { dur: 2, delay: 1 }), S.write(mK, { delay: 2.2 })], { wait: 0.8 });
    S.step('Dù độ dài đổi, các <b>góc</b> vẫn giữ nguyên: đó là điểm khác biệt với phép làm méo hình ở bước sau.',
      [S.write(gK)], { wait: 0.8 });
    S.step('Còn <b>kéo xiên</b> $(x;y) \\to (x + 0{,}9\\,(y+1);\\ y)$ làm góc thay đổi: hình bị méo, mất cả hình dạng.',
      [S.fadeOut([imK, mK, gK, cI]), S.write(gS0, { delay: 0.3 }), S.create(imS, { delay: 0.4 }), S.set(tS, { v: 1 }, { dur: 2.2, delay: 1 }), S.write(gS, { delay: 2.4 })], { wait: 1 });
    S.step('Tổng kết: <b>phép dời hình</b> giữ độ dài và góc; <b>phép vị tự</b> giữ góc; còn lại có thể làm méo hình.',
      [S.fadeOut([imS, gS, gS0, base, pA, pB, pC]), S.write(sum1, { delay: 0.5 }), S.write(sum2, { delay: 1.3 }), S.write(sum3, { delay: 2.1 }), S.indicate(sum1, { delay: 3 })], { wait: 1 });
  }
});
