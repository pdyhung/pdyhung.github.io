/* Hoạt hình ch07 bài 1: các yếu tố của đường tròn */
GeoAnim.register('ch07_yeu_to', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = 2.2, O = [-4.2, 0.6], PI = Math.PI;
    function on(d) { var a = d * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    function dist(p, q) { return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1])); }
    var tx = 3.6;
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, 0.1] });
    var circ = S.circle(O, R, { color: K.blue, width: 3 });
    var tM = S.value(20);
    var M = S.point(function () { return on(tM.s.v); }, { color: K.yellow, label: 'M', labelDir: [0.35, 0.3] });
    var rad = S.segment(Op, M, { color: K.orange, width: 4 });
    var eqr = S.tex([tx, 2.6], 'OM = r = ' + S.fmt(R, 1), { color: K.orange, size: 1.15 });
    S.step('Chọn một điểm $O$ làm <b>tâm</b>. Điểm $M$ chạy quanh $O$ nhưng luôn cách $O$ đúng một khoảng $r$: vết của nó là <b>đường tròn</b>.',
      [S.create(Op), S.create(rad), S.create(M), S.create(circ, { dur: 3.6 }), S.set(tM, { v: 380 }, { dur: 3.6 }), S.write(eqr, { delay: 1 })]);

    var N = S.point([O[0] + 0.8, O[1] - 0.7], { color: K.green, label: 'N', labelDir: [0.1, -0.5] });
    var E = S.point([O[0] + 3.4, O[1] + 0.9], { color: K.red, label: 'E', labelDir: [0.3, 0.3] });
    var ON = S.segment(Op, N, { color: K.green, dash: 6 }), OE = S.segment(Op, E, { color: K.red, dash: 6 });
    var dN = dist(O, [O[0] + 0.8, O[1] - 0.7]), dE = dist(O, [O[0] + 3.4, O[1] + 0.9]);
    var t1 = S.tex([tx, 1.2], 'ON = ' + S.fmt(dN, 2) + ' < r \\;\\Rightarrow\\; \\text{trong}', { color: K.green });
    var t2 = S.tex([tx, 0.2], 'OM = r \\;\\Rightarrow\\; \\text{trên}', { color: K.yellow });
    var t3 = S.tex([tx, -0.8], 'OE = ' + S.fmt(dE, 2) + ' > r \\;\\Rightarrow\\; \\text{ngoài}', { color: K.red });
    S.step('So sánh khoảng cách tới tâm với $r$: nhỏ hơn thì điểm nằm <b>trong</b>, bằng thì <b>trên</b>, lớn hơn thì <b>ngoài</b> đường tròn.',
      [S.create([N, E]), S.create([ON, OE], { delay: 0.4 }), S.write(t1, { delay: 0.8 }), S.write(t2, { delay: 1.6 }), S.write(t3, { delay: 2.4 })]);

    var tB = S.value(150);
    var A = S.point(on(40), { color: K.green, label: 'A', labelDir: [0.3, 0.3] });
    var Bp = S.point(function () { return on(tB.s.v); }, { color: K.green, label: 'B', labelDir: [-0.4, 0.3] });
    function ABlen() { return dist(on(40), on(tB.s.v)); }
    var chord = S.segment(A, Bp, { color: function () { return Math.abs(tB.s.v - 220) < 1 ? K.yellow : K.green; }, width: 4 });
    var tAB = S.tex([tx, 2.2], function () { return 'AB = ' + S.fmt(ABlen(), 2); }, { color: K.green, size: 1.15 });
    S.step('Đoạn nối hai điểm $A$, $B$ của đường tròn là một <b>dây</b>. Kéo $B$ ra xa dần $A$: dây càng dài.',
      [S.fadeOut([N, E, ON, OE, t1, t2, t3, eqr, M, rad]), S.create([A, Bp], { delay: 0.6 }), S.create(chord, { delay: 1 }), S.write(tAB, { delay: 1.2 }),
       S.set(tB, { v: 190 }, { dur: 1.6, delay: 2.4 })]);
    var tD = S.tex([tx, 0.8], 'AB = 2r = ' + S.fmt(2 * R, 1) + '\\ \\text{(lớn nhất)}', { color: K.yellow, size: 1.1 });
    S.step('Khi dây đi qua tâm $O$, nó trở thành <b>đường kính</b>, dài $2r$, và là dây dài nhất.',
      [S.set(tB, { v: 220 }, { dur: 2.2 }), S.write(tD, { delay: 2.2 }), S.indicate(chord, { delay: 2.4 })]);

    var m1 = S.arc(O, R, 40, function () { return tB.s.v; }, { color: K.purple, width: 7 });
    var m2 = S.arc(O, R, function () { return tB.s.v; }, 400, { color: K.teal, width: 7 });
    var c1 = S.text([O[0] - 0.2, O[1] + R + 0.7], 'cung nhỏ', { color: K.purple, size: 0.9 });
    var c2 = S.text([O[0] + 0.3, O[1] - R - 0.7], 'cung lớn', { color: K.teal, size: 0.9 });
    S.step('Hai điểm $A$, $B$ chia đường tròn thành hai <b>cung</b>: cung nhỏ và cung lớn. Nếu $AB$ là đường kính, mỗi cung là một nửa đường tròn.',
      [S.set(tB, { v: 150 }, { dur: 1.6 }), S.fadeOut(tD), S.create([m1, m2], { delay: 1.4, dur: 1.5 }), S.fadeIn([c1, c2], { delay: 2.4 })]);

    var th = S.value(0.8);
    function hw() { return Math.sqrt(R * R - th.s.v * th.s.v); }
    var P = S.point(function () { return [O[0] - hw(), O[1] - th.s.v]; }, { color: K.green, label: 'P', labelDir: [-0.45, 0.2] });
    var Q = S.point(function () { return [O[0] + hw(), O[1] - th.s.v]; }, { color: K.green, label: 'Q', labelDir: [0.35, 0.2] });
    var H = S.point(function () { return [O[0], O[1] - th.s.v]; }, { color: K.yellow, r: 4, label: 'H', labelDir: [0.3, -0.4] });
    var PQ = S.segment(P, Q, { color: K.green, width: 4 });
    var diam = S.segment([O[0], O[1] + R], [O[0], O[1] - R], { color: K.orange, width: 3 });
    var OH = S.segment(Op, H, { color: K.purple, width: 4 });
    var ang = S.angle(Op, H, Q, { r: 0.35, right: true, color: K.yellow });
    var eq1 = S.tex([tx, 2.6], function () { return 'OH = ' + S.fmt(th.s.v, 2) + ',\\quad PQ/2 = ' + S.fmt(hw(), 2); }, { color: K.text });
    var eq2 = S.tex([tx, 1.4], function () { return S.fmt(th.s.v * th.s.v, 2) + ' + ' + S.fmt(hw() * hw(), 2) + ' = ' + S.fmt(R * R, 2) + ' = r^2'; }, { color: K.yellow, size: 1.1 });
    var eq3 = S.tex([tx, 0.3], 'OH^2 + \\left(\\tfrac{PQ}{2}\\right)^2 = r^2', { color: K.white, size: 1.1 });
    S.step('Đường kính vuông góc với dây $PQ$ thì đi qua <b>trung điểm</b> $H$ của dây, và tam giác $OHP$ vuông tại $H$. Kéo dây lại gần tâm hoặc ra xa: hệ thức luôn đúng.',
      [S.fadeOut([A, Bp, chord, m1, m2, c1, c2, tAB]), S.create(diam, { delay: 0.6 }), S.create([P, Q, H], { delay: 1 }), S.create([PQ, OH], { delay: 1.4 }), S.create(ang, { delay: 1.8 }),
       S.write(eq1, { delay: 2 }), S.write(eq2, { delay: 2.4 }), S.write(eq3, { delay: 2.8 }),
       S.set(th, { v: 1.8 }, { dur: 2, delay: 3.4 }), S.set(th, { v: 0.2 }, { dur: 2, delay: 5.5 })], { wait: 0.5 });

    var Rw = 1.7, x0 = -6.1, yb = -3.4, ty = S.value(0);
    function cxr() { return x0 + Rw * ty.s.v; }
    var base = S.segment([x0, yb], [x0 + 2 * PI * Rw + 0.3, yb], { color: K.grey, width: 2 });
    var rc = S.circle(function () { return [cxr(), yb + Rw]; }, Rw, { color: K.blue, width: 3 });
    var rp = S.point(function () { return [cxr() - Rw * Math.sin(ty.s.v), yb + Rw - Rw * Math.cos(ty.s.v)]; }, { color: K.yellow });
    var rr = S.segment(function () { return [cxr(), yb + Rw]; }, rp, { color: K.orange, width: 3 });
    var un = S.segment([x0, yb], function () { return [x0 + Rw * ty.s.v, yb]; }, { color: K.yellow, width: 7 });
    var rl = S.tex([tx - 1, 3.4], function () { return '\\text{đã lăn} = ' + S.fmt(Rw * ty.s.v, 2) + ',\\quad r = ' + S.fmt(Rw, 1); }, { color: K.text });
    var rl2 = S.tex([tx - 1, 2.3], function () { return '\\dfrac{\\text{chu vi}}{2r} \\approx ' + S.fmt(Rw * ty.s.v / (2 * Rw), 3); }, { color: K.yellow, size: 1.1 });
    S.step('Chu vi: lăn một bánh xe tròn đúng một vòng trên mặt đường, quãng đường đi được chính là <b>chu vi</b>. Tỉ số chu vi : đường kính luôn là số $\\pi$.',
      [S.fadeOut([P, Q, H, PQ, diam, OH, ang, eq1, eq2, eq3, Op, circ]), S.create(base, { delay: 0.8 }), S.create([rc, rp, rr, un], { delay: 1 }), S.write([rl, rl2], { delay: 1.2 }),
       S.set(ty, { v: 2 * PI }, { dur: 5, delay: 1.8, ease: 'linear' })], { wait: 0.5 });
    var fin = S.tex([tx - 1, 0.8], 'C = 2\\pi r = \\pi d \\approx ' + S.fmt(2 * PI * Rw, 2), { color: K.yellow, size: 1.25 });
    S.step('Tổng kết: đường tròn gồm các điểm cách tâm một khoảng $r$; đường kính $d = 2r$ là dây lớn nhất; chu vi $C = 2\\pi r = \\pi d$.',
      [S.write(fin), S.indicate(fin, { delay: 0.8 }), S.indicate(un, { delay: 0.8 })], { wait: 1.5 });
  }
});
