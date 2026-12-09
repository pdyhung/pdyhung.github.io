/* Hoạt hình ch01 bài 4: định nghĩa chính xác — đường tròn là tập hợp điểm, vị trí điểm, đường kính, góc, đường trung trực */
GeoAnim.register('ch01_dinh_nghia_duong_tron', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, i, R = 3, O = [-3, 0];
    function on(deg, r) { return [O[0] + (r || R) * Math.cos(deg * D), O[1] + (r || R) * Math.sin(deg * D)]; }
    /* ---- Pha 1: đường tròn = tập hợp điểm cách O một khoảng r ---- */
    var Op = S.point(O, { color: K.white, r: 5, label: 'O', labelDir: [-0.1, -0.6] });
    var dots = [], dotA = [];
    for (i = 0; i < 24; i++) {
      var dt = S.point(on(i * 15), { color: K.blue, r: 4 });
      dots.push(dt); dotA.push(S.create(dt, { dur: 0.25, delay: 1.2 + i * 0.12 }));
    }
    var circ = S.circle(O, R, { color: K.yellow, width: 3 });
    var rad = S.segment(O, on(0), { color: K.red, width: 4 });
    var rT = S.tex([4.6, 2.2], 'r = ' + R, { color: K.red, size: 1.3 });
    var defT = S.text([4.8, 0.6], 'Mọi điểm cách $O$ đúng $r$', { color: K.yellow, size: 1 });
    S.step('Chọn tâm $O$ và độ dài $r = ' + R + '$. Hãy đánh dấu từng điểm cách $O$ đúng $' + R + '$ đơn vị.',
      [S.create(Op), S.create(rad, { delay: 0.5 }), S.write(rT, { delay: 0.7 })].concat(dotA), { wait: 0.3 });
    S.step('Càng đánh dấu nhiều điểm, ta càng thấy <b>đường tròn</b>. Đường tròn chính là <b>tập hợp</b> mọi điểm cách tâm một khoảng $r$.',
      [S.create(circ, { dur: 1.8 }), S.fadeIn(defT, { delay: 1 })], { wait: 1 });
    /* ---- Pha 2: vị trí điểm ---- */
    var pts = [{ n: 'M', ang: 60, d: 1.8, c: K.green, rel: '<', txt: 'nằm trong' }, { n: 'N', ang: -50, d: 3, c: K.yellow, rel: '=', txt: 'nằm trên' }, { n: 'Q', ang: 140, d: 4.1, c: K.red, rel: '>', txt: 'nằm ngoài' }];
    var pO = pts.map(function (q) { return S.point(on(q.ang, q.d), { color: q.c, r: 6, label: q.n, labelDir: [0.15, 0.55] }); });
    var segO = pts.map(function (q) { return S.segment(O, on(q.ang, q.d), { color: q.c, width: 3, dash: 6 }); });
    var rel = pts.map(function (q, k) {
      var dd = Math.hypot(on(q.ang, q.d)[0] - O[0], on(q.ang, q.d)[1] - O[1]);
      return S.tex([4.8, 3.2 - k * 1.3], 'O' + q.n + ' = ' + S.fmt(dd, 1) + ' ' + (q.rel === '<' ? '<' : q.rel === '>' ? '>' : '=') + ' r', { color: q.c, size: 1.1 });
    });
    S.step('So sánh khoảng cách từ một điểm đến $O$ với $r$: $OM < r$ thì $M$ ở <b>trong</b>, $ON = r$ thì $N$ <b>trên</b>, $OQ > r$ thì $Q$ ở <b>ngoài</b> đường tròn.',
      [S.fadeOut([defT, rT], { dur: 0.6 }), S.lag(pO.map(function (x) { return S.create(x); }), 0.6, { delay: 0.6 }), S.lag(segO.map(function (x) { return S.create(x); }), 0.6, { delay: 0.8 }), S.lag(rel.map(function (x) { return S.write(x); }), 0.6, { delay: 1.2 })], { wait: 1 });
    /* ---- Pha 3: đường kính ---- */
    var U = S.point(on(25), { color: K.orange, r: 5, label: 'U', labelDir: [0.4, 0.3] }), V = S.point(on(205), { color: K.orange, r: 5, label: 'V', labelDir: [-0.5, -0.4] });
    var diam = S.segment(on(25), on(205), { color: K.orange, width: 5 });
    var dT = S.tex([4.8, 3.2], 'd = 2r = ' + 2 * R, { color: K.orange, size: 1.3 });
    S.step('Dây đi qua tâm $O$ là <b>đường kính</b>: $UV = 2r = ' + 2 * R + '$.',
      [S.fadeOut(pO.concat(segO, rel, dots, [rad, circ, Op]), { dur: 0.7, delay: 0 }), S.fadeIn(circ, { delay: 0.8 }), S.fadeIn(Op, { delay: 0.8 }), S.create(diam, { delay: 1 }), S.create([U, V], { delay: 1.2 }), S.write(dT, { delay: 1.6 })], { wait: 1 });
    /* ---- Pha 4: góc ---- */
    var G = [-5, -3], tg = S.value(35);
    var ray1 = S.arrow(G, [G[0] + 8, G[1]], { color: K.blue, width: 4 });
    var ray2 = S.arrow(G, function () { return [G[0] + 6 * Math.cos(tg.s.v * D), G[1] + 6 * Math.sin(tg.s.v * D)]; }, { color: K.green, width: 4 });
    var Gp = S.point(G, { color: K.white, r: 5, label: 'O', labelDir: [-0.5, -0.6] });
    var X1 = S.point([G[0] + 2, G[1]]), X2 = S.point(function () { return [G[0] + 2 * Math.cos(tg.s.v * D), G[1] + 2 * Math.sin(tg.s.v * D)]; });
    var gAng = S.angle(X1, Gp, X2, { r: 1.2, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var gT = S.tex([4.8, 3], function () { return '\\widehat{xOy} = ' + S.fmt(gAng.measure(), 0) + '^\\circ'; }, { color: K.yellow, size: 1.3 });
    var gC = S.text([4.8, 1.8], 'Góc = hai tia <b>chung gốc</b>', { color: K.text, size: 0.85 });
    S.step('Một khái niệm khác: <b>góc</b> là hình gồm hai tia chung gốc. Gốc chung là đỉnh, hai tia là hai cạnh.',
      [S.fadeOut([U, V, diam, dT, circ, Op], { dur: 0.7 }), S.create(Gp, { delay: 0.8 }), S.create(ray1, { delay: 1 }), S.create(ray2, { delay: 1.3 }), S.create(gAng, { delay: 2 }), S.fadeIn(gT, { delay: 2 }), S.fadeIn(gC, { delay: 2 }),
       S.set(tg, { v: 120 }, { dur: 2.2, delay: 2.6 }), S.set(tg, { v: 70 }, { dur: 1.6, delay: 4.9 })], { wait: 0.5 });
    /* ---- Pha 5: đường trung trực ---- */
    var a = [-4, 0], b = [4, 0], tp = S.value(2.2);
    var Ap = S.point(a, { color: K.blue, label: 'A', labelDir: [-0.4, -0.5] }), Bp = S.point(b, { color: K.green, label: 'B', labelDir: [0.4, -0.5] });
    var sAB = S.segment(a, b, { color: K.white, width: 3 });
    var Mp = S.point([0, 0], { color: K.yellow, label: 'M', labelDir: [0.4, -0.5] });
    var ell = S.line([0, 0], [0, 1], { color: K.yellow, width: 3.5 });
    var rM = S.angle([1.3, 0], [0, 0], [0, 1.3], { right: true, r: 0.5, color: K.yellow });
    var Pp = S.point(function () { return [0, tp.s.v]; }, { color: K.pink, r: 6, label: 'P', labelDir: [0.45, 0.2] });
    var PA = S.segment(Pp, a, { color: K.blue, width: 3 }), PB = S.segment(Pp, b, { color: K.green, width: 3 });
    var pT = S.tex([4.2, 3.2], function () { var h = Math.hypot(4, tp.s.v); return 'PA = PB = ' + S.fmt(h, 2); }, { color: K.pink, size: 1.3 });
    var tk = [S.ticks(a, [0, 0], 1, { color: K.white }), S.ticks([0, 0], b, 1, { color: K.white })];
    S.step('<b>Đường trung trực</b> của $AB$: đường thẳng vuông góc với $AB$ tại trung điểm $M$. Mọi điểm $P$ trên nó đều cách đều $A$ và $B$.',
      [S.fadeOut([ray1, ray2, Gp, gAng, gT, gC], { dur: 0.7 }), S.create([Ap, Bp, sAB], { delay: 0.8 }), S.create(Mp, { delay: 1.3 }), S.create(ell, { delay: 1.6 }), S.create(rM, { delay: 2 }), S.create(tk, { delay: 2 }),
       S.create([Pp, PA, PB], { delay: 2.6 }), S.fadeIn(pT, { delay: 2.6 }), S.set(tp, { v: -3 }, { dur: 2.4, delay: 3.2 }), S.set(tp, { v: 3.5 }, { dur: 2.2, delay: 5.7 })], { wait: 0.5 });
    S.step('<b>Định nghĩa tốt</b> chỉ dùng khái niệm đã có, đủ điều kiện để nhận ra đúng hình đó và không thừa điều kiện.',
      [S.indicate(ell, { dur: 1.2 }), S.indicate(pT, { delay: 0.6 })], { wait: 1.5 });
  }
});
