/* Hoạt hình ch05 bài 1: quy tắc dây chuyền như ba bánh răng x → u → y (du/dx = 2, dy/du = 1,5) */
GeoAnim.register('ch05_day_chuyen', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var v = S.value(0);                       // góc quay của bánh x (rad)
    var TAU = 2 * Math.PI;
    var G = [
      { c: [-5.6, 0.6], r: 1.8, n: 12, k: 1, col: K.blue },
      { c: [-2.9, 0.6], r: 0.9, n: 6, k: -2, col: K.green },
      { c: [-1.4, 0.6], r: 0.6, n: 4, k: 3, col: K.orange }
    ];
    function teeth(g) {
      return function () {
        var pts = [], N = g.n * 8, th = g.k * v.s.v;
        for (var j = 0; j < N; j++) {
          var a = th + TAU * j / N, rr = g.r + ((j % 8) < 4 ? 0.1 : -0.1);
          pts.push([g.c[0] + rr * Math.cos(a), g.c[1] + rr * Math.sin(a)]);
        }
        return pts;
      };
    }
    function spoke(g) {
      return function () {
        var th = g.k * v.s.v;
        return [[g.c[0] - g.r * 0.8 * Math.cos(th), g.c[1] - g.r * 0.8 * Math.sin(th)], [g.c[0] + g.r * 0.8 * Math.cos(th), g.c[1] + g.r * 0.8 * Math.sin(th)]];
      };
    }
    var body = G.map(function (g) { return S.polygon(teeth(g), { color: g.col, fill: g.col, fillOpacity: 0.25, width: 2.5 }); });
    var spk = G.map(function (g) { return S.polyline(spoke(g), { color: g.col, width: 3 }); });
    var lab = [S.tex([-5.6, 2.9], 'x', { color: K.blue, size: 1.1 }), S.tex([-2.9, 1.9], 'u', { color: K.green, size: 1.1 }), S.tex([-1.4, 1.7], 'y', { color: K.orange, size: 1.1 })];
    var turns = function () { return v.s.v / TAU; };
    var rx = S.tex([0.6, 4.0], function () { return 'x:\\ ' + S.fmt(turns(), 2) + '\\text{ vòng}'; }, { color: K.blue, size: 0.95, anchor: 'left' });
    var ru = S.tex([0.6, 3.0], function () { return 'u:\\ ' + S.fmt(2 * turns(), 2) + '\\text{ vòng}'; }, { color: K.green, size: 0.95, anchor: 'left' });
    var ry = S.tex([0.6, 2.0], function () { return 'y:\\ ' + S.fmt(3 * turns(), 2) + '\\text{ vòng}'; }, { color: K.orange, size: 0.95, anchor: 'left' });
    var r1 = S.tex([0.6, 0.6], '\\dfrac{du}{dx} = 2', { color: K.green, size: 1, anchor: 'left' });
    var r2 = S.tex([0.6, -0.6], '\\dfrac{dy}{du} = 1{,}5', { color: K.orange, size: 1, anchor: 'left' });
    var r3 = S.tex([0.6, -1.9], '\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\dfrac{du}{dx} = 1{,}5 \\cdot 2 = 3', { color: K.yellow, size: 0.95, anchor: 'left' });
    var g1 = S.tex([0.2, -3.1], "y = f(u),\\ u = g(x)\\ \\Rightarrow\\ y' = f'(g(x)) \\cdot g'(x)", { color: K.yellow, size: 0.72, anchor: 'left' });
    var g2 = S.tex([0.2, -4.2], "(\\sin 3x)' = \\cos(3x) \\cdot 3", { color: K.white, size: 0.9, anchor: 'left' });

    S.step('Hàm hợp là một <b>chuỗi</b> $x \\to u \\to y$. Hãy hình dung ba bánh răng ăn khớp: bánh xanh dương quay theo $x$, bánh xanh lá theo $u$, bánh cam theo $y$.',
      [S.create(body, { dur: 1.2 }), S.create(spk, { delay: 0.8 }), S.fadeIn(lab, { delay: 1 })]);
    S.step('Cho bánh $x$ quay đúng <b>1 vòng</b>. Bánh $u$ có số răng bằng một nửa nên quay <b>2 vòng</b>: tốc độ biến thiên $\\dfrac{du}{dx} = 2$.',
      [S.fadeIn([rx, ru]), S.set(v, { v: TAU, dur: 3.5, ease: 'inOut' }), S.write(r1, { delay: 2.5 })]);
    S.step('Bánh $y$ có số răng bằng $\\dfrac{2}{3}$ bánh $u$ nên mỗi vòng của $u$ làm $y$ quay $1{,}5$ vòng: $\\dfrac{dy}{du} = 1{,}5$.',
      [S.fadeIn(ry), S.set(v, { v: 2 * TAU, dur: 3.5, ease: 'inOut' }), S.write(r2, { delay: 2.5 })]);
    S.step('Cả chuỗi: mỗi vòng của $x$ làm $u$ quay $2$ vòng, mỗi vòng của $u$ làm $y$ quay $1{,}5$ vòng. Vậy $y$ quay $1{,}5 \\cdot 2 = 3$ vòng.',
      [S.set(v, { v: 3 * TAU, dur: 3.5, ease: 'inOut' }), S.write(r3, { delay: 1.5 })]);
    S.step('Các tốc độ biến thiên <b>nhân</b> với nhau: $\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\cdot \\dfrac{du}{dx}$. Đó là <b>quy tắc dây chuyền</b>.',
      [S.indicate(r3, { dur: 1.4 })]);
    S.step('Viết gọn: đạo hàm của hàm ngoài (tính tại $u = g(x)$) nhân đạo hàm của hàm trong.',
      [S.write(g1)]);
    S.step('Ví dụ: $y = \\sin 3x$ có hàm ngoài $\\sin u$, hàm trong $u = 3x$, nên $y\' = \\cos(3x) \\cdot 3$. <b>Đừng quên nhân với đạo hàm của hàm trong!</b>',
      [S.write(g2), S.indicate(g1, { delay: 1, dur: 1.2 })], { wait: 1.2 });
  }
});
