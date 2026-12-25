/* Hoạt hình ch07 bài 4: cộng tác dụng của σx, σy, σz lên khối lập phương. */
GeoAnim.register('ch07_b4', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = 1.5, O = [-4, 0], a = S.value(0), b = S.value(0), c = S.value(0), nu = 0.3, m = 0.28;
    var h = function () { return [1 + m * (a.s.v - nu * (b.s.v + c.s.v)), 1 + m * (b.s.v - nu * (a.s.v + c.s.v)), 1 + m * (c.s.v - nu * (a.s.v + b.s.v))]; };
    var pr = function (p) { return [O[0] + p[0] - 0.55 * p[2], O[1] + p[1] - 0.42 * p[2]]; };
    var F = [[[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]];
    var mat = function (f, fn) { return function () { var k = fn(); return f.map(function (v) { return pr([v[0] * A * k[0], v[1] * A * k[1], v[2] * A * k[2]]); }); }; };
    var goc = F.map(function (f) { return S.polygon(mat(f, function () { return [1, 1, 1]; }), { color: K.grey, width: 1.5, dash: 6, fillOpacity: 0 }); });
    var khoi = F.map(function (f) { return S.polygon(mat(f, h), { color: K.white, fill: K.blue, fillOpacity: 0.14, width: 2.5 }); });
    var mui = function (i, val, col) {
      return [1, -1].map(function (sg) {
        var at = function (d) { return function () { var p = [0, 0, 0]; p[i] = sg * (A * h()[i] + d); return pr(p); }; };
        return S.arrow(at(0), at(i === 2 ? 1.6 : 1.2), { color: col, width: 6, visible: function () { return val.s.v > 0.05; } });
      });
    };
    mui(0, a, K.blue); mui(1, b, K.teal); mui(2, c, K.purple);
    var f1 = S.tex([0.4, 3.4], '\\varepsilon_x = \\dfrac{\\sigma_x}{E}', { color: K.blue, size: 1.2, anchor: 'left' });
    var f2 = S.tex([0.4, 1.7], '-\\,\\nu\\,\\dfrac{\\sigma_y}{E}', { color: K.teal, size: 1.2, anchor: 'left' });
    var f3 = S.tex([0.4, 0], '-\\,\\nu\\,\\dfrac{\\sigma_z}{E}', { color: K.purple, size: 1.2, anchor: 'left' });
    var kq = S.tex([0.4, -2], '\\varepsilon_x = \\dfrac{\\sigma_x - \\nu(\\sigma_y+\\sigma_z)}{E}', { color: K.yellow, size: 1.25, anchor: 'left' });
    var vv = S.tex([0.4, -3.8], '\\varepsilon_y,\\ \\varepsilon_z:\\ \\text{hoán vị chỉ số}', { color: K.white, size: 1.05, anchor: 'left' });
    S.step('Một khối lập phương vật liệu đẳng hướng, đàn hồi.', [S.create(goc), S.create(khoi)]);
    S.step('Chỉ kéo theo $x$: dài theo $x$, đồng thời <b>co</b> theo $y$ và $z$.', [S.set(a, { v: 1 }, { dur: 2.5 })]);
    S.step('Theo $x$, phần này góp $\\sigma_x/E$.', [S.write(f1)]);
    S.step('Bỏ $\\sigma_x$, chỉ kéo theo $y$: phương $x$ <b>co lại</b> $\\nu\\sigma_y/E$.', [S.set(a, { v: 0 }, { dur: 1.2 }), S.set(b, { v: 1 }, { dur: 1.8, delay: 1.2 }), S.write(f2, { delay: 2 })]);
    S.step('Chỉ kéo theo $z$: phương $x$ lại co thêm $\\nu\\sigma_z/E$.', [S.set(b, { v: 0 }, { dur: 1.2 }), S.set(c, { v: 1 }, { dur: 1.8, delay: 1.2 }), S.write(f3, { delay: 2 })]);
    S.step('Tác dụng cả ba cùng lúc: biến dạng nhỏ, đàn hồi nên ta được phép <b>cộng</b>.', [S.set(a, { v: 1 }, { dur: 2 }), S.set(b, { v: 1 }, { dur: 2 })]);
    S.step('Đó là <b>định luật Hooke tổng quát</b> theo phương $x$.', [S.write(kq), S.indicate([f1, f2, f3])]);
    S.step('Hai phương còn lại viết tương tự.', [S.write(vv)], { wait: 1.5 });
  }
});
