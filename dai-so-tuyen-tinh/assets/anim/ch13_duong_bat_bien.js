/* Hoạt hình ch13 bài 3: lưới biến đổi theo A = [[3,1],[0,2]]; hai đường bất biến là hai không gian riêng. */
GeoAnim.register('ch13_duong_bat_bien', {
  bbox: [-7, 5, 13, -5], axes: false, grid: false,
  build: function (S, K) {
    var t = S.value(0);
    function T(p) { var s = t.s.v; return [(1 + 2 * s) * p[0] + s * p[1], (1 + s) * p[1]]; }
    /* cắt đoạn vào khung vuông |x| ≤ 5,6, |y| ≤ 4,6 để lưới không đè lên công thức */
    function clip(p, q) {
      var t0 = 0, t1 = 1, d = [q[0] - p[0], q[1] - p[1]];
      [[-d[0], p[0] + 5.6], [d[0], 5.6 - p[0]], [-d[1], p[1] + 4.6], [d[1], 4.6 - p[1]]].forEach(function (c) {
        if (Math.abs(c[0]) < 1e-12) { if (c[1] < 0) t1 = -1; return; }
        var r = c[1] / c[0]; if (c[0] < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r);
      });
      if (t0 > t1) return [[0, 0], [0, 0]];
      return [[p[0] + d[0] * t0, p[1] + d[1] * t0], [p[0] + d[0] * t1, p[1] + d[1] * t1]];
    }
    var grid = [], i;
    function seg(p, q, main) {
      return S.segment(function () { return clip(T(p), T(q))[0]; }, function () { return clip(T(p), T(q))[1]; }, { color: K.grey, width: main ? 2.5 : 1 });
    }
    for (i = -4; i <= 4; i++) { grid.push(seg([i, -4], [i, 4], i === 0)); grid.push(seg([-4, i], [4, i], i === 0)); }
    var l1 = S.segment([-5.6, 0], [5.6, 0], { color: K.blue, width: 3 }), l2 = S.segment([4.6, -4.6], [-4.6, 4.6], { color: K.orange, width: 3 });
    var v1 = S.arrow([0, 0], function () { return T([1, 0]); }, { color: K.blue, width: 6 });
    var v2 = S.arrow([0, 0], function () { return T([-1, 1]); }, { color: K.orange, width: 6 });
    var z = S.arrow([0, 0], function () { return T([1, 1]); }, { color: K.purple, width: 6 });
    var zl = S.segment([0, 0], [4, 4], { color: K.purple, width: 2, dash: 7 });
    var mat = S.tex([9.6, 3.6], 'A = \\begin{bmatrix} 3 & 1 \\\\ 0 & 2 \\end{bmatrix}', { color: K.white });
    var a1 = S.tex([9.6, 1.2], '\\lambda = 3:\\ \\ E_3 = \\operatorname{span}\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}', { color: K.blue });
    var a2 = S.tex([9.6, -1.4], '\\lambda = 2:\\ \\ E_2 = \\operatorname{span}\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}', { color: K.orange });
    var sm = S.tex([9.6, -3.8], 'E_\\lambda = N(\\lambda I - A)', { color: K.yellow, size: 1.15 });
    S.step('Lưới ô vuông và ma trận $A$. Ta theo dõi ba vectơ: xanh, cam và tím.', [S.create(grid), S.write(mat), S.create([v1, v2, z], { delay: 0.8 })]);
    S.step('Đánh dấu đường thẳng đi qua vectơ tím trước khi biến đổi.', [S.create(zl)]);
    S.step('Áp dụng $A$: cả mặt phẳng bị kéo lệch. Vectơ tím <b>rời khỏi</b> đường của nó.', [S.set(t, { v: 1 }, { dur: 3 })]);
    S.step('Làm lại, lần này vẽ sẵn hai đường đi qua vectơ xanh và vectơ cam.', [S.set(t, { v: 0 }, { dur: 1.2 }), S.hide(zl), S.fadeOut(z), S.create([l1, l2], { delay: 1.2 })]);
    S.step('Vectơ xanh trượt ra xa nhưng không rời đường ngang: nó dài gấp $3$.', [S.set(t, { v: 1 }, { dur: 3 }), S.write(a1, { delay: 2.5 })]);
    S.step('Vectơ cam cũng ở lại trên đường chéo của nó: dài gấp $2$.', [S.indicate(v2), S.write(a2, { delay: 0.6 })]);
    S.step('Mỗi đường ấy, gồm cả điểm gốc, là một <b>không gian riêng</b>: không gian nghiệm của $\\lambda I - A$.', [S.write(sm), S.indicate([l1, l2], { delay: 1 })]);
  }
});
