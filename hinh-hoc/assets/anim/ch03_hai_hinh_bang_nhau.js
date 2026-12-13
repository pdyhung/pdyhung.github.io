/* Hoạt hình ch03 b1: hai hình bằng nhau = chồng khít nhờ phép dời hình (tịnh tiến, quay, lật) */
GeoAnim.register('ch03_hai_hinh_bang_nhau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var base = [[-7, -3], [-3, -3], [-6, 0]];
    var cx = (base[0][0] + base[1][0] + base[2][0]) / 3, cy = (base[0][1] + base[1][1] + base[2][1]) / 3;
    var SH = [9.5, 1.5], ANG = 90;
    // phép dời hình có tham số: lật (f: 1 -> -1), quay (g: độ), tịnh tiến (t: 0 -> 1)
    function mv(p, f, g, t) {
      var x = cx + f * (p[0] - cx), y = p[1] - cy; x -= cx;
      var a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      return [cx + x * c - y * s + t * SH[0], cy + x * s + y * c + t * SH[1]];
    }
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var tf = S.value(1), tg = S.value(0), tt = S.value(0);
    var T = base.map(function (p) { return mv(p, -1, ANG, 1); });
    var gA = S.polygon(base, { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3 });
    var A = S.point(base[0], { color: K.blue, label: 'A', labelDir: [-0.4, -0.3] });
    var B = S.point(base[1], { color: K.blue, label: 'B', labelDir: [0.4, -0.3] });
    var C = S.point(base[2], { color: K.blue, label: 'C', labelDir: [-0.2, 0.45] });
    var gT = S.polygon(T, { color: K.green, fill: K.green, fillOpacity: 0.12, width: 3, dash: 8 });
    function dirOut(p) { var dx = p[0] - (T[0][0] + T[1][0] + T[2][0]) / 3, dy = p[1] - (T[0][1] + T[1][1] + T[2][1]) / 3, l = Math.hypot(dx, dy); return [0.55 * dx / l, 0.55 * dy / l]; }
    var D = S.point(T[0], { color: K.green, label: 'D', labelDir: dirOut(T[0]) });
    var E = S.point(T[1], { color: K.green, label: 'E', labelDir: dirOut(T[1]) });
    var F = S.point(T[2], { color: K.green, label: 'F', labelDir: dirOut(T[2]) });
    var cp = S.polygon(function () { return base.map(function (p) { return mv(p, tf.s.v, tg.s.v, tt.s.v); }); },
      { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    var arr = S.arrow([cx, cy], [cx + SH[0], cy + SH[1]], { color: K.teal, width: 2, dash: 6 });
    var rotArc = S.arc([cx + SH[0], cy + SH[1]], 1.4, 0, ANG, { color: K.purple, width: 3 });
    var flip = S.tex([0, -4.2], '\\text{lật mặt giấy}', { color: K.pink, size: 0.9 });
    var AB = S.ticks(A, B, 1, { color: K.blue }), BC = S.ticks(B, C, 2, { color: K.blue }), CA = S.ticks(C, A, 3, { color: K.blue });
    var DE = S.ticks(D, E, 1, { color: K.green }), EF = S.ticks(E, F, 2, { color: K.green }), FD = S.ticks(F, D, 3, { color: K.green });
    var per = base[0], P1 = dist(base[0], base[1]) + dist(base[1], base[2]) + dist(base[2], base[0]);
    var area = Math.abs((base[1][0] - base[0][0]) * (base[2][1] - base[0][1]) - (base[2][0] - base[0][0]) * (base[1][1] - base[0][1])) / 2;
    var cor = S.tex([0, 3.6], '\\triangle ABC = \\triangle DEF', { color: K.yellow, size: 1.3 });
    var side = S.tex([0, 2.4], 'AB = DE,\\; BC = EF,\\; CA = FD', { size: 0.95 });
    var ang = S.tex([0, 1.4], '\\widehat{A} = \\widehat{D},\\; \\widehat{B} = \\widehat{E},\\; \\widehat{C} = \\widehat{F}', { size: 0.95 });
    var inv = S.tex([0, -3.4], 'P = ' + S.fmt(P1, 2) + ',\\quad S = ' + S.fmt(area, 0), { color: K.white, size: 1.05 });

    S.step('Đây là tam giác $ABC$. Có một tờ giấy cắt sẵn tam giác thứ hai $DEF$ (nét đứt xanh lá). Hai tam giác có &ldquo;giống hệt nhau&rdquo; không?',
      [S.create(gA, { dur: 1.2 }), S.lag([S.create(A), S.create(B), S.create(C)], 0.2, 0.6), S.create(gT, { delay: 1.2, dur: 1.2 }), S.lag([S.create(D), S.create(E), S.create(F)], 0.2, 1.8)]);
    S.step('Hãy nhấc bản sao của $ABC$ và &lt;b&gt;xê dịch&lt;/b&gt; sang bên phải: đó là phép tịnh tiến.',
      [S.create(cp), S.create(arr, { delay: 0.5 }), S.set(tt, { v: 1 }, { dur: 2.2, delay: 1 })]);
    S.step('Tiếp theo &lt;b&gt;xoay&lt;/b&gt; nó $90^\\circ$: phép quay.',
      [S.create(rotArc), S.set(tg, { v: ANG }, { dur: 2, delay: 0.3 })]);
    S.step('Cuối cùng &lt;b&gt;lật mặt giấy&lt;/b&gt;: phép đối xứng trục. Bản sao chồng khít lên $DEF$!',
      [S.write(flip), S.set(tf, { v: -1 }, { dur: 2.2, delay: 0.3 }), S.indicate(gT, { delay: 2.6, dur: 1.2 })], { wait: 0.6 });
    S.step('Ba phép trên đều giữ nguyên khoảng cách, nên là &lt;b&gt;phép dời hình&lt;/b&gt;. Vậy $\\triangle ABC = \\triangle DEF$, các đỉnh viết theo đúng thứ tự tương ứng.',
      [S.fadeOut([arr, rotArc, flip]), S.write(cor, { delay: 0.4 })]);
    S.step('Các cạnh tương ứng bằng nhau (cùng số gạch), các góc tương ứng bằng nhau.',
      [S.lag([S.create(AB), S.create(DE), S.create(BC), S.create(EF), S.create(CA), S.create(FD)], 0.25), S.write(side, { delay: 1.8 }), S.write(ang, { delay: 2.6 })]);
    S.step('Hệ quả: hai hình bằng nhau có cùng chu vi và cùng diện tích. Ở đây $P = ' + S.fmt(P1, 2) + '$ và $S = ' + S.fmt(area, 0) + '$ cho cả hai.',
      [S.write(inv)]);
    S.step('&lt;b&gt;Hai hình bằng nhau&lt;/b&gt; nếu có một phép dời hình biến hình này thành hình kia. Ngược lại, cùng diện tích chưa chắc đã bằng nhau!',
      [S.indicate(cor, { dur: 1.2 })], { wait: 1.5 });
  }
});
