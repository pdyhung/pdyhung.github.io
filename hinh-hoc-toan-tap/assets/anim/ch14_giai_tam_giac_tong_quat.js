/* Hoạt hình ch14: trường hợp cạnh–cạnh–góc — đường tròn tâm C bán kính a cắt tia AB tại 0, 1 hoặc 2 điểm */
GeoAnim.register('ch14_giai_tam_giac_tong_quat', {
  bbox: [-8.2, 6.2, 8.2, -4.6],
  build: function (S, K) {
    var D2R = Math.PI / 180, Ad = 40, b = 8, aEnd = 6;
    var Ap = [-5.5, -1.5], Cq = [Ap[0] + b * Math.cos(Ad * D2R), Ap[1] + b * Math.sin(Ad * D2R)];
    var h = b * Math.sin(Ad * D2R), Fp = [Cq[0], Ap[1]], fx = Fp[0] - Ap[0];
    var ra = S.value(4);
    function lagAt(list, gap, d) { S.lag(list, gap).forEach(function (x) { x.delay = (x.delay || 0) + d; }); return list; }
    function dx() { var r = ra.s.v; return Math.sqrt(Math.max(r * r - h * h, 0)); }
    function farOK() { return ra.s.v >= h - 0.005 ? 1 : 0; }
    function nearOK() { return ra.s.v > h + 0.02 && fx - dx() > 0.03 ? 1 : 0; }
    function count() { return !farOK() ? 0 : nearOK() ? 2 : 1; }
    function gate(list, fn) { S.always(function () { var g = fn(); list.forEach(function (m) { m.s.opacity *= g; }); }); }
    var deg = function (x) { return S.fmt(x, 1); };

    /* bảng chọn công cụ */
    var rows = [
      S.text([-7.4, 3.6], 'Hai góc + một cạnh  →  định lý $\\sin$', { color: K.green, anchor: 'left', size: 1.05 }),
      S.text([-7.4, 2.4], 'Hai cạnh + góc xen giữa  →  định lý $\\cos$', { color: K.pink, anchor: 'left', size: 1.05 }),
      S.text([-7.4, 1.2], 'Ba cạnh  →  định lý $\\cos$', { color: K.pink, anchor: 'left', size: 1.05 }),
      S.text([-7.4, 0], 'Hai cạnh + góc đối một cạnh  →  định lý $\\sin$ (có thể hai nghiệm!)', { color: K.yellow, anchor: 'left', size: 1.05 })
    ];

    /* hình */
    var ray = S.segment(Ap, [8.0, Ap[1]], { color: K.white, width: 3 });
    var A = S.point(Ap, { color: K.white, label: 'A', labelDir: [-0.4, -0.45] });
    var C = S.point(Cq, { color: K.white, label: 'C', labelDir: [0, 0.45] });
    var AC = S.segment(A, C, { color: K.green, width: 4 });
    var angA = S.angle([Ap[0] + 2, Ap[1]], A, C, { r: 1.1, color: K.pink, fill: K.pink, fillOpacity: 0.25, label: '40^\\circ' });
    var lb = S.tex([Ap[0] + 2.3, Ap[1] + 3.3], 'b = ' + b, { color: K.green, size: 0.9 });
    var hs = S.segment(C, Fp, { color: K.orange, width: 3, dash: 7 });
    var rF = S.angle([Fp[0] + 1, Fp[1]], Fp, C, { right: true, r: 0.35, color: K.orange, width: 2 });
    var lh = S.tex([Fp[0] + 0.3, (Fp[1] + Cq[1]) / 2 - 0.6], 'h = b\\sin A = ' + S.fmt(h, 2), { color: K.orange, size: 0.9, anchor: 'left' });
    var circ = S.circle(C, function () { return ra.s.v; }, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.06 });
    var farP = S.point(function () { return [Fp[0] + dx(), Ap[1]]; }, { show: true, color: K.orange, label: 'B_1', labelDir: [0.45, -0.5] });
    var nearP = S.point(function () { return [Fp[0] - dx(), Ap[1]]; }, { show: true, color: K.purple, label: 'B_2', labelDir: [-0.45, -0.5] });
    var farS = S.segment(C, farP, { show: true, color: K.blue, width: 4 });
    var nearS = S.segment(C, nearP, { show: true, color: K.blue, width: 4 });
    var farT = S.polygon([A, farP, C], { show: true, color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 2 });
    var nearT = S.polygon([A, nearP, C], { show: true, color: K.purple, fill: K.purple, fillOpacity: 0.12, width: 2 });
    var farAng = S.angle(A, farP, C, { r: 0.7, color: K.orange, fill: K.orange, fillOpacity: 0.3 });
    var nearAng = S.angle(A, nearP, C, { r: 0.7, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    gate([farP, farS, farT, farAng], farOK);
    gate([nearP, nearS, nearT, nearAng], nearOK);
    var sA = S.tex([-7.8, -2.7], function () { return 'a = ' + S.fmt(ra.s.v, 1); }, { color: K.blue, anchor: 'left', size: 0.95 });
    var sH = S.tex([-4.0, -2.7], 'h = ' + S.fmt(h, 2), { color: K.orange, anchor: 'left', size: 0.95 });
    var sN = S.text([0.6, -2.7], function () { return 'Số tam giác: $\\mathbf{' + count() + '}$'; }, { color: K.yellow, anchor: 'left', size: 1.05 });
    var fb = Math.asin(h / aEnd) / D2R, nb = 180 - fb, C1 = 180 - Ad - fb, C2 = 180 - Ad - nb;
    var c1 = aEnd * Math.sin(C1 * D2R) / Math.sin(Ad * D2R), c2 = aEnd * Math.sin(C2 * D2R) / Math.sin(Ad * D2R);
    var res1 = S.tex([0, -3.55], 'B_1 = ' + deg(fb) + '^\\circ,\\ C_1 = ' + deg(C1) + '^\\circ,\\ c_1 = ' + S.fmt(c1, 2), { color: K.orange, size: 0.85 });
    var res2 = S.tex([0, -4.25], 'B_2 = ' + deg(nb) + '^\\circ,\\ C_2 = ' + deg(C2) + '^\\circ,\\ c_2 = ' + S.fmt(c2, 2), { color: K.purple, size: 0.85 });

    S.step('Mỗi bộ dữ kiện có công cụ riêng. Ba trường hợp đầu cho đúng một tam giác; trường hợp cuối (cạnh–cạnh–góc) có thể cho 0, 1 hoặc 2 tam giác. Ta cùng xem vì sao.',
      [lagAt(rows.map(function (r) { return S.write(r); }), 0.9, 0), S.indicate(rows[3], { delay: 4, dur: 1.2 })], { wait: 1 });
    S.step('Cho góc $A = 40^\\circ$ và cạnh $b = AC = 8$ (xanh lá). Đỉnh $B$ phải nằm trên tia $AB$ và cách $C$ đúng $a = BC$.',
      [S.fadeOut(rows), S.create(ray, { delay: 0.6 }), S.create(A, { delay: 0.6 }), S.create(C, { delay: 1 }), S.create(AC, { delay: 1.2 }), S.create(angA, { delay: 1.8 }), S.write(lb, { delay: 2 })]);
    S.step('Khoảng cách từ $C$ đến đường thẳng $AB$ là $h = b\\sin A \\approx 5{,}14$. Vẽ đường tròn tâm $C$, bán kính $a = 4$: nhỏ hơn $h$ nên <b>không chạm</b> tia $AB$, không có tam giác nào.',
      [S.create(hs), S.create(rF, { delay: 0.5 }), S.write(lh, { delay: 0.8 }), S.create(circ, { delay: 1.8, dur: 1.4 }), S.write([sA, sH, sN], { delay: 2.6 })]);
    S.step('Tăng dần $a$. Khi $a = h$, đường tròn vừa <b>chạm</b> tia $AB$ tại chân đường cao: có đúng 1 tam giác, vuông tại $B$.',
      [S.set(ra, { v: h }, { dur: 3 }), S.indicate(sN, { delay: 3.1 })], { wait: 1 });
    S.step('Tăng tiếp tới $a = 6$ ($h < a < b$): đường tròn cắt tia $AB$ tại <b>hai điểm</b> $B_1$, $B_2$, cho hai tam giác khác nhau. Hai góc $B_1$, $B_2$ bù nhau vì có cùng $\\sin$.',
      [S.set(ra, { v: aEnd }, { dur: 3 }), S.indicate(sN, { delay: 3.1 })], { wait: 1 });
    S.step('Cả hai đều thỏa đề. Tính bằng định lý sin: $\\sin B = \\dfrac{b\\sin A}{a}$ cho $B_1$ nhọn, $B_2 = 180^\\circ - B_1$ tù; rồi $C = 180^\\circ - A - B$ và $c = \\dfrac{a\\sin C}{\\sin A}$.',
      [S.write(res1), S.write(res2, { delay: 1.5 }), S.indicate(farT, { delay: 0.3, dur: 1.2, color: K.orange }), S.indicate(nearT, { delay: 1.8, dur: 1.2, color: K.purple })], { wait: 1.5 });
    S.step('Tăng $a$ tới $b$ và hơn nữa ($a \\ge b$): điểm $B_2$ lọt ra phía sau $A$, không còn nằm trên tia $AB$. Chỉ còn <b>1 tam giác</b>.',
      [S.fadeOut([res1, res2]), S.set(ra, { v: 8.3 }, { dur: 4, delay: 0.4 }), S.indicate(sN, { delay: 4.6 })], { wait: 1 });
    S.step('Tóm lại: $a < h$ có 0 nghiệm; $a = h$ có 1; $h < a < b$ có 2; $a \\ge b$ có 1. Xem lại cả quá trình khi $a$ tăng dần.',
      [S.set(ra, { v: 3 }, { dur: 1.5 }), S.set(ra, { v: 8.3 }, { dur: 7, delay: 1.7, ease: 'linear' })], { wait: 1 });
  }
});
