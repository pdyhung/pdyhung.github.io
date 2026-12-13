/* Hoạt hình ch21 bài 7: tiêu điểm của hypebol, c^2 = a^2 + b^2 (cạnh huyền của tam giác vuông a, b), tâm (h; k) */
GeoAnim.register('ch21_tieu_diem_hypebol', {
  bbox: [-10.5, 6.6, 10.5, -6.6], axes: 'numbers',
  build: function (S, K) {
  var rad = Math.PI / 180;
  function nf(v) { return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : S.fmt(v, 1); }
  function sh(v, n) { if (Math.abs(v) < 0.05) return n; return '(' + n + (v > 0 ? ' - ' : ' + ') + nf(Math.abs(v)) + ')'; }

    var A = 3, B = 4, C = Math.hypot(A, B);
    var hx = S.value(0), hy = S.value(0), ang = S.value(Math.atan2(B, A)), u = S.value(0.5);
    function Hh() { return hx.s.v; } function Kk() { return hy.s.v; }
    function Tm() { return Math.min(Math.asinh(3.8 / B), Math.acosh(6.5 / A)); }
    function br(sg) { return function () { var T = Tm(), r = [], i, t; for (i = 0; i <= 120; i++) { t = -T + 2 * T * i / 120; r.push([Hh() + sg * A * Math.cosh(t), Kk() + B * Math.sinh(t)]); } return r; }; }
    function Mp() { return [Hh() + A * Math.cosh(u.s.v), Kk() + B * Math.sinh(u.s.v)]; }
    function d1() { var m = Mp(); return Math.hypot(m[0] - (Hh() - C), m[1] - Kk()); }
    function d2() { var m = Mp(); return Math.hypot(m[0] - (Hh() + C), m[1] - Kk()); }
    var right = S.path(br(1), { color: K.teal, width: 3.5 }), left = S.path(br(-1), { color: K.teal, width: 3.5 });
    var I = S.point(function () { return [Hh(), Kk()]; }, { color: K.white, r: 4, label: 'I', labelDir: [-0.4, -0.5] });
    var V1 = S.point(function () { return [Hh() - A, Kk()]; }, { color: K.blue, r: 5 });
    var V2 = S.point(function () { return [Hh() + A, Kk()]; }, { color: K.blue, r: 5 });
    var rect = S.polygon(function () { return [[Hh() - A, Kk() - B], [Hh() + A, Kk() - B], [Hh() + A, Kk() + B], [Hh() - A, Kk() + B]]; }, { color: K.purple, width: 2, dash: 7, fill: K.purple, fillOpacity: 0.08 });
    var as1 = S.line(function () { return [Hh() - A, Kk() - B]; }, function () { return [Hh() + A, Kk() + B]; }, { color: K.orange, width: 1.8, dash: 7 });
    var as2 = S.line(function () { return [Hh() - A, Kk() + B]; }, function () { return [Hh() + A, Kk() - B]; }, { color: K.orange, width: 1.8, dash: 7 });
    var sa = S.segment(I, V2, { color: K.blue, width: 3.5 });
    var sb = S.segment(V2, function () { return [Hh() + A, Kk() + B]; }, { color: K.green, width: 3.5 });
    var sc = S.segment(I, function () { return [Hh() + C * Math.cos(ang.s.v), Kk() + C * Math.sin(ang.s.v)]; }, { color: K.yellow, width: 3.5 });
    var la = S.tex(function () { return [Hh() + A / 2, Kk() - 0.5]; }, 'a = 3', { color: K.blue, size: 0.9 });
    var lb = S.tex(function () { return [Hh() + A + 0.9, Kk() + B / 2]; }, 'b = 4', { color: K.green, size: 0.9 });
    var lc = S.tex(function () { return [Hh() + A / 2 - 0.5, Kk() + B / 2 + 0.5]; }, 'c = ?', { color: K.yellow, size: 0.9 });
    var arc = S.arc(function () { return [Hh(), Kk()]; }, C, 0, function () { return ang.s.v / rad; }, { color: K.yellow, width: 2, dash: 6 });
    var F2 = S.point(function () { return [Hh() + C * Math.cos(ang.s.v), Kk() + C * Math.sin(ang.s.v)]; }, { color: K.red, r: 6, label: 'F_2', labelDir: [0.1, -0.6] });
    var F1 = S.point(function () { return [Hh() - C, Kk()]; }, { color: K.red, r: 6, label: 'F_1', labelDir: [-0.1, -0.6] });
    var form = S.tex([0, -5.0], 'c^2 = a^2 + b^2 = ' + A + '^2 + ' + B + '^2 = ' + (A * A + B * B) + ' \\;\\Rightarrow\\; c = ' + C, { color: K.yellow, size: 1.05 });
    var eq = S.tex([3.6, -4.6], function () { return '\\dfrac{' + sh(Hh(), 'x') + '^2}{' + A * A + '} - \\dfrac{' + sh(Kk(), 'y') + '^2}{' + B * B + '} = 1'; }, { color: K.yellow, size: 0.95 });
    var M = S.point(Mp, { color: K.orange, r: 6, label: 'M', labelDir: [0.45, 0.3] });
    var s1 = S.segment(F1, M, { color: K.orange, width: 2.5 }), s2 = S.segment(F2, M, { color: K.pink, width: 2.5 });
    var dist = S.tex([0, -5.5], function () { return 'MF_1 = ' + S.fmt(d1(), 2) + ',\\; MF_2 = ' + S.fmt(d2(), 2) + ',\\; |MF_1 - MF_2| = ' + S.fmt(Math.abs(d1() - d2()), 2) + ' = 2a'; }, { color: K.muted, size: 0.9 });
    var fcoord = S.tex([-4.6, -4.8], 'F_1(-3;\\,1),\\quad F_2(7;\\,1)', { color: K.red, size: 0.95 });

    S.step('Xét hypebol $\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$: $a = 3$ (khoảng cách từ tâm đến đỉnh), $b = 4$. Hai tiêu điểm nằm ở đâu trên trục?',
      [S.create(I), S.create([right, left], { dur: 1.6 }), S.create([V1, V2], { delay: 1 }), S.create(rect, { delay: 1.2 }), S.create([as1, as2], { delay: 1.8 }), S.write(eq, { delay: 2 })]);
    S.step('Lấy nửa hình chữ nhật cơ sở: tam giác vuông có hai cạnh góc vuông $a = 3$ và $b = 4$. Cạnh huyền là đoạn nối tâm với góc hình chữ nhật.',
      [S.create(sa), S.create(sb, { delay: 0.7 }), S.fadeIn([la, lb], { delay: 0.5 }), S.create(sc, { delay: 1.3 }), S.fadeIn(lc, { delay: 1.8 })]);
    S.step('Quay cạnh huyền xuống trục hoành: đầu mút chính là <b>tiêu điểm</b> $F_2$. Lấy đối xứng qua tâm được $F_1$. Tiêu điểm cách tâm đúng độ dài cạnh huyền $c$.',
      [S.create([arc, F2]), S.set(ang, { v: 0 }, { dur: 2.4, delay: 0.6 }), S.create(F1, { delay: 3.1 }), S.fadeOut(eq, { delay: 0, dur: 0.4 })]);
    S.step('Theo Pythagore: $c^2 = a^2 + b^2 = 9 + 16 = 25$, nên $c = 5$. Tiêu điểm là $(\\pm 5;\\,0)$.',
      [S.retex(lc, 'c = 5'), S.write(form, { delay: 0.3 }), S.indicate(sc, { delay: 1 })]);
    S.step('Kiểm tra: cho $M$ chạy trên hypebol, hiệu $|MF_1 - MF_2|$ luôn bằng $2a = 6$.',
      [S.fadeOut(form, { dur: 0.4 }), S.create([M, s1, s2], { delay: 0.4 }), S.write(dist, { delay: 0.8 }), S.set(u, { v: 1.2 }, { dur: 2, delay: 1.2 }), S.set(u, { v: -0.9 }, { dur: 2.4, delay: 3.2 }), S.set(u, { v: 0.4 }, { dur: 1.4, delay: 5.6 })]);
    S.step('Dời tâm sang $I(2;\\,1)$: cả hình tịnh tiến theo. Tiêu điểm $(h \\pm c;\\,k) = (2 \\pm 5;\\,1)$, tức $F_1(-3;\\,1)$ và $F_2(7;\\,1)$.',
      [S.fadeOut([s1, s2, M, dist], { dur: 0.4 }), S.set(hx, { v: 2 }, { dur: 2.4, delay: 0.4 }), S.set(hy, { v: 1 }, { dur: 2.4, delay: 0.4 }), S.write(eq, { delay: 0.5 }), S.fadeOut(lc, { dur: 0.3 }), S.write(fcoord, { delay: 3 })]);
    S.step('Tóm lại: với hypebol, $c^2 = a^2 + b^2$ ($c$ là cạnh huyền, luôn lớn hơn $a$); tiêu điểm nằm trên trục mà hypebol mở ra, cách tâm $c$.',
      [S.indicate([F1, F2]), S.indicate(sc, { delay: 0.4 }), S.indicate(fcoord, { delay: 0.8 })], { wait: 1.5 });
  }
});
