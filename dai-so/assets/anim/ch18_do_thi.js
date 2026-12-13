/* Hoạt hình ch18 bài 2: đồ thị sin, cos, tan sinh ra từ điểm chạy trên đường tròn đơn vị */
GeoAnim.register('ch18_do_thi', {
  bbox: [-5.4, 3.3, 5.6, -3.3],
  build: function (S, K) {
    var PI = Math.PI, O = [-3.7, 0], R = 1.5, X0 = -1.6, SC = 0.8;
    var th = S.value(0), ts = S.value(0), tc = S.value(0), tt = S.value(0), mode = S.value(0);
    function P() { return [O[0] + R * Math.cos(th.s.v), R * Math.sin(th.s.v)]; }
    function gx(t) { return X0 + SC * t; }
    function trace(fn, lim) {
      return function () {
        var a = [], n = Math.max(2, Math.round(lim.s.v * 12)), i, t;
        for (i = 0; i <= n; i++) { t = lim.s.v * i / n; a.push([gx(t), R * fn(t)]); }
        return a;
      };
    }
    var circ = S.circle(O, R, { color: K.muted, width: 2 });
    var axs = S.polyline([[O[0] - R - 0.3, 0], [O[0] + R + 0.3, 0]], { color: K.muted, width: 1.5 });
    var ayy = S.polyline([[O[0], -R - 0.3], [O[0], R + 0.3]], { color: K.muted, width: 1.5 });
    var gax = S.polyline([[X0 - 0.2, 0], [gx(2 * PI) + 0.4, 0]], { color: K.muted, width: 1.5 });
    var gay = S.polyline([[X0, -R - 0.5], [X0, R + 0.5]], { color: K.muted, width: 1.5 });
    var labs = [
      S.tex([gx(PI), -0.3], '\\pi', { color: K.muted, size: 0.8 }),
      S.tex([gx(2 * PI), -0.3], '2\\pi', { color: K.muted, size: 0.8 }),
      S.tex([gx(PI / 2), -0.3], '\\frac{\\pi}{2}', { color: K.muted, size: 0.7 }),
      S.tex([gx(1.5 * PI), -0.3], '\\frac{3\\pi}{2}', { color: K.muted, size: 0.7 })
    ];
    var Pt = S.point(P, { color: K.orange, r: 6 });
    var rad = S.segment(O, P, { color: K.orange, width: 2.5 });
    var sLine = S.segment(function () { return [P()[0], 0]; }, P, { color: K.red, width: 4 });
    var cLine = S.segment(O, function () { return [P()[0], 0]; }, { color: K.green, width: 4 });
    var link = S.segment(P, function () { return [gx(th.s.v), R * Math.sin(th.s.v)]; }, { color: K.red, dash: 6, width: 1.5, visible: function () { return mode.s.v < 0.5; } });
    var sCurve = S.path(trace(Math.sin, ts), { color: K.red, width: 3.5 });
    var cCurve = S.path(trace(Math.cos, tc), { color: K.green, width: 3.5 });
    var sDot = S.point(function () { return [gx(th.s.v), R * Math.sin(th.s.v)]; }, { color: K.red, r: 5, visible: function () { return mode.s.v < 0.5; } });
    var cDot = S.point(function () { return [gx(th.s.v), R * Math.cos(th.s.v)]; }, { color: K.green, r: 5, visible: function () { return mode.s.v > 0.5 && mode.s.v < 1.5; } });
    var sName = S.tex([gx(PI / 2) + 0.2, R + 0.45], 'y = \\sin\\theta', { color: K.red, size: 0.95 });
    var cName = S.tex([gx(PI) + 0.1, -R - 0.4], 'y = \\cos\\theta', { color: K.green, size: 0.95 });
    var lim = Math.atan(2.1), tcs = [], pieces = [[0.001, lim], [PI - lim, PI + lim], [2 * PI - lim, 2 * PI - 0.001]];
    var tanG = pieces.map(function (pc) { return S.path(function () {
      var a = [], i, n = 40, t, v = tt.s.v;
      for (i = 0; i <= n; i++) { t = pc[0] + (pc[1] - pc[0]) * i / n; if (t <= v) a.push([gx(t), R * Math.tan(t)]); }
      return a.length > 1 ? a : [[gx(pc[0]), 0], [gx(pc[0]), 0]];
    }, { color: K.teal, width: 3.5 }); });
    var asy = [S.segment([gx(PI / 2), -3.1], [gx(PI / 2), 3.1], { color: K.muted, dash: 7, width: 1.5 }), S.segment([gx(1.5 * PI), -3.1], [gx(1.5 * PI), 3.1], { color: K.muted, dash: 7, width: 1.5 })];
    var tName = S.tex([gx(PI) + 0.9, 2.55], 'y = \\tan\\theta', { color: K.teal, size: 0.95 });
    var tNote = S.tex([gx(PI) + 0.9, -2.6], '\\text{không xác định tại } \\tfrac{\\pi}{2} + k\\pi', { color: K.muted, size: 0.8 });
    var rows = [
      ['\\theta', '\\dfrac{\\pi}{6}', '\\dfrac{\\pi}{4}', '\\dfrac{\\pi}{3}'],
      ['\\sin', '\\dfrac{1}{2}', '\\dfrac{\\sqrt{2}}{2}', '\\dfrac{\\sqrt{3}}{2}'],
      ['\\cos', '\\dfrac{\\sqrt{3}}{2}', '\\dfrac{\\sqrt{2}}{2}', '\\dfrac{1}{2}'],
      ['\\tan', '\\dfrac{\\sqrt{3}}{3}', '1', '\\sqrt{3}']
    ];
    var rowCol = [K.white, K.red, K.green, K.teal];
    var tbl = [];
    rows.forEach(function (r, i) { r.forEach(function (c, j) {
      tbl.push(S.tex([-0.9 + j * 1.9, 2.1 - i * 1.25], c, { color: j === 0 ? rowCol[i] : (i === 0 ? K.white : rowCol[i]), size: 1 }));
    }); });
    var ang = [PI / 6, PI / 4, PI / 3].map(function (a, i) {
      return S.point([O[0] + R * Math.cos(a), R * Math.sin(a)], { color: K.yellow, r: 5, label: ['30^{\\circ}', '45^{\\circ}', '60^{\\circ}'][i], labelDir: [0.45, 0.25] });
    });
    var sym = S.tex([1.0, 2.2], '\\sin(-x) = -\\sin x', { color: K.red, size: 1, anchor: 'left' });
    var sym2 = S.tex([1.0, 1.2], '\\cos(-x) = \\cos x', { color: K.green, size: 1, anchor: 'left' });
    var per = S.tex([1.0, 0.1], 'T_{\\sin} = T_{\\cos} = 2\\pi', { color: K.yellow, size: 1, anchor: 'left' });
    var per2 = S.tex([1.0, -0.9], 'T_{\\tan} = \\pi', { color: K.teal, size: 1, anchor: 'left' });
    var sumv = S.tex([1.0, -2.2], '\\sin,\\cos \\in [-1;\\,1]', { color: K.yellow, size: 1, anchor: 'left' });

    S.step('Cho điểm $P$ chạy ngược chiều kim đồng hồ trên đường tròn đơn vị, bắt đầu từ $\\theta = 0$. Bên phải là hệ trục để vẽ giá trị theo góc.',
      [S.create(circ, { dur: 1 }), S.create([axs, ayy, gax, gay], { delay: 0.4 }), S.fadeIn(labs, { delay: 0.8 }), S.fadeIn([Pt, rad], { delay: 0.8 })]);
    S.step('<b>Tung độ</b> của $P$ chính là $\\sin\\theta$. Khi $P$ chạy một vòng, ta vẽ được đường sin: lên $1$, xuống $-1$, rồi lặp lại.',
      [S.fadeIn([sLine, link, sDot, sCurve], { delay: 0.2 }), S.write(sName, { delay: 0.6 }), S.set(th, { v: 2 * PI, dur: 7, delay: 0.8, ease: 'linear' }), S.set(ts, { v: 2 * PI, dur: 7, delay: 0.8, ease: 'linear' })], { wait: 0.5 });
    S.step('Làm lại với <b>hoành độ</b> $\\cos\\theta$: đồ thị cos có cùng hình dạng nhưng bắt đầu từ đỉnh, tức là đường sin dịch sang trái $\\dfrac{\\pi}{2}$.',
      [S.set(mode, { v: 1, dur: 0.01 }), S.fadeOut([sLine, sName], { dur: 0.3 }), S.fadeIn([cLine, cCurve, cDot, cName], { delay: 0.3 }), S.set(th, { v: 0, dur: 0.8 }), S.set(th, { v: 2 * PI, dur: 6, delay: 1, ease: 'linear' }), S.set(tc, { v: 2 * PI, dur: 6, delay: 1, ease: 'linear' })]);
    S.step('Với $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, khi $\\cos\\theta = 0$ hàm không xác định. Đồ thị tan có các <b>đường tiệm cận đứng</b> tại $\\theta = \\dfrac{\\pi}{2} + k\\pi$ và lặp sau mỗi $\\pi$.',
      [S.set(mode, { v: 2, dur: 0.01 }), S.fadeOut([cLine, cName, cDot, sCurve, cCurve], { dur: 0.5 }), S.fadeIn(asy, { delay: 0.4 }), S.fadeIn(tanG, { delay: 0.4 }), S.write(tName, { delay: 0.5 }), S.set(th, { v: 0, dur: 0.01 }), S.set(tt, { v: 2 * PI, dur: 5, delay: 0.6, ease: 'linear' }), S.fadeIn(tNote, { delay: 4 })]);
    S.step('Các góc đặc biệt: đánh dấu $30^{\\circ}$, $45^{\\circ}$, $60^{\\circ}$ trên đường tròn rồi đọc ra giá trị sin, cos, tan.',
      [S.fadeOut([].concat(labs, asy, tanG, [gax, gay, tName, tNote, rad, Pt]), { dur: 0.5 }), S.fadeIn(ang, { delay: 0.4 }), S.lag(S.fadeIn(tbl, { shift: [0, -0.2] }), 0.12, 0.6)]);
    S.step('Mỗi hàng của bảng được tính từ tọa độ điểm: ví dụ $\\sin\\dfrac{\\pi}{4} = \\cos\\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2} \\approx ' + S.fmt(Math.SQRT2 / 2, 3) + '$ và $\\tan\\dfrac{\\pi}{4} = 1$.',
      [S.indicate(tbl.slice(6, 8), { dur: 1.2 }), S.indicate(tbl[11], { delay: 0.8 })]);
    S.step('<b>Tổng kết:</b> sin là hàm lẻ, cos là hàm chẵn; sin và cos có chu kỳ $2\\pi$ và giá trị trong $[-1;\\,1]$; tan có chu kỳ $\\pi$.',
      [S.fadeOut(tbl, { dur: 0.4 }), S.lag([S.write(sym), S.write(sym2), S.write(per), S.write(per2), S.write(sumv)], 0.5, 0.4)], { wait: 1.5 });
  }
});
