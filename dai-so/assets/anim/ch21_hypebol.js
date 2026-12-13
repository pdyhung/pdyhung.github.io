/* Hoạt hình ch21 bài 6: hypebol là tập điểm có |MF1 - MF2| = 2a; đỉnh, hình chữ nhật cơ sở, tiệm cận */
GeoAnim.register('ch21_hypebol', {
  bbox: [-9, 5.6, 9, -5.6], axes: true,
  build: function (S, K) {
  var rad = Math.PI / 180;
  function nf(v) { return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : S.fmt(v, 1); }
  function sh(v, n) { if (Math.abs(v) < 0.05) return n; return '(' + n + (v > 0 ? ' - ' : ' + ') + nf(Math.abs(v)) + ')'; }

    var va = S.value(3), vb = S.value(2), u = S.value(0.3), side = S.value(1);
    function cc() { return Math.hypot(va.s.v, vb.s.v); }
    function Tm() { return Math.min(Math.asinh(5.2 / vb.s.v), Math.acosh(8.7 / va.s.v)); }
    function br(sg) { return function () { var T = Tm(), r = [], i, t; for (i = 0; i <= 120; i++) { t = -T + 2 * T * i / 120; r.push([sg * va.s.v * Math.cosh(t), vb.s.v * Math.sinh(t)]); } return r; }; }
    function Mp() { return [side.s.v * va.s.v * Math.cosh(u.s.v), vb.s.v * Math.sinh(u.s.v)]; }
    function d1() { var m = Mp(); return Math.hypot(m[0] + cc(), m[1]); }
    function d2() { var m = Mp(); return Math.hypot(m[0] - cc(), m[1]); }
    var right = S.path(br(1), { color: K.teal, width: 3.5 }), left = S.path(br(-1), { color: K.teal, width: 3.5 });
    var F1 = S.point(function () { return [-cc(), 0]; }, { color: K.red, r: 6, label: 'F_1', labelDir: [-0.2, -0.6] });
    var F2 = S.point(function () { return [cc(), 0]; }, { color: K.red, r: 6, label: 'F_2', labelDir: [0.2, -0.6] });
    var M = S.point(Mp, { color: K.yellow, r: 6, label: 'M', labelDir: [0.45, 0.3] });
    var s1 = S.segment(F1, M, { color: K.orange, width: 3 }), s2 = S.segment(F2, M, { color: K.pink, width: 3 });
    var dist = S.tex([0, 4.6], function () { return 'MF_1 = ' + S.fmt(d1(), 2) + ',\\; MF_2 = ' + S.fmt(d2(), 2) + ',\\; |MF_1 - MF_2| = ' + S.fmt(Math.abs(d1() - d2()), 2); }, { color: K.yellow, size: 0.95 });
    var V1 = S.point(function () { return [-va.s.v, 0]; }, { color: K.blue, r: 5, label: '', labelDir: [0, 0] });
    var V2 = S.point(function () { return [va.s.v, 0]; }, { color: K.blue, r: 5, label: '', labelDir: [0, 0] });
    var eq = S.tex([0, -4.6], function () { return '\\dfrac{x^2}{' + nf(va.s.v * va.s.v) + '} - \\dfrac{y^2}{' + nf(vb.s.v * vb.s.v) + '} = 1'; }, { color: K.yellow, size: 1.05 });
    var rect = S.polygon(function () { var a = va.s.v, b = vb.s.v; return [[-a, -b], [a, -b], [a, b], [-a, b]]; }, { color: K.purple, width: 2, dash: 7, fill: K.purple, fillOpacity: 0.08 });
    var as1 = S.line(function () { return [-va.s.v, -vb.s.v]; }, function () { return [va.s.v, vb.s.v]; }, { color: K.orange, width: 2, dash: 7 });
    var as2 = S.line(function () { return [-va.s.v, vb.s.v]; }, function () { return [va.s.v, -vb.s.v]; }, { color: K.orange, width: 2, dash: 7 });
    var asT = S.tex([7.2, 1.2], function () { return 'y = \\pm\\dfrac{b}{a}x'; }, { color: K.orange, size: 0.95 });
    var la = S.tex(function () { return [va.s.v / 2, -0.45]; }, 'a', { color: K.blue, size: 0.95 });
    var lb = S.tex(function () { return [va.s.v - 0.45, vb.s.v * 0.3]; }, 'b', { color: K.green, size: 0.95 });
    var bseg = S.segment(function () { return [va.s.v, 0]; }, function () { return [va.s.v, vb.s.v]; }, { color: K.green, width: 3 });
    var aseg = S.segment([0, 0], function () { return [va.s.v, 0]; }, { color: K.blue, width: 3 });

    S.step('Cho hai điểm cố định $F_1$, $F_2$ (hai <b>tiêu điểm</b>). Với điểm $M$ bất kỳ, ta xét <b>hiệu</b> hai khoảng cách $MF_1$ và $MF_2$ (không phải tổng như elip).',
      [S.create([F1, F2]), S.create(M, { delay: 0.5 }), S.create([s1, s2], { delay: 0.9 }), S.write(dist, { delay: 1.3 })]);
    S.step('Đặt $M$ ở những vị trí sao cho $|MF_1 - MF_2| = 6$. Kéo $M$ đi: $MF_1$, $MF_2$ đều thay đổi, nhưng hiệu luôn bằng $2a = 6$. Các vị trí đó vạch nên một nhánh.',
      [S.create(right, { dur: 1.6 }), S.set(u, { v: 1.1 }, { dur: 1.8 }), S.set(u, { v: -1.0 }, { dur: 2.4, delay: 1.8 }), S.set(u, { v: 0.6 }, { dur: 1.4, delay: 4.2 })]);
    S.step('Đổi vai trò hai tiêu điểm: nếu $MF_2 - MF_1 = 6$ thì $M$ nằm ở <b>nhánh bên kia</b>. Hypebol gồm <b>hai nhánh</b>.',
      [S.set(side, { v: -1 }, { dur: 0.05 }), S.create(left, { dur: 1.6 }), S.set(u, { v: -0.9 }, { dur: 2.2, delay: 0.4 }), S.set(u, { v: 0.8 }, { dur: 2.2, delay: 2.8 })]);
    S.step('Hai <b>đỉnh</b> $A_1$, $A_2$ nằm trên trục, cách tâm $a = 3$. Phương trình chính tắc: $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$, ở đây $b = 2$.',
      [S.create([V1, V2]), S.create(aseg, { delay: 0.5 }), S.fadeIn(la, { delay: 0.8 }), S.write(eq, { delay: 1 })]);
    S.step('Dựng <b>hình chữ nhật cơ sở</b> kích thước $2a \\times 2b$. Hai đường chéo kéo dài là hai <b>tiệm cận</b> $y = \\pm\\dfrac{b}{a}x$: hypebol tiến sát nhưng không chạm.',
      [S.create(rect, { dur: 1.2 }), S.create(bseg, { delay: 0.8 }), S.fadeIn(lb, { delay: 1.1 }), S.create([as1, as2], { delay: 1.4, dur: 1.4 }), S.fadeIn(asT, { delay: 2.4 })]);
    S.step('Tăng $b$ từ $2$ lên $3{,}2$: hình chữ nhật cao hơn, tiệm cận dốc hơn, hypebol “mở rộng” lên trên; đỉnh vẫn giữ nguyên. Hiệu khoảng cách vẫn là $2a$.',
      [S.set(vb, { v: 3.2 }, { dur: 2.4 }), S.set(vb, { v: 2 }, { dur: 2, delay: 3.2 })]);
    S.step('Tóm lại: hypebol gồm các điểm có $|MF_1 - MF_2| = 2a$; có hai nhánh, hai đỉnh $(\\pm a;\\,0)$ và hai tiệm cận bám theo đường chéo hình chữ nhật cơ sở.',
      [S.indicate([right, left]), S.indicate(eq, { delay: 0.4 }), S.indicate([as1, as2], { delay: 0.8 })], { wait: 1.5 });
  }
});
