/* Hoạt hình ch02 bài 1: khối tâm của hệ chất điểm và chuyển động của khối tâm (pháo hoa nổ) */
GeoAnim.register('ch02_khoi_tam', {
  bbox: [-2, 9, 16, -2.5],
  build: function (S, K) {
    var ms = [2, 3, 5], P = [[1, 1], [5, 2], [3, 6]], cols = [K.blue, K.green, K.orange];
    var M = 10, cx = 0, cy = 0;
    ms.forEach(function (m, i) { cx += m * P[i][0] / M; cy += m * P[i][1] / M; });
    var pts = ms.map(function (m, i) {
      return S.point(P[i], { color: cols[i], r: 5 + 2 * m, label: 'm_' + (i + 1) + ' = ' + m, labelDir: [0.9, 0.1] });
    });
    var tri = S.polygon(P, { color: K.grey, dash: 6, width: 2, fill: K.grey, fillOpacity: 0.06 });
    var cm = S.point([cx, cy], { color: K.yellow, r: 9, label: 'G', labelDir: [0.5, -0.5] });
    var dx = S.segment([cx, 0], [cx, cy], { color: K.yellow, dash: 6, width: 2 });
    var dy = S.segment([0, cy], [cx, cy], { color: K.yellow, dash: 6, width: 2 });
    var sx = ms.map(function (m, i) { return m + '\\cdot ' + P[i][0]; }).join(' + ');
    var sy = ms.map(function (m, i) { return m + '\\cdot ' + P[i][1]; }).join(' + ');
    var e0 = S.tex([11.6, 7.4], 'M = ' + ms.join(' + ') + ' = ' + M, { size: 0.95 });
    var e1 = S.tex([11.6, 5.8], 'x_{cm} = \\dfrac{' + sx + '}{M} = ' + S.fmt(cx, 2), { color: K.yellow, size: 0.9 });
    var e2 = S.tex([11.6, 3.8], 'y_{cm} = \\dfrac{' + sy + '}{M} = ' + S.fmt(cy, 2), { color: K.yellow, size: 0.9 });
    // pháo hoa
    var s = S.value(0);
    function G(t) { return [1 + 12 * t, 24 * t * (1 - t)]; }
    var u = [[-5, 3], [4, 2]];
    u.push([-(ms[0] * u[0][0] + ms[1] * u[1][0]) / ms[2], -(ms[0] * u[0][1] + ms[1] * u[1][1]) / ms[2]]);
    var arc = []; for (var i = 0; i <= 40; i++) arc.push(G(i / 40));
    var path = S.polyline(arc, { color: K.grey, dash: 6, width: 2 });
    var rocket = S.point(function () { return G(s.s.v); }, { color: K.yellow, r: 8, label: 'G', labelDir: [0, 0.7] });
    var fr = ms.map(function (m, i) {
      return S.point(function () {
        var g = G(s.s.v), k = Math.max(0, s.s.v - 0.5) * 1.2;
        return [g[0] + u[i][0] * k, g[1] + u[i][1] * k];
      }, { color: cols[i], r: 5 + 2 * m });
    });
    var fin = S.tex([7, 8.1], '\\sum \\vec F_{ngoại} = M\\,\\vec a_{cm}', { color: K.yellow, size: 1.2 });

    S.step('Ba vật nhỏ khối lượng $2$, $3$, $5$ kg đặt ở ba vị trí. Vật càng nặng, chấm càng lớn.',
      [S.lag(pts.map(function (p) { return S.create(p); }), 0.3), S.create(tri, { delay: 1 }), S.write(e0, { delay: 1.2 })]);
    S.step('Khối tâm là vị trí trung bình có <b>trọng số khối lượng</b>: ' +
      '$x_{cm} = \\dfrac{\\sum m_i x_i}{M}$. Vật nặng kéo khối tâm về phía mình.',
      [S.write(e1, { dur: 1.6 })]);
    S.step('Tính tương tự cho tọa độ $y$.', [S.write(e2, { dur: 1.4 })]);
    S.step('Khối tâm $G$ có tọa độ $(' + S.fmt(cx, 2) + ';\\ ' + S.fmt(cy, 2) + ')$, nằm trong tam giác và gần vật $5$ kg nhất.',
      [S.create(dx), S.create(dy), S.create(cm, { delay: 0.8 }), S.indicate(cm, { delay: 1.2 })]);
    S.step('Bây giờ một quả pháo hoa: toàn bộ hệ bay theo đường parabol dưới tác dụng của trọng lực.',
      [S.fadeOut([].concat(pts, [tri, cm, dx, dy, e0, e1, e2]), { dur: 0.6 }), S.create(path, { delay: 0.5, dur: 1.2 }),
       S.fadeIn(rocket, { delay: 1 }), S.set(s, { v: 0.5, dur: 2.2, delay: 1.4, ease: 'linear' })]);
    S.step('Pháo nổ! Lực nổ là <b>nội lực</b>, các mảnh bay tứ tán theo mọi hướng…',
      [S.fadeIn(fr, { dur: 0.3 }), S.set(s, { v: 0.78, dur: 2, delay: 0.4, ease: 'linear' })]);
    S.step('…nhưng khối tâm $G$ (chấm vàng) vẫn đi đúng đường parabol cũ, vì ngoại lực duy nhất vẫn là trọng lực.',
      [S.set(s, { v: 1, dur: 2, ease: 'linear' }), S.indicate(rocket, { delay: 1.5 })]);
    S.step('<b>Tổng kết:</b> chỉ ngoại lực mới đổi chuyển động của khối tâm; có thể coi cả hệ là một chất điểm khối lượng $M$ đặt tại $G$.',
      [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1 });
  }
});
