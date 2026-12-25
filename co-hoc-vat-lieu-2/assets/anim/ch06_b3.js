/* Hoạt hình ch06 bài 3: dòng ứng suất tiếp trong ống kín chảy một vòng; xẻ rãnh thì phải quay đầu trong bề dày. */
GeoAnim.register('ch06_b3', {
  bbox: [-7.6, 4.8, 7.6, -4.6],
  build: function (S, K) {
    var u = S.value(0), R = 2.4, r = 1.75, rm = (R + r) / 2, cL = [-3.8, 0.6], cR = [3.8, 0.6], h = S.value(0);
    var vanh = function (c, a0, a1) { var p = [], i; for (i = 0; i <= 80; i++) { var a = (a0 + (a1 - a0) * i / 80) * Math.PI / 180; p.push([c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]); } for (i = 80; i >= 0; i--) { var b = (a0 + (a1 - a0) * i / 80) * Math.PI / 180; p.push([c[0] + r * Math.cos(b), c[1] + r * Math.sin(b)]); } return p; };
    var O1 = S.circle(cL, R, { color: K.white }), O2 = S.circle(cL, r, { color: K.white });
    var fill1 = S.polygon(vanh(cL, 0, 360), { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 0 });
    var xe = S.polygon(vanh(cR, 6, 354), { color: K.white, fill: K.grey, fillOpacity: 0.25, width: 3 });
    /* hạt chạy */
    var hatKin = [], hatXe = [], i;
    for (i = 0; i < 16; i++) (function (i) {
      hatKin.push(S.circle(function () { var a = 2 * Math.PI * (i / 16 + u.s.v); return [cL[0] + rm * Math.cos(a), cL[1] + rm * Math.sin(a)]; }, 0.12, { color: K.orange, fill: K.orange, fillOpacity: 1 }));
    })(i);
    for (i = 0; i < 28; i++) (function (i) {
      hatXe.push(S.circle(function () {
        var s = ((i / 28 + u.s.v) % 1 + 1) % 1, a0 = 9, a1 = 351, a, rr;
        if (s < 0.5) { a = a0 + (a1 - a0) * s * 2; rr = R - 0.15; } else { a = a1 - (a1 - a0) * (s - 0.5) * 2; rr = r + 0.15; }
        a *= Math.PI / 180; return [cR[0] + rr * Math.cos(a), cR[1] + rr * Math.sin(a)];
      }, 0.1, { color: K.orange, fill: K.orange, fillOpacity: 1 }));
    })(i);
    var tk = S.tex([cL[0], 3.6], '\\text{ống kín}', { color: K.teal, size: 1.2 }), tx = S.tex([cR[0], 3.6], '\\text{ống xẻ rãnh}', { color: K.pink, size: 1.2 });
    var e1 = S.tex(cL, 'q = \\tau t', { color: K.orange, size: 1.2 }), am = S.tex([cL[0], cL[1] - 0.6], 'A_m', { color: K.teal, size: 1.2 });
    var mien = S.polygon(S.circlePts(cL, rm, 0, 2 * Math.PI, 80), { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var f1 = S.tex([cL[0], -2.5], 'T = 2A_m\\,q', { color: K.yellow, size: 1.2 });
    var j1 = S.tex([cL[0], -3.6], 'J = 2\\pi r^3 t', { color: K.teal, size: 1.15 }), j2 = S.tex([cR[0], -3.6], 'J = \\dfrac{2\\pi r\\,t^3}{3}', { color: K.pink, size: 1.15 });
    var kq = S.tex([0, -3.5], '\\dfrac{J_{kin}}{J_{xe}} = 3\\left(\\dfrac{r}{t}\\right)^2', { color: K.yellow, size: 1.3 });
    S.step('Hai ống thành mỏng giống nhau, chỉ khác một đường <b>xẻ dọc</b> rất hẹp ở ống bên phải.', [S.create([O1, O2, fill1]), S.create(xe, { delay: 0.3 }), S.write(tk, { delay: 0.6 }), S.write(tx, { delay: 0.8 })]);
    S.step('Trong ống kín, ứng suất tiếp chảy <b>một vòng quanh chu vi</b>. Lượng chảy $q = \\tau t$ như nhau ở mọi chỗ.', [S.create(hatKin), S.set(u, { v: 0.5 }, { dur: 4, ease: 'linear' }), S.write(e1, { delay: 0.5 })]);
    S.step('Mỗi mảnh dòng cách tâm một đoạn góp mômen. Cộng cả vòng được $T = 2A_m q$, với $A_m$ là diện tích <b>trong đường giữa</b>.', [S.fadeOut(e1), S.create(mien, { delay: 0.2 }), S.write(am, { delay: 0.6 }), S.write(f1, { delay: 1 }), S.set(u, { v: 0.9 }, { dur: 3, ease: 'linear' })]);
    S.step('Ống xẻ rãnh: dòng không đi vòng được, phải <b>quay đầu ngay trong bề dày</b>: đi ở mép ngoài, về ở mép trong.', [S.create(hatXe), S.set(u, { v: 1.5 }, { dur: 5, ease: 'linear' })]);
    S.step('Cánh tay đòn giữa đi và về chỉ cỡ $t$ thay vì cỡ $2r$, nên ống xẻ mềm đi rất nhiều.', [S.fadeOut([f1, am, mien]), S.write(j1, { delay: 0.3 }), S.write(j2, { delay: 0.6 }), S.set(u, { v: 2 }, { dur: 4, ease: 'linear' })]);
    S.step('Với $r/t = 10$, tiết diện kín cứng hơn <b>300 lần</b>. Một đường xẻ là đủ phá mất độ cứng xoắn.', [S.fadeOut([j1, j2]), S.write(kq, { delay: 0.4 }), S.set(u, { v: 2.6 }, { dur: 4, ease: 'linear' })], { wait: 1 });
  }
});
