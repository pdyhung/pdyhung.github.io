/* Hoạt hình ch12 bài 4: Gram–Schmidt trong mặt phẳng với v1 = (3; 1), v2 = (1; 3), rồi thêm chiều thứ ba. */
GeoAnim.register('ch12_gram_schmidt', {
  bbox: [-4.6, 4.6, 8.4, -3.6], axes: false, grid: false,
  build: function (S, K) {
    var O = [0, 0], v1 = [3, 1], v2 = [1, 3];
    var k = (v2[0] * v1[0] + v2[1] * v1[1]) / (v1[0] * v1[0] + v1[1] * v1[1]);
    var p = [k * v1[0], k * v1[1]], y = [v2[0] - p[0], v2[1] - p[1]];
    var n1 = Math.hypot(v1[0], v1[1]), ny = Math.hypot(y[0], y[1]);
    var u1 = [v1[0] / n1, v1[1] / n1], u2 = [y[0] / ny, y[1] / ny];
    var a1 = S.arrow(O, v1, { color: K.blue, width: 5 }), a2 = S.arrow(O, v2, { color: K.orange, width: 5 });
    var t1 = S.tex([3.45, 1.1], '\\vec v_1', { color: K.blue }), t2 = S.tex([1.25, 3.4], '\\vec v_2', { color: K.orange });
    var line = S.segment([-2.4, -0.8], [4.2, 1.4], { color: K.grey, width: 1.5, dash: 8 });
    var yo = S.arrow(O, y, { color: K.red, width: 4 });
    var drop = S.segment(v2, p, { color: K.red, width: 3, dash: 6 });
    var pj = S.arrow(O, p, { color: K.green, width: 7 }), tpj = S.tex([p[0] + 0.55, p[1] - 0.35], '\\text{proj}', { color: K.green });
    var yv = S.arrow(p, v2, { color: K.red, width: 4 });
    var ty = S.tex([y[0] - 0.55, y[1] + 0.2], '\\vec y_2', { color: K.red });
    var circ = S.circle(O, 1, { color: K.grey, width: 1.5 });
    var e1 = S.arrow(O, u1, { color: K.teal, width: 7 }), e2 = S.arrow(O, u2, { color: K.yellow, width: 7 });
    var q1 = S.tex([u1[0] - 0.15, u1[1] - 0.7], '\\hat u_1', { color: K.teal }), q2 = S.tex([u2[0] - 0.55, u2[1] + 0.05], '\\hat u_2', { color: K.yellow });
    var f1 = S.tex([6.1, 3.4], '\\vec y_2=\\vec v_2-(\\vec v_2\\cdot\\hat u_1)\\hat u_1', { color: K.red, size: 0.95 });
    var f2 = S.tex([6.1, 2.2], '\\hat u_1=\\frac{\\vec v_1}{\\|\\vec v_1\\|}', { color: K.teal });
    var f3 = S.tex([6.1, 0.8], '\\hat u_2=\\frac{\\vec y_2}{\\|\\vec y_2\\|}', { color: K.yellow });

    S.step('Hai vectơ $\\vec v_1, \\vec v_2$ là một cơ sở của mặt phẳng, nhưng <b>lệch</b> nhau và dài khác $1$.',
      [S.create(a1), S.write(t1, { delay: 0.5 }), S.create(a2, { delay: 0.8 }), S.write(t2, { delay: 1.3 })]);
    S.step('Bước 1: giữ hướng của $\\vec v_1$, chỉ co nó về độ dài $1$. Đó là $\\hat u_1$.',
      [S.create([circ, line]), S.create(e1, { delay: 0.8 }), S.write(q1, { delay: 1.2 }), S.write(f2, { delay: 1 })]);
    S.step('Bước 2: chiếu $\\vec v_2$ lên đường thẳng của $\\hat u_1$. Phần này ta <b>đã có</b> hướng để mô tả.',
      [S.create(drop), S.create(pj, { delay: 0.8 }), S.write(tpj, { delay: 1.2 })]);
    S.step('Lấy $\\vec v_2$ trừ đi phần đó. Phần còn lại $\\vec y_2$ (đỏ) <b>vuông góc</b> với $\\hat u_1$: một hướng thật sự mới.',
      [S.create(yv), S.write(f1, { delay: 0.6 }), S.fadeOut([drop], { delay: 1.6 }),
        S.create(yo, { delay: 1.8 }), S.write(ty, { delay: 2.2 })]);
    S.step('Bước 3: chuẩn hóa $\\vec y_2$. Ta được cơ sở trực chuẩn $\\{\\hat u_1, \\hat u_2\\}$ của cùng mặt phẳng đó.',
      [S.create(e2), S.write(q2, { delay: 0.6 }), S.write(f3, { delay: 0.6 })], { wait: 0.8 });

    // ---- Vectơ thứ ba, hình chiếu xiên ----
    function pr(x, yy, z) { return [1.35 * (yy - 0.5 * x), 1.35 * (z - 0.38 * x) - 0.6]; }
    function P(v) { return pr(v[0], v[1], v[2]); }
    var o3 = pr(0, 0, 0), x3 = [1, 3, 2.5], w = [1, 3, 0];
    var plane = S.polygon([pr(-2, -1.6, 0), pr(3.2, -1.6, 0), pr(3.2, 4, 0), pr(-2, 4, 0)], { color: K.teal, width: 1.5, fill: K.teal, fillOpacity: 0.16 });
    var b1 = S.arrow(o3, P([0.6, 0.8, 0]), { color: K.teal, width: 6 }), b2 = S.arrow(o3, P([-0.8, 0.6, 0]), { color: K.yellow, width: 6 });
    var r1 = S.tex([P([0.6, 0.8, 0])[0], P([0.6, 0.8, 0])[1] - 0.5], '\\hat u_1', { color: K.teal });
    var r2 = S.tex([P([-0.8, 0.6, 0])[0] + 0.1, P([-0.8, 0.6, 0])[1] + 0.45], '\\hat u_2', { color: K.yellow });
    var c3 = S.arrow(o3, P(x3), { color: K.purple, width: 5 }), tc = S.tex([P(x3)[0], P(x3)[1] + 0.45], '\\vec v_3', { color: K.purple });
    var c3p = S.arrow(o3, P(w), { color: K.green, width: 5 }), tcp = S.tex([P(w)[0] + 0.55, P(w)[1] - 0.3], '\\text{proj}', { color: K.green });
    var c3y = S.arrow(P(w), P(x3), { color: K.red, width: 4 });
    var e3 = S.arrow(o3, P([0, 0, 1]), { color: K.pink, width: 7 });
    var r3 = S.tex([P([0, 0, 1])[0] - 0.55, P([0, 0, 1])[1]], '\\hat u_3', { color: K.pink });
    var g1 = S.tex([6.1, 3.4], '\\vec y_3=\\vec v_3-\\text{proj}', { color: K.red });
    var g2 = S.tex([6.1, 2.2], '\\text{proj}=\\textstyle\\sum_{i=1}^{2}(\\vec v_3\\cdot\\hat u_i)\\hat u_i', { color: K.green, size: 0.9 });
    var g3 = S.tex([6.1, 0.8], '\\hat u_3=\\frac{\\vec y_3}{\\|\\vec y_3\\|}', { color: K.pink });
    var two = [a1, a2, t1, t2, line, pj, tpj, yv, ty, circ, e1, e2, q1, q2, f1, f2, f3, yo];

    S.step('Có thêm $\\vec v_3$ nhô ra khỏi mặt phẳng? Coi $\\hat u_1, \\hat u_2$ vừa dựng là nền (nhìn từ góc nghiêng).',
      [S.fadeOut(two, { dur: 0.6 }), S.create(plane, { delay: 0.8 }), S.create([b1, b2], { delay: 1.2 }), S.write([r1, r2], { delay: 1.6 }), S.create(c3, { delay: 2 }), S.write(tc, { delay: 2.4 })]);
    S.step('Vẫn một công thức: trừ đi hình chiếu của $\\vec v_3$ lên mặt phẳng đã có.',
      [S.create(c3p), S.write(tcp, { delay: 0.5 }), S.write(g2, { delay: 0.6 }), S.create(c3y, { delay: 1.4 }), S.write(g1, { delay: 1.6 })]);
    S.step('Chuẩn hóa phần dư ta được $\\hat u_3$. Ba vectơ đơn vị, đôi một vuông góc: xong!',
      [S.create(e3), S.write(r3, { delay: 0.6 }), S.write(g3, { delay: 0.8 }), S.indicate([b1, b2, e3], { delay: 2 })], { wait: 1 });
  }
});
