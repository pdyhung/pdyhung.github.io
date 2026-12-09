/* Hoạt hình ch03 bài 2: điểm đối xứng, gấp hình theo trục, đếm trục đối xứng */
GeoAnim.register('ch03_truc_doi_xung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function lg(list, gap, base) { var l = S.lag(list, gap); l.forEach(function (a) { a.delay = (a.delay || 0) + base; }); return l; }
    var cx = -4.2, X = -0.4, PI = Math.PI;
    var tp = S.value(0), tf = S.value(0), tr = S.value(0);
    function ax(p, q, e) { var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy); dx /= L; dy /= L; return [[p[0] - e * dx, p[1] - e * dy], [q[0] + e * dx, q[1] + e * dy]]; }
    function seg(pq, col) { return S.segment(pq[0], pq[1], { color: col || K.yellow, width: 2.5, dash: 9 }); }

    /* 1-2. điểm đối xứng */
    var dAx = S.segment([cx, -3.4], [cx, 3.6], { color: K.yellow, width: 2.5, dash: 9 });
    var dLab = S.tex([cx + 0.35, 3.9], 'd', { color: K.yellow });
    var P = S.point(function () { return [cx - 2.2 + 0.8 * Math.cos(tp.s.v), 1.2 + 1.3 * Math.sin(tp.s.v)]; }, { color: K.blue, label: 'P', labelDir: [-0.4, 0.35] });
    var Q = S.point(function () { return [cx + 2.2 - 0.8 * Math.cos(tp.s.v), 1.2 + 1.3 * Math.sin(tp.s.v)]; }, { color: K.orange, label: "P'", labelDir: [0.45, 0.35] });
    var M = S.point(function () { return [cx, 1.2 + 1.3 * Math.sin(tp.s.v)]; }, { color: K.yellow, r: 4, label: 'M', labelDir: [0.35, -0.4] });
    var T = S.point(function () { return [cx, 2.2 + 1.3 * Math.sin(tp.s.v)]; });
    var PQ = S.segment(P, Q, { color: K.white, width: 2.5 });
    var rt = S.angle(P, M, T, { r: 0.35, color: K.white, right: true });
    var tk = S.ticks(P, M, 1, { color: K.green }), tk2 = S.ticks(M, Q, 1, { color: K.green });
    var s1 = S.tex([X, 3.0], 'd \\text{ là trung trực của } PP\'', { color: K.yellow, anchor: 'left' });
    var s2 = S.tex([X, 1.6], 'PP\' \\perp d, \\quad MP = MP\'', { color: K.white, anchor: 'left' });

    /* 3-4. hình ngôi nhà, gấp đôi */
    var hp = [[cx, 3], [cx + 2.4, 0.8], [cx + 2.4, -2.2], [cx - 2.4, -2.2], [cx - 2.4, 0.8]];
    var house = S.polygon(hp, { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3.5 });
    var Lh = [[cx, 3], [cx - 2.4, 0.8], [cx - 2.4, -2.2], [cx, -2.2]];
    var right = S.polygon([[cx, 3], [cx + 2.4, 0.8], [cx + 2.4, -2.2], [cx, -2.2]], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 2 });
    var fold = S.polygon(function () { var c = Math.cos(PI * tf.s.v); return Lh.map(function (p) { return [cx + (p[0] - cx) * c, p[1]]; }); }, { color: K.green, fill: K.green, fillOpacity: 0.35, width: 2 });
    var s3 = S.tex([X, 2.4], '\\text{Hình có trục đối xứng } d', { color: K.yellow, anchor: 'left' });
    var s4 = S.text([X, 1.2], 'Gấp theo $d$: <b>hai nửa trùng khít</b>', { color: K.green, anchor: 'left' });

    /* 5-7. đếm trục */
    var rect = [[cx, 1.7], [cx + 2.5, 1.7], [cx + 2.5, -1.7], [cx - 2.5, -1.7], [cx - 2.5, 1.7]];
    var sq = [[cx, 1.9], [cx + 1.9, 1.9], [cx + 1.9, -1.9], [cx - 1.9, -1.9], [cx - 1.9, 1.9]];
    var h = 3.464, tri = [[cx, -1.7 + h], [cx + 1, -1.7 + h / 2], [cx + 2, -1.7], [cx - 2, -1.7], [cx - 1, -1.7 + h / 2]];
    var rAx = [seg([[cx, -2.4], [cx, 2.4]]), seg([[cx - 3.2, 0], [cx + 3.2, 0]])];
    var sAx = [seg([[cx, -2.6], [cx, 2.6]]), seg([[cx - 2.6, 0], [cx + 2.6, 0]]), seg(ax([cx - 1.9, 1.9], [cx + 1.9, -1.9], 0.6)), seg(ax([cx + 1.9, 1.9], [cx - 1.9, -1.9], 0.6))];
    var tv = [[cx - 2, -1.7], [cx + 2, -1.7], [cx, -1.7 + h]], mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    var tAx = [seg(ax(tv[2], mid(tv[0], tv[1]), 0.5)), seg(ax(tv[0], mid(tv[1], tv[2]), 0.5)), seg(ax(tv[1], mid(tv[0], tv[2]), 0.5))];
    var circ = S.circle([cx, 0], 2.3, { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3.5 });
    var dia = [];
    for (var i = 0; i < 6; i++) (function (a) { dia.push(S.segment([cx - 2.8 * Math.cos(a), -2.8 * Math.sin(a)], [cx + 2.8 * Math.cos(a), 2.8 * Math.sin(a)], { color: K.yellow, width: 2, dash: 9 })); })(i * PI / 6);
    var spin = S.segment(function () { var a = tr.s.v; return [cx - 2.8 * Math.cos(a), -2.8 * Math.sin(a)]; }, function () { var a = tr.s.v; return [cx + 2.8 * Math.cos(a), 2.8 * Math.sin(a)]; }, { color: K.red, width: 3 });
    var y0 = 3.2, ln = function (j, t, col) { return S.tex([X, y0 - 1.1 * j], t, { color: col || K.white, anchor: 'left', size: 1.05 }); };
    var n1 = ln(0, '\\text{Hình chữ nhật: } 2 \\text{ trục}'), n2 = ln(1, '\\text{Hình vuông: } 4 \\text{ trục}'),
        n3 = ln(2, '\\text{Tam giác đều: } 3 \\text{ trục}'), n4 = ln(3, '\\text{Đường tròn: } \\text{vô số trục}', K.yellow);
    var fin = S.tex([X + 4, -2.2], '\\text{Đa giác đều } n \\text{ cạnh: } n \\text{ trục}', { color: K.yellow, size: 1.05 });

    S.step('Cho đường thẳng $d$ và điểm $P$. Điểm $P\'$ <b>đối xứng</b> với $P$ qua $d$ khi $d$ là đường trung trực của đoạn $PP\'$.',
      [S.create(dAx), S.write(dLab, { delay: 0.5 }), S.create(P, { delay: 0.5 }), S.create(M, { delay: 1 }), S.create(Q, { delay: 1.4 }), S.create(PQ, { delay: 1.4 }), S.create(rt, { delay: 2.2 }), S.create([tk, tk2], { delay: 2.4 }), S.write(s1, { delay: 2 }), S.write(s2, { delay: 2.8 })], { wait: 0.5 });
    S.step('Cho $P$ đi chuyển: $P\'$ luôn ở phía bên kia, $PP\'$ luôn vuông góc với $d$ và $M$ luôn là trung điểm.',
      [S.set(tp, { v: 2 * PI }, { dur: 5, ease: 'inOut' })], { wait: 0.5 });
    S.step('Một hình có <b>trục đối xứng</b> $d$ nếu phép đối xứng qua $d$ biến hình thành chính nó. Ví dụ ngôi nhà này.',
      [S.fadeOut([P, Q, M, PQ, rt, tk, tk2, s1, s2], { dur: 0.7 }), S.create(house, { delay: 0.8, dur: 1.6 }), S.write(s3, { delay: 2 })], { wait: 0.5 });
    S.step('Gấp nửa bên trái theo $d$: nó <b>trùng khít</b> nửa bên phải. Đó là cách kiểm tra trục đối xứng.',
      [S.fadeIn(right, { dur: 0.5 }), S.fadeIn(fold, { dur: 0.5 }), S.set(tf, { v: 1 }, { dur: 2.4, delay: 0.8, ease: 'inOut' }), S.write(s4, { delay: 3 }), S.set(tf, { v: 0 }, { dur: 2, delay: 4.2, ease: 'inOut' })], { wait: 0.5 });
    S.step('Hình chữ nhật (không vuông) có <b>2</b> trục: hai đường đi qua trung điểm các cạnh đối.',
      [S.fadeOut([right, fold, dAx, dLab, s3, s4], { dur: 0.6 }), S.transform(house, rect, { delay: 0.4, dur: 1.2 }), lg(rAx.map(function (s) { return S.create(s); }), 0.6, 1.8), S.write(n1, { delay: 2.2 })], { wait: 0.5 });
    S.step('Hình vuông có thêm hai đường chéo làm trục: tất cả <b>4</b> trục.',
      [S.fadeOut(rAx, { dur: 0.5 }), S.transform(house, sq, { delay: 0.4, dur: 1.2 }), lg(sAx.map(function (s) { return S.create(s); }), 0.45, 1.8), S.write(n2, { delay: 2.4 })], { wait: 0.5 });
    S.step('Tam giác đều có <b>3</b> trục: mỗi đường đi qua một đỉnh và trung điểm cạnh đối diện.',
      [S.fadeOut(sAx, { dur: 0.5 }), S.transform(house, tri, { delay: 0.4, dur: 1.2 }), lg(tAx.map(function (s) { return S.create(s); }), 0.5, 1.8), S.write(n3, { delay: 2.2 })], { wait: 0.5 });
    S.step('Đường tròn: <b>mọi</b> đường kính đều là trục đối xứng, nên có vô số trục. Còn đa giác đều $n$ cạnh có đúng $n$ trục.',
      [S.fadeOut(tAx.concat([house]), { dur: 0.5 }), S.create(circ, { delay: 0.5, dur: 1.2 }), lg(dia.map(function (s) { return S.create(s); }), 0.25, 1.8), S.fadeIn(spin, { delay: 3.4 }), S.set(tr, { v: PI }, { dur: 3, delay: 3.6 }), S.write(n4, { delay: 2 }), S.write(fin, { delay: 4.5 }), S.indicate(fin, { delay: 6 })], { wait: 1 });
  }
});
