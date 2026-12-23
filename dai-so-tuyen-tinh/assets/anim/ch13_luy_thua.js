/* Hoạt hình ch13 bài 5: A^k x trong cơ sở riêng, A = [[1; 0,5], [0,5; 1]]. */
GeoAnim.register('ch13_luy_thua', {
  bbox: [-4, 5, 12, -5], axes: false, grid: false,
  build: function (S, K) {
    var k = S.value(0), i;
    function c1() { return 0.6 * Math.pow(1.5, k.s.v); }
    function c2() { return 2 * Math.pow(0.5, k.s.v); }
    function X() { return [c1() + c2(), c1() - c2()]; }
    var g1 = [], g2 = [];
    /* lưới theo v1 = (1;1) và v2 = (1;-1), cắt trong khung vuông |x|,|y| ≤ 4 */
    for (i = -6; i <= 6; i += 2) {
      var h = 4 - Math.abs(i) / 2, m = i / 2;
      if (h <= 0) continue;
      g1.push(S.segment([m - h, -m - h], [m + h, -m + h], { color: K.blue, width: i ? 1 : 3 }));
      g2.push(S.segment([m - h, m + h], [m + h, m - h], { color: K.orange, width: i ? 1 : 3 }));
    }
    var v1 = S.arrow([0, 0], [1, 1], { color: K.blue, width: 6 }), v2 = S.arrow([0, 0], [1, -1], { color: K.orange, width: 6 });
    var lv1 = S.tex([0.35, 1.25], '\\vec v_1', { color: K.blue }), lv2 = S.tex([0.35, -1.3], '\\vec v_2', { color: K.orange });
    var x = S.arrow([0, 0], X, { color: K.purple, width: 5 });
    var pa = S.segment(function () { var a = c1(); return [a, a]; }, X, { color: K.orange, width: 3, dash: 6 });
    var pb = S.segment(function () { var b = c2(); return [b, -b]; }, X, { color: K.blue, width: 3, dash: 6 });
    var dots = [0, 1, 2, 3, 4].map(function (n) { var a = 0.6 * Math.pow(1.5, n), b = 2 * Math.pow(0.5, n); return S.point([a + b, a - b], { color: K.green, r: 5 }); });
    var mat = S.tex([8.2, 4], 'A = \\begin{bmatrix} 1 & 0{,}5 \\\\ 0{,}5 & 1 \\end{bmatrix}', { color: K.white });
    var eg = S.tex([8.2, 2.4], 'A\\vec v_1 = 1{,}5\\,\\vec v_1,\\ \\ A\\vec v_2 = 0{,}5\\,\\vec v_2', { color: K.white, size: 0.9 });
    var cx = S.tex([8.2, 0.8], '\\vec x = 0{,}6\\,\\vec v_1 + 2\\,\\vec v_2', { color: K.purple });
    var live = S.tex([8.2, -0.8], function () { return 'k = ' + S.fmt(k.s.v, 0) + ':\\ \\ (' + S.fmt(c1(), 2) + ';\\ ' + S.fmt(c2(), 2) + ')'; }, { color: K.green });
    var fm = S.tex([8.2, -2.4], 'A^k\\vec x = 0{,}6\\cdot 1{,}5^k\\,\\vec v_1 + 2\\cdot 0{,}5^k\\,\\vec v_2', { color: K.yellow, size: 0.9 });
    var fm2 = S.tex([8.2, -4], 'A = CDC^{-1}\\ \\Rightarrow\\ A^k = CD^kC^{-1}', { color: K.yellow, size: 0.95 });
    S.step('Ma trận $A$ có hai vectơ riêng $\\vec v_1$ (hệ số $1{,}5$) và $\\vec v_2$ (hệ số $0{,}5$).', [S.write(mat), S.create([v1, v2], { delay: 0.6 }), S.write([lv1, lv2, eg], { delay: 1.2 })]);
    S.step('Dùng chúng làm trục: ta được một hệ tọa độ mới, hợp với $A$.', [S.create(g1.concat(g2))]);
    S.step('Phân tích $\\vec x$ (tím) theo hai trục: tọa độ riêng $(0{,}6;\\ 2)$.', [S.create(x), S.create([pa, pb], { delay: 0.8 }), S.write(cx, { delay: 1.2 }), S.create(dots[0], { delay: 1.4 })]);
    S.step('Nhân với $A$ một lần: tọa độ thứ nhất nhân $1{,}5$, tọa độ thứ hai nhân $0{,}5$.', [S.write(live), S.set(k, { v: 1 }, { delay: 1, dur: 2 }), S.create(dots[1], { delay: 3 })]);
    S.step('Lặp tiếp. Mỗi trục co giãn <b>độc lập</b> với trục kia.', [S.set(k, { v: 2 }, { dur: 1.5 }), S.create(dots[2], { delay: 1.5 }), S.set(k, { v: 3 }, { delay: 2, dur: 1.5 }), S.create(dots[3], { delay: 3.5 })]);
    S.step('Sau vài bước, thành phần theo $\\vec v_2$ gần như biến mất: điểm áp sát đường của $\\vec v_1$.', [S.set(k, { v: 4 }, { dur: 2 }), S.create(dots[4], { delay: 2 })]);
    S.step('Trong cơ sở riêng, lũy thừa ma trận chỉ còn là lũy thừa của hai con số.', [S.write(fm), S.write(fm2, { delay: 1.2 })]);
  }
});
