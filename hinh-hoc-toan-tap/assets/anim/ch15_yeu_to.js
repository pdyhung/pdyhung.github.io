/* Hoạt hình ch15 bài 1: các yếu tố của đường tròn */
GeoAnim.register('ch15_yeu_to', {
  bbox: [-7.2, 4.2, 7.2, -4.4],
  build: function (S, K) {
    var R = 3, O = [-2, 0], tx = 4.6, PI = Math.PI;
    function on(deg) { var a = deg * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    var tP = S.value(35), tQ = S.value(130), tX = S.value(0);
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.35] });
    var P = S.point(function () { return on(tP.s.v); }, { color: K.blue, label: 'P', labelDir: [0.35, 0.3] });
    var OP = S.segment(Op, P, { color: K.purple, width: 3 });
    var trace = S.arc(O, R, 35, function () { return tP.s.v; }, { color: K.yellow, width: 3 });
    var rL = S.tex(function () { var a = tP.s.v * PI / 180; return [O[0] + 1.5 * Math.cos(a) - 0.38 * Math.sin(a), O[1] + 1.5 * Math.sin(a) + 0.38 * Math.cos(a)]; }, 'r', { color: K.purple });
    var A = S.point(on(160), { color: K.orange, label: 'A', labelDir: [-0.4, 0.2] }), B = S.point(on(340), { color: K.orange, label: 'B', labelDir: [0.35, -0.3] });
    var AB = S.segment(A, B, { color: K.orange, width: 3 });
    var cR = S.tex([tx, 1.6], 'r = ' + S.fmt(R, 0), { color: K.purple });
    var cD = S.tex([tx, 0.5], 'd = 2r = ' + S.fmt(2 * R, 0), { color: K.orange });
    var Q = S.point(function () { return on(tQ.s.v); }, { color: K.green, label: 'Q', labelDir: [-0.4, 0.25] });
    var PQ = S.segment(P, Q, { color: K.green, width: 3 });
    var arcPQ = S.arc(O, R, 35, function () { return tQ.s.v; }, { color: K.blue, width: 6 });
    var tDay = S.text([tx, 1.6], 'dây $PQ$', { color: K.green }), tCung = S.text([tx, 0.5], 'cung $PQ$', { color: K.blue });
    var X = S.point(function () { return [O[0], O[1] - tX.s.v]; }, { color: K.yellow, label: 'X', labelDir: [0.4, 0] });
    var OX = S.segment(Op, X, { color: K.yellow, width: 3 });
    var xd = S.tex([tx, 1.6], function () { return 'OX = ' + S.fmt(tX.s.v, 1) + '\\quad r = 3'; }, { color: K.yellow });
    var xv = S.text([tx, 0.5], function () { var d = tX.s.v; return Math.abs(d - R) < 0.02 ? '$X$ nằm <b>trên</b> đường tròn' : d < R ? '$OX < r$: $X$ nằm <b>trong</b>' : '$OX > r$: $X$ nằm <b>ngoài</b>'; }, { color: K.yellow });
    var pl = S.tex([tx, 1.6], function () { var p = on(tP.s.v), q = on(tQ.s.v); return 'PQ = ' + S.fmt(Math.hypot(p[0] - q[0], p[1] - q[1]), 2); }, { color: K.green });
    var pd = S.tex([tx, 0.5], 'd = 2r = ' + S.fmt(2 * R, 0), { color: K.orange });
    var H = S.point(function () { var p = on(tP.s.v), q = on(tQ.s.v); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, { color: K.red, label: 'H', labelDir: [0.45, 0.05] });
    var OH = S.segment(Op, H, { color: K.red, width: 3 });
    var rt = S.angle(Op, H, P, { r: 0.45, color: K.red, right: true });
    function pq() { var p = on(tP.s.v), q = on(tQ.s.v); return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    function oh() { var p = on(tP.s.v), q = on(tQ.s.v); return Math.hypot(O[0] - (p[0] + q[0]) / 2, O[1] - (p[1] + q[1]) / 2); }
    var h1 = S.tex([tx, 2.6], function () { return 'OH = ' + S.fmt(oh(), 2) + ',\\ \\tfrac{PQ}{2} = ' + S.fmt(pq() / 2, 2); }, { color: K.red, size: 0.9 });
    var h2 = S.tex([tx, 1.3], function () { return 'OH^2+\\left(\\tfrac{PQ}{2}\\right)^2 = ' + S.fmt(oh() * oh() + pq() * pq() / 4, 2); }, { color: K.white, size: 0.9 });
    var h3 = S.tex([tx, 0.2], 'r^2 = ' + S.fmt(R * R, 0), { color: K.purple });
    var s1 = S.tex([tx, 2.6], 'C = 2\\pi r = ' + S.fmt(2 * PI * R, 2), { color: K.teal });
    var s2 = S.tex([tx, -1.2], 'd = 2r', { color: K.orange });
    var s3 = S.tex([tx, -2.3], 'OM \\lessgtr r', { color: K.yellow });

    S.step('Chọn một điểm $O$. Cho $P$ chạy sao cho $OP$ luôn bằng một độ dài $r$: vết của $P$ là <b>đường tròn</b> tâm $O$.',
      [S.create(Op), S.create(P, { delay: 0.3 }), S.create(OP, { delay: 0.5 }), S.show(trace), S.write(rL, { delay: 0.8 }),
       S.set(tP, { v: 395 }, { dur: 4.5, delay: 0.5, ease: 'linear' }), S.set(trace, { color: K.grey, width: 2.5 }, { delay: 5, dur: 0.6 })]);
    S.step('$OP$ gọi là <b>bán kính</b>. Dây đi qua tâm là <b>đường kính</b> $AB$, độ dài $d = 2r$.',
      [S.create([A, B], { dur: 0.6 }), S.create(AB, { delay: 0.6 }), S.write(cR, { delay: 0.8 }), S.write(cD, { delay: 1.6 })]);
    S.step('Hai điểm $P$, $Q$ trên đường tròn chia nó thành hai <b>cung</b>; đoạn $PQ$ là một <b>dây</b>.',
      [S.fadeOut([A, B, AB, OP, rL, cR, cD]), S.create(Q, { delay: 0.5 }), S.create(PQ, { delay: 0.9 }), S.create(arcPQ, { delay: 1.5, dur: 1.2 }),
       S.write(tDay, { delay: 1.2 }), S.write(tCung, { delay: 2 })]);
    S.step('Điểm $X$ chạy từ tâm ra ngoài. So $OX$ với $r$: nhỏ hơn thì ở <b>trong</b>, bằng thì ở <b>trên</b>, lớn hơn thì ở <b>ngoài</b>.',
      [S.fadeOut([Q, PQ, arcPQ, tDay, tCung]), S.create(X, { delay: 0.5 }), S.create(OX, { delay: 0.5 }), S.fadeIn([xd, xv], { delay: 0.8 }),
       S.set(tX, { v: 1.5 }, { dur: 1.4, delay: 1.2 }), S.set(tX, { v: 3 }, { dur: 1.4, delay: 3.2 }), S.set(tX, { v: 3.9 }, { dur: 1.4, delay: 5.4 })], { wait: 1 });
    S.step('Trong các dây, <b>đường kính dài nhất</b>: kéo $Q$ về phía điểm đối xứng với $P$, dây $PQ$ dài dần tới đúng $2r$.',
      [S.fadeOut([X, OX, xd, xv]), S.set(tQ, { v: 130 }, { dur: 0.01 }), S.fadeIn([Q, PQ, arcPQ, pl, pd], { delay: 0.5 }),
       S.set(tQ, { v: 215 }, { dur: 3.5, delay: 1.5 }), S.indicate(pl, { delay: 5.2 })], { wait: 0.5 });
    S.step('Đường kính vuông góc với dây thì đi qua <b>trung điểm</b> $H$ của dây, và $OH^2 + (PQ/2)^2 = r^2$. Kéo $Q$ đi nơi khác, hệ thức vẫn đúng.',
      [S.fadeOut([pl, pd]), S.set(tQ, { v: 140 }, { dur: 1.8 }), S.create([H, OH], { delay: 2 }), S.create(rt, { delay: 2.5 }), S.write([h1, h2, h3], { delay: 2.8 }),
       S.set(tQ, { v: 105 }, { dur: 2, delay: 5 }), S.set(tQ, { v: 170 }, { dur: 2, delay: 7.2 })], { wait: 0.5 });
    S.step('Tóm lại: chu vi $C = 2\\pi r$; đường kính $d = 2r$ là dây lớn nhất; so $OM$ với $r$ để biết điểm trong, trên hay ngoài.',
      [S.fadeOut([h1, h2, h3]), S.write(s1, { delay: 0.5 }), S.write(s2, { delay: 1.3 }), S.write(s3, { delay: 2.1 }), S.indicate(s1, { delay: 3 })], { wait: 1.5 });
  }
});
