/* Hoạt hình ch11 bài 7: phương pháp đĩa, quay y = √x quanh Ox */
GeoAnim.register('ch11_dia', {
  bbox: [-0.8, 3.2, 9.2, -3.2], axes: true,
  build: function (S, K) {
    var f = function (x) { return Math.sqrt(Math.max(0, x)); };
    var V = 0, n = 400; for (var i = 0; i < n; i++) { var x = (i + 0.5) * 4 / n; V += Math.PI * f(x) * f(x) * 4 / n; }
    var ell = function (cx, R) { var p = []; for (var i = 0; i <= 48; i++) { var t = 2 * Math.PI * i / 48; p.push([cx + 0.22 * R * Math.cos(t), R * Math.sin(t)]); } return p; };
    var th = S.value(0);   // góc quay (0 → π), hình phẳng "lật" quanh trục
    var gr = S.graph(f, 0, 4, { color: K.blue, width: 3 });
    var reg = S.polygon(function () { var c = Math.cos(th.s.v), p = [[0, 0]]; for (var i = 0; i <= 60; i++) { var x = 4 * i / 60; p.push([x, f(x) * c]); } p.push([4, 0]); return p; }, { color: K.green, width: 1.5, fill: K.green, fillOpacity: 0.35 });
    var lab = S.tex([1.4, 2.0], 'y = \\sqrt{x}', { color: K.blue, size: 0.85 });
    var mir = S.graph(function (x) { return -f(x); }, 0, 4, { color: K.blue, width: 2, dash: 6 });
    var rings = []; [1, 2, 3, 4].forEach(function (x) { rings.push(S.polygon(ell(x, f(x)), { color: K.blue, width: 1.5, dash: x === 4 ? 0 : 5 })); });
    var X = S.value(2.2);
    var disk = S.polygon(function () { return ell(X.s.v, f(X.s.v)); }, { color: K.orange, width: 2.5, fill: K.orange, fillOpacity: 0.5 });
    var rad = S.segment(function () { return [X.s.v, 0]; }, function () { return [X.s.v, f(X.s.v)]; }, { color: K.yellow, width: 2.5 });
    var rl = S.tex(function () { return [X.s.v - 0.15, f(X.s.v) / 2]; }, 'R', { color: K.yellow, size: 0.8, anchor: 'right' });
    var e1 = S.tex([6.9, 2.4], 'R(x) = \\sqrt{x}', { color: K.yellow, size: 0.85 });
    var e2 = S.tex([6.9, 1.3], '\\Delta V \\approx \\pi R^2\\,\\Delta x', { color: K.orange, size: 0.85 });
    var e3 = S.tex([6.9, -0.3], 'V = \\pi\\int_0^4 x\\,dx = 8\\pi', { color: K.yellow, size: 0.85 });
    var e4 = S.tex([6.9, -1.4], '\\approx ' + S.fmt(V, 2), { color: K.yellow, size: 0.85 });
    var e5 = S.tex([6.9, -2.5], 'V = \\pi\\int_a^b f(x)^2\\,dx', { color: K.yellow, size: 0.95 });
    S.step('Miền phẳng giới hạn bởi $y = \\sqrt{x}$, trục $Ox$ và $x = 4$.',
      [S.create(gr, { dur: 1.2 }), S.fadeIn(lab), S.fadeIn(reg, { delay: 0.8 })]);
    S.step('Quay miền này một vòng quanh trục $Ox$: nó quét nên một <b>khối tròn xoay</b> như chiếc loa kèn.',
      [S.set(th, { v: Math.PI }, { dur: 2 }), S.create(mir, { delay: 1.2 }), S.set(th, { v: 2 * Math.PI }, { delay: 2, dur: 2 }), S.lag(rings.map(function (r) { return S.create(r, { dur: 0.6 }); }), 0.25, 1)]);
    S.step('Cắt khối bởi mặt phẳng vuông góc với $Ox$ tại $x$: thiết diện là một <b>hình tròn</b> (đĩa) bán kính $R = \\sqrt{x}$.',
      [S.create(disk), S.create(rad, { delay: 0.5 }), S.fadeIn(rl, { delay: 0.8 }), S.write(e1, { delay: 1 })]);
    S.step('Trượt mặt cắt: bán kính đĩa luôn bằng chiều cao đồ thị tại đó.',
      [S.set(X, { v: 3.6 }, { dur: 1.4 }), S.set(X, { v: 1.2 }, { delay: 1.4, dur: 1.4 })]);
    S.step('Một lát đĩa mỏng bề dày $\\Delta x$ có thể tích $\\approx \\pi R^2 \\Delta x$ (như một đồng xu).',
      [S.write(e2)]);
    S.step('Cộng các đĩa rồi lấy giới hạn: $V = \\pi\\int_0^4 (\\sqrt{x})^2 dx = \\pi\\int_0^4 x\\,dx = 8\\pi$.',
      [S.write(e3), S.fadeIn(e4, { delay: 1 })]);
    S.step('<b>Phương pháp đĩa:</b> $V = \\pi\\int_a^b f(x)^2\\,dx$. Nhớ bình phương bán kính và nhân $\\pi$!',
      [S.write(e5), S.indicate(e5, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
