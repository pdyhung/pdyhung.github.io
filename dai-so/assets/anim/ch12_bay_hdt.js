/* Hoạt hình ch12 bài 9: lập phương của một tổng — tám khối, bốn nhóm; và tổng, hiệu hai lập phương */
GeoAnim.register('ch12_bay_hdt', {
  bbox: [-1.5, 7.5, 16, -3.2],
  build: function (S, K) {
  function R(x0, y0, x1, y1, c, fo) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: fo || 0.4, width: 2 }); }
  function cl(c, s) { return '\\color{' + K[c] + '}{' + s + '}'; }

    var a = 2, b = 1, k = 1.3, g = S.value(0);
    var seg = [[0, a * k], [a * k, (a + b) * k]];
    var cols = [K.blue, K.green, K.orange, K.yellow];
    function P(x, y, z, o) { return [x + 0.45 * z + o[0], y + 0.3 * z + o[1]]; }
    var blocks = [], vol = [0, 0, 0, 0], cnt = [0, 0, 0, 0], faces = [], ix, iy, iz;
    for (iz = 1; iz >= 0; iz--) for (iy = 0; iy < 2; iy++) for (ix = 0; ix < 2; ix++) {
      (function (ix, iy, iz) {
        var x0 = seg[ix][0], x1 = seg[ix][1], y0 = seg[iy][0], y1 = seg[iy][1], z0 = seg[iz][0], z1 = seg[iz][1];
        var nb = ix + iy + iz, c = cols[nb];
        vol[nb] += Math.round((x1 - x0) * (y1 - y0) * (z1 - z0) / (k * k * k)); cnt[nb]++;
        function off() { return [g.s.v * (ix + 0.45 * iz), g.s.v * (iy + 0.3 * iz)]; }
        var ff = S.polygon(function () { var o = off(); return [P(x0, y0, z0, o), P(x1, y0, z0, o), P(x1, y1, z0, o), P(x0, y1, z0, o)]; }, { color: c, fill: c, fillOpacity: 0.92, width: 2 });
        var ft = S.polygon(function () { var o = off(); return [P(x0, y1, z0, o), P(x1, y1, z0, o), P(x1, y1, z1, o), P(x0, y1, z1, o)]; }, { color: c, fill: c, fillOpacity: 1, width: 2 });
        var fr = S.polygon(function () { var o = off(); return [P(x1, y0, z0, o), P(x1, y0, z1, o), P(x1, y1, z1, o), P(x1, y1, z0, o)]; }, { color: c, fill: c, fillOpacity: 0.7, width: 2 });
        blocks.push({ nb: nb, objs: [ff, ft, fr] });
      })(ix, iy, iz);
    }
    function grp(nb) { var r = []; blocks.forEach(function (bl) { if (bl.nb === nb) r = r.concat(bl.objs); }); return r; }
    var all = []; blocks.forEach(function (bl) { all = all.concat(bl.objs); });
    var total = vol[0] + vol[1] + vol[2] + vol[3], side = a + b;
    var X0 = 12;
    var cap = S.tex([X0, 6.4], '(a + b)^3,\\; a = ' + a + ',\\, b = ' + b, { size: 1.2 });
    var rr = [
      S.tex([X0, 5], 'a^3 = ' + vol[0], { color: K.blue, size: 1.05 }),
      S.tex([X0, 4], cnt[1] + ' \\cdot a^2b = ' + cnt[1] + ' \\cdot ' + (a * a * b) + ' = ' + vol[1], { color: K.green, size: 1.05 }),
      S.tex([X0, 3], cnt[2] + ' \\cdot ab^2 = ' + cnt[2] + ' \\cdot ' + (a * b * b) + ' = ' + vol[2], { color: K.orange, size: 1.05 }),
      S.tex([X0, 2], 'b^3 = ' + vol[3], { color: K.yellow, size: 1.05 })
    ];
    var tot = S.tex([X0, 0.7], vol.join(' + ') + ' = ' + total + ' = ' + side + '^3', { size: 0.95 });
    var form = S.tex([X0, -0.7], '(a + b)^3 = ' + cl('blue', 'a^3') + ' + ' + cl('green', '3a^2b') + ' + ' + cl('orange', '3ab^2') + ' + ' + cl('yellow', 'b^3'), { size: 0.78 });
    var dv = Math.pow(a - b, 3), dv2 = Math.pow(a, 3) - 3 * a * a * b + 3 * a * b * b - Math.pow(b, 3);
    var dif = S.tex([X0, 5.2], '(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3', { size: 0.8, color: K.green });
    var difn = S.tex([X0, 4.1], '(' + a + ' - ' + b + ')^3 = ' + dv + ' = ' + vol[0] + ' - ' + (3 * a * a * b) + ' + ' + (3 * a * b * b) + ' - ' + vol[3] + ' = ' + dv2, { size: 0.78 });
    var sc = a * a * a + b * b * b, sc2 = (a + b) * (a * a - a * b + b * b), dc = a * a * a - b * b * b, dc2 = (a - b) * (a * a + a * b + b * b);
    var c1 = S.tex([X0, 2.7], 'a^3 + b^3 = (a + b)(a^2 - ab + b^2)', { size: 0.9, color: K.orange });
    var c1n = S.tex([X0, 1.7], sc + ' = ' + (a + b) + ' \\cdot ' + (a * a - a * b + b * b) + ' = ' + sc2, { size: 0.85 });
    var c2 = S.tex([X0, 0.3], 'a^3 - b^3 = (a - b)(a^2 + ab + b^2)', { size: 0.9, color: K.red });
    var c2n = S.tex([X0, -0.7], dc + ' = ' + (a - b) + ' \\cdot ' + (a * a + a * b + b * b) + ' = ' + dc2, { size: 0.85 });
    S.step('Khối lập phương cạnh $a + b$ (ở đây $a = ' + a + '$, $b = ' + b + '$): thể tích $(a + b)^3 = ' + Math.pow(side, 3) + '$.',
      [S.lag(all.map(function (m) { return S.fadeIn(m); }), 0.05), S.write(cap, { delay: 0.8 })]);
    S.step('Cắt khối theo hai mặt phẳng: ta được <b>tám khối</b> nhỏ. Kéo chúng ra xa nhau để dễ đếm.',
      [S.set(g, { v: 0.9, dur: 2, ease: 'inOut' })]);
    S.step('Một khối cạnh $a$ (xanh dương): thể tích $a^3 = ' + vol[0] + '$.',
      [S.indicate(grp(0), { color: K.blue }), S.write(rr[0], { delay: 0.3 })]);
    S.step('Ba khối $a \\times a \\times b$ (xanh lá) và ba khối $a \\times b \\times b$ (cam).',
      [S.indicate(grp(1), { color: K.green }), S.write(rr[1], { delay: 0.3 }), S.indicate(grp(2), { color: K.orange, delay: 1.2 }), S.write(rr[2], { delay: 1.5 })]);
    S.step('Cuối cùng một khối nhỏ cạnh $b$ (vàng): $b^3 = ' + vol[3] + '$. Cộng lại được đúng $' + total + '$.',
      [S.indicate(grp(3), { color: K.yellow }), S.write(rr[3], { delay: 0.3 }), S.write(tot, { delay: 1 })]);
    S.step('Ghép lại: $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ — hệ số $1, 3, 3, 1$.',
      [S.set(g, { v: 0, dur: 1.8, ease: 'inOut' }), S.write(form, { delay: 1 })]);
    S.step('Với hiệu, các dấu <b>xen kẽ</b>: $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$. Kiểm tra: $' + dv + ' = ' + dv2 + '$.',
      [S.fadeOut([cap].concat(rr, [tot, form]), { dur: 0.5 }), S.write(dif, { delay: 0.6 }), S.write(difn, { delay: 1.4 })]);
    S.step('Hai hằng đẳng thức nữa: tổng và hiệu hai lập phương, với nhân tử “bình phương thiếu”.',
      [S.fadeOut([dif, difn], { dur: 0.4 }), S.write(c1, { delay: 0.5 }), S.write(c1n, { delay: 1 }), S.write(c2, { delay: 1.8 }), S.write(c2n, { delay: 2.3 })]);
    S.step('<b>Tóm lại:</b> bảy hằng đẳng thức đáng nhớ = ba hằng đẳng thức bậc hai + bốn hằng đẳng thức lập phương.',
      [S.indicate([c1, c2], { dur: 1.2 }), S.fadeOut(all, { delay: 0.2, dur: 1 })], { wait: 1.5 });
  }
});
