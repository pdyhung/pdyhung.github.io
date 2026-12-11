/* Hoạt hình ch04 bài 5: phương pháp đĩa quanh trục Oy — miền 0 ≤ x ≤ √y, 0 ≤ y ≤ 4 (dưới y = 4, trên y = x²) */
GeoAnim.register('ch04_dia', {
  bbox: [-3, 5, 8.5, -0.9], axes: true,
  build: function (S, K) {
    var g = function (y) { return Math.sqrt(Math.max(0, y)); };   // x theo y
    var V = 0, n = 400; for (var i = 0; i < n; i++) { var y = (i + 0.5) * 4 / n; V += Math.PI * g(y) * g(y) * 4 / n; }
    var ell = function (cy, R) { var p = []; for (var i = 0; i <= 48; i++) { var t = 2 * Math.PI * i / 48; p.push([R * Math.cos(t), cy + 0.2 * R * Math.sin(t)]); } return p; };
    var th = S.value(0);
    var gr = S.graph(function (x) { return x * x; }, 0, 2, { color: K.blue, width: 3 });
    var top = S.segment([0, 4], [2, 4], { color: K.blue, width: 2 });
    var reg = S.polygon(function () { var c = Math.cos(th.s.v), p = [[0, 0]]; for (var i = 0; i <= 60; i++) { var y = 4 * i / 60; p.push([g(y) * c, y]); } p.push([0, 4]); return p; }, { color: K.green, width: 1.5, fill: K.green, fillOpacity: 0.35 });
    var lab = S.tex([2.2, 2.6], 'y = x^2 \\;\\Leftrightarrow\\; x = \\sqrt{y}', { color: K.blue, size: 0.75, anchor: 'left' });
    var mir = S.graph(function (x) { return x * x; }, -2, 0, { color: K.blue, width: 2, dash: 6 });
    var rings = []; [1, 2, 3, 4].forEach(function (y) { rings.push(S.polygon(ell(y, g(y)), { color: K.blue, width: 1.5, dash: y === 4 ? 0 : 5 })); });
    var Y = S.value(2.2);
    var disk = S.polygon(function () { return ell(Y.s.v, g(Y.s.v)); }, { color: K.orange, width: 2.5, fill: K.orange, fillOpacity: 0.5 });
    var rad = S.segment(function () { return [0, Y.s.v]; }, function () { return [g(Y.s.v), Y.s.v]; }, { color: K.yellow, width: 2.5 });
    var rl = S.tex(function () { return [g(Y.s.v) / 2, Y.s.v + 0.3]; }, 'R', { color: K.yellow, size: 0.75 });
    var e1 = S.tex([6.2, 4.3], 'R(y) = \\sqrt{y}', { color: K.yellow, size: 0.8 });
    var e2 = S.tex([6.2, 3.3], '\\Delta V \\approx \\pi R^2\\,\\Delta y', { color: K.orange, size: 0.8 });
    var e3 = S.tex([6.2, 2.2], 'V = \\pi\\int_0^4 y\\,dy = 8\\pi \\approx ' + S.fmt(V, 2), { color: K.yellow, size: 0.8 });
    var e4 = S.tex([6.2, 0.9], 'V = \\pi\\int_c^d \\big[g(y)\\big]^2 dy', { color: K.yellow, size: 0.9 });
    S.step('Miền phẳng nằm giữa trục $Oy$, parabol $y = x^2$ ($x \\ge 0$) và đường thẳng $y = 4$.',
      [S.create(gr, { dur: 1.2 }), S.create(top, { delay: 0.6 }), S.fadeIn(lab, { delay: 0.6 }), S.fadeIn(reg, { delay: 1 })]);
    S.step('Quay miền này một vòng quanh trục <b>tung</b> $Oy$: ta được một chiếc “bát” hình parabol.',
      [S.set(th, { v: Math.PI }, { dur: 2 }), S.create(mir, { delay: 1.2 }), S.set(th, { v: 2 * Math.PI }, { delay: 2, dur: 2 }), S.lag(rings.map(function (r) { return S.create(r, { dur: 0.6 }); }), 0.25, 1)]);
    S.step('Cắt bởi mặt phẳng <b>vuông góc với trục quay</b> (nằm ngang) ở độ cao $y$: thiết diện là đĩa bán kính $R = x = \\sqrt{y}$.',
      [S.create(disk), S.create(rad, { delay: 0.5 }), S.fadeIn(rl, { delay: 0.8 }), S.write(e1, { delay: 1 })]);
    S.step('Trượt mặt cắt lên xuống: bán kính là khoảng cách ngang từ trục $Oy$ tới đường cong.',
      [S.set(Y, { v: 3.7 }, { dur: 1.3 }), S.set(Y, { v: 0.8 }, { delay: 1.3, dur: 1.5 })]);
    S.step('Mỗi lát đĩa dày $\\Delta y$ có thể tích $\\approx \\pi R^2\\,\\Delta y$. Trục quay đứng nên ta lấy tích phân <b>theo $y$</b>.',
      [S.write(e2)]);
    S.step('$V = \\pi\\int_0^4 (\\sqrt{y})^2 dy = \\pi\\int_0^4 y\\,dy = 8\\pi$.',
      [S.write(e3)]);
    S.step('<b>Phương pháp đĩa quanh $Oy$:</b> viết $x = g(y)$ rồi $V = \\pi\\int_c^d [g(y)]^2 dy$.',
      [S.write(e4), S.indicate(e4, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
