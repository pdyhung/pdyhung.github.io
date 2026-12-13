/* Hoạt hình ch05 b1: bản thép — Beam PLT (2 điểm) và Contour plate (nhiều đỉnh), diện tích và khối lượng */
GeoAnim.register('ch05_ban_thep_contour', {
  bbox: [-8, 5, 8, -5.2],
  build: function (S, K) {
    var tW = 150, tB = 6, g = tB * tW * 7850e-6;             /* PLT6X150: kg/m */
    var b1 = 200, b2 = 120, h = 150, t = 8;
    var A = (b1 + b2) / 2 * h;                                /* mm2 */
    var holes = 2 * Math.PI * 11 * 11, An = A - holes;
    var m = An * t * 7850e-9;
    function f(x, d) { return S.fmt(x, d); }
    /* --- bản vẽ bằng Beam (nửa phải) --- */
    var hdR = S.text([4, 3.7], '<b>Cách 1:</b> Beam + PLT6X150', { color: K.blue });
    var p1 = S.point([1, -1], { color: K.blue, label: '1', labelDir: [-0.55, 0.45] });
    var p2 = S.point([7, -1], { color: K.blue, label: '2', labelDir: [0.55, 0.6] });
    var axis = S.segment([1, -1], [7, -1], { color: K.blue, width: 2, dash: 8 });
    var plR = S.polygon([[1, -2.5], [7, -2.5], [7, 0.5], [1, 0.5]], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var wR = S.tex([7.6, -1.4], '150', { color: K.orange, size: 0.8 });
    var tR = S.tex([4, 1.35], '6', { color: K.green, size: 0.8 });
    var gR = S.tex([4, -3.5], 'g = 6\\cdot150\\cdot7850\\cdot10^{-6} = ' + f(g, 3) + '\\ \\text{kg/m}', { color: K.yellow, size: 0.85 });
    /* --- Contour plate (nửa trái) --- */
    var P = [[-7, -2.5], [-3, -2.5], [-3.8, 0.5], [-6.2, 0.5]];
    var hdL = S.text([-5, 3.7], '<b>Cách 2:</b> Contour plate PL8', { color: K.teal });
    var pts = P.map(function (q, i) { return S.point(q, { color: K.teal, label: String(i + 1), labelDir: [i === 1 ? 0.45 : (i === 0 ? -0.45 : (i === 2 ? 0.45 : -0.45)), i < 2 ? -0.45 : 0.45] }); });
    var pl = S.polyline([P[0], P[1], P[2], P[3]], { color: K.teal, width: 3 });
    var plL = S.polygon(P, { color: K.teal, fill: K.teal, fillOpacity: 0.25, width: 3 });
    var mid = S.text([-5, 2.3], 'chuột giữa: khép đa giác', { color: K.muted, size: 0.85 });
    var d1 = S.tex([-5, -3.15], '200', { color: K.orange, size: 0.8 });
    var d2 = S.tex([-5, 1.05], '120', { color: K.orange, size: 0.8 });
    var d3 = S.tex([-7.5, -1], '150', { color: K.orange, size: 0.8 });
    var eqA = S.tex([-5, -3.9], 'A = \\dfrac{200+120}{2}\\cdot150 = ' + f(A, 0) + '\\ \\text{mm}^2', { color: K.white, size: 0.8 });
    var h1 = S.circle([-5.6, -1.4], 0.3, { color: K.red, width: 2, fill: K.red, fillOpacity: 0.5 });
    var h2 = S.circle([-4.4, -1.4], 0.3, { color: K.red, width: 2, fill: K.red, fillOpacity: 0.5 });
    var eqM = S.tex([-5, -4.7], 'm = A_{\\text{thực}}\\,t\\,7850\\cdot10^{-9} \\approx ' + f(m, 2) + '\\ \\text{kg}', { color: K.yellow, size: 0.8 });

    S.step('Bản mã hình chữ nhật chỉ cần <b>bấm hai điểm</b> với lệnh Beam: Tekla kéo tấm dài theo đoạn đó.',
      [S.write(hdR), S.lag([S.create(p1), S.create(p2)], 0.5, 0.5), S.create(axis, { delay: 1.2 }), S.create(plR, { delay: 1.8, dur: 1.4 })]);
    S.step('Profile <b>PLT6X150</b> nghĩa là dày 6, rộng 150. Đơn trọng tính ngay: $g = t\\cdot w\\cdot 7850\\cdot 10^{-6}$.',
      [S.write(wR), S.write(tR, { delay: 0.3 }), S.write(gR, { delay: 0.8 })]);
    S.step('Bản hình thang, vát góc thì chữ nhật không đủ: dùng <b>Contour plate</b>, bấm lần lượt từng đỉnh đa giác.',
      [S.write(hdL), S.lag(pts.map(function (p) { return S.create(p); }), 0.6, 0.5), S.create(pl, { delay: 0.5, dur: 2.4 })]);
    S.step('Bấm <b>chuột giữa</b> để khép đa giác: bản hiện ra với đúng biên dạng các đỉnh.',
      [S.write(mid), S.create(plL, { dur: 1.2 })]);
    S.step('Ghi kích thước theo bản vẽ: đáy $200$, đỉnh $120$, cao $150$, dày $t = 8$.',
      [S.lag([S.write(d1), S.write(d2), S.write(d3)], 0.4)]);
    S.step('Diện tích hình thang: $A = \\frac{200 + 120}{2}\\cdot 150 = ' + f(A, 0) + '$ mm².',
      [S.fadeOut(mid), S.write(eqA), S.indicate(plL, { delay: 0.8 })]);
    S.step('Bản có hai lỗ bu lông $\\varnothing 22$: phải <b>trừ diện tích lỗ</b> ($2\\cdot\\pi\\cdot 11^2 = ' + f(holes, 0) + '$ mm²) trước khi nhân.',
      [S.create(h1), S.create(h2, { delay: 0.4 }), S.write(eqM, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> bản chữ nhật dùng Beam + PLT (2 điểm, $g = t\\,w\\,7850\\cdot10^{-6}$); bản đa giác dùng Contour plate, khối lượng $m = A\\,t\\,7850\\cdot10^{-9}$ (kg).',
      [S.indicate(gR, { dur: 1.2 }), S.indicate(eqM, { dur: 1.2, delay: 0.5 })], { wait: 1.5 });
  }
});
