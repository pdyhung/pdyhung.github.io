/* Hoạt hình ch06 bài 5: lăn không trượt v = Rω (điểm chạm đứng yên, đỉnh 2v) và cuộc đua vành, đĩa, cầu đặc, khối trượt xuống dốc 30° */
GeoAnim.register('ch06_lan', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var g = 9.8;
    /* ---- phần 1: bánh xe lăn ---- */
    var R = 1.2, gy = -3.1, cy = gy + R, x0 = -6.2, q = S.value(0);
    var cx = function () { return x0 + q.s.v; };
    var th = function () { return q.s.v / R; };
    var ground = S.segment([-7.6, gy], [7.6, gy], { color: K.grey, width: 3 });
    var wheel = S.circle(function () { return [cx(), cy]; }, R, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.08 });
    var hub = S.point(function () { return [cx(), cy]; }, { color: K.white, r: 4 });
    var rim = function (a) { return [cx() - R * Math.sin(a), cy - R * Math.cos(a)]; };
    var spoke = S.segment(function () { return [cx(), cy]; }, function () { return rim(th()); }, { color: K.muted, width: 2.5 });
    var mark = S.point(function () { return rim(th()); }, { color: K.red, r: 7 });
    var trace = S.path(function () {
      var n = 90, qq = Math.max(q.s.v, 0.001), a = [];
      for (var i = 0; i <= n; i++) { var s = qq * i / n; a.push([x0 + s - R * Math.sin(s / R), cy - R * Math.cos(s / R)]); }
      return a;
    }, { color: K.red, width: 2.5 });
    var vs = 0.35, v1 = 3, w1 = v1 / 0.1;                         // 1 m/s = 0,35 đơn vị; v_cm = 3 m/s, R = 0,1 m ⇒ ω = 30 rad/s
    var aC = S.arrow(function () { return [cx(), cy]; }, function () { return [cx() + vs * v1, cy]; }, { color: K.blue, width: 4 });
    var aT = S.arrow(function () { return [cx(), cy + R]; }, function () { return [cx() + vs * 2 * v1, cy + R]; }, { color: K.blue, width: 4 });
    var lC = S.tex(function () { return [cx() + 2.15, cy - 0.4]; }, 'v_{cm}', { color: K.blue, size: 0.9 });
    var lT = S.tex(function () { return [cx() + 3.1, cy + R + 0.4]; }, '2v_{cm}', { color: K.blue, size: 0.9 });
    var cp = S.point(function () { return [cx(), gy]; }, { color: K.yellow, r: 7 });
    var lP = S.tex(function () { return [cx(), gy - 0.6]; }, 'v = 0', { color: K.yellow, size: 0.9 });
    var tS = S.tex([-7.6, 4.2], function () { return 's = R\\theta:\\ ' + S.fmt(q.s.v, 1) + ' = R\\cdot ' + S.fmt(th(), 2) + '\\text{ rad}'; }, { color: K.red, size: 0.95, anchor: 'left' });
    var tV = S.tex([-7.6, 3.1], 'v_{cm} = R\\omega = 0{,}1\\cdot 30 = 3\\text{ m/s}', { color: K.blue, size: 1.0, anchor: 'left' });
    var tH = S.tex([-7.6, 2.0], 'v_{\\text{đỉnh}} = v_{cm} + R\\omega = 2v_{cm}', { color: K.blue, size: 0.95, anchor: 'left' });
    var tK = S.tex([-7.6, 0.9], 'K = \\tfrac12 Mv_{cm}^2 + \\tfrac12 I\\omega^2 = \\tfrac12 Mv_{cm}^2(1 + k)', { color: K.yellow, size: 0.95, anchor: 'left' });
    /* ---- phần 2: cuộc đua xuống dốc ---- */
    var al = 30 * Math.PI / 180, Ls = 8, Lm = 4, h = Lm * Math.sin(al);
    var u = [Math.cos(al), -Math.sin(al)], n = [Math.sin(al), Math.cos(al)], A = [-5.2, 4.0], rr = 0.4, gap = 0.95;
    var ob = [
      { name: 'vành', k: 1, color: K.red }, { name: 'đĩa đặc', k: 0.5, color: K.blue },
      { name: 'cầu đặc', k: 0.4, color: K.green }, { name: 'khối trượt', k: 0, color: K.orange }];
    ob.forEach(function (o) {
      o.a = g * Math.sin(al) / (1 + o.k); o.t = Math.sqrt(2 * Lm / o.a); o.v = Math.sqrt(2 * g * h / (1 + o.k));
    });
    var T = S.value(0);
    var sOf = function (o) { return Math.min(Ls, Ls / Lm * 0.5 * o.a * T.s.v * T.s.v); };
    var base = function (j, s) { return [A[0] - gap * j * n[0] + s * u[0], A[1] - gap * j * n[1] + s * u[1]]; };
    var cen = function (j, s) { var b = base(j, s); return [b[0] + rr * n[0], b[1] + rr * n[1]]; };
    var lanes = [], objs = [], spokes = [], labels = [];
    ob.forEach(function (o, j) {
      lanes.push(S.segment(base(j, 0), base(j, Ls), { color: K.grey, width: 2 }));
      if (o.k > 0) {
        objs.push(S.circle(function () { return cen(j, sOf(o)); }, rr, { color: o.color, width: 3, fill: o.color, fillOpacity: 0.25 }));
        spokes.push(S.segment(function () { return cen(j, sOf(o)); }, function () { var c = cen(j, sOf(o)), a = -sOf(o) / rr; return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]; }, { color: o.color, width: 3 }));
      } else {
        objs.push(S.polygon(function () {
          var c = cen(j, sOf(o)), e = 0.36; return [[c[0] - e * u[0] - e * n[0], c[1] - e * u[1] - e * n[1]], [c[0] + e * u[0] - e * n[0], c[1] + e * u[1] - e * n[1]], [c[0] + e * u[0] + e * n[0], c[1] + e * u[1] + e * n[1]], [c[0] - e * u[0] + e * n[0], c[1] - e * u[1] + e * n[1]]];
        }, { color: o.color, width: 3, fill: o.color, fillOpacity: 0.3 }));
      }
      var b = base(j, 0);
      var e = base(j, Ls + 0.4); labels.push(S.text([e[0] + 0.5, e[1] - 0.1], o.name, { color: o.color, size: 0.78, anchor: 'left' }));
    });
    var fin = S.segment(base(0, Ls + 0.4), base(3, Ls + 0.4), { color: K.white, width: 2, dash: 6 });
        var kv = S.tex([3.0, 4.1], 'k = I_{cm}/MR^2:\\ 1,\\ \\tfrac12,\\ \\tfrac25,\\ 0', { color: K.white, size: 0.75, anchor: 'left' });
    var rows = ob.map(function (o, j) {
      return S.tex([3.0, 3.0 - 0.7 * j], 'a = ' + S.fmt(o.a, 2) + ',\\ t = ' + S.fmt(o.t, 2) + '\\text{ s},\\ v = ' + S.fmt(o.v, 2), { color: o.color, size: 0.75, anchor: 'left' });
    });
    var fa = S.tex([3.0, 4.3], 'a_{cm} = \\dfrac{g\\sin\\alpha}{1 + k},\\quad v = \\sqrt{\\dfrac{2gh}{1+k}}', { color: K.yellow, size: 0.7, anchor: 'left' });
    var tt = S.tex([-7.6, -3.0], function () { return 't = ' + S.fmt(T.s.v, 2) + '\\text{ s}'; }, { color: K.muted, size: 0.9, anchor: 'left' });
    var fin2 = S.tex([-7.6, 4.2], 'v_{cm} = R\\omega,\\quad K = \\tfrac12 Mv_{cm}^2(1 + k),\\quad a_{cm} = \\dfrac{g\\sin\\alpha}{1 + k}', { color: K.yellow, size: 1.0, anchor: 'left' });

    S.step('Một bánh xe lăn trên đường. Tâm bánh tiến thẳng, còn điểm đỏ trên vành vừa tiến vừa quay.',
      [S.create(ground), S.create(wheel, { delay: 0.3 }), S.fadeIn([hub, spoke], { delay: 0.8 }), S.fadeIn(mark, { delay: 1 })]);
    S.step('Lăn <b>không trượt</b>: bánh quay góc $\\theta$ thì tâm đi quãng đường $s = R\\theta$. Điểm đỏ vẽ ra một đường xicloit.',
      [S.fadeIn([trace, tS]), S.set(q, { v: 2.5, dur: 4, ease: 'linear' })]);
    S.step('Chia cho thời gian: $v_{cm} = R\\omega$. Điểm chạm đất <b>đứng yên tức thời</b>; điểm cao nhất chạy nhanh gấp đôi tâm.',
      [S.fadeIn([aC, lC, cp, lP], { delay: 0.2 }), S.fadeIn([aT, lT], { delay: 0.8 }), S.write(tV, { delay: 1 }), S.write(tH, { delay: 1.8 }), S.set(q, { v: 7, dur: 6, ease: 'linear' })]);
    S.step('Động năng toàn phần = tịnh tiến của tâm + quay quanh tâm. Với $I_{cm} = kMR^2$ và $\\omega = v_{cm}/R$: $K = \\tfrac12 Mv_{cm}^2(1 + k)$.',
      [S.write(tK), S.indicate(tK, { delay: 1 })], { wait: 1.5 });
    S.step('Cuộc đua xuống dốc $30^\\circ$ dài $4$ m: vành ($k = 1$), đĩa đặc ($k = \\tfrac12$), cầu đặc ($k = \\tfrac25$) và khối trượt không ma sát ($k = 0$). Ai về trước?',
      [S.fadeOut([ground, wheel, hub, spoke, mark, trace, aC, aT, lC, lT, cp, lP, tS, tV, tH, tK], { dur: 0.7 }), S.create(lanes, { delay: 0.8 }), S.create(fin, { delay: 1.2 }), S.lag(S.fadeIn(objs, { scale: 0.3 }), 0.15, 1.2), S.fadeIn(spokes, { delay: 1.8 }), S.fadeIn(labels, { delay: 1.6 }), S.write(kv, { delay: 2 })]);
    S.step('Thả cùng lúc (quay chậm lại $3$ lần). Khối trượt thắng; trong ba vật lăn, cầu đặc nhanh nhất, rồi đĩa, rồi vành.',
      [S.fadeIn(tt), S.set(T, { v: 2, dur: 6.5, ease: 'linear' })], { wait: 0.5 });
    S.step('Cơ năng bảo toàn (ma sát nghỉ không sinh công): $Mgh = \\tfrac12 Mv^2(1 + k)$. $M$ và $R$ triệt tiêu: kết quả chỉ phụ thuộc $k$, đúng như số liệu tính được.',
      [S.fadeOut([tt, kv], { dur: 0.4 }), S.write(fa, { delay: 0.5 }), S.lag(S.write(rows), 0.3, 1)], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> lăn không trượt thì $v_{cm} = R\\omega$; $k$ càng lớn, càng nhiều năng lượng thành động năng quay nên càng lăn chậm.',
      [S.fadeOut([].concat(lanes, objs, spokes, labels, [fin, fa], rows), { dur: 0.6 }), S.write(fin2, { delay: 0.7 }), S.indicate(fin2, { delay: 1.5 })], { wait: 1.5 });
  }
});
