/* Hoạt hình ch10 bài 5: phép vị tự tâm I tỉ số k */
GeoAnim.register('ch10_vi_tu', {
  bbox: [-8.5, 5.6, 8.5, -5.2],
  grid: true,
  build: function (S, K) {
    var I = [-2, -1.5], P0 = [[0, 0], [2, 0], [1, 1.5]];
    var k = S.value(1);
    function dil(p, kk) { return [I[0] + kk * (p[0] - I[0]), I[1] + kk * (p[1] - I[1])]; }
    function cur(p) { return dil(p, k.s.v); }
    function area(t) { return Math.abs((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1])) / 2; }
    var S0 = area(P0), IA = Math.hypot(P0[0][0] - I[0], P0[0][1] - I[1]);
    var tri = S.polygon(P0, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var Ip = S.point(I, { color: K.yellow, label: 'I', labelDir: [-0.4, -0.4] });
    var A = S.point(P0[0], { color: K.blue, label: 'A', labelDir: [0.1, -0.5] });
    var B = S.point(P0[1], { color: K.blue, label: 'B', labelDir: [0.1, -0.5] });
    var C = S.point(P0[2], { color: K.blue, label: 'C', labelDir: [-0.45, 0.2] });
    var rays = P0.map(function (p) { return S.line(Ip, p, { color: K.grey, dash: 6, width: 1.5 }); });
    var img = S.polygon(function () { return P0.map(cur); }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var Ap = S.point(function () { return cur(P0[0]); }, { color: K.orange, label: "A'", labelDir: [0.1, -0.55] });
    var Bp = S.point(function () { return cur(P0[1]); }, { color: K.orange, label: "B'", labelDir: [0.35, -0.3] });
    var Cp = S.point(function () { return cur(P0[2]); }, { color: K.orange, label: "C'", labelDir: [0.1, 0.5] });
    var def = S.tex([-4.6, 4.7], '\\overrightarrow{IM\'} = k\\,\\overrightarrow{IM}', { color: K.yellow, size: 1.3 });
    var ro = S.tex([-6.2, 3.5], function () { var kk = k.s.v; return 'k = ' + S.fmt(kk, 1); }, { color: K.yellow, size: 1.3 });
    var r1 = S.tex([-6.2, 2.5], function () { return 'IA\' / IA = ' + S.fmt(Math.hypot(cur(P0[0])[0] - I[0], cur(P0[0])[1] - I[1]) / IA, 1); }, { color: K.white, size: 1.0 });
    var r2 = S.tex([-6.2, 1.5], function () { return 'S\' / S = ' + S.fmt(area(P0.map(cur)) / S0, 2); }, { color: K.purple, size: 1.0 });
    var sq = S.tex([-6.2, 0.5], 'S\' = k^2\\,S', { color: K.purple, size: 1.2 });
    var fin = S.tex([-4.2, -4.5], 'V_{(I,k)}:\\; M\' = I + k\\,(M - I)', { color: K.white, size: 1.1 });

    S.step('Cho tam giác $ABC$ và một điểm $I$ gọi là <b>tâm vị tự</b>. Ta sẽ "phóng" hình qua $I$ như máy chiếu.',
      [S.create(tri, { dur: 1.2 }), S.lag([S.create(Ip), S.create(A), S.create(B), S.create(C)], 0.25)]);
    S.step('Mỗi điểm $M$ ứng với $M\'$ trên tia $IM$ sao cho $\\overrightarrow{IM\'} = k\\,\\overrightarrow{IM}$. Các tia từ $I$ qua $A$, $B$, $C$ hiện ra.',
      [S.create(rays, { dur: 1.2 }), S.write(def, { delay: 0.8 })]);
    S.step('Với $k = 2$: mỗi đỉnh bị đẩy ra xa $I$ gấp đôi, $IA\' = 2\\,IA$. Hình ảnh <b>đồng dạng</b> với hình gốc nhưng to gấp đôi.',
      [S.fadeIn([img, Ap, Bp, Cp], { dur: 0.6 }), S.write([ro, r1], { delay: 0.5 }), S.set(k, { v: 2 }, { dur: 3, delay: 0.7 })], { wait: 0.5 });
    S.step('Diện tích thì sao? Cạnh gấp đôi nên diện tích gấp $2^2 = 4$ lần: $S\' = k^2 S$.',
      [S.write(r2), S.write(sq, { delay: 0.8 }), S.indicate(img, { color: K.purple, dur: 1.2, delay: 1 })], { wait: 0.5 });
    S.step('Cho $k$ nhỏ dần: với $k = 0{,}6$ ($|k| < 1$) hình <b>thu nhỏ</b> lại về phía $I$.',
      [S.set(k, { v: 0.6 }, { dur: 3 })], { wait: 0.5 });
    S.step('Cho $k$ âm, $k = -1$: ảnh nằm ở <b>phía bên kia</b> $I$, ngược lại hẳn với hình gốc. Khi $k = -1$ đó chính là phép đối xứng tâm $I$.',
      [S.set(k, { v: -1 }, { dur: 3.5 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> phép vị tự giữ nguyên góc và hình dạng, nhưng nhân độ dài với $|k|$ và diện tích với $k^2$. Nó không phải phép dời hình khi $|k| \\ne 1$.',
      [S.set(k, { v: 2 }, { dur: 2.5 }), S.write(fin, { delay: 2.6 }), S.indicate(img, { color: K.yellow, dur: 1.2, delay: 2.8 })], { wait: 1.5 });
  }
});
