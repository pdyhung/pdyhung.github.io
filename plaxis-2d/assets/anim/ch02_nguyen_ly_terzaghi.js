/* σ = u + σ′: nước gánh một phần tải; hạ nước thì hạt đất gánh nhiều hơn */
GeoAnim.register('ch02_nguyen_ly_terzaghi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var v = S.value(0), x0 = -7, x1 = -3, yb = -4, ytop = 3, i, grains = [];
    var soil = S.polygon([[x0, ytop], [x1, ytop], [x1, yb], [x0, yb]], { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 2 });
    var water = S.polygon([[x0, 0.2], [x1, 0.2], [x1, yb], [x0, yb]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.25 });
    for (i = 0; i < 18; i++) grains.push(S.point([x0 + 0.6 + (i % 6) * 0.57 + (Math.floor(i / 6) % 2) * 0.28, ytop - 0.8 - Math.floor(i / 6) * 2.6 - (i % 2) * 0.4], { color: K.orange, r: 7 }));
    var load = S.arrow([-5, 4.6], [-5, ytop + 0.1], { color: K.red, width: 5 }), tl = S.tex([-3.6, 4.1], '\\sigma', { color: K.red, size: 1.2 });
    var base = S.segment([-0.2, yb], [7.6, yb], { color: K.grey, width: 2 });
    function bar(xa, xb, hf, c) { return S.polygon(function () { var h = hf(); return [[xa, yb], [xb, yb], [xb, yb + h], [xa, yb + h]]; }, { color: c, fill: c, fillOpacity: 0.45, width: 2 }); }
    var ks = 0.075, bs = bar(0.3, 1.9, function () { return 100 * ks; }, K.red), bu = bar(2.5, 4.1, function () { return v.s.v * ks; }, K.blue), be = bar(4.7, 6.3, function () { return (100 - v.s.v) * ks; }, K.green);
    var ls = S.tex([1.1, -4.8], '\\sigma', { color: K.red }), lu = S.tex([3.3, -4.8], 'u', { color: K.blue }), le = S.tex([5.5, -4.8], "\\sigma'", { color: K.green });
    var ns = S.tex([1.1, 4.1 - 0.4], '100', { color: K.red, size: 0.9 }), nu = S.tex(function () { return [3.3, yb + v.s.v * ks + 0.6]; }, function () { return S.fmt(v.s.v, 0); }, { color: K.blue, size: 0.9 }), ne = S.tex(function () { return [5.5, yb + (100 - v.s.v) * ks + 0.6]; }, function () { return S.fmt(100 - v.s.v, 0); }, { color: K.green, size: 0.9 });
    var eq = S.tex([-5, -4.6], "\\sigma' = \\sigma - u", { color: K.yellow, size: 1.3 });
    S.step('Một phân tố đất bão hòa: hạt đất (chấm cam) và nước trong các lỗ rỗng (màu xanh).', [S.create(soil), S.fadeIn(water, { delay: 0.4 }), S.lag(grains.map(function (g) { return S.create(g); }), 0.05, 0.4)]);
    S.step('Đặt tải $\\sigma$ lên mặt. Tải này là <b>ứng suất tổng</b>.', [S.create(load), S.write(tl, { delay: 0.5 }), S.create(base, { delay: 0.5 }), S.fadeIn(bs, { delay: 0.5 }), S.write(ls, { delay: 0.8 }), S.write(ns, { delay: 0.8 })]);
    S.step('Nước chưa kịp chảy đi nên gánh một phần: áp lực nước $u$ tăng lên 60.', [S.fadeIn(bu), S.write(lu, { delay: 0.3 }), S.set(v, { v: 60 }, { dur: 1.8 }), S.fadeIn(nu, { delay: 0.5 })]);
    S.step('Phần còn lại do <b>hạt đất</b> truyền cho nhau: ứng suất hữu hiệu $\\sigma\'$.', [S.fadeIn(be), S.write(le, { delay: 0.3 }), S.fadeIn(ne, { delay: 0.5 })]);
    S.step('Đó là nguyên lý Terzaghi: chỉ phần $\\sigma\'$ làm đất chặt lại và sinh ma sát.', [S.write(eq), S.indicate(be, { delay: 0.8 })]);
    S.step('Hạ mực nước ngầm: nước trong đất rút bớt, $u$ giảm từ 60 xuống 30.', [S.set(water, { opacity: 0.4 }, { dur: 1.2 }), S.set(v, { v: 30 }, { dur: 2.2 })]);
    S.step('Tải tổng không đổi nên $\\sigma\'$ <b>tăng</b> từ 40 lên 70: hạt đất bị nén thêm và nền lún.', [S.indicate(be), S.indicate(ne, { delay: 0.5 })], { wait: 1 });
  }
});
