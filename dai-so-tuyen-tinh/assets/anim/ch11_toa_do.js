/* Hoạt hình ch11 bài 1: cùng một điểm, lưới vuông đọc (4; 5), lưới xiên theo b1, b2 đọc (3; 2). */
GeoAnim.register('ch11_toa_do', {
  bbox: [-6, 7, 10, -3], axes: true, grid: false,
  build: function (S, K) {
    var b1 = [2, 1], b2 = [-1, 1], x = [4, 5];
    var d = b1[0] * b2[1] - b2[0] * b1[1], c1 = (x[0] * b2[1] - b2[0] * x[1]) / d, c2 = (b1[0] * x[1] - x[0] * b1[1]) / d;
    var sq = [], sk = [], i;
    for (i = -6; i <= 6; i++) sq.push(S.segment([i, -3], [i, 7], { color: K.grey, width: 1 }));
    for (i = -3; i <= 7; i++) sq.push(S.segment([-6, i], [6, i], { color: K.grey, width: 1 }));
    function pt(s, t) { return [s * b1[0] + t * b2[0], s * b1[1] + t * b2[1]]; }
    // đường lưới xiên cắt vào khung x ∈ [-6, 6], y ∈ [-3, 7]; bên phải để trống cho công thức
    function clipped(p, q) {
      var u0 = 0, u1 = 1, lo = [-6, -3], hi = [6, 7];
      for (var k = 0; k < 2; k++) {
        var d = q[k] - p[k];
        if (!d) { if (p[k] < lo[k] || p[k] > hi[k]) return; continue; }
        var a = (lo[k] - p[k]) / d, b = (hi[k] - p[k]) / d;
        u0 = Math.max(u0, Math.min(a, b)); u1 = Math.min(u1, Math.max(a, b));
      }
      if (u0 >= u1) return;
      function at(u) { return [p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])]; }
      sk.push(S.segment(at(u0), at(u1), { color: K.purple, width: 1.5 }));
    }
    for (i = -6; i <= 9; i++) clipped(pt(i, -12), pt(i, 12));
    for (i = -7; i <= 11; i++) clipped(pt(-9, i), pt(9, i));
    var P = S.point(x, { color: K.yellow, r: 7, label: '\\vec x', labelDir: [0.45, 0.4] });
    var w1 = S.arrow([0, 0], [4, 0], { color: K.teal, width: 4 }), w2 = S.arrow([4, 0], x, { color: K.pink, width: 4 });
    var tw = S.tex([8.2, 3.2], '\\vec x = \\begin{bmatrix} {\\color{#4fd1c5}4} \\\\ {\\color{#ff8ad8}5} \\end{bmatrix}', { size: 1.2 });
    var e1 = S.arrow([0, 0], b1, { color: K.blue, width: 6 }), e2 = S.arrow([0, 0], b2, { color: K.orange, width: 6 });
    var t1 = S.tex([2.2, 0.45], '\\vec b_1', { color: K.blue }), t2 = S.tex([-1.55, 1.15], '\\vec b_2', { color: K.orange });
    var st1 = [], st2 = [];
    for (i = 0; i < c1; i++) st1.push(S.arrow(pt(i, 0), pt(i + 1, 0), { color: K.blue, width: 5 }));
    for (i = 0; i < c2; i++) st2.push(S.arrow(pt(c1, i), pt(c1, i + 1), { color: K.orange, width: 5 }));
    var tb = S.tex([8.2, 0.8], '[\\vec x]_{\\mathcal B} = \\begin{bmatrix} {\\color{#58a6ff}' + c1 + '} \\\\ {\\color{#ff9b4a}' + c2 + '} \\end{bmatrix}', { size: 1.2 });
    var eq = S.tex([8.2, -1.6], '\\vec x = ' + c1 + '\\,\\vec b_1 + ' + c2 + '\\,\\vec b_2', { size: 1.2, color: K.yellow });

    S.step('Một điểm trong mặt phẳng. Trên lưới vuông quen thuộc, nó ở đâu?', [S.create(sq, { dur: 0.8 }), S.create(P, { delay: 0.8 })]);
    S.step('Đi $4$ ô sang phải rồi $5$ ô lên trên. Hai số $(4;\\ 5)$ là tọa độ chuẩn của $\\vec x$.', [S.create(w1), S.create(w2, { delay: 1 }), S.write(tw, { delay: 1.8 })]);
    S.step('Bây giờ chọn hai “bước đi” khác: $\\vec b_1$ và $\\vec b_2$. Chúng không cùng phương nên lập thành một cơ sở.', [S.fadeOut([w1, w2]), S.create(e1, { delay: 0.5 }), S.create(e2, { delay: 1 }), S.write(t1, { delay: 1.2 }), S.write(t2, { delay: 1.5 })]);
    S.step('Hai vectơ này dệt nên một <b>lưới xiên</b> phủ cả mặt phẳng, mỗi ô là một hình bình hành.', [S.set(sq, { opacity: 0.25 }), S.lag(sk.map(function (s) { return S.create(s, { dur: 0.5 }); }), 0.05, 0.3)]);
    S.step('Trên lưới mới, đi $3$ bước $\\vec b_1$…', [S.lag(st1.map(function (a) { return S.create(a, { dur: 0.6 }); }), 0.7)]);
    S.step('…rồi $2$ bước $\\vec b_2$ là đến đúng điểm ấy.', [S.lag(st2.map(function (a) { return S.create(a, { dur: 0.6 }); }), 0.7), S.indicate(P, { delay: 1.6 })]);
    S.step('Bộ hệ số $(3;\\ 2)$ là <b>tọa độ theo cơ sở</b> $\\mathcal B$, ký hiệu $[\\vec x]_{\\mathcal B}$.', [S.write(tb), S.write(eq, { delay: 0.8 })]);
    S.step('Điểm không hề đổi chỗ. Chỉ có <b>thước đo</b> đổi, nên hai số đổi theo.', [S.indicate([tw, tb]), S.indicate(P, { delay: 0.8 })], { wait: 1 });
  }
});
