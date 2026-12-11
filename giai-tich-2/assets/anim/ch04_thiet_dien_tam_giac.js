/* Hoạt hình ch04 bài 4: thiết diện nửa hình tròn rồi tam giác đều trên đáy hình tròn x² + y² ≤ 4 */
GeoAnim.register('ch04_thiet_dien_tam_giac', {
  bbox: [-3.6, 4.4, 9.6, -1.7], axes: false,
  build: function (S, K) {
    var P = function (x, y, z) { return [x + 0.45 * y, 0.3 * y + z]; };
    var w = function (x) { return Math.sqrt(Math.max(0, 4 - x * x)); };
    var I = function (F, a, b) { var s = 0, n = 600; for (var i = 0; i < n; i++) s += F(a + (i + 0.5) * (b - a) / n) * (b - a) / n; return s; };
    var Vse = I(function (x) { return Math.PI * 4 * w(x) * w(x) / 8; }, -2, 2), Vtr = I(function (x) { return Math.sqrt(3) / 4 * 4 * w(x) * w(x); }, -2, 2);
    var mo = S.value(0);   // 0: nửa hình tròn, 1: tam giác đều
    var face = function (x, m) {
      var r = w(x), pts = [];
      for (var i = 0; i <= 40; i++) {
        var t = Math.PI * i / 40, q = i / 40;
        var cy = r * Math.cos(t), cz = r * Math.sin(t);
        var ty = q <= 0.5 ? r * (1 - 2 * q) : -r * (2 * q - 1), tz = q <= 0.5 ? Math.sqrt(3) * r * 2 * q : Math.sqrt(3) * r * (2 - 2 * q);
        pts.push(P(x, (1 - m) * cy + m * ty, (1 - m) * cz + m * tz));
      }
      return pts;
    };
    var ax = S.arrow(P(-3, 0, 0), P(3.1, 0, 0), { color: K.grey, width: 2 });
    var axl = S.tex([3.35, -0.05], 'x', { color: K.grey, size: 0.8 });
    var base = S.polygon((function () { var p = []; for (var i = 0; i <= 72; i++) { var t = 2 * Math.PI * i / 72; p.push(P(2 * Math.cos(t), 2 * Math.sin(t), 0)); } return p; })(), { color: K.green, width: 2, fill: K.green, fillOpacity: 0.3 });
    var bl = S.text([-3.4, -1.25], 'đáy: $x^2 + y^2 \\le 4$', { color: K.green, size: 0.75, anchor: 'left' });
    var X = S.value(-0.6);
    var side = S.segment(function () { return P(X.s.v, -w(X.s.v), 0); }, function () { return P(X.s.v, w(X.s.v), 0); }, { color: K.yellow, width: 4 });
    var sl = S.tex([6.6, 3.8], function () { return 's = 2\\sqrt{4 - x^2} = ' + S.fmt(2 * w(X.s.v), 2); }, { color: K.yellow, size: 0.75 });
    var cut = S.polygon(function () { return face(X.s.v, mo.s.v); }, { color: K.orange, width: 2.5, fill: K.orange, fillOpacity: 0.55 });
    var al = S.tex([6.6, 2.8], 'S = \\tfrac{\\pi s^2}{8} = \\tfrac{\\pi}{2}(4 - x^2)', { color: K.orange, size: 0.75 });
    var shell = []; [-1.5, -0.75, 0, 0.75, 1.5].forEach(function (x) { shell.push(S.polygon(face(x, 0), { color: K.blue, width: 1.5, fill: K.blue, fillOpacity: 0.2 })); });
    var e1 = S.tex([6.6, 1.8], 'V = \\tfrac{\\pi}{2}\\int_{-2}^{2}(4 - x^2)dx = \\tfrac{16\\pi}{3} \\approx ' + S.fmt(Vse, 2), { color: K.yellow, size: 0.7 });
    var e2 = S.tex([6.6, 0.7], 'S = \\tfrac{\\sqrt3}{4}s^2 \\Rightarrow V = \\tfrac{32\\sqrt3}{3} \\approx ' + S.fmt(Vtr, 2), { color: K.purple, size: 0.7 });
    var e3 = S.tex([6.6, -0.6], 'V = \\int_a^b S(x)\\,dx', { color: K.yellow, size: 0.95 });
    S.step('Đáy vẫn là hình tròn $x^2 + y^2 \\le 4$. Lần này thiết diện vuông góc với $Ox$ có hình dạng khác.',
      [S.create(ax), S.fadeIn(axl), S.create(base, { delay: 0.5 }), S.fadeIn(bl, { delay: 1 })]);
    S.step('Tại $x$, đoạn chạm đáy dài $s = 2\\sqrt{4 - x^2}$; đoạn này là <b>đường kính</b> của thiết diện.',
      [S.create(side), S.write(sl, { delay: 0.5 })]);
    S.step('Thiết diện là <b>nửa hình tròn</b> đường kính $s$: bán kính $\\tfrac{s}{2}$, diện tích $\\tfrac12\\pi\\left(\\tfrac{s}{2}\\right)^2 = \\tfrac{\\pi s^2}{8}$.',
      [S.create(cut), S.write(al, { delay: 0.6 })]);
    S.step('Trượt mặt cắt dọc trục: các nửa hình tròn ghép lại thành <b>nửa quả cầu</b> bán kính $2$.',
      [S.set(X, { v: 1.4 }, { dur: 1.5 }), S.lag(shell.map(function (s) { return S.fadeIn(s, { dur: 0.4 }); }), 0.2, 0.6)]);
    S.step('Thể tích: $V = \\int_{-2}^{2} \\tfrac{\\pi}{2}(4 - x^2)\\,dx = \\tfrac{16\\pi}{3}$, đúng bằng $\\tfrac23\\pi \\cdot 2^3$ của nửa quả cầu.',
      [S.write(e1)]);
    S.step('Đổi thiết diện thành <b>tam giác đều</b> cạnh $s$: chỉ có công thức $S(x)$ thay đổi, $S = \\tfrac{\\sqrt3}{4}s^2 = \\sqrt3(4 - x^2)$.',
      [S.fadeOut(shell), S.set(X, { v: -0.6 }, { dur: 0.8 }), S.set(mo, { v: 1 }, { delay: 0.8, dur: 1.5 }), S.write(e2, { delay: 1.6 })]);
    S.step('<b>Quy trình chung:</b> tìm $s(x)$ trên đáy, viết $S(x)$ theo hình của thiết diện, rồi tính $V = \\int_a^b S(x)\\,dx$.',
      [S.write(e3), S.indicate(e3, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
