/* Hoạt hình ch07 bài 2: chu vi = độ dài đường bao; P = 2(a + b); cùng chu vi, diện tích khác nhau */
GeoAnim.register('ch07_chu_vi', {
  bbox: [-9, 5.6, 9, -5.6],
  build: function (S, K) {
    var a = 5, b = 3, x0 = -2.5, y0 = 1, P = 2 * (a + b);
    var V = [[x0, y0], [x0 + a, y0], [x0 + a, y0 + b], [x0, y0 + b]];
    var lens = [a, b, a, b];
    function at(s) {
      var k = 0;
      while (k < 3 && s > lens[k]) { s -= lens[k]; k++; }
      var p = V[k], q = V[(k + 1) % 4], u = Math.min(1, s / lens[k]);
      return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
    }
    var rect = S.polygon(V, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.08 });
    var la = S.tex([x0 + a / 2, y0 - 0.6], 'a = ' + a, { color: K.blue });
    var lb = S.tex([x0 + a + 0.9, y0 + b / 2], 'b = ' + b, { color: K.green });
    var t = S.value(0);
    var trail = S.path(function () {
      var s = t.s.v, pts = [V[0]], acc = 0, k;
      for (k = 0; k < 4; k++) { acc += lens[k]; if (acc < s) pts.push(V[(k + 1) % 4]); }
      pts.push(at(Math.min(s, P - 1e-6)));
      return pts;
    }, { color: K.yellow, width: 5 });
    var walker = S.point(function () { return at(Math.min(t.s.v, P - 1e-6)); }, { color: K.yellow, r: 7 });
    var count = S.tex([6, 3.4], function () { return '\\ell = ' + S.fmt(t.s.v, 1); }, { color: K.yellow, size: 1.2 });
    var e = [S.segment(V[0], V[1], { color: K.blue, width: 5 }), S.segment(V[1], V[2], { color: K.green, width: 5 }),
             S.segment(V[2], V[3], { color: K.blue, width: 5 }), S.segment(V[3], V[0], { color: K.green, width: 5 })];
    var ly = -0.8, xs = [-8, -3, 0, 5, 8], names = ['a', 'b', 'a', 'b'], cols = [K.blue, K.green, K.blue, K.green];
    var labs = names.map(function (n, k) {
      return S.tex([(xs[k] + xs[k + 1]) / 2, ly + 0.7], n + ' = ' + lens[k], { color: cols[k], size: 0.95 });
    });
    var eq1 = S.tex([0, -2.8], 'P = a + b + a + b = ' + P, { size: 1.4, color: K.yellow });
    var eq2 = S.tex([0, -2.8], 'P = 2(a + b) = 2 \\cdot (' + a + ' + ' + b + ') = ' + P, { size: 1.4, color: K.yellow });
    var av = S.value(5), dx = -7, dy = -3.5;
    var dyn = S.polygon([[dx, dy], function () { return [dx + av.s.v, dy]; }, function () { return [dx + av.s.v, dy + P / 2 - av.s.v]; },
      function () { return [dx, dy + P / 2 - av.s.v]; }], { color: K.white, fill: K.teal, fillOpacity: 0.35, width: 3 });
    var dP = S.tex([3, 3], 'P = ' + P, { color: K.yellow, size: 1.2 });
    var dA = S.tex([3, 1.5], function () { return 'a = ' + S.fmt(av.s.v, 1); }, { color: K.blue, size: 1.1 });
    var dB = S.tex([3, 0.2], function () { return 'b = ' + S.fmt(P / 2 - av.s.v, 1); }, { color: K.green, size: 1.1 });
    var dS = S.tex([3, -1.3], function () { return 'S = a \\cdot b = ' + S.fmt(av.s.v * (P / 2 - av.s.v), 2); }, { color: K.teal, size: 1.1 });
    var fin = S.tex([3, -3], 'P = 2(a + b)', { size: 1.5, color: K.yellow });

    S.step('Một hình chữ nhật dài $a = ' + a + '$, rộng $b = ' + b + '$. Ta muốn rào quanh nó.',
      [S.create(rect, { dur: 1.2 }), S.write(la, { delay: 0.8 }), S.write(lb, { delay: 1 })]);
    S.step('Đi một vòng quanh hình: quãng đường đi được chính là <b>chu vi</b>, tức độ dài đường bao.',
      [S.show(trail), S.show(walker), S.fadeIn(count), S.set(t, { v: P }, { dur: 5, ease: 'linear' })], { wait: 0.5 });
    S.step('Kéo thẳng bốn cạnh ra một đường: ta được $a$, $b$, $a$, $b$.',
      [S.fadeOut([trail, walker, count, rect, la, lb], { dur: 0.5 }), S.create(e, { delay: 0.5, dur: 0.6 }),
       S.transform(e[0], [[xs[0], ly], [xs[1], ly]], { delay: 1.4, dur: 1.5 }), S.transform(e[1], [[xs[1], ly], [xs[2], ly]], { delay: 1.4, dur: 1.5 }),
       S.transform(e[2], [[xs[2], ly], [xs[3], ly]], { delay: 1.4, dur: 1.5 }), S.transform(e[3], [[xs[3], ly], [xs[4], ly]], { delay: 1.4, dur: 1.5 }),
       S.lag(labs.map(function (l) { return S.write(l, { delay: 3 }); }), 0.2), S.write(eq1, { delay: 3.8 })], { wait: 0.8 });
    S.step('Hai cạnh $a$ và hai cạnh $b$: $P = 2a + 2b = 2(a + b)$. Số $a + b$ là <b>nửa chu vi</b>.',
      [S.retex(eq1, 'P = 2(a + b) = 2 \\cdot (' + a + ' + ' + b + ') = ' + P), S.indicate(eq1, { delay: 0.3 })]);
    S.step('Hãy giữ chu vi $P = ' + P + '$ cố định rồi đổi $a$, $b$ sao cho $a + b = ' + (P / 2) + '$.',
      [S.fadeOut([e[0], e[1], e[2], e[3], eq1].concat(labs), { dur: 0.6 }), S.fadeIn(dyn, { delay: 0.7 }), S.fadeIn([dP, dA, dB, dS], { delay: 0.8 })]);
    S.step('Cùng một chu vi, nhưng hình dạng và <b>diện tích</b> khác nhau: chu vi và diện tích là hai đại lượng khác nhau.',
      [S.set(av, { v: 7 }, { dur: 2 }), S.set(av, { v: 1 }, { dur: 2.5, delay: 2.2 }), S.set(av, { v: 4 }, { dur: 2, delay: 4.9 })], { wait: 0.5 });
    S.step('<b>Tóm lại:</b> chu vi là tổng độ dài các cạnh; hình chữ nhật có $P = 2(a + b)$, hình vuông $P = 4a$.',
      [S.write(fin), S.indicate(fin, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
