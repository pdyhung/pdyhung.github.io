/* ch05 bài 6: nút trung gian của dàn mẫu — đường hàn sống / mép liên kết thanh bụng với bản mã, vẽ bản mã bao các đường hàn,
   kiểm tra đường hàn liên kết thanh cánh với bản mã (chịu hợp lực của ΔN và P). Đơn vị vẽ: mm. */
(function () {
  'use strict';
  GeoWidget.register('ch05_nut_dan', function (ui, el) {
    var L5 = GeoWidget.ch05, S = GeoWidget.Steel, fmt = GeoWidget.fmt;
    var al = Math.atan(0.1);
    function u(dx, dy) { var l = Math.hypot(dx, dy); return [dx / l, dy / l]; }
    // chord: hướng phải, góc; heel: +1 (sống phía trên, cánh trên) | -1 (sống phía dưới, cánh dưới); webs: [tên, hướng, N, tiết diện]
    var NODES = {
      T1: { title: 'Nút T1 (cánh trên)', ang: al, heel: 1, sec: ['deu', 90, 90, 7], N1: 0, N2: -232.58, P: 36, n1: 'T0', n2: 'T2',
        webs: [['T1–B0', u(-3, -2.5), -196.82, ['dai', 125, 80, 7]], ['T1–B2', u(3, -2.5), 104.43, ['deu', 50, 50, 5]]] },
      B2: { title: 'Nút B2 (cánh dưới)', ang: 0, heel: -1, sec: ['deu', 70, 70, 5], N1: 151.2, N2: 261.29, P: 0, n1: 'B0', n2: 'B4',
        webs: [['B2–T1', u(-3, 2.5), 104.43, ['deu', 50, 50, 5]], ['B2–T2', u(0, 1), -36, ['deu', 50, 50, 5]], ['B2–T3', u(3, 3.1), -42.94, ['deu', 75, 75, 5]]] }
    };
    var st = { node: 'T1', hs: 8, hm: 6, el: 0, gap: 40 }, ctl = {};
    ctl.node = ui.select({ label: 'Nút', value: st.node, options: [['T1', 'Nút T1: cánh trên, thanh xiên đầu dàn'], ['B2', 'Nút B2: cánh dưới, ba thanh bụng']], onChange: function (v) { st.node = v; redraw(); } });
    ctl.hs = ui.slider({ label: 'h_f đường hàn sống (lớn nhất)', min: 4, max: 12, step: 1, value: st.hs, unit: 'mm', onInput: function (v) { st.hs = v; redraw(); } });
    ctl.hm = ui.slider({ label: 'h_f đường hàn mép (lớn nhất)', min: 4, max: 10, step: 1, value: st.hm, unit: 'mm', onInput: function (v) { st.hm = v; redraw(); } });
    ctl.el = ui.select({ label: 'Que hàn (hàn tay, CCT38)', value: String(st.el), options: S.ELECTRODES.map(function (e, i) { return [String(i), e[0] + ' (f_wf = ' + e[2] + ' MPa)']; }), onChange: function (v) { st.el = +v; redraw(); } });
    ctl.gap = ui.slider({ label: 'Khe hở đầu thanh bụng tới thanh cánh', min: 20, max: 80, step: 5, value: st.gap, unit: 'mm', onInput: function (v) { st.gap = v; redraw(); } });
    var out = ui.readout([['bf', '(β f_w)_min'], ['w0', 'Thanh bụng 1'], ['w1', 'Thanh bụng 2'], ['w2', 'Thanh bụng 3'], ['ch', 'Hàn thanh cánh: ΔN ; P ; ứng suất'], ['g', 'Bản mã bao (rộng × cao)']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-600, 500, 600, -500], axis: false, grid: false, ratio: 0.72, maxH: 470,
      hint: 'Kích thước theo mm · Cam: bản mã · Đỏ: đường hàn sống · Tím: đường hàn mép · Nét chấm: trục thanh gặp nhau tại tâm nút', aria: 'Chi tiết nút dàn với bản mã và đường hàn' });
    var cur = null;
    function rot(p, a) { return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
    function capS(t) { return Math.floor(1.2 * t); }
    function capM(t) { return t <= 6 ? t - 1 : t - 2; }
    function calc() {
      var nd = NODES[st.node], E = S.ELECTRODES[st.el], w = S.weld(E[2], 380), bfw = w.betaFw;
      var ch = L5.twoL(nd.sec[0], nd.sec[1], nd.sec[2], nd.sec[3], 10), ca = [Math.cos(nd.ang), Math.sin(nd.ang)], cn = [-ca[1], ca[0]];
      // dải thanh cánh: sống ở phía nd.heel; trục cách sống yc
      var chHeel = nd.heel * ch.yc, chToe = -nd.heel * (ch.V - ch.yc);
      var webs = nd.webs.map(function (q) {
        var s = L5.twoL(q[3][0], q[3][1], q[3][2], q[3][3], 10), d = q[1], n = [-d[1], d[0]];
        var hs = Math.min(st.hs, capS(q[3][3])), hm = Math.min(st.hm, capM(q[3][3]));
        var ks = 1 - s.yc / s.V, km = s.yc / s.V, N = Math.abs(q[2]) * 1e3;
        var lmin = function (h) { return Math.max(4 * h, 40); };
        var ls = Math.ceil((Math.max(ks * N / (2 * hs * bfw), lmin(hs)) + 10) / 10) * 10;
        var lm = Math.ceil((Math.max(km * N / (2 * hm * bfw), lmin(hm)) + 10) / 10) * 10;
        // khoảng cách đầu thanh s0 để mép dải cách mép cánh (phía toe của cánh) một khe gap
        var lim = chToe + (chToe > 0 ? 1 : -1) * st.gap, sgn = chToe > 0 ? 1 : -1, s0 = 0;
        [s.yc, -(s.V - s.yc)].forEach(function (wv) {
          var pn = n[0] * cn[0] + n[1] * cn[1], pd = d[0] * cn[0] + d[1] * cn[1];
          var need = (lim - wv * pn) / pd; if (sgn * pd > 0) s0 = Math.max(s0, need);
        });
        return { name: q[0], d: d, n: n, N: q[2], s: s, hs: hs, hm: hm, ks: ks, km: km, ls: ls, lm: lm, s0: s0 };
      });
      // tách các thanh bụng khỏi nhau: lùi đầu thanh cho tới khi các góc đầu thanh không nằm trong dải thanh khác
      function inside(p, o) { var a = p[0] * o.d[0] + p[1] * o.d[1], b = p[0] * o.n[0] + p[1] * o.n[1]; return a > o.s0 - st.gap / 2 && b < o.s.yc + st.gap / 2 && b > -(o.s.V - o.s.yc) - st.gap / 2; }
      for (var it = 0; it < 60; it++) {
        var moved = false;
        webs.forEach(function (o, i) {
          var c1 = [o.d[0] * o.s0 + o.n[0] * o.s.yc, o.d[1] * o.s0 + o.n[1] * o.s.yc], c2 = [o.d[0] * o.s0 - o.n[0] * (o.s.V - o.s.yc), o.d[1] * o.s0 - o.n[1] * (o.s.V - o.s.yc)];
          webs.forEach(function (q, j) { if (i !== j && (inside(c1, q) || inside(c2, q))) { o.s0 += 5; moved = true; } });
        });
        if (!moved) break;
      }
      // bản mã: bao lồi của các điểm cuối đường hàn (cộng 15 mm), đầu thanh, và mép sống thanh cánh
      var pts = [];
      webs.forEach(function (o) {
        var e1 = o.s0 + o.ls + 15, e2 = o.s0 + o.lm + 15;
        pts.push([o.d[0] * e1 + o.n[0] * (o.s.yc + 12), o.d[1] * e1 + o.n[1] * (o.s.yc + 12)]);
        pts.push([o.d[0] * e2 - o.n[0] * (o.s.V - o.s.yc + 12), o.d[1] * e2 - o.n[1] * (o.s.V - o.s.yc + 12)]);
      });
      var xs = pts.map(function (p) { return p[0] * ca[0] + p[1] * ca[1]; });
      var xa = Math.min.apply(null, xs) - 20, xb = Math.max.apply(null, xs) + 20;
      var heelOff = chHeel + nd.heel * 0;   // bản mã bằng mép sống thanh cánh
      [[xa, heelOff], [xb, heelOff]].forEach(function (q) { pts.push([ca[0] * q[0] + cn[0] * q[1], ca[1] * q[0] + cn[1] * q[1]]); });
      var hull = convex(pts);
      var Lg = xb - xa, dN = Math.abs(nd.N2 - nd.N1), F = Math.hypot(dN, nd.P) * 1e3;
      var hch = Math.min(st.hs, capS(nd.sec[3])), hcm = Math.min(st.hm, capM(nd.sec[3]));
      var tau = F / (2 * (hch + hcm) * (Lg - 10));
      var ys = hull.map(function (p) { return -p[0] * ca[1] + p[1] * ca[0]; });
      return { nd: nd, ch: ch, ca: ca, cn: cn, chHeel: chHeel, chToe: chToe, webs: webs, hull: hull, Lg: Lg, Hg: Math.max.apply(null, ys) - Math.min.apply(null, ys), dN: dN, F: F, tau: tau, bfw: bfw, hch: hch, hcm: hcm };
    }
    function convex(P) {
      P = P.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
      var lo = [], up = [], i;
      for (i = 0; i < P.length; i++) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], P[i]) <= 0) lo.pop(); lo.push(P[i]); }
      for (i = P.length - 1; i >= 0; i--) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], P[i]) <= 0) up.pop(); up.push(P[i]); }
      up.pop(); lo.pop(); return lo.concat(up);
    }
    function draw(board, C) {
      var c = cur, M = GeoWidget.mech(board, C), ca = c.ca, cn = c.cn, Lc = 560;
      M.poly(c.hull, { fill: C.fillOrange, color: C.orange, width: 1.5 });
      function P(a, b) { return [ca[0] * a + cn[0] * b, ca[1] * a + cn[1] * b]; }
      // thanh cánh
      M.poly([P(-Lc, c.chHeel), P(Lc, c.chHeel), P(Lc, c.chToe), P(-Lc, c.chToe)], { fill: C.fillBlue, color: C.blue, width: 1.5, opacity: 0.8 });
      M.line(P(-Lc, 0), P(Lc, 0), { color: C.muted, width: 1, dash: 2 });
      M.text(P(-Lc + 60, c.chHeel + 30 * c.nd.heel), c.nd.n1 + ': ' + fmt(c.nd.N1, 1) + ' kN', { size: 12, color: C.blue });
      M.text(P(Lc - 60, c.chHeel + 30 * c.nd.heel), c.nd.n2 + ': ' + fmt(c.nd.N2, 1) + ' kN', { size: 12, color: C.blue });
      // đường hàn thanh cánh với bản mã (sống và mép) trên chiều dài bản mã
      var xs = c.hull.map(function (p) { return p[0] * ca[0] + p[1] * ca[1]; }), xa = Math.min.apply(null, xs), xb = Math.max.apply(null, xs);
      M.line(P(xa, c.chHeel), P(xb, c.chHeel), { color: C.red, width: 3 });
      M.line(P(xa + 5, c.chToe), P(xb - 5, c.chToe), { color: C.purple, width: 3 });
      c.webs.forEach(function (o) {
        var Lw = o.s0 + Math.max(o.ls, o.lm) + 110, d = o.d, n = o.n;
        function Q(a, b) { return [d[0] * a + n[0] * b, d[1] * a + n[1] * b]; }
        M.poly([Q(o.s0, o.s.yc), Q(Lw, o.s.yc), Q(Lw, -(o.s.V - o.s.yc)), Q(o.s0, -(o.s.V - o.s.yc))], { fill: C.fillGreen, color: C.green, width: 1.5, opacity: 0.85 });
        M.line(Q(0, 0), Q(Lw + 30, 0), { color: C.muted, width: 1, dash: 2 });
        M.line(Q(o.s0, o.s.yc), Q(o.s0 + o.ls, o.s.yc), { color: C.red, width: 3.5 });
        M.line(Q(o.s0, -(o.s.V - o.s.yc)), Q(o.s0 + o.lm, -(o.s.V - o.s.yc)), { color: C.purple, width: 3.5 });
        var tp = Q(Lw + 45, 0);
        M.text(tp, o.name, { size: 12, color: C.green });
        M.text([tp[0], tp[1] - 26], fmt(o.N, 1) + ' kN', { size: 11, color: o.N > 0 ? C.orange : C.blue });
      });
      if (c.nd.P) { M.force([0, c.chHeel + 230], [0, c.chHeel + 20], 'P = ' + fmt(c.nd.P, 0) + ' kN', { color: C.red, width: 2.5, labelAt: [70, c.chHeel + 200], fontSize: 12 }); }
      M.dot([0, 0], { size: 3, color: C.text });
    }
    function redraw() {
      cur = calc();
      var c = cur;
      out('bf', fmt(c.bfw, 1) + ' MPa');
      [0, 1, 2].forEach(function (i) {
        var o = c.webs[i];
        out('w' + i, o ? o.name + ': ' + fmt(o.N, 1) + ' kN; sống h_f ' + o.hs + ' × ' + o.ls + ' mm, mép h_f ' + o.hm + ' × ' + o.lm + ' mm (k = ' + fmt(o.ks, 2) + '/' + fmt(o.km, 2) + ')' : '—');
      });
      out('ch', fmt(c.dN, 1) + ' kN ; ' + fmt(c.nd.P, 0) + ' kN ; τ = ' + fmt(c.tau, 1) + ' MPa = ' + fmt(c.tau / c.bfw, 2) + '·(βf_w) ' + (c.tau <= c.bfw ? '✓' : '✗'));
      out('g', fmt(c.Lg, 0) + ' × ' + fmt(c.Hg, 0) + ' mm');
      var xs = c.hull.map(function (p) { return p[0]; }), ys = c.hull.map(function (p) { return p[1]; });
      c.webs.forEach(function (o) { var e = o.s0 + Math.max(o.ls, o.lm) + 170; xs.push(o.d[0] * e); ys.push(o.d[1] * e); });
      var bb = [Math.min(-600, Math.min.apply(null, xs) - 120), Math.max(Math.max.apply(null, ys), c.nd.P ? 260 : 0) + 120, Math.max(640, Math.max.apply(null, xs) + 120), Math.min(Math.min.apply(null, ys), -60) - 120];
      L5.view(ui, Bd, bb, 0.72, 470, draw);
    }
    redraw();
    el.__debug = function () { return { node: st.node, webs: cur.webs.map(function (o) { return [o.name, o.hs, o.ls, o.hm, o.lm, Math.round(o.s0)]; }), Lg: cur.Lg, Hg: cur.Hg, tau: cur.tau }; };
  });
})();
