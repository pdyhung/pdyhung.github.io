/* Hoạt hình ch10 bài 2: phép tịnh tiến theo vectơ v */
GeoAnim.register('ch10_tinh_tien', {
  bbox: [-8, 5.5, 8, -4.5],
  grid: true,
  build: function (S, K) {
    var P0 = [[-4, 1], [-1, 1], [-3, 4]], v = [5, -3], u = [2, 3];
    function add(p, w, s) { s = s == null ? 1 : s; return [p[0] + w[0] * s, p[1] + w[1] * s]; }
    var len = Math.hypot(v[0], v[1]);
    var t = S.value(0), t2 = S.value(0);
    var tri = S.polygon(P0, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var A = S.point(P0[0], { color: K.blue, label: 'A', labelDir: [-0.4, -0.4] });
    var B = S.point(P0[1], { color: K.blue, label: 'B', labelDir: [0.3, -0.4] });
    var C = S.point(P0[2], { color: K.blue, label: 'C', labelDir: [-0.4, 0.3] });
    // vectơ v dựng từ A: đi 5 ô sang phải, 3 ô xuống
    var legX = S.arrow(P0[0], add(P0[0], [v[0], 0]), { color: K.grey, dash: 6, width: 2 });
    var legY = S.arrow(add(P0[0], [v[0], 0]), add(P0[0], v), { color: K.grey, dash: 6, width: 2 });
    var vec = S.arrow(P0[0], add(P0[0], v), { color: K.yellow, width: 4 });
    var vt = S.tex([-0.5, -2.4], '\\vec v = (5;\\,-3)', { color: K.yellow, size: 1.1 });
    var nx = S.text([3.1, 1.5], 'sang phải 5 ô', { color: K.muted, size: 0.85 });
    var ny = S.text([2.1, -0.4], 'xuống 3 ô', { color: K.muted, size: 0.85, anchor: 'left' });
    var img = S.polygon(function () { return P0.map(function (p) { return add(p, v, t.s.v); }); }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var Ap = S.point(function () { return add(P0[0], v, t.s.v); }, { color: K.orange, label: "A'", labelDir: [0.3, -0.45] });
    var Bp = S.point(function () { return add(P0[1], v, t.s.v); }, { color: K.orange, label: "B'", labelDir: [0.3, -0.45] });
    var Cp = S.point(function () { return add(P0[2], v, t.s.v); }, { color: K.orange, label: "C'", labelDir: [0.1, 0.45] });
    var aa = S.arrow(A, Ap, { color: K.yellow, width: 2.5 }), bb = S.arrow(B, Bp, { color: K.yellow, width: 2.5 }), cc = S.arrow(C, Cp, { color: K.yellow, width: 2.5 });
    var rule = S.tex([-4.6, -3.5], '(x;\\,y)\\;\\longmapsto\\;(x+5;\\,y-3)', { color: K.white, size: 1.1 });
    var ex = S.tex([2.8, -3.5], 'A(-4;1)\\to A\'(' + (P0[0][0] + v[0]) + ';' + (P0[0][1] + v[1]) + ')', { color: K.orange, size: 1.1 });
    var eq = S.tex([0, 4.9], 'AA\' = BB\' = CC\' = |\\vec v| = \\sqrt{34} \\approx ' + S.fmt(len, 2), { color: K.yellow, size: 1.1 });
    // tịnh tiến tiếp theo vectơ u
    var img2 = S.polygon(function () { return P0.map(function (p) { return add(add(p, v), u, t2.s.v); }); }, { color: K.green, fill: K.green, fillOpacity: 0.25, width: 3 });
    var Ap2 = S.point(function () { return add(add(P0[0], v), u, t2.s.v); }, { color: K.green, label: "A''", labelDir: [0.3, -0.5] });
    var uvec = S.arrow(add(P0[0], v), add(add(P0[0], v), u), { color: K.green, width: 3 });
    var sum = S.arrow(P0[0], add(add(P0[0], v), u), { color: K.white, width: 4 });
    var sumT = S.tex([-1.8, -2.0], '\\vec v + \\vec u = (7;\\,0)', { color: K.white, size: 1.1 });
    var uT = S.tex([6.3, 3.5], '\\vec u = (2;\\,3)', { color: K.green, size: 1.0 });
    var fin = S.tex([0, 4.9], 'T_{\\vec u}\\circ T_{\\vec v} = T_{\\vec v+\\vec u}', { color: K.yellow, size: 1.2 });

    S.step('Cho tam giác $ABC$ và một <b>vectơ</b> $\\vec v$: một mũi tên cho biết hướng và độ dài của cú dịch chuyển.',
      [S.create(tri, { dur: 1.3 }), S.lag([S.create(A), S.create(B), S.create(C)], 0.25)]);
    S.step('Trên lưới ô vuông, $\\vec v = (5;-3)$ nghĩa là: <b>sang phải 5 ô, xuống 3 ô</b>. Vectơ chính là đường chéo của hai bước đó.',
      [S.create([legX, legY], { dur: 1.2 }), S.create(vec, { delay: 1.2 }), S.write(vt, { delay: 1.6 }), S.write([nx, ny], { delay: 0.6 })]);
    S.step('Phép tịnh tiến theo $\\vec v$: <b>mọi điểm</b> của hình cùng trượt theo vectơ $\\vec v$. Hình không xoay, không lật, không đổi kích thước.',
      [S.fadeOut([legX, legY, nx, ny, vt, vec], { dur: 0.6 }), S.fadeIn([img, Ap, Bp, Cp], { delay: 0.6 }), S.fadeIn([aa, bb, cc], { delay: 0.7 }), S.set(t, { v: 1 }, { dur: 3, delay: 1.2 })]);
    S.step('Bằng tọa độ: cộng $5$ vào hoành độ, cộng $-3$ vào tung độ. Chẳng hạn $A(-4;1)$ cho ảnh $A\'(1;-2)$.',
      [S.write(rule), S.write(ex, { delay: 0.9 })]);
    S.step('Ba mũi tên $AA\'$, $BB\'$, $CC\'$ song song, cùng hướng và <b>dài bằng nhau</b>, bằng độ dài của $\\vec v$.',
      [S.write(eq), S.indicate([aa, bb, cc], { dur: 1.2, delay: 0.8 })], { wait: 1 });
    S.step('Tịnh tiến thêm theo $\\vec u = (2;3)$: ta được hình xanh lá. Hai bước liên tiếp cho cùng kết quả với <b>một</b> phép tịnh tiến theo $\\vec v + \\vec u = (7;0)$.',
      [S.fadeOut([eq, rule, ex, aa, bb, cc], { dur: 0.6 }), S.fadeIn([img2, Ap2], { delay: 0.5 }), S.create(uvec, { delay: 0.5 }), S.write(uT, { delay: 0.8 }), S.set(t2, { v: 1 }, { dur: 2.5, delay: 1.4 }), S.create(sum, { delay: 4 }), S.write(sumT, { delay: 4.4 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> phép tịnh tiến là phép dời hình, hình ảnh bằng hình gốc và cùng chiều; hợp hai phép tịnh tiến là tịnh tiến theo vectơ tổng.',
      [S.write(fin), S.indicate(sum, { dur: 1.2, delay: 0.6 })], { wait: 1.5 });
  }
});
