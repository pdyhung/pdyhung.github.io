/* Hoạt hình ch01: phép đối xứng trục — d là đường trung trực của MM', đảo chiều */
GeoAnim.register('ch01_doi_xung_truc', {
  bbox: [-8, 5, 8, -5],
  grid: false, axes: false,
  build: function (S, K) {
    var th = S.value(90), s = S.value(0);
    var M0 = [3, 2.5], P = { A: [1, -0.5], B: [4, -1], C: [2, -3.5] };
    function u() { var a = th.s.v * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }
    function refl(p) { var e = u(), d = p[0] * e[0] + p[1] * e[1]; return [2 * d * e[0] - p[0], 2 * d * e[1] - p[1]]; }
    function mix(p) { var q = refl(p); return [p[0] + s.s.v * (q[0] - p[0]), p[1] + s.s.v * (q[1] - p[1])]; }
    function orient(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    var Op = S.point([0, 0], { color: K.white, r: 3 });
    var dl = S.line(function () { var e = u(); return [-8 * e[0], -8 * e[1]]; }, function () { var e = u(); return [8 * e[0], 8 * e[1]]; }, { color: K.purple, width: 3 });
    var dLab = S.tex(function () { var e = u(); return [e[0] * 4.4 + 0.5, e[1] * 4.4]; }, 'd', { color: K.purple, size: 1.2 });
    var M = S.point(M0, { color: K.blue, label: 'M', labelDir: [0.35, 0.3] });
    var Mi = S.point(function () { return mix(M0); }, { color: K.green, label: "M'", labelDir: [-0.6, 0.3] });
    var MMi = S.segment(M, function () { return refl(M0); }, { color: K.yellow, width: 2.5, dash: 6 });
    var H = S.point(function () { var q = refl(M0); return [(M0[0] + q[0]) / 2, (M0[1] + q[1]) / 2]; }, { color: K.yellow, r: 4, label: 'H', labelDir: [0.1, -0.5] });
    var rt = S.angle(M, H, function () { var e = u(); var h = [(M0[0] + refl(M0)[0]) / 2, (M0[1] + refl(M0)[1]) / 2]; return [h[0] + e[0], h[1] + e[1]]; }, { r: 0.45, color: K.yellow, right: true });
    var tk1 = S.ticks(M, H, 1, { color: K.yellow }), tk2 = S.ticks(H, function () { return refl(M0); }, 1, { color: K.yellow });
    var tri = S.polygon([P.A, P.B, P.C], { color: K.blue, fill: K.blue, fillOpacity: 0.25 });
    var pA = S.point(P.A, { color: K.blue, label: 'A', labelDir: [-0.45, 0.3] });
    var pB = S.point(P.B, { color: K.blue, label: 'B', labelDir: [0.4, 0.3] });
    var pC = S.point(P.C, { color: K.blue, label: 'C', labelDir: [0.1, -0.55] });
    var img = S.polygon(function () { return [mix(P.A), mix(P.B), mix(P.C)]; }, { color: K.green, fill: K.green, fillOpacity: 0.25 });
    var qA = S.point(function () { return mix(P.A); }, { color: K.green, label: "A'", labelDir: [-0.5, 0.3] });
    var qB = S.point(function () { return mix(P.B); }, { color: K.green, label: "B'", labelDir: [-0.5, 0.3] });
    var qC = S.point(function () { return mix(P.C); }, { color: K.green, label: "C'", labelDir: [0.1, -0.55] });
    var cap = S.tex([4.4, 3.6], 'd \\text{ là đường trung trực của } MM\'', { color: K.yellow, size: 0.9 });
    var o1 = S.tex([4.3, 3.6], function () { return 'ABC:\\ ' + (orient(P.A, P.B, P.C) > 0 ? '\\text{ngược chiều kim đồng hồ}' : '\\text{cùng chiều kim đồng hồ}'); }, { color: K.blue, anchor: 'center', size: 0.85 });
    var o2 = S.tex([-4.3, 3.6], function () { var q = refl; return "A'B'C':\\ " + (orient(q(P.A), q(P.B), q(P.C)) > 0 ? '\\text{ngược chiều kim đồng hồ}' : '\\text{cùng chiều kim đồng hồ}'); }, { color: K.green, anchor: 'center', size: 0.85 });
    var fx = S.tex([-4.5, -3.8], function () { var a = P.A, q = refl(a); return 'A(' + S.fmt(a[0], 0) + ';' + S.fmt(a[1], 1) + ") \\to A'(" + S.fmt(q[0], 1) + ';' + S.fmt(q[1], 1) + ')'; }, { color: K.green, size: 0.9 });
    var w = S.value(0);
    var Mpp = S.point(function () { var q = refl(M0); return [q[0] + w.s.v * (M0[0] - q[0]), q[1] + w.s.v * (M0[1] - q[1])]; }, { color: K.orange, r: 7 });
    var twice = S.tex([-4.5, 3.6], 'Đ_d(Đ_d(M)) = M', { color: K.orange, size: 1.1 });

    S.step('Cho đường thẳng $d$ làm <b>trục</b> và một điểm $M$ không nằm trên $d$.',
      [S.create(dl, { dur: 1.4 }), S.write(dLab, { delay: 1 }), S.create(M, { delay: 1.2 })]);
    S.step('Hạ vuông góc từ $M$ xuống $d$ tại $H$, rồi lấy $M\'$ sao cho $HM\' = HM$ ở phía bên kia: đó là <b>ảnh đối xứng</b> của $M$.',
      [S.create(MMi, { dur: 1.2 }), S.create(H, { delay: 0.8 }), S.create(rt, { delay: 1.2 }), S.create([tk1, tk2], { delay: 1.5 }), S.create(Mi, { delay: 1.8 }), S.set(s, { v: 1 }, { dur: 0.01 })], { wait: 0.5 });
    S.step('Nói cách khác: $d$ là <b>đường trung trực</b> của đoạn $MM\'$. Điểm nằm trên $d$ thì đứng yên.',
      [S.write(cap), S.indicate(dl, { delay: 0.6 })], { wait: 0.8 });
    S.step('Áp dụng cho cả tam giác: gập hình qua $d$ như gập tờ giấy, ta được tam giác ảnh $A\'B\'C\'$ bằng $ABC$.',
      [S.fadeOut([cap, MMi, H, rt, tk1, tk2, M, Mi]), S.create([tri, pA, pB, pC], { delay: 0.5 }), S.create([img, qA, qB, qC], { delay: 1.3 }), S.set(s, { v: 0 }, { dur: 0.01 }), S.set(s, { v: 1 }, { dur: 2.4, delay: 2 })], { wait: 0.8 });
    S.step('Nhưng chiều bị <b>đảo ngược</b> như ảnh trong gương: $A\\to B\\to C$ cùng chiều kim đồng hồ thì $A\'\\to B\'\\to C\'$ ngược chiều.',
      [S.write(o1), S.write(o2, { delay: 1 })], { wait: 1 });
    S.step('Xoay trục $d$ sang đường thẳng $y = x$: ảnh thay đổi theo, quy tắc tọa độ thành $(x;y) \\to (y;x)$.',
      [S.fadeOut([o1, o2]), S.write(fx, { delay: 0.5 }), S.set(th, { v: 45 }, { dur: 3 })], { wait: 1 });
    S.step('Đối xứng hai lần qua cùng trục thì mọi điểm trở về chỗ cũ.',
      [S.fadeOut([fx, tri, pA, pB, pC, img, qA, qB, qC]), S.set(th, { v: 90 }, { dur: 0.01 }), S.create([M, Mi], { delay: 0.3 }), S.create(Mpp, { delay: 0.8 }), S.set(w, { v: 1 }, { dur: 2, delay: 1.2 }), S.write(twice, { delay: 3 })], { wait: 1.2 });
    S.step('Tổng kết: phép đối xứng trục $d$ là phép dời hình, $d$ là trung trực của $MM\'$, và nó đảo chiều của hình.',
      [S.indicate(dl), S.indicate(twice, { delay: 0.6 })], { wait: 3.5 });
  }
});
