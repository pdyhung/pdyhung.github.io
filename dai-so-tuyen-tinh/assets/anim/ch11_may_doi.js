/* Hoạt hình ch11 bài 2: C biến lưới vuông thành lưới của cơ sở; C⁻¹ đưa về. */
GeoAnim.register('ch11_may_doi', {
  bbox: [-6, 6, 12, -6], axes: false, grid: false,
  build: function (S, K) {
    var C = [[2, -1], [1, 1]], c = [2, 1];
    var x = [C[0][0] * c[0] + C[0][1] * c[1], C[1][0] * c[0] + C[1][1] * c[1]];
    var t = S.value(0);
    function T(p) { var s = t.s.v; return [(1 - s + s * C[0][0]) * p[0] + s * C[0][1] * p[1], s * C[1][0] * p[0] + (1 - s + s * C[1][1]) * p[1]]; }
    function clip(p, q) {                       // cắt đoạn thẳng vào khung [-6, 6] × [-6, 6]
      var u0 = 0, u1 = 1, d = [q[0] - p[0], q[1] - p[1]];
      for (var i = 0; i < 2; i++) {
        if (Math.abs(d[i]) < 1e-9) { if (p[i] < -6 || p[i] > 6) return [p, p]; continue; }
        var a = (-6 - p[i]) / d[i], b = (6 - p[i]) / d[i];
        u0 = Math.max(u0, Math.min(a, b)); u1 = Math.min(u1, Math.max(a, b));
      }
      if (u0 >= u1) return [p, p];
      return [[p[0] + u0 * d[0], p[1] + u0 * d[1]], [p[0] + u1 * d[0], p[1] + u1 * d[1]]];
    }
    var grid = [];
    function line(a, b, main) { grid.push(S.polyline(function () { return clip(T(a), T(b)); }, { color: main ? K.white : K.purple, width: main ? 2 : 1.2 })); }
    for (var k = -8; k <= 8; k++) { line([k, -9], [k, 9], k === 0); line([-9, k], [9, k], k === 0); }
    var e1 = S.arrow([0, 0], function () { return T([1, 0]); }, { color: K.blue, width: 6 }), e2 = S.arrow([0, 0], function () { return T([0, 1]); }, { color: K.orange, width: 6 });
    var P = S.point(function () { return T(c); }, { color: K.yellow, r: 7 });
    var a = S.arrow([0, 0], function () { return T(c); }, { color: K.yellow, width: 3 });
    var tc = S.tex([9, 4.4], '[\\vec x]_{\\mathcal B} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}', { color: K.yellow, size: 1.1 });
    var tC = S.tex([9, 1.8], 'C = \\begin{bmatrix} {\\color{#58a6ff}2} & {\\color{#ff9b4a}-1} \\\\ {\\color{#58a6ff}1} & {\\color{#ff9b4a}1} \\end{bmatrix}', { size: 1.1 });
    var tx = S.tex([9, -1], '\\vec x = C[\\vec x]_{\\mathcal B} = \\begin{bmatrix} ' + x[0] + ' \\\\ ' + x[1] + ' \\end{bmatrix}', { color: K.yellow, size: 1.1 });
    var ti = S.tex([9, -4], 'C^{-1} = \\tfrac13\\begin{bmatrix} 1 & 1 \\\\ -1 & 2 \\end{bmatrix}', { color: K.teal, size: 1.1 });

    S.step('Máy đổi tọa độ nhận <b>tọa độ theo cơ sở</b> $\\mathcal B$. Trên lưới vuông, ta đánh dấu địa chỉ $(2;\\ 1)$.', [S.create(grid, { dur: 1 }), S.create(e1, { delay: 0.8 }), S.create(e2, { delay: 0.8 }), S.create(a, { delay: 1.6 }), S.create(P, { delay: 1.6 }), S.write(tc, { delay: 1.6 })]);
    S.step('Ma trận $C$ có hai cột là hai vectơ cơ sở: cột xanh $\\vec b_1$, cột cam $\\vec b_2$.', [S.write(tC), S.indicate([e1, e2], { delay: 1 })]);
    S.step('Cho $C$ tác động: $\\vec e_1 \\to \\vec b_1$, $\\vec e_2 \\to \\vec b_2$, và cả lưới đi theo.', [S.set(t, { v: 1 }, { dur: 3 })], { wait: 0.8 });
    S.step('Điểm có địa chỉ $(2;\\ 1)$ trên lưới nghiêng chính là $\\vec x = (3;\\ 3)$ theo tọa độ chuẩn.', [S.write(tx), S.indicate(P, { delay: 1 })]);
    S.step('Muốn hỏi ngược lại, “$\\vec x$ có địa chỉ nào theo $\\mathcal B$?”, ta dùng $C^{-1}$.', [S.write(ti)]);
    S.step('$C^{-1}$ gỡ lưới nghiêng về lưới vuông: $\\vec x = (3;\\ 3)$ trở lại $(2;\\ 1)$.', [S.set(t, { v: 0 }, { dur: 3 })], { wait: 0.8 });
    S.step('Vậy $\\vec x = C[\\vec x]_{\\mathcal B}$ và $[\\vec x]_{\\mathcal B} = C^{-1}\\vec x$, miễn là $C$ khả nghịch.', [S.set(t, { v: 1 }, { dur: 1.6 }), S.indicate([tx, ti], { delay: 1.6 })], { wait: 1 });
  }
});
