/* Hoạt hình ch02 bài 5: hệ số giảm hoạt tải ψA (theo diện tích) và ψn (theo số sàn), cận dưới 0,8 */
GeoAnim.register('ch02_giam_hoat_tai', {
  bbox: [-1.5, 9.6, 17.5, -2.2],
  build: function (S, K) {
    var A1 = 36;
    function psiA(A) { return 0.5 + 0.5 / Math.sqrt(A / A1); }
    var kx = 1 / 25, ox = 1.5;
    function X(A) { return ox + A * kx; }
    function Y(p) { return (p - 0.4) * 10; }
    function R(x0, y0, x1, y1, c) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: 0.4, width: 2 }); }
    /* phần 1: cột nhiều sàn */
    var cols = [S.segment([1.5, 0], [1.5, 7.6], { color: K.grey, width: 3 }), S.segment([5.5, 0], [5.5, 7.6], { color: K.grey, width: 3 })];
    var slabs = [], arrows = [], k = S.value(1), nl = [];
    for (var i = 0; i < 5; i++) {
      slabs.push(R(0.8, 1.5 * i, 6.2, 1.5 * i + 0.25, K.blue));
      (function (y) {
        [2.2, 3.5, 4.8].forEach(function (x) {
          arrows.push(S.arrow(function () { return [x, y + 0.3 + 0.9 * k.s.v]; }, [x, y + 0.3], { color: K.purple, width: 3 }));
        });
      })(1.5 * i + 0.25);
      nl.push(S.tex([0.0, 1.5 * i + 0.9], '' + (i + 1), { color: K.muted, size: 0.8 }));
    }
    var p1 = S.text([7.2, 6.0], 'Cột / móng đỡ 5 sàn', { color: K.white, size: 1, anchor: 'left' });
    var p2 = S.text([7.2, 4.6], 'Cả 5 sàn cùng đầy tải: rất hiếm', { color: K.purple, size: 0.9, anchor: 'left' });
    var p3 = S.tex([7.2, 3.4], '\\text{hoạt tải nhân } \\psi \\ge 0{,}8', { color: K.yellow, size: 1.05, anchor: 'left' });
    /* phần 2: đồ thị ψA */
    var axX = S.arrow([ox, 0], [12, 0], { color: K.grey, width: 2 }), axY = S.arrow([ox, 0], [ox, 7.2], { color: K.grey, width: 2 });
    var tX = S.tex([12.3, 0], 'A', { color: K.text, size: 0.9 }), tY = S.tex([ox, 7.9], '\\psi_A', { color: K.text, size: 0.9 });
    var xt = [36, 100, 200].map(function (a) { return S.tex([X(a), -0.7], '' + a, { color: K.muted, size: 0.75 }); });
    var xu = S.tex([X(250), -0.7], 'm^2', { color: K.muted, size: 0.75 });
    var yt = [0.5, 0.8, 1].map(function (p) { return S.tex([ox - 0.4, Y(p)], S.fmt(p, 1), { color: K.muted, size: 0.75, anchor: 'right' }); });
    var raw = S.graph(function (x) { return Y(psiA((x - ox) / kx)); }, X(A1), X(250), { color: K.green, width: 3.5 });
    var flat = S.segment([ox, Y(1)], [X(A1), Y(1)], { color: K.green, width: 3.5 });
    var lim = S.segment([ox, Y(0.8)], [11.3, Y(0.8)], { color: K.red, dash: 8, width: 2 });
    var tlim = S.tex([11.5, Y(0.8)], '0{,}8', { color: K.red, size: 0.9, anchor: 'left' });
    var tA1 = S.tex([X(A1), -1.5], 'A_1 = 36', { color: K.green, size: 0.8 });
    var clamp = S.polyline([[X(A1), Y(1)], [X(100), Y(0.8)], [11.3, Y(0.8)]], { color: K.yellow, width: 4 });
    var tAv = S.value(A1);
    var pt = S.point(function () { return [X(tAv.s.v), Y(psiA(tAv.s.v))]; }, { color: K.yellow, r: 6 });
    var pd = S.segment(function () { return [X(tAv.s.v), 0]; }, function () { return [X(tAv.s.v), Y(psiA(tAv.s.v))]; }, { color: K.yellow, dash: 6, width: 2 });
    var tp = S.tex([12.2, 6.2], function () { return 'A = ' + S.fmt(tAv.s.v, 0) + '\\ \\text{m}^2'; }, { color: K.yellow, size: 0.9, anchor: 'left' });
    var tq = S.tex([12.2, 5.0], function () { return '\\psi_A = ' + S.fmt(psiA(tAv.s.v), 3); }, { color: K.yellow, size: 0.9, anchor: 'left' });
    var tu = S.tex([12.2, 3.8], '\\Rightarrow\\ \\text{dùng } 0{,}8', { color: K.red, size: 0.9, anchor: 'left' });
    var fA = S.tex([12.2, 8.6], '\\psi_A = 0{,}5 + \\dfrac{0{,}5}{\\sqrt{A/A_1}}', { color: K.green, size: 0.8, anchor: 'left' });
    /* ψn */
    var pn = 0.5 + (0.8 - 0.5) / Math.sqrt(5);
    var n1 = S.tex([12.2, 2.4], '\\psi_n = 0{,}5 + \\dfrac{0{,}8 - 0{,}5}{\\sqrt{5}}', { color: K.orange, size: 0.8, anchor: 'left' });
    var n2 = S.tex([12.2, 1.0], '= ' + S.fmt(pn, 3) + '\\ \\Rightarrow\\ 0{,}8', { color: K.orange, size: 0.9, anchor: 'left' });
    var sm1 = S.tex([8, 6.2], '\\psi_A:\\ \\text{dầm phụ, bản sàn}', { color: K.green, size: 1.1 });
    var sm2 = S.tex([8, 4.6], '\\psi_n:\\ \\text{cột, tường, móng (} n \\text{ sàn)}', { color: K.orange, size: 1.1 });
    var sm3 = S.tex([8, 3.0], '\\psi \\ge 0{,}8', { color: K.yellow, size: 1.6 });
    var part1 = [].concat(cols, slabs, arrows, nl, [p1, p2, p3]);
    var part2 = [axX, axY, tX, tY, xu, raw, flat, lim, tlim, tA1, clamp, pt, pd, tp, tq, tu, fA, n1, n2].concat(xt, yt);

    S.step('Cột và móng của nhà năm tầng đỡ <b>năm sàn</b> ($n = 5$) cùng một lúc.',
      [S.lag(S.create(slabs), 0.2), S.create(cols, { delay: 0.3 }), S.fadeIn(nl, { delay: 1 }), S.write(p1, { delay: 1.2 })]);
    S.step('Mỗi sàn đều có hoạt tải (người, đồ đạc). Nhưng xác suất cả năm sàn cùng chất đầy cùng một lúc là rất nhỏ.',
      [S.lag(S.create(arrows), 0.05, 0.2), S.write(p2, { delay: 1.8 })]);
    S.step('Vì vậy tiêu chuẩn cho phép <b>nhân hoạt tải với hệ số giảm</b> $\\psi$ — nhưng không bao giờ nhỏ hơn $0{,}8$.',
      [S.set(k, { v: 0.8, dur: 1.5, delay: 0.3 }), S.write(p3, { delay: 0.8 })], { wait: 1 });
    S.step('Theo diện tích: $\\psi_A = 0{,}5 + \\dfrac{0{,}5}{\\sqrt{A/A_1}}$ với $A_1 = 36$ m². Diện tích chịu tải càng lớn thì $\\psi_A$ càng nhỏ.',
      [S.fadeOut(part1, { dur: 0.6 }), S.create(axX, { delay: 0.7 }), S.create(axY, { delay: 0.7 }), S.write(tX, { delay: 0.9 }), S.write(tY, { delay: 0.9 }),
        S.fadeIn(xt.concat(yt, [xu]), { delay: 1 }), S.create(flat, { delay: 1.2, dur: 0.5 }), S.create(raw, { delay: 1.6, dur: 2.5 }), S.fadeIn(tA1, { delay: 1.6 }), S.write(fA, { delay: 2 })], { wait: 1 });
    S.step('Cận dưới: $\\psi_A \\ge 0{,}8$. Đường công thức (xanh lá) chui xuống dưới $0{,}8$ khi $A > 100$ m², nên phải <b>chặn ở $0{,}8$</b> (đường vàng).',
      [S.create(lim), S.write(tlim, { delay: 0.5 }), S.create(clamp, { delay: 1, dur: 1.5 })], { wait: 1 });
    S.step('Ví dụ nhà mẫu: $A = 132$ m². Công thức cho $\\psi_A = 0{,}5 + 0{,}5/\\sqrt{132/36} = ' + S.fmt(psiA(132), 3) + ' < 0{,}8$, nên lấy $0{,}8$.',
      [S.fadeIn([pt, pd]), S.fadeIn([tp, tq], { delay: 0.3 }), S.set(tAv, { v: 132, dur: 3, delay: 0.6, ease: 'inOut' }), S.write(tu, { delay: 3.6 })], { wait: 1 });
    S.step('Với cột, móng đỡ $n = 5$ sàn: $\\psi_n = 0{,}5 + \\dfrac{0{,}8 - 0{,}5}{\\sqrt{5}} = ' + S.fmt(pn, 3) + '$, cũng thấp hơn $0{,}8$ nên lấy $0{,}8$.',
      [S.write(n1), S.write(n2, { delay: 1 }), S.indicate(n2, { delay: 2 })], { wait: 1 });
    S.step('Tổng kết: $\\psi_A$ cho dầm phụ, bản sàn; $\\psi_n$ cho cột, tường, móng. Với nhà phố cả hai thường chạm cận $0{,}8$.',
      [S.fadeOut(part2.concat([lim]), { dur: 0.6 }), S.write(sm1, { delay: 0.8 }), S.write(sm2, { delay: 1.6 }), S.write(sm3, { delay: 2.4 }), S.indicate(sm3, { delay: 3.2 })], { wait: 1.5 });
  }
});
