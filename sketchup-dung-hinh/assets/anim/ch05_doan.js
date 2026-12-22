/* ch05_doan.js — Cung tròn là chuỗi đoạn thẳng. */
GeoAnim.register('ch05_doan', {
  bbox: [-8, 6, 8, -4],
  build: function (S, K) {
    var R = 4.5, n = S.value(4), cy = -2;
    function P(a) { return [R * Math.cos(a), cy + R * Math.sin(a)]; }
    function pts() { var m = Math.max(2, Math.round(n.s.v)), o = [], i; for (i = 0; i <= m; i++) o.push(P(Math.PI - Math.PI * i / m)); return o; }
    var real = S.path(S.circlePts([0, cy], R, 0, Math.PI, 90), { color: K.orange, width: 2, dash: 8 });
    var poly = S.polyline(pts, { color: K.blue, width: 4 });
    var base = S.segment([-R, cy], [R, cy], { color: K.muted, width: 2, dash: 6 });
    var lab = S.tex([-7.5, 5.3], function () { return 'n = ' + Math.round(n.s.v); }, { anchor: 'left', color: K.blue, size: 1.1 });
    var err = S.tex([7.6, 5.3], function () { var m = Math.max(2, Math.round(n.s.v)); return 'e = ' + S.fmt(2000 * (1 - Math.cos(Math.PI / (2 * m))), 1) + '\\ \\text{mm}'; }, { anchor: 'right', color: K.yellow, size: 1.1 });
    var rr = S.text([0, -3.2], 'ví dụ: trần cong nửa tròn bán kính 2000 mm', { color: K.muted, size: 0.85 });
    S.step('Đường tròn thật (nét đứt cam). SketchUp không lưu đường cong trơn mà lưu các đoạn thẳng.', [S.create(base), S.create(real, { delay: 0.3 }), S.write(rr, { delay: 0.8 })]);
    S.step('Với 4 đoạn, hình rõ là đa giác. Chỗ lệch lớn nhất so với cung thật là $e$.', [S.create(poly), S.write(lab, { delay: 0.8 }), S.write(err, { delay: 1 })]);
    S.step('Cung mới vẽ mặc định có <b>12 đoạn</b>.', [S.set(n, { v: 12 }, { dur: 2 })]);
    S.step('Tăng lên 24: độ lệch giảm khoảng 4 lần.', [S.set(n, { v: 24 }, { dur: 2 })]);
    S.step('50 đoạn: mắt thường khó thấy gấp khúc. Đổi lại là nhiều cạnh, nhiều mặt hơn khi kéo khối.', [S.set(n, { v: 50 }, { dur: 2 })]);
    S.step('Công thức: $e = R\\left(1-\\cos\\dfrac{\\theta}{2n}\\right)$. Cung to thì cần $n$ lớn, cung nhỏ để $n$ nhỏ.', [S.write(S.tex([0, 0.2], 'e = R\\left(1-\\cos\\dfrac{\\theta}{2n}\\right)', { color: K.yellow, size: 1.15 }))]);
  }
});
