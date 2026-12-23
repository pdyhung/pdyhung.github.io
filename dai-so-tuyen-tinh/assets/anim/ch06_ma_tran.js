/* Hoạt hình ch06 bài 3: hai cột của ma trận là ảnh của e1, e2. */
GeoAnim.register('ch06_ma_tran', {
  bbox: [-6, 5, 11, -5], axes: true, grid: false,
  build: function (S, K) {
    function grid(map, color, o) {
      var out = [], k, i;
      for (k = -2; k <= 2; k++) [0, 1].forEach(function (vert) { var line = k;
        out.push(S.polyline(function () {
          var pts = [];
          for (i = 0; i <= 24; i++) { var u = -2 + i / 6; pts.push(map(vert ? [line, u] : [u, line])); }
          return pts;
        }, Object.assign({ color: color, width: k ? 1.3 : 2.4 }, o || {})));
      });
      return out;
    }
    var t = S.value(0), A = [[1, -1], [1, 1.5]];
    function f(p) { var q = [A[0][0] * p[0] + A[0][1] * p[1], A[1][0] * p[0] + A[1][1] * p[1]]; return [p[0] + t.s.v * (q[0] - p[0]), p[1] + t.s.v * (q[1] - p[1])]; }
    var bg = grid(function (p) { return p; }, K.grey, { dash: 3 });
    var fg = grid(f, K.teal);
    var E1 = S.arrow([0, 0], function () { return f([1, 0]); }, { color: K.blue, width: 6 });
    var E2 = S.arrow([0, 0], function () { return f([0, 1]); }, { color: K.orange, width: 6 });
    var l1 = S.tex(function () { var p = f([1, 0]); return [p[0] + 0.75, p[1] - 0.25]; }, function () { return t.s.v < 0.5 ? '\\vec e_1' : 'T(\\vec e_1)'; }, { color: K.blue });
    var l2 = S.tex(function () { var p = f([0, 1]); return [p[0] - 0.85, p[1] + 0.15]; }, function () { return t.s.v < 0.5 ? '\\vec e_2' : 'T(\\vec e_2)'; }, { color: K.orange });
    var m = S.tex([8, 3.4], 'A = \\begin{bmatrix} {\\color{#6aa8ff}1} & {\\color{#ff9b4a}-1} \\\\ {\\color{#6aa8ff}1} & {\\color{#ff9b4a}1{,}5} \\end{bmatrix}', { color: K.white });
    var v = [1.5, 1], Av = [0.5, 3];
    var X = S.arrow([0, 0], function () { return f(v); }, { color: K.purple, width: 5 });
    var lx = S.tex(function () { var p = f(v); return [p[0] + 0.45, p[1] + 0.3]; }, function () { return t.s.v < 0.5 ? '\\vec x' : 'A\\vec x'; }, { color: K.purple });
    var c1 = S.arrow([0, 0], [1.5, 1.5], { color: K.blue, width: 3, dash: 6 }), c2 = S.arrow([1.5, 1.5], Av, { color: K.orange, width: 3, dash: 6 });
    var eq = S.tex([8, 0.9], '\\vec x = 1{,}5\\,\\vec e_1 + 1\\,\\vec e_2', { color: K.purple, size: 0.95 });
    var eq2 = S.tex([8, -0.8], 'A\\vec x = 1{,}5\\,T(\\vec e_1) + 1\\,T(\\vec e_2)', { color: K.yellow, size: 0.9 });
    var eq3 = S.tex([8, -2.5], 'A\\vec x = (0{,}5;\\ 3)', { color: K.green });
    S.step('Bắt đầu với hai vectơ cơ sở $\\vec e_1$, $\\vec e_2$ và lưới ô vuông.', [S.create(bg), S.show(fg, { delay: 0.6 }), S.create(E1, { delay: 0.8 }), S.create(E2, { delay: 1.1 }), S.write(l1, { delay: 1.2 }), S.write(l2, { delay: 1.4 })]);
    S.step('Vectơ $\\vec x = (1{,}5;\\ 1)$ gồm $1{,}5$ bước theo $\\vec e_1$ và $1$ bước theo $\\vec e_2$.', [S.create(X), S.write(lx, { delay: 0.6 }), S.write(eq, { delay: 0.9 })]);
    S.step('Cho mặt phẳng biến đổi: $\\vec e_1$ đi tới $(1;\\ 1)$, $\\vec e_2$ đi tới $(-1;\\ 1{,}5)$.', [S.set(t, { v: 1 }, { dur: 3 })], { wait: 0.6 });
    S.step('Hai nơi đến ấy chính là <b>hai cột</b> của ma trận $A$.', [S.write(m), S.indicate(E1, { delay: 1 }), S.indicate(E2, { delay: 2 })]);
    S.step('Công thức đi theo vẫn giữ nguyên: $1{,}5$ lần ảnh thứ nhất rồi $1$ lần ảnh thứ hai.', [S.create(c1), S.create(c2, { delay: 1 }), S.write(eq2, { delay: 1.4 })]);
    S.step('Đó chính là phép nhân $A\\vec x$. Biết hai cột là biết ảnh của mọi vectơ.', [S.write(eq3), S.indicate(X, { delay: 0.8 })], { wait: 1 });
  }
});
