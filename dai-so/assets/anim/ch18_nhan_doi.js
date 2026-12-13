/* Hoạt hình ch18 bài 8: sin 2x = 2 sin x cos x từ diện tích tam giác; hạ bậc và tích thành tổng qua đồ thị */
GeoAnim.register('ch18_nhan_doi', {
  bbox: [-6.4, 4, 6.4, -4],
  build: function (S, K) {
    var PI = Math.PI, O = [-3.7, 0], R = 2.6, kx = 1.8, ky = 2.4;
    var xv = S.value(0.6);
    function c() { return Math.cos(xv.s.v); }
    function s() { return Math.sin(xv.s.v); }
    function P() { return [O[0] + R * c(), R * s()]; }
    function Pm() { return [O[0] + R * c(), -R * s()]; }
    function deg() { return xv.s.v * 180 / PI; }
    function TC(col, t) { return '\\textcolor{' + col + '}{' + t + '}'; }
    var circ = S.circle(O, R, { color: K.muted, width: 2 });
    var axX = S.segment([O[0] - R - 0.3, 0], [O[0] + R + 0.3, 0], { color: K.muted, width: 1.5 });
    var axY = S.segment([O[0], -R - 0.3], [O[0], R + 0.3], { color: K.muted, width: 1.5 });
    var cen = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.35] });
    var tri = S.polygon(function () { return [O, P(), Pm()]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.22, width: 3 });
    var base = S.segment(P, Pm, { color: K.red, width: 5 });
    var hgt = S.segment(O, function () { return [O[0] + R * c(), 0]; }, { color: K.green, width: 4.5 });
    var Pt = S.point(P, { color: K.yellow, r: 6, label: 'P', labelDir: [0.3, 0.3] });
    var Pmt = S.point(Pm, { color: K.yellow, r: 6, label: 'P\'', labelDir: [0.3, -0.4] });
    var arc2 = S.arc(O, 0.9, function () { return -deg(); }, deg, { color: K.orange, width: 3.5 });
    var t2 = S.tex([O[0] + 1.45, 0.3], '2x', { color: K.orange, size: 0.9 });
    var bl = S.tex(function () { return [O[0] + R * c() + 0.95, R * s() / 2 + 0.2]; }, '2\\sin x', { color: K.red, size: 0.85 });
    var hl = S.tex(function () { return [O[0] + R * c() + 0.85, -0.45]; }, '\\cos x', { color: K.green, size: 0.85 });
    var x0 = -0.5;
    function row(y, tex, col, sz) { return S.tex([x0, y], tex, { color: col || K.white, size: sz || 0.85, anchor: 'left' }); }
    var a1 = row(3.0, 'S = \\tfrac12 \\cdot ' + TC(K.red, '2\\sin x') + ' \\cdot ' + TC(K.green, '\\cos x') + ' = \\sin x\\cos x', K.white);
    var a2 = row(1.8, 'S = \\tfrac12 \\cdot 1 \\cdot 1 \\cdot ' + TC(K.orange, '\\sin 2x'), K.white);
    var a3 = row(0.6, '\\sin 2x = 2\\sin x\\cos x', K.yellow, 1.25);
    var n1 = row(-0.9, function () { return 'x = ' + S.fmt(xv.s.v, 2) + '\\ \\text{rad}'; }, K.white, 0.8);
    var n2 = row(-1.7, function () { return '\\sin 2x = ' + S.fmt(Math.sin(2 * xv.s.v), 3); }, K.orange, 0.85);
    var n3 = row(-2.5, function () { return '2\\sin x\\cos x = ' + S.fmt(2 * s() * c(), 3); }, K.yellow, 0.85);
    var partA = [circ, axX, axY, cen, tri, base, hgt, Pt, Pmt, arc2, t2, bl, hl, a1, a2, a3, n1, n2, n3];
    // phần B: đồ thị
    function G(fn, o) { return S.path(function () { var p = [], i; for (i = 0; i <= 240; i++) { var x = -PI + 2 * PI * i / 240; p.push([kx * x, ky * fn(x)]); } return p; }, o); }
    var axX2 = S.arrow([-6.1, 0], [6.2, 0], { color: K.muted, width: 1.8 });
    var axY2 = S.arrow([0, -3.0], [0, 3.1], { color: K.muted, width: 1.8 });
    var tk = [S.tex([kx * PI, -0.45], '\\pi', { color: K.muted, size: 0.75 }), S.tex([-kx * PI, -0.45], '-\\pi', { color: K.muted, size: 0.75 }),
      S.tex([-0.35, ky], '1', { color: K.muted, size: 0.75 }), S.tex([-0.35, -ky], '-1', { color: K.muted, size: 0.75 })];
    var gC = G(function (x) { return Math.cos(x) * Math.cos(x); }, { color: K.green, width: 5 });
    var gS = G(function (x) { return Math.sin(x) * Math.sin(x); }, { color: K.red, width: 5 });
    var hC = G(function (x) { return (1 + Math.cos(2 * x)) / 2; }, { color: K.white, width: 2, dash: 7 });
    var hS = G(function (x) { return (1 - Math.cos(2 * x)) / 2; }, { color: K.white, width: 2, dash: 7 });
    var midL = S.segment([-5.9, ky / 2], [5.9, ky / 2], { color: K.yellow, width: 2, dash: 6 });
    var midT = S.tex([5.75, ky / 2 + 0.35], '\\tfrac12', { color: K.yellow, size: 0.85 });
    var cN = S.tex([-3.6, 2.8], '\\cos^2 x', { color: K.green, size: 0.9 });
    var sN = S.tex([-2.2, 0.45], '\\sin^2 x', { color: K.red, size: 0.9 });
    var f1 = S.tex([0, 3.55], '\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}', { color: K.green, size: 1 });
    var f2 = S.tex([0, -3.4], '\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}', { color: K.red, size: 1 });
    var partB = [axX2, axY2].concat(tk, [gC, gS, hC, hS, midL, midT, cN, sN, f1, f2]);
    var pr = G(function (x) { return Math.cos(x) * Math.cos(3 * x); }, { color: K.orange, width: 5 });
    var q2 = G(function (x) { return 0.5 * Math.cos(2 * x); }, { color: K.teal, width: 2.5 });
    var q4 = G(function (x) { return 0.5 * Math.cos(4 * x); }, { color: K.purple, width: 2.5 });
    var sm = G(function (x) { return 0.5 * Math.cos(2 * x) + 0.5 * Math.cos(4 * x); }, { color: K.white, width: 2, dash: 7 });
    var g1 = S.tex([0, 3.5], '\\cos a\\cos b = \\tfrac12\\bigl[\\cos(a - b) + \\cos(a + b)\\bigr]', { color: K.white, size: 0.95 });
    var g2 = S.tex([0, -3.4], TC(K.orange, '\\cos x\\cos 3x') + ' = ' + TC(K.teal, '\\tfrac12\\cos 2x') + ' + ' + TC(K.purple, '\\tfrac12\\cos 4x'), { color: K.white, size: 1 });

    S.step('Lấy điểm $P$ trên đường tròn đơn vị ứng với góc $x$ và điểm $P\'$ đối xứng qua trục hoành (góc $-x$). Góc $\\widehat{POP\'}$ bằng $2x$.',
      [S.create(circ, { dur: 1.2 }), S.create([axX, axY]), S.create(cen), S.create([Pt, Pmt], { delay: 0.6 }), S.create(arc2, { delay: 1.2 }), S.write(t2, { delay: 1.4 })]);
    S.step('Tam giác $OPP\'$ có đáy $PP\' = 2\\sin x$ và đường cao $\\cos x$. Diện tích: $S = \\tfrac12 \\cdot 2\\sin x \\cdot \\cos x = \\sin x\\cos x$.',
      [S.fadeIn(tri), S.create(base, { delay: 0.5 }), S.create(hgt, { delay: 0.9 }), S.write([bl, hl], { delay: 1.2 }), S.write(a1, { delay: 1.6 })]);
    S.step('Tính theo hai cạnh $OP = OP\' = 1$ kẹp góc $2x$: $S = \\tfrac12 \\cdot 1 \\cdot 1 \\cdot \\sin 2x$.',
      [S.write(a2), S.indicate(arc2, { delay: 0.5 })]);
    S.step('Cùng một diện tích, nên $\\sin 2x = 2\\sin x\\cos x$. Kéo $x$ thay đổi: hai giá trị luôn bằng nhau.',
      [S.write(a3), S.fadeIn([n1, n2, n3], { delay: 1 }), S.set(xv, { v: 1.0, dur: 3, delay: 1.4, ease: 'inOut' })], { wait: 1 });
    S.step('Sang <b>hạ bậc</b>: đồ thị $\\cos^2 x$ (xanh lá) và $\\sin^2 x$ (đỏ) dao động quanh mức $\\tfrac12$.',
      [S.fadeOut(partA, { dur: 0.6 }), S.create([axX2, axY2], { delay: 0.6 }), S.fadeIn(tk, { delay: 0.8 }), S.create(gC, { delay: 0.8, dur: 1.5 }), S.create(gS, { delay: 1.2, dur: 1.5 }),
       S.write([cN, sN], { delay: 2 }), S.create(midL, { delay: 2.2 }), S.write(midT, { delay: 2.4 })]);
    S.step('Biên độ $\\tfrac12$, trung bình $\\tfrac12$, chu kỳ $\\pi$ (nửa chu kỳ của $\\cos x$): đó là đồ thị của $\\tfrac{1 \\pm \\cos 2x}{2}$. Nét đứt trùng khít.',
      [S.create([hC, hS], { dur: 1.8 }), S.write(f1, { delay: 0.8 }), S.write(f2, { delay: 1.4 })], { wait: 1 });
    S.step('Tích thành tổng: vẽ $\\cos x\\cos 3x$ (cam). Nó chính là tổng của hai sóng nhỏ $\\tfrac12\\cos 2x$ (xanh ngọc) và $\\tfrac12\\cos 4x$ (tím).',
      [S.fadeOut(partB.slice(4), { dur: 0.6 }), S.create(pr, { delay: 0.6, dur: 1.5 }), S.create(q2, { delay: 1.4 }), S.create(q4, { delay: 1.8 }), S.write(g2, { delay: 2.2 })]);
    S.step('Cộng hai sóng nhỏ ta được đường nét đứt <b>trùng khít</b> với tích: $\\cos a\\cos b = \\tfrac12\\bigl[\\cos(a - b) + \\cos(a + b)\\bigr]$.',
      [S.fadeOut([q2, q4], { dur: 0.5 }), S.create(sm, { delay: 0.3, dur: 1.8 }), S.write(g1, { delay: 0.6 }), S.indicate(pr, { delay: 2.2 })], { wait: 1.5 });
  }
});
