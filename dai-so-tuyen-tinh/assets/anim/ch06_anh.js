/* Hoạt hình ch06 bài 4: ép mặt phẳng xuống đường y = 2x; hạt nhân và tạo ảnh. */
GeoAnim.register('ch06_anh', {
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
    var t = S.value(0);
    function T(p) { var s = p[0] + 0.5 * p[1]; return [s, 2 * s]; }
    function f(p) { var q = T(p); return [p[0] + t.s.v * (q[0] - p[0]), p[1] + t.s.v * (q[1] - p[1])]; }
    var bg = grid(function (p) { return p; }, K.grey, { dash: 3 });
    var fg = grid(f, K.teal);
    var tri = S.polygon(function () { return [f([0, 0]), f([2, 0]), f([0, 2])]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var rule = S.tex([8, 3.6], 'A = \\begin{bmatrix} 1 & 0{,}5 \\\\ 2 & 1 \\end{bmatrix}', { color: K.white });
    var im = S.line([0, 0], [1, 2], { color: K.green, width: 4 });
    var lim = S.tex([8, 1.6], '\\operatorname{im}(T):\\ y = 2x', { color: K.green });
    var ker = S.line([0, 0], [-1, 2], { color: K.red, width: 4 });
    var lker = S.tex([8, 0.2], '\\ker(T):\\ x + 0{,}5y = 0', { color: K.red, size: 0.95 });
    var pre = S.line([1, 0], [0, 2], { color: K.purple, width: 4 });
    var w = S.point([1, 2], { color: K.purple, r: 8, label: '\\vec w', labelDir: [0.55, -0.1] });
    var lpre = S.tex([8, -1.4], 'T^{-1}(\\{\\vec w\\}):\\ x + 0{,}5y = 1', { color: K.purple, size: 0.9 });
    var mover = S.value(0);
    var P = S.point(function () { var u = mover.s.v; return [1 - u + 0 * u, 2 * u]; }, { color: K.yellow, r: 7 });
    var Q = S.point([1, 2], { color: K.yellow, r: 5 });
    var arr = S.segment(function () { var u = mover.s.v; return [1 - u, 2 * u]; }, [1, 2], { color: K.yellow, width: 2, dash: 6 });
    var fin = S.tex([8, -3.2], 'T^{-1}(\\{\\vec w\\}) = \\vec x_p + \\ker(T)', { color: K.yellow, size: 0.9 });
    S.step('Một tam giác và lưới ô vuông. Ta áp dụng $T(\\vec x) = A\\vec x$, với hai cột của $A$ cùng phương.', [S.create(bg), S.show(fg), S.create(tri, { delay: 0.6 }), S.write(rule, { delay: 0.8 })]);
    S.step('Cả mặt phẳng bị ép dẹt. Tam giác chỉ còn là một đoạn thẳng.', [S.set(t, { v: 1 }, { dur: 3.5 })], { wait: 0.8 });
    S.step('Mọi đầu ra nằm trên đường $y = 2x$: đó là <b>ảnh</b> $\\operatorname{im}(T) = C(A)$.', [S.create(im), S.write(lim, { delay: 0.6 })]);
    S.step('Quay lại mặt phẳng đầu vào: đường đỏ gồm mọi vectơ bị đưa về $\\vec 0$, đó là <b>hạt nhân</b>.', [S.fadeOut([tri, im], { dur: 0.5 }), S.set(t, { v: 0 }, { delay: 0.3, dur: 1.5 }), S.create(ker, { delay: 1.8 }), S.write(lker, { delay: 2.2 })]);
    S.step('Muốn ra đúng $\\vec w = (1;\\ 2)$? Đầu vào phải nằm trên đường tím, song song với hạt nhân.', [S.create(pre), S.write(lpre, { delay: 0.6 })]);
    S.step('Điểm vàng trượt trên đường tím, ảnh của nó luôn là $\\vec w$ (đầu vào và đầu ra vẽ chung một hệ trục).', [S.fadeOut(lim, { dur: 0.3 }), S.create(w), S.fadeIn(P, { delay: 0.3 }), S.fadeIn(arr, { delay: 0.3 }), S.set(mover, { v: 1.5 }, { delay: 0.8, dur: 2 }), S.set(mover, { v: -0.5 }, { delay: 3, dur: 2.5 })]);
    S.step('Tạo ảnh là một nghiệm riêng cộng với toàn bộ hạt nhân.', [S.write(fin), S.indicate(fin, { delay: 0.8 })], { wait: 1 });
  }
});
