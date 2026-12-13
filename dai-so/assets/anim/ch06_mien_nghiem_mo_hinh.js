/* Hoạt hình ch06 bài 2: miền nghiệm của hệ 2x+y<=40, x+3y<=45, x,y>=0 và giá trị lớn nhất của F = 3x + 4y */
GeoAnim.register('ch06_mien_nghiem_mo_hinh', {
  bbox: [-7, 22, 29, -5], axes: 'numbers',
  build: function (S, K) {
    var X0 = -7, X1 = 29, Y0 = -5, Y1 = 22, BOX = [[X0, Y1], [X1, Y1], [X1, Y0], [X0, Y0]];
    /* cắt đa giác lồi theo nửa mặt phẳng ax + by <= c */
    function clipPoly(poly, a, b, c) {
      var out = [], i, n = poly.length;
      for (i = 0; i < n; i++) {
        var p = poly[i], q = poly[(i + 1) % n], vp = a * p[0] + b * p[1] - c, vq = a * q[0] + b * q[1] - c;
        if (vp <= 0) out.push(p);
        if ((vp < 0 && vq > 0) || (vp > 0 && vq < 0)) { var s = vp / (vp - vq); out.push([p[0] + s * (q[0] - p[0]), p[1] + s * (q[1] - p[1])]); }
      }
      return out;
    }
    /* đoạn của đường ax + by = c nằm trong khung */
    function clipLine(a, b, c) {
      var poly = clipPoly(clipPoly(BOX, a, b, c), -a, -b, -c), best = [poly[0], poly[0]], d = -1, i, j;
      for (i = 0; i < poly.length; i++) for (j = i + 1; j < poly.length; j++) {
        var dd = Math.hypot(poly[i][0] - poly[j][0], poly[i][1] - poly[j][1]); if (dd > d) { d = dd; best = [poly[i], poly[j]]; }
      }
      return best;
    }
    var m = 3, n = 4, F = function (p) { return m * p[0] + n * p[1]; };
    /* đỉnh của miền: giải hệ 2x + y = 40, x + 3y = 45 */
    var det = 2 * 3 - 1 * 1, Bx = (40 * 3 - 45 * 1) / det, By = (2 * 45 - 1 * 40) / det;
    var O = [0, 0], A = [20, 0], B = [Bx, By], C = [0, 15];
    var s1 = clipLine(2, 1, 40), s2 = clipLine(1, 3, 45);
    var l1 = S.segment(s1[0], s1[1], { color: K.blue, width: 3 });
    var l2 = S.segment(s2[0], s2[1], { color: K.green, width: 3 });
    var h1 = S.polygon(clipPoly(BOX, 2, 1, 40), { color: K.blue, fill: K.blue, fillOpacity: 0.14, width: 0 });
    var h2 = S.polygon(clipPoly(BOX, 1, 3, 45), { color: K.green, fill: K.green, fillOpacity: 0.14, width: 0 });
    var t1 = S.tex([15.3, 20], '2x + y \\le 40', { color: K.blue, size: 1.25 });
    var t2 = S.tex([1.5, 19.5], 'x + 3y \\le 45', { color: K.green, size: 1.25 });
    var Opt = S.point(O, { color: K.white, r: 5, label: 'O', labelDir: [-1.6, -1.6] });
    var to = S.tex([20, 17.8], '\\text{Thử } O:\\ 0 \\le 40\\ \\text{đúng}', { color: K.white, size: 1.06 });
    var region = S.polygon([O, A, B, C], { color: K.yellow, fill: K.yellow, fillOpacity: 0.28, width: 3 });
    var V = [S.point(A, { color: K.yellow, r: 6, label: 'A(20;0)', labelDir: [1.8, 1.3] }),
             S.point(B, { color: K.yellow, r: 6, label: 'B(' + Bx + ';' + By + ')', labelDir: [2.2, 1.2] }),
             S.point(C, { color: K.yellow, r: 6, label: 'C(0;15)', labelDir: [-3.2, 1.2] })];
    var fv = [S.tex([20, -2.3], 'F = ' + F(A), { color: K.orange, size: 1.13 }),
              S.tex([B[0] + 7, B[1] + 1], 'F = ' + F(B), { color: K.orange, size: 1.13 }),
              S.tex([-3.8, 12.2], 'F = ' + F(C), { color: K.orange, size: 1.13 }),
              S.tex([3, -2.3], 'F = ' + F(O), { color: K.orange, size: 1.13 })];
    var ftex = S.tex([21.5, 19.5], 'F = 3x + 4y', { color: K.orange, size: 1.38 });
    var k = S.value(0);
    var lvl = S.segment(function () { return clipLine(m, n, k.s.v)[0]; }, function () { return clipLine(m, n, k.s.v)[1]; }, { color: K.orange, dash: 8, width: 2.5 });
    var kt = S.tex([21.5, 17.5], function () { return '3x + 4y = ' + Math.round(k.s.v); }, { color: K.orange, size: 1.19 });
    var best = Math.max(F(O), F(A), F(B), F(C));
    var res = S.tex([21.5, 15.3], 'F_{\\max} = ' + best + '\\ \\text{tại } B', { color: K.yellow, size: 1.25 });

    S.step('Một xưởng làm hai loại hàng: $2x + y \\le 40$ (vải). Điểm thử $O(0;0)$ cho $0 \\le 40$ đúng, nên tô nửa mặt phẳng chứa $O$.',
      [S.create(l1, { dur: 1.4 }), S.write(t1, { delay: 0.8 }), S.create(Opt, { delay: 1.4 }), S.write(to, { delay: 1.6 }), S.fadeIn(h1, { delay: 2, dur: 1.2 })], { wait: 0.8 });
    S.step('Ràng buộc thứ hai $x + 3y \\le 45$ (giờ công): vẽ đường biên, thử $O$, tô nửa mặt phẳng chứa $O$.',
      [S.fadeOut(to, { dur: 0.3 }), S.create(l2, { dur: 1.4 }), S.write(t2, { delay: 0.8 }), S.fadeIn(h2, { delay: 1.4, dur: 1.2 })]);
    S.step('Thêm $x \\ge 0$, $y \\ge 0$. <b>Miền nghiệm của hệ</b> là phần chung của các nửa mặt phẳng: tứ giác $OABC$.',
      [S.fadeOut([h1, h2], { dur: 0.5 }), S.create(region, { dur: 1.6, delay: 0.3 })]);
    S.step('Các đỉnh: $A(20;0)$, $C(0;15)$ và $B$ là giao điểm hai đường biên: giải hệ ta được $B(' + Bx + ';' + By + ')$.',
      [S.lag(S.create(V), 0.5)]);
    S.step('Hàm lợi nhuận $F = 3x + 4y$ tính tại các đỉnh: $F(O) = ' + F(O) + '$, $F(A) = ' + F(A) + '$, $F(C) = ' + F(C) + '$, $F(B) = ' + F(B) + '$.',
      [S.write(ftex), S.lag(S.write(fv), 0.5, 0.6)]);
    S.step('Hình dung: đường mức $3x + 4y = k$ trượt dần lên. Tại $k = 60$ nó đi qua $A$ và $C$.',
      [S.fadeIn([lvl, kt]), S.set(k, { v: 60, dur: 3.5, delay: 0.4, ease: 'inOut' })]);
    S.step('Tăng $k$ thêm nữa: đường mức vẫn còn cắt miền cho tới đúng đỉnh $B$ ($k = ' + best + '$); xa hơn nữa thì ra khỏi miền.',
      [S.set(k, { v: best, dur: 3, ease: 'inOut' }), S.write(res, { delay: 3.2 }), S.indicate(V[1], { delay: 3.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> trên miền đa giác bị chặn, $F = mx + ny$ đạt giá trị lớn nhất (nhỏ nhất) tại một đỉnh. Ở đây $F_{\\max} = ' + best + '$ tại $B(' + Bx + ';' + By + ')$.',
      [S.indicate(res, { dur: 1.2 }), S.indicate(region, { delay: 0.5 })], { wait: 1.5 });
  }
});
