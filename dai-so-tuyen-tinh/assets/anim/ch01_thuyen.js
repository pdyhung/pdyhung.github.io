/* Hoạt hình ch01 bài 4: thuyền qua sông. Tỉ lệ hình: 1 đơn vị = 30 m; mũi tên vận tốc: 0,38 đơn vị cho 1 m/s. */
GeoAnim.register('ch01_thuyen', {
  bbox: [-3.4, 5.9, 10.6, -2.85],
  build: function (S, K) {
    var b = 4, c = 3, w = 120, M = 30, q = 0.38;                                  // m/s, m/s, m
    var time = w / b, drift = c * time, sp = Math.hypot(b, c);
    var al = Math.asin(c / b), up = b * Math.cos(al), time2 = w / up;
    var P = S.value(0), D = S.value(0), Hd = S.value(0), on = S.value(0);         // tiến độ 0..1; độ dạt cuối (đv hình); góc mũi (rad); dòng nước (0/1)
    function pos() { return [P.s.v * D.s.v, P.s.v * w / M]; }
    function add(p, u) { return [p[0] + q * u[0], p[1] + q * u[1]]; }
    function boatV() { return [-b * Math.sin(Hd.s.v), b * Math.cos(Hd.s.v)]; }
    var river = S.polygon([[-3.4, 0], [5, 0], [5, 4], [-3.4, 4]], { color: K.blue, fill: K.blue, fillOpacity: 0.16, width: 0 });
    var banks = [S.segment([-3.4, 0], [5, 0], { color: K.grey, width: 4 }), S.segment([-3.4, 4], [5, 4], { color: K.grey, width: 4 })];
    var hull = S.polygon(function () {
      var p = pos(), h = Hd.s.v, e = [-Math.sin(h), Math.cos(h)], n = [e[1], -e[0]];
      return [[0.42, 0], [0.12, 0.17], [-0.3, 0.14], [-0.3, -0.14], [0.12, -0.17]].map(function (z) { return [p[0] + z[0] * e[0] + z[1] * n[0], p[1] + z[0] * e[1] + z[1] * n[1]]; });
    }, { color: K.white, fill: K.white, fillOpacity: 0.7, width: 2 });
    var A = S.point([0, 0], { color: K.white, r: 4, label: 'A', labelDir: [-0.5, -0.4] }), B0 = S.point([0, 4], { color: K.white, r: 4, label: 'B', labelDir: [-0.45, -0.4] });
    var dir = S.segment([0, 0], [0, 4], { color: K.grey, width: 1.5, dash: 6 });
    var vb = S.arrow(pos, function () { return add(pos(), boatV()); }, { color: K.blue, width: 5 });
    var vc = S.arrow(function () { return add(pos(), boatV()); }, function () { return add(add(pos(), boatV()), [c, 0]); }, { color: K.orange, width: 5 });
    var vs = S.arrow(pos, function () { return add(add(pos(), boatV()), [c, 0]); }, { color: K.green, width: 6 });
    var flow = [0.7, 2, 3.3].map(function (y) { return S.arrow([-3, y], [-3 + q * c, y], { color: K.orange, width: 3 }); });
    var path = S.segment([0, 0], [drift / M, 4], { color: K.green, width: 2, dash: 6 });
    var C = S.point([drift / M, 4], { color: K.red, r: 5, label: 'C', labelDir: [0.5, -0.4] });
    var dr = S.segment([0, 4], [drift / M, 4], { color: K.red, width: 5 });
    var L = function (y, t, col, sz) { return S.tex([7.9, y], t, { color: col, size: sz || 0.85 }); };
    var t1 = L(4.7, '\\vec v_{\\text{thuyền}} = ' + LA.texV([0, b]), K.blue), t2 = L(3.1, '\\vec v_{\\text{nước}} = ' + LA.texV([c, 0]), K.orange);
    var t3 = L(1.5, '\\vec v = ' + LA.texV([c, b]) + ',\\; \\lVert \\vec v \\rVert = ' + S.fmt(sp, 2), K.green);
    var t4 = L(0, 't = \\tfrac{120}{4} = ' + S.fmt(time, 0) + '\\text{ s}', K.white), t5 = L(-1.2, '\\text{dạt } 3 \\cdot ' + S.fmt(time, 0) + ' = ' + S.fmt(drift, 0) + '\\text{ m}', K.red);
    var t6 = L(4.4, '4\\sin\\alpha = 3', K.yellow, 1), t7 = L(3.2, '\\alpha \\approx ' + S.fmt(al * 180 / Math.PI, 1) + '^\\circ', K.yellow, 1);
    var t8 = L(1.5, '\\vec v \\approx ' + LA.texV([0, up], 2), K.green), t9 = L(0, 't \\approx ' + S.fmt(time2, 1) + '\\text{ s}', K.white);
    var fin = S.tex([3.6, -2.2], '\\vec v_{\\text{so với bờ}} = \\vec v_{\\text{thuyền so với nước}} + \\vec v_{\\text{nước}}', { color: K.yellow, size: 0.95 });

    S.step('Sông rộng $120$ m. Thuyền xuất phát từ $A$, mũi hướng thẳng sang $B$, tốc độ $4$ m/s so với nước.',
      [S.fadeIn(river), S.create(banks), S.create([A, B0, dir], { delay: 0.6 }), S.create(hull, { delay: 1 }), S.create(vb, { delay: 1.5 }), S.write(t1, { delay: 1.6 })]);
    S.step('Nếu nước đứng yên, thuyền đi thẳng một mạch tới $B$.', [S.set(P, { v: 1 }, { dur: 2.2, ease: 'linear' })], { wait: 0.4 });
    S.step('Nhưng nước chảy sang phải với tốc độ $3$ m/s. Dòng nước cũng là một vectơ.', [S.set(P, { v: 0 }, { dur: 0.8 }), S.lag(flow.map(function (m) { return S.create(m); }), 0.2, 0.6), S.write(t2, { delay: 1 })]);
    S.step('Thuyền chịu cả hai cùng lúc. Nối đuôi hai vectơ: tổng của chúng là vận tốc <b>so với bờ</b>.', [S.create(vc), S.create(vs, { delay: 1 }), S.write(t3, { delay: 1.4 })]);
    S.step('Thuyền đi theo vectơ tổng: mũi vẫn hướng về $B$ mà thuyền lại trôi chéo sang $C$.',
      [S.set(D, { v: drift / M }, { dur: 0.01 }), S.create(path, { dur: 3, ease: 'linear' }), S.set(P, { v: 1 }, { delay: 0.1, dur: 3, ease: 'linear' }), S.create(C, { delay: 3 })]);
    S.step('Chỉ thành phần $4$ m/s vuông góc với bờ giúp qua sông: mất $30$ s. Trong lúc đó nước đẩy dạt $90$ m.', [S.write(t4), S.create(dr, { delay: 1 }), S.write(t5, { delay: 1.2 })]);
    S.step('Muốn cập đúng $B$, hãy chếch mũi <b>ngược dòng</b> một góc $\\alpha$ sao cho hai phần ngang triệt tiêu nhau.',
      [S.fadeOut([path, C, dr, t1, t2, t3, t4, t5], { dur: 0.6 }), S.set(P, { v: 0 }, { dur: 0.8 }), S.set(D, { v: 0 }, { delay: 0.9, dur: 0.01 }), S.set(Hd, { v: al }, { delay: 1, dur: 1.8 }), S.write(t6, { delay: 1.6 }), S.write(t7, { delay: 2.4 })]);
    S.step('Giờ vectơ tổng chỉ thẳng sang $B$. Thuyền sang thẳng, nhưng chậm hơn: khoảng $45$ s.', [S.write(t8), S.set(P, { v: 1 }, { delay: 0.5, dur: 3.2, ease: 'linear' }), S.write(t9, { delay: 1.2 })]);
    S.step('Bài học: vận tốc cộng với nhau theo kiểu <b>vectơ</b>, không phải cộng hai con số tốc độ.', [S.write(fin), S.indicate(fin, { delay: 1.6 })], { wait: 1 });
  }
});
