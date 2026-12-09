/* Hoạt hình ch10 bài 1: phép biến hình, phép dời hình và phép không dời hình */
GeoAnim.register('ch10_gioi_thieu_bien_hinh', {
  bbox: [-9, 5.6, 9, -5.4],
  grid: true,
  build: function (S, K) {
    var P0 = [[-7, -1], [-4, -1], [-7, 1]], v = [9, 1];
    function add(p, w) { return [p[0] + w[0], p[1] + w[1]]; }
    var T = P0.map(function (p) { return add(p, v); });                 // ảnh qua tịnh tiến
    var G = [T[0], [T[0][0] + 6, T[0][1]], [T[0][0], T[0][1] + 2]];     // co giãn theo Ox, hệ số 2
    var D = [T[0], [T[0][0] + 6, T[0][1]], [T[0][0], T[0][1] + 4]];     // vị tự tâm A', tỉ số 2
    function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    function area(t) { return Math.abs((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1])) / 2; }
    function per(P, u) {                                                // điểm trên chu vi tam giác, u thuộc [0, 3]
      var i = Math.min(2, Math.floor(u)), f = u - i, a = P[i], b = P[(i + 1) % 3];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
    function perPts(P, u) {
      var out = [P[0]], i;
      for (i = 1; i <= Math.floor(u) && i <= 3; i++) out.push(P[i % 3]);
      out.push(per(P, u));
      return out;
    }
    var mu = S.value(0);
    var tri = S.polygon(P0, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var A = S.point(P0[0], { color: K.blue, label: 'A', labelDir: [-0.4, -0.4] });
    var B = S.point(P0[1], { color: K.blue, label: 'B', labelDir: [0.3, -0.4] });
    var C = S.point(P0[2], { color: K.blue, label: 'C', labelDir: [-0.4, 0.3] });
    var M = S.point(function () { return per(P0, mu.s.v); }, { color: K.yellow, label: 'M', labelDir: [-0.4, 0.35] });
    var Mp = S.point(function () { return add(per(P0, mu.s.v), v); }, { color: K.orange, label: "M'", labelDir: [0.1, 0.45] });
    var link = S.arrow(M, Mp, { color: K.grey, dash: 6, width: 2 });
    var trace = S.path(function () { return perPts(P0, Math.max(mu.s.v, 0.001)).map(function (p) { return add(p, v); }); }, { color: K.orange, width: 4 });
    var img = S.polygon(T, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var Ap = S.point(T[0], { color: K.orange, label: "A'", labelDir: [-0.45, -0.4] });
    var Bp = S.point(T[1], { color: K.orange, label: "B'", labelDir: [0.3, -0.4] });
    var Cp = S.point(T[2], { color: K.orange, label: "C'", labelDir: [-0.45, 0.3] });
    var m1 = S.tex([0, -3.3], 'AB = ' + d(P0[0], P0[1]) + '\\;\\longrightarrow\\; A\'B\' = ' + d(T[0], T[1]), { color: K.white, size: 1.2 });
    var m2 = S.tex([0, -4.5], 'S = ' + area(P0) + '\\;\\longrightarrow\\; S\' = ' + area(T), { color: K.white, size: 1.2 });
    var rule = S.tex([-5.5, 4.6], 'M \\longmapsto M\' = F(M)', { color: K.yellow, size: 1.3 });

    S.step('Cho tam giác $ABC$. Một <b>phép biến hình</b> $F$ là một quy tắc: mỗi điểm $M$ của mặt phẳng ứng với đúng một điểm $M\'$.',
      [S.create(tri, { dur: 1.3 }), S.lag([S.create(A), S.create(B), S.create(C)], 0.25), S.write(rule, { delay: 1.2 })]);
    S.step('Cho $M$ chạy dọc chu vi tam giác: điểm ảnh $M\'$ vẽ ra hình mới. Đó là <b>ảnh</b> của tam giác; $M$ gọi là <b>tạo ảnh</b> của $M\'$.',
      [S.create([M, Mp]), S.fadeIn([link, trace], { delay: 0.4 }), S.set(mu, { v: 3 }, { dur: 5, delay: 0.6, ease: 'linear' }), S.fadeIn(img, { delay: 5.4 }), S.create([Ap, Bp, Cp], { delay: 5.4 }), S.fadeOut([M, Mp, link, trace], { delay: 5.6 })], { wait: 0.5 });
    S.step('Ở đây $F$ chỉ trượt hình đi một đoạn. So sánh: $AB$ và $A\'B\'$ bằng nhau, diện tích cũng bằng nhau. Phép biến hình giữ nguyên khoảng cách gọi là <b>phép dời hình</b>.',
      [S.write(m1), S.write(m2, { delay: 0.8 })], { wait: 1 });
    S.step('Thử một quy tắc khác: kéo giãn theo chiều ngang, $(x;y) \\to (2x;y)$. Cạnh $AB$ dài gấp đôi, diện tích gấp đôi, còn hình bị <b>méo</b>: không phải phép dời hình.',
      [S.transform(img, G, { dur: 2 }), S.move(Bp, G[1], { dur: 2 }), S.move(Cp, G[2], { dur: 2 }),
       S.retex(m1, 'AB = ' + d(P0[0], P0[1]) + '\\;\\longrightarrow\\; A\'B\' = ' + d(G[0], G[1]), { delay: 2 }), S.retex(m2, 'S = ' + area(P0) + '\\;\\longrightarrow\\; S\' = ' + area(G), { delay: 2 }),
       S.set([img, Ap, Bp, Cp], { color: K.red, fill: K.red }, { dur: 1.2, delay: 1 }), S.set(m1, { color: K.red }, { delay: 2 }), S.set(m2, { color: K.red }, { delay: 2 })]);
    S.step('Còn nếu phóng to đều theo mọi hướng (phép vị tự), hình giữ nguyên <b>hình dạng</b> nhưng đổi kích thước: độ dài nhân 2, diện tích nhân 4.',
      [S.transform(img, D, { dur: 2 }), S.move(Cp, D[2], { dur: 2 }), S.set([img, Ap, Bp, Cp], { color: K.purple, fill: K.purple }, { dur: 1.2 }),
       S.retex(m1, 'AB = ' + d(P0[0], P0[1]) + '\\;\\longrightarrow\\; A\'B\' = ' + d(D[0], D[1]), { delay: 2 }), S.retex(m2, 'S = ' + area(P0) + '\\;\\longrightarrow\\; S\' = ' + area(D), { delay: 2 }),
       S.set(m1, { color: K.purple }, { delay: 2 }), S.set(m2, { color: K.purple }, { delay: 2 })]);
    S.step('<b>Tổng kết:</b> tịnh tiến, quay, đối xứng trục là phép dời hình ($M\'N\' = MN$). Vị tự giữ góc nhưng đổi độ dài. Các bài sau sẽ xét từng phép.',
      [S.indicate(img, { color: K.yellow, dur: 1.2 }), S.set(m1, { color: K.yellow }, { delay: 0.5 }), S.set(m2, { color: K.yellow }, { delay: 0.5 })], { wait: 1.5 });
  }
});
