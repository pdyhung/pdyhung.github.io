/* Hoạt hình ch02 bài 6: cùng một điểm, đổi lưới theo cơ sở thì đổi tọa độ. */
GeoAnim.register('ch02_co_so', {
  bbox: [-6, 6, 10, -5],
  build: function (S, K) {
    var O = [0, 0], b1 = [2, 1], b2 = [-1, 1], x = [3, 3];
    var std = [], neu = [];
    for (var k = -5; k <= 5; k++) {
      std.push(S.segment([k, -5], [k, 5], { color: K.grey, width: k ? 1 : 2 }));
      std.push(S.segment([-5, k], [5, k], { color: K.grey, width: k ? 1 : 2 }));
    }
    /* Đoạn của đường k·p + t·d nằm trong khung [-6, 5.6] × [-5, 5] */
    function clip(p, d) {
      var lo = -99, hi = 99, box = [[-6, 5.6], [-5, 5]];
      for (var i = 0; i < 2; i++) { var a = (box[i][0] - p[i]) / d[i], b = (box[i][1] - p[i]) / d[i]; lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b)); }
      return hi > lo ? [[p[0] + lo * d[0], p[1] + lo * d[1]], [p[0] + hi * d[0], p[1] + hi * d[1]]] : null;
    }
    for (var j = -5; j <= 5; j++) {
      var s = clip([j * b2[0], j * b2[1]], b1), t = clip([j * b1[0], j * b1[1]], b2);
      if (s) neu.push(S.segment(s[0], s[1], { color: K.blue, width: j ? 1.3 : 2.5 }));
      if (t) neu.push(S.segment(t[0], t[1], { color: K.orange, width: j ? 1.3 : 2.5 }));
    }
    var px = S.point(x, { color: K.purple, r: 8, label: '\\vec x', labelDir: [0.45, 0.35] });
    var e1 = S.arrow(O, [1, 0], { color: K.blue, width: 5 }), e2 = S.arrow(O, [0, 1], { color: K.orange, width: 5 });
    var p1 = S.arrow(O, [3, 0], { color: K.blue, width: 4 }), p2 = S.arrow([3, 0], x, { color: K.orange, width: 4 });
    var f1 = S.tex([7.8, 3.6], '\\vec x = 3\\vec e_1 + 3\\vec e_2', { size: 0.95 });
    var v1 = S.arrow(O, b1, { color: K.blue, width: 5 }), v2 = S.arrow(O, b2, { color: K.orange, width: 5 });
    var l1 = S.tex([2.25, 0.55], '\\vec b_1', { color: K.blue }), l2 = S.tex([-1.45, 1.25], '\\vec b_2', { color: K.orange });
    var q1 = S.arrow(O, [4, 2], { color: K.blue, width: 4 }), q2 = S.arrow([4, 2], x, { color: K.orange, width: 4 });
    var f2 = S.tex([7.8, 1.6], '\\vec x = 2\\vec b_1 + 1\\vec b_2', { size: 0.95 });
    var co = S.tex([7.8, -0.6], '[\\vec x]_{\\mathcal B} = ' + LA.texV([2, 1]), { color: K.yellow, size: 1.15 });
    var fin = S.text([7.7, -3], 'Cơ sở = hệ tọa độ', { color: K.yellow, size: 0.9 });

    S.step('Một điểm $\\vec x$ nằm trên lưới ô vuông quen thuộc.', [S.lag(std.map(function (g) { return S.fadeIn(g); }), 0.02), S.create(px, { delay: 0.8 })]);
    S.step('Đi $3$ bước $\\vec e_1$ rồi $3$ bước $\\vec e_2$: đó chính là tọa độ $(3;\\ 3)$.', [S.create([e1, e2]), S.create(p1, { delay: 0.8 }), S.create(p2, { delay: 1.8 }), S.write(f1, { delay: 2 })]);
    S.step('Giờ chọn hai vectơ khác, không cùng phương: $\\vec b_1$ và $\\vec b_2$.', [S.fadeOut([p1, p2, e1, e2]), S.create(v1, { delay: 0.6 }), S.create(v2, { delay: 1 }), S.write([l1, l2], { delay: 1.4 })]);
    S.step('Chúng dệt nên một <b>lưới mới</b>, nghiêng và giãn, nhưng vẫn phủ kín mặt phẳng.', [S.fadeOut(std), S.lag(neu.map(function (g) { return S.fadeIn(g); }), 0.05, 0.6)]);
    S.step('Trên lưới mới, đi $2$ ô theo $\\vec b_1$ rồi $1$ ô theo $\\vec b_2$ là tới đúng điểm ấy.', [S.create(q1, { dur: 1.2 }), S.create(q2, { delay: 1.4 }), S.write(f2, { delay: 1.8 })]);
    S.step('Cặp số $(2;\\ 1)$ là <b>tọa độ của $\\vec x$ theo cơ sở</b> $\\mathcal B$. Điểm không đổi, chỉ cách ghi đổi.', [S.write(co), S.indicate(px, { delay: 1 })]);
    S.step('Vì $\\vec b_1, \\vec b_2$ độc lập, chỉ có <b>đúng một</b> cách đi như vậy. Vì chúng sinh ra $\\mathbb{R}^2$, điểm nào cũng tới được.', [S.write(fin), S.indicate(co, { delay: 1 })], { wait: 1.5 });
  }
});
