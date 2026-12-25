/* Hoạt hình ch02 bài 4: khối động đỡ bởi 1, 2, 4 nhánh dây: lực kéo giảm, dây phải kéo dài ra. */
GeoAnim.register('ch02_nhanh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PL = window.CH02_PALANG, H = 2.6, nang = S.value(0), cx = -3.2;
    var ve = function (n) {
      var q = function () { return PL(n, H, -0.4 + nang.s.v * 1.2, -1.4 - n * nang.s.v * 0.55); }, dx = function (L) { return L.map(function (p) { return [p[0] + cx, p[1]]; }); }, list = [];
      var probe = q();
      probe.frame.forEach(function (l, i) { list.push(S.path(function () { return dx(q().frame[i]); }, { color: K.grey, width: 3 })); });
      probe.wheels.forEach(function (l, i) { list.push(S.path(function () { return dx(q().wheels[i]); }, { color: K.white, width: 1.8 })); });
      list.push(S.path(function () { return dx(q().rope[0]); }, { color: K.yellow, width: 3 }));
      list.push(S.segment(function () { var o = q(); return [o.pull[0] + cx - 0.8, o.tran]; }, function () { var o = q(); return [o.barX[1] + cx + 0.8, o.tran]; }, { color: K.grey, width: 5 }));
      var x = function () { return q().load[0] + cx; }, b = function () { return q().bar; };
      list.push(S.segment(function () { return [x(), b()]; }, function () { return [x(), b() - 0.35]; }, { color: K.white, width: 2 }));
      list.push(S.polygon(function () { return [[x() - 0.8, b() - 0.35], [x() + 0.8, b() - 0.35], [x() + 0.8, b() - 1.35], [x() - 0.8, b() - 1.35]]; }, { color: K.white, fill: K.blue, fillOpacity: 0.35 }));
      list.push(S.tex(function () { return [x(), b() - 0.85]; }, 'W', { color: K.white }));
      list.push(S.arrow(function () { var p = q().pull; return [p[0] + cx, p[1]]; }, function () { var p = q().pull; return [p[0] + cx, p[1] - Math.max(0.45, 1.6 / n)]; }, { color: K.blue, width: 6 }));
      list.push(S.tex(function () { var p = q().pull; return [p[0] + cx - 0.55, p[1] - 0.3]; }, 'F', { color: K.blue }));
      return list;
    };
    var h1 = ve(1), h2 = ve(2), h4 = ve(4);
    var T = function (y, t, c, z) { return S.tex([4.1, y], t, { color: c || K.white, size: z || 0.95 }); };
    var a1 = T(3, 'n = 1:\\quad F = W'), a2 = T(1.6, 'n = 2:\\quad F = \\dfrac{W}{2}'), a4 = T(0, 'n = 4:\\quad F = \\dfrac{W}{4}'), g = T(-1.8, 'F = \\dfrac{W}{n}', K.yellow, 1.3), c = T(-3.4, '\\text{dây kéo} = n \\times h', K.teal, 1);
    S.step('Một ròng rọc cố định: chỉ một nhánh dây đỡ vật. Lực kéo bằng đúng trọng lượng.', [S.create(h1), S.write(a1, { delay: 1 })]);
    S.step('Thêm ròng rọc động: giờ <b>hai</b> nhánh cùng đỡ khối, mỗi nhánh căng như nhau.', [S.fadeOut(h1), S.create(h2, { delay: 0.6 }), S.write(a2, { delay: 1.4 })]);
    S.step('Bốn nhánh: mỗi nhánh chỉ gánh một phần tư.', [S.fadeOut(h2), S.create(h4, { delay: 0.6 }), S.write(a4, { delay: 1.4 })]);
    S.step('Quy luật: cắt ngang khối động, đếm $n$ nhánh, rồi $nF = W$.', [S.write(g), S.indicate(g, { delay: 1 })]);
    S.step('Nâng vật lên một đoạn nhỏ, đầu dây phải đi xuống đoạn dài gấp bốn lần.', [S.set(nang, { v: 1 }, { dur: 2.5 }), S.write(c, { delay: 1 })]);
    S.step('Lợi về lực thì thiệt về đường đi: công kéo vẫn bằng công nâng vật.', [S.set(nang, { v: 0 }, { dur: 2 }), S.indicate(c, { delay: 2 })], { wait: 1 });
  }
});
