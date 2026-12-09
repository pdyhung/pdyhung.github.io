/* Hoạt hình ch03 bài 1: đa giác, đường chéo, lồi - lõm, đa giác đều */
GeoAnim.register('ch03_da_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function lg(list, gap, base) { var l = S.lag(list, gap); l.forEach(function (a) { a.delay = (a.delay || 0) + base; }); return l; }
    var n = 6, R = 2.9, C = [-4.3, 0], D2R = Math.PI / 180;
    var tc = S.value(0); /* 0: lồi, 1: lõm (đẩy A4 vào trong) */
    function dir(k) { var a = (150 - 60 * k) * D2R; return [Math.cos(a), Math.sin(a)]; }
    var V = [];
    for (var k = 0; k < n; k++) (function (k) {
      var d = dir(k);
      V.push(S.point(function () {
        var f = k === 3 ? 1 - 0.8 * tc.s.v : 1;
        return [C[0] + R * f * d[0], C[1] + R * f * d[1]];
      }, { color: K.blue, label: 'A_{' + (k + 1) + '}', labelDir: [0.5 * d[0], 0.5 * d[1]] }));
    })(k);
    var poly = S.polygon(V, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3.5 });
    function dg(i, j, col) { return S.segment(V[i], V[j], { color: col, width: 2.5 }); }
    var d1 = [dg(0, 2, K.yellow), dg(0, 3, K.yellow), dg(0, 4, K.yellow)];
    var d2 = [dg(1, 3, K.green), dg(1, 4, K.green), dg(1, 5, K.green), dg(2, 4, K.green), dg(2, 5, K.green), dg(3, 5, K.green)];
    var ext = S.line(V[2], V[3], { color: K.red, width: 2, dash: 8 });
    var ticks = [];
    for (var i = 0; i < n; i++) ticks.push(S.ticks(V[i], V[(i + 1) % n], 1, { color: K.orange }));
    var angs = [];
    for (i = 0; i < n; i++) angs.push(S.angle(V[(i + 1) % n], V[i], V[(i + n - 1) % n], { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.25 }));
    var X = -0.5;
    var t1 = S.text([X, 3.4], 'Đa giác này có <b>6 đỉnh</b>, <b>6 cạnh</b>:', { color: K.text, anchor: 'left' });
    var t2 = S.tex([X, 2.4], '\\text{lục giác}\\quad n = ' + n, { color: K.blue, anchor: 'left', size: 1.15 });
    var t3 = S.tex([X, 1.2], 'n - 3 = ' + (n - 3) + '\\ \\text{đường chéo từ } A_1', { color: K.yellow, anchor: 'left' });
    var t4 = S.tex([X, 0.0], '6 \\cdot 3 = 18 \\;\\to\\; 18 : 2 = ' + n * (n - 3) / 2, { color: K.green, anchor: 'left' });
    var t5 = S.text([X, -1.2], 'Đa giác <b>lõm</b>: có góc trong lớn hơn $180^\\circ$', { color: K.red, anchor: 'left' });
    var t6 = S.text([X, -1.2], 'Đa giác <b>đều</b>: cạnh, góc đều bằng nhau', { color: K.orange, anchor: 'left' });
    var t7 = S.tex([X, -2.4], '\\text{góc trong} = \\dfrac{4 \\cdot 180^\\circ}{6} = ' + (n - 2) * 180 / n + '^\\circ', { color: K.purple, anchor: 'left', size: 0.95 });
    var rows = [4, 5, 6, 7, 8].map(function (m) { return m + ' \\to ' + m * (m - 3) / 2; }).join('\\;;\\; ');
    var f1 = S.tex([X + 4, 3.4], '\\text{Số đường chéo} = \\dfrac{n(n-3)}{2}', { color: K.yellow, size: 1.2 });
    var f2 = S.tex([X + 4, 2.2], rows, { color: K.white, size: 0.8 });

    S.step('Một <b>đa giác</b> gồm các đoạn thẳng nối tiếp, khép kín. Đếm nhé: 6 đỉnh, 6 cạnh, nên gọi là <b>lục giác</b>.',
      [S.create(poly, { dur: 1.8 }), S.lag(V.map(function (v) { return S.create(v); }), 0.2), S.write(t1, { delay: 1.2 }), S.write(t2, { delay: 2 })], { wait: 0.5 });
    S.step('<b>Đường chéo</b> nối hai đỉnh không kề nhau. Từ $A_1$ ta nối được tới $A_3$, $A_4$, $A_5$: có $n - 3 = 3$ đường chéo.',
      [S.lag(d1.map(function (s) { return S.create(s); }), 0.5), S.write(t3, { delay: 1.5 })]);
    S.step('Mỗi đỉnh có 3 đường chéo, 6 đỉnh cho $6 \\cdot 3 = 18$. Nhưng mỗi đường chéo bị đếm 2 lần, nên chia 2: được <b>9</b> đường chéo.',
      [S.lag(d2.map(function (s) { return S.create(s); }), 0.35), S.write(t4, { delay: 2.4 })], { wait: 0.5 });
    S.step('Bỏ các đường chéo đi và đẩy đỉnh $A_4$ vào trong. Hình bị <b>lõm</b>: đường thẳng $A_3A_4$ cắt đa giác thành hai phía.',
      [S.fadeOut(d1.concat(d2), { dur: 0.6 }), S.fadeOut([t3, t4], { dur: 0.6 }), S.set(tc, { v: 1 }, { dur: 1.8, delay: 0.7 }), S.create(ext, { delay: 2.5 }), S.write(t5, { delay: 2.7 })], { wait: 1 });
    S.step('Kéo $A_4$ trở lại: đa giác <b>lồi</b> nằm về một phía của mọi đường thẳng chứa cạnh.',
      [S.fadeOut([ext, t5], { dur: 0.6 }), S.set(tc, { v: 0 }, { dur: 1.8, delay: 0.7 })], { wait: 0.5 });
    S.step('Lục giác này còn <b>đều</b>: 6 cạnh bằng nhau (gạch cam) và 6 góc bằng nhau (tô tím), mỗi góc $120^\\circ$.',
      [S.lag(ticks.map(function (s) { return S.create(s); }), 0.2), lg(angs.map(function (s) { return S.create(s); }), 0.2, 1.2), S.write(t6, { delay: 0.5 }), S.write(t7, { delay: 2.5 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> đa giác lồi $n$ cạnh có $\\dfrac{n(n-3)}{2}$ đường chéo. Thử với $n = 4, 5, 6, 7, 8$.',
      [S.fadeOut([t1, t2, t6, t7], { dur: 0.6 }), S.write(f1, { delay: 0.7 }), S.write(f2, { delay: 1.5 }), S.indicate(f1, { delay: 2.8 })], { wait: 1.5 });
  }
});
