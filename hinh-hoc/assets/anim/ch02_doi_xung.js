/* Hoạt hình ch02 b5: tính đối xứng của hình phẳng */
GeoAnim.register('ch02_doi_xung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var n = 5, R = 3.2, C0 = [-2.5, 0], rad = Math.PI / 180;
    function vert(i, off) { var a = (90 + i * 360 / n + off) * rad; return [C0[0] + R * Math.cos(a), C0[1] + R * Math.sin(a)]; }
    function pent(off) { var p = []; for (var i = 0; i < n; i++) p.push(vert(i, off)); return p; }
    var ang = S.value(0);
    var base = S.polygon(pent(0), { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var mark = S.point(vert(0, 0), { color: K.white, r: 6 });
    var turned = S.polygon(function () { return pent(ang.s.v); }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var mk2 = S.point(function () { return vert(0, ang.s.v); }, { color: K.orange, r: 7 });
    var cen = S.point(C0, { color: K.yellow, r: 5, label: 'O', labelDir: [0.3, -0.5] });
    var axes = [];
    for (var i = 0; i < n; i++) { var a = (90 + i * 360 / n) * rad; axes.push(S.segment([C0[0] - 1.25 * R * Math.cos(a), C0[1] - 1.25 * R * Math.sin(a)], [C0[0] + 1.25 * R * Math.cos(a), C0[1] + 1.25 * R * Math.sin(a)], { color: K.yellow, dash: 8, width: 2 })); }
    var cnt = S.tex([4.2, 2.5], function () { var k = Math.floor(ang.s.v / (360 / n) + 1e-6); return '\\alpha = ' + S.fmt(ang.s.v, 0) + '^\\circ'; }, { color: K.orange, size: 1.2 });
    var cnt2 = S.tex([4.2, 1.3], function () { var k = Math.floor(ang.s.v / (360 / n) + 1e-6); return '\\text{số lần trùng: } ' + (k === 0 ? 1 : k + 1 > n ? n : k + 1); }, { color: K.yellow, size: 1.1 });
    var nAx = S.tex([4.2, -1], '\\text{5 trục đối xứng}', { color: K.yellow, size: 1.1 });
    var nRot = S.tex([4.2, -2.2], function () { return '\\text{góc nhỏ nhất } \\tfrac{360^\\circ}{' + n + '} = ' + S.fmt(360 / n, 0) + '^\\circ'; }, { color: K.orange, size: 1.1 });
    // hình chữ nhật 6 x 3
    var W = 3, H = 1.5, RC = [-0.0, 0];
    var rect = S.polygon([[-W, -H], [W, -H], [W, H], [-W, H]], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var diag = S.line([-W, -H], [W, H], { color: K.red, dash: 8, width: 2 });
    var ex = S.value(0);
    var th = Math.atan2(H, W), u = [Math.cos(th), Math.sin(th)];
    function fl(p, w) { var t = p[0] * u[0] + p[1] * u[1], px = p[0] - t * u[0], py = p[1] - t * u[1], c = Math.cos(Math.PI * w); return [t * u[0] + px * c, t * u[1] + py * c]; }
    var rcorn = [[-W, -H], [W, -H], [W, H], [-W, H]];
    var flipD = S.polygon(function () { return rcorn.map(function (p) { return fl(p, ex.s.v); }); }, { color: K.red, fill: K.red, fillOpacity: 0.2, width: 3 });
    var bad = S.tex([0, -3.6], '\\text{Đường chéo không là trục: ảnh không trùng hình}', { color: K.red, size: 1.1 });
    var ax1 = S.segment([0, -2.5], [0, 2.5], { color: K.green, dash: 8, width: 2 }), ax2 = S.segment([-4.2, 0], [4.2, 0], { color: K.green, dash: 8, width: 2 });
    var good = S.tex([0, -3.6], '\\text{Hai đường trung bình là trục: hình trùng chính nó}', { color: K.green, size: 1.1 });
    var oc = S.point([0, 0], { color: K.yellow, r: 5, label: 'O', labelDir: [0.3, -0.5] });
    var half = S.rotate;
    var rr = S.tex([0, 3.8], '2 \\text{ trục},\\ \\text{tâm đối xứng } O,\\ \\text{bậc } 2\\ (180^\\circ)', { color: K.green, size: 1.1 });
    var sum = [S.tex([0, 3.2], '\\text{Đa giác đều } n \\text{ cạnh}', { size: 1.3, color: K.white }),
      S.tex([0, 1.8], 'n \\text{ trục đối xứng}', { size: 1.2, color: K.yellow }),
      S.tex([0, 0.5], '\\text{đối xứng quay bậc } n,\\ \\text{góc nhỏ nhất } \\dfrac{360^\\circ}{n}', { size: 1.2, color: K.orange }),
      S.tex([0, -1.1], '\\text{có tâm đối xứng} \\iff n \\text{ chẵn}', { size: 1.2, color: K.green })];

    S.step('Một <b>ngũ giác đều</b> tâm $O$. Một hình gọi là đối xứng nếu có phép biến hình biến nó thành chính nó.',
      [S.create(base, { dur: 1.3 }), S.fadeIn([mark, cen], { delay: 1 })]);
    S.step('<b>Trục đối xứng:</b> mỗi đường nối một đỉnh với tâm là một trục. Ngũ giác đều có $5$ trục.',
      [S.lag(axes.map(function (a) { return S.create(a, { dur: 0.7 }); }), 0.25), S.write(nAx, { delay: 1.8 })]);
    S.step('<b>Đối xứng quay:</b> quay ngũ giác (màu cam) quanh $O$. Sau mỗi $\\dfrac{360^\\circ}{5} = 72^\\circ$ nó lại trùng với chính nó.',
      [S.fadeOut(axes, { dur: 0.5 }), S.fadeOut(nAx, { dur: 0.5 }), S.fadeIn([turned, mk2], { delay: 0.5 }), S.write([cnt, cnt2], { delay: 0.8 }), S.set(ang, { v: 72, dur: 2, delay: 1.2 }), S.write(nRot, { delay: 3 })], { wait: 1 });
    S.step('Cứ tiếp tục quay: sau $5$ lần quay $72^\\circ$ (đủ $360^\\circ$) thì về vị trí đầu. Bậc đối xứng quay là $5$.',
      [S.set(ang, { v: 360, dur: 5, delay: 0.3, ease: 'linear' })], { wait: 1 });
    S.step('Hình chữ nhật $6 \\times 3$ (không vuông): gập theo <b>đường chéo</b> thử xem…',
      [S.fadeOut([base, mark, turned, mk2, cen, cnt, cnt2, nRot], { dur: 0.6 }), S.create(rect, { delay: 0.6 }), S.create(diag, { delay: 1.4 }), S.fadeIn(flipD, { delay: 2 }), S.set(ex, { v: 1, dur: 2.6, delay: 2 }), S.write(bad, { delay: 4.4 })], { wait: 1 });
    S.step('…hai nửa <b>không</b> chồng khít. Nhưng gập theo hai <b>đường trung bình</b> thì khít: đó mới là các trục đối xứng.',
      [S.fadeOut([diag, flipD, bad], { dur: 0.5 }), S.create([ax1, ax2], { delay: 0.5 }), S.fadeIn(oc, { delay: 1 }), S.write(good, { delay: 1.2 })], { wait: 1 });
    S.step('Hình chữ nhật có $2$ trục, tâm đối xứng $O$ (quay $180^\\circ$ trùng chính nó), đối xứng quay bậc $2$.',
      [S.fadeOut(good, { dur: 0.4 }), S.write(rr, { delay: 0.4 }), S.indicate(oc, { delay: 1 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> đa giác đều $n$ cạnh có $n$ trục, đối xứng quay bậc $n$ với góc nhỏ nhất $\\dfrac{360^\\circ}{n}$; có tâm đối xứng khi và chỉ khi $n$ chẵn.',
      [S.fadeOut([rect, ax1, ax2, oc, rr], { dur: 0.6 }), S.lag(sum.map(function (s) { return S.write(s); }), 0.6, 0.6)], { wait: 1.5 });
  }
});
