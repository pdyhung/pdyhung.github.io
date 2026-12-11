/* Hoạt hình ch04 bài 1: vận tốc v(t) = t² − 4t + 3 — độ dịch chuyển, quãng đường, tích lũy, giá trị trung bình */
GeoAnim.register('ch04_trung_binh', {
  bbox: [-0.8, 4.2, 10, -2.4], axes: true,
  build: function (S, K) {
    var v = function (t) { return t * t - 4 * t + 3; };
    var P = function (t) { return t * t * t / 3 - 2 * t * t + 3 * t; };   // nguyên hàm, P(0) = 0
    var area = function (p, q) { var pts = [[p, 0]]; for (var i = 0; i <= 40; i++) { var t = p + (q - p) * i / 40; pts.push([t, v(t)]); } pts.push([q, 0]); return pts; };
    var disp = P(4) - P(0), d1 = P(1) - P(0), d2 = P(3) - P(1), d3 = P(4) - P(3), dist = Math.abs(d1) + Math.abs(d2) + Math.abs(d3), vt = disp / 4;
    var gr = S.graph(v, -0.2, 4.15, { color: K.blue, width: 3 });
    var lab = S.tex([4.3, 3.6], 'v(t) = t^2 - 4t + 3', { color: K.blue, size: 0.8, anchor: 'left' });
    var A1 = S.polygon(area(0, 1), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var A2 = S.polygon(area(1, 3), { color: K.red, width: 0, fill: K.red, fillOpacity: 0.4 });
    var A3 = S.polygon(area(3, 4), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var l1 = S.tex([0.35, 0.55], '+' + S.fmt(d1, 2), { color: K.green, size: 0.6 });
    var l2 = S.tex([2, -0.45], S.fmt(d2, 2).replace('-', '-'), { color: K.red, size: 0.6 });
    var l3 = S.tex([3.68, 0.55], '+' + S.fmt(d3, 2), { color: K.green, size: 0.6 });
    var e1 = S.tex([7.2, 2.7], '\\Delta s = \\int_0^4 v\\,dt = ' + S.fmt(disp, 2), { color: K.green, size: 0.8 });
    var e2 = S.tex([7.2, 1.7], '\\text{quãng đường} = \\int_0^4 |v|\\,dt = ' + S.fmt(dist, 0), { color: K.red, size: 0.8 });
    var T = S.value(0);
    var sweep = S.polygon(function () { return area(0, Math.max(0.001, T.s.v)); }, { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.35 });
    var mk = S.segment(function () { return [T.s.v, 0]; }, function () { return [T.s.v, v(T.s.v)]; }, { color: K.orange, width: 2.5 });
    var e3 = S.tex([7.2, 0.6], function () { return 's(' + S.fmt(T.s.v, 1) + ') = 2 + \\int_0^{t} v = ' + S.fmt(2 + P(T.s.v), 2); }, { color: K.orange, size: 0.8 });
    var avgL = S.segment([0, vt], [4, vt], { color: K.yellow, width: 3, dash: 8 });
    var rect = S.polygon([[0, 0], [4, 0], [4, vt], [0, vt]], { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.35 });
    var e4 = S.tex([7.2, -0.6], 'v_{tb} = \\frac{1}{4}\\int_0^4 v\\,dt = ' + S.fmt(vt, 2), { color: K.yellow, size: 0.8 });
    var e5 = S.tex([7.2, -1.75], 'f_{tb} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx', { color: K.yellow, size: 0.85 });
    S.step('Một chất điểm chuyển động thẳng với vận tốc $v(t) = t^2 - 4t + 3$ (m/s), $0 \\le t \\le 4$.',
      [S.create(gr, { dur: 1.4 }), S.fadeIn(lab, { delay: 0.6 })]);
    S.step('Diện tích phía trên trục ($v > 0$, đi tới) tính dương; phía dưới ($v < 0$, đi lùi) tính âm.',
      [S.fadeIn([A1, A3]), S.fadeIn(A2, { delay: 0.6 }), S.lag([S.fadeIn(l1), S.fadeIn(l2), S.fadeIn(l3)], 0.3, 1)]);
    S.step('Cộng diện tích có dấu được <b>độ dịch chuyển</b>: $\\tfrac43 - \\tfrac43 + \\tfrac43 = \\tfrac43$ m.',
      [S.write(e1)]);
    S.step('Cộng giá trị tuyệt đối được <b>quãng đường</b> đã đi: $\\tfrac43 + \\tfrac43 + \\tfrac43 = 4$ m.',
      [S.write(e2), S.indicate(A2, { delay: 1 })]);
    S.step('Nếu lúc đầu vật ở vị trí $s(0) = 2$, vị trí lúc $t$ là giá trị ban đầu cộng lượng tích lũy $\\int_0^t v$.',
      [S.fadeOut([A1, A2, A3, l1, l2, l3]), S.show([sweep, mk]), S.fadeIn(e3), S.set(T, { v: 4 }, { delay: 0.5, dur: 4, ease: 'linear' })]);
    S.step('Vận tốc trung bình là độ dịch chuyển chia thời gian: $\\tfrac{4/3}{4} = \\tfrac13$ m/s. Hình chữ nhật cao $\\tfrac13$ có cùng diện tích có dấu.',
      [S.fadeOut([sweep, mk]), S.create(avgL), S.fadeIn(rect, { delay: 0.6 }), S.write(e4, { delay: 0.8 })]);
    S.step('<b>Giá trị trung bình</b> của một hàm trên $[a; b]$: tích phân chia cho độ dài đoạn.',
      [S.write(e5), S.indicate(e5, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
