/* ch01_bu_long.js — Mối nối bu lông 1 hoặc 2 mặt cắt: ứng suất cắt, dập, kéo bản ở tiết diện thực; chỉ ra khâu yếu nhất. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* Nới khung nhìn cho khớp tỉ lệ khung hình thật (màn hình hẹp có chiều cao tối thiểu 320) để không bị cắt mép */
  function khung(ui, b, o) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(o.maxH || 520, Math.round(w * (o.ratio || 0.72)))), W = b[2] - b[0], H = b[1] - b[3], e;
    if (H / W < h / w) { e = (W * h / w - H) / 2; o.bbox = [b[0], b[1] + e, b[2], b[3] - e]; } else { e = (H * w / h - W) / 2; o.bbox = [b[0] - e, b[1], b[2] + e, b[3]]; }
    return o;
  }
  GeoWidget.register('ch01_bu_long', function (ui, el) {
    var CP = [120, 280, 150], dau = { P: 180, d: 20, n: 3, t: 12, b: 160, m: 2 }, st = Object.assign({}, dau), sl = {}, B, pt = {}, YC = 4.1, YB = -2.3, k = 0.02, kt = 0.062, kP = 0.0045, XR = 5.4;
    var sel = ui.select({ label: 'Kiểu mối nối', value: '2', options: [['1', 'Một mặt cắt (hai bản chồng nhau)'], ['2', 'Hai mặt cắt (thêm hai bản ốp)']], onChange: function (v) { st.m = +v; ve(); } });
    function truot(q, label, a, b, buoc, dv) { sl[q] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[q], unit: dv, onInput: function (v) { st[q] = v; ve(); } }); }
    truot('P', 'Lực kéo P', 0, 400, 5, 'kN'); truot('d', 'Đường kính bu lông d', 12, 30, 1, 'mm'); truot('n', 'Số bu lông n', 1, 4, 1, ''); truot('t', 'Chiều dày bản t', 6, 24, 1, 'mm'); truot('b', 'Bề rộng bản b', 60, 240, 5, 'mm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (q) { sl[q].set(st[q]); }); sel.value = '2'; B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['t', 'Cắt bu lông τ'], ['g', 'Dập'], ['s', 'Kéo bản ở lỗ σ'], ['y', 'Khâu yếu nhất'], ['m', 'Lực cho phép'], ['k', 'Kết luận']]);
    B = GeoWidget.board2d(ui, khung(ui, [-8, 6.6, 8, -6.1], { ratio: 0.8, maxH: 560, aria: 'Mối nối bu lông nhìn cạnh và nhìn từ trên' })); var bang = CO.panel(ui);
    function R() { var F = st.P * 1000, A = Math.PI * st.d * st.d / 4, v = [F / (st.n * st.m * A), F / (st.n * st.d * st.t), F / ((st.b - st.d - 2) * st.t)], u = v.map(function (x, i) { return x / CP[i]; }), i = u.indexOf(Math.max.apply(null, u)); 
      var g = [CP[0] * st.n * st.m * A, CP[1] * st.n * st.d * st.t, CP[2] * (st.b - st.d - 2) * st.t]; i = g.indexOf(Math.min.apply(null, g)); return { A: A, v: v, u: u, i: i, P: g[i] / 1000 }; }
    var TEN = ['cắt thân bu lông', 'dập', 'kéo đứt bản'];
    function vt(q) { return { P: [XR + 0.5 + kP * st.P, YB], b: [3.9, YB + k * st.b / 2], t: [4.6, st.m === 2 ? YC + kt * st.t / 2 : YC - kt * st.t] }[q]; }
    function ve() {
      var r = R(), f = function (i) { return CO.s(r.v[i], 1) + ' MPa (' + CO.s(r.u[i] * 100, 0) + ' %)'; };
      out('t', f(0)); out('g', f(1)); out('s', f(2)); out('y', TEN[r.i]); out('m', CO.s(r.P, 0) + ' kN'); out('k', st.P <= r.P ? 'Đạt' : 'Không đạt');
      bang('$$\\tau = \\frac{P}{n\\,m\\,\\pi d^2/4} = \\frac{' + CO.n(st.P * 1000) + '}{' + st.n + '\\cdot ' + st.m + '\\cdot ' + CO.n(r.A, 1) + '} = ' + CO.n(r.v[0], 1) + '$$$$\\sigma_d = \\frac{P}{n\\,d\\,t} = \\frac{' + CO.n(st.P * 1000) + '}{' + st.n + '\\cdot ' + st.d + '\\cdot ' + st.t + '} = ' + CO.n(r.v[1], 1) + '$$$$\\sigma = \\frac{P}{(b - d_0)t} = \\frac{' + CO.n(st.P * 1000) + '}{(' + st.b + ' - ' + (st.d + 2) + ')\\cdot ' + st.t + '} = ' + CO.n(r.v[2], 1) + '$$');
      if (B && B.board) { Object.keys(pt).forEach(function (q) { pt[q].setPosition(JXG.COORDS_BY_USER, vt(q)); }); B.board.update(); }
    }
    function xs() { var L = [], i, p = Math.min(1.7, Math.max(1, 3 * st.d * k)); for (i = 0; i < st.n; i++) L.push((i - (st.n - 1) / 2) * p); return L; }
    function mep() { var L = xs(); return L[L.length - 1] + 1; }
    function hop(a, b, c, d) { return [[a, c], [b, c], [b, d], [a, d], [a, c]]; }
    function draw(board, C) {
      var T = function () { return kt * st.t; };
      /* nhìn cạnh */
      CO.draw(board, function () { var t = T(), e = mep(); return st.m === 2 ? [hop(-e, XR, YC - t / 2, YC + t / 2)] : [hop(-e, XR, YC - t, YC)]; }, { color: C.text, fill: C.muted, opacity: 0.2 });
      CO.draw(board, function () { var t = T(), e = mep(), s = 0.6 * t; return st.m === 2 ? [hop(-XR, e, YC + t / 2, YC + t / 2 + s), hop(-XR, e, YC - t / 2 - s, YC - t / 2)] : [hop(-XR, e, YC, YC + t)]; }, { color: C.text, fill: C.muted, opacity: 0.45 });
      CO.draw(board, function () { var t = T(), h = st.m === 2 ? 1.1 * t : t, w = st.d * k / 2 * 1.3, L = []; xs().forEach(function (x) { L.push(hop(x - w, x + w, YC - h, YC + h), hop(x - 1.7 * w, x + 1.7 * w, YC + h, YC + h + 0.26), hop(x - 1.7 * w, x + 1.7 * w, YC - h - 0.26, YC - h)); }); return L; }, { color: C.orange, fill: C.orange, opacity: 0.35 });
      CO.draw(board, function () { var t = T(), L = [], w = st.d * k / 2 * 1.3 + 0.14; xs().forEach(function (x) { (st.m === 2 ? [t / 2, -t / 2] : [0]).forEach(function (y) { L.push([[x - w, YC + y], [x + w, YC + y]]); }); }); return L; }, { color: C.red, width: 4 });
      var len = function (f) { return function () { return [st.P ? f * (0.5 + kP * st.P * 0.6) : 0, 0]; }; };
      CO.force(board, function () { return [XR, YC - (st.m === 2 ? 0 : T() / 2)]; }, len(1), C.blue, {});
      CO.force(board, function () { return [-XR, YC + (st.m === 2 ? 0.8 * T() : T() / 2)]; }, len(-1), C.blue, {});
      CO.force(board, function () { return [-XR, YC - 0.8 * T()]; }, function () { return st.m === 2 ? len(-1)() : [0, 0]; }, C.blue, {});
      CO.text(board, [-7.6, 6.15], 'Nhìn cạnh (vạch đỏ: mặt cắt bu lông)', C.muted, { anchorX: 'left', fontSize: 13 });
      /* nhìn từ trên */
      CO.draw(board, function () { var h = k * st.b / 2; return [hop(-mep(), XR, YB - h, YB + h)]; }, { color: C.text, fill: C.muted, opacity: 0.2 });
      CO.draw(board, function () { var h = k * st.b / 2; return [hop(-XR, mep(), YB - h, YB + h)]; }, { color: C.text, fill: C.muted, opacity: 0.28 });
      CO.draw(board, function () { return xs().map(function (x) { return CO.shape.circle([x, YB], st.d * k / 2)[0]; }); }, { color: C.orange, fill: C.orange, opacity: 0.55 });
      CO.draw(board, function () { return xs().map(function (x) { return CO.shape.arc([x, YB], st.d * k / 2 + 0.07, 100, 260)[0]; }); }, { color: C.purple, width: 4 });
      CO.draw(board, function () { var L = xs(), x = L[L.length - 1], h = k * st.b / 2, q = (st.d + 2) * k / 2; return [[[x, YB + h + 0.2], [x, YB + q]], [[x, YB - q], [x, YB - h - 0.2]]]; }, { color: C.red, width: 2.5, dash: 2 });
      CO.force(board, [XR, YB], function () { return [st.P ? 0.5 + kP * st.P : 0, 0]; }, C.blue, {}); CO.force(board, [-XR, YB], len(-1), C.blue, {});
      CO.text(board, function () { return [XR + 0.5 + kP * st.P * 0.4, YB + 0.55]; }, function () { return 'P = ' + CO.s(st.P, 0); }, C.blue, { fontSize: 14 });
      CO.text(board, [-7.6, 0.75], 'Nhìn từ trên (tím: chỗ dập, đỏ: tiết diện qua lỗ)', C.muted, { anchorX: 'left', fontSize: 13 });
      [true, false].forEach(function (dat) { CO.text(board, [0, 1.6], function () { var r = R(); if (dat !== (st.P <= r.P)) return ''; return st.P === 0 ? 'Chưa có lực' : (dat ? 'Đạt, ' : 'KHÔNG ĐẠT, ') + 'khâu yếu nhất: ' + TEN[r.i] + ' (' + CO.s(r.u[r.i] * 100, 0) + ' %)'; }, dat ? C.green : C.red, { cssStyle: 'font-weight:600', fontSize: 15 }); });
      [['P', C.blue], ['b', C.muted], ['t', C.purple]].forEach(function (a) {
        var q = a[0], p = pt[q] = board.create('point', vt(q), { name: '', size: 5, fillColor: a[1], strokeColor: a[1], withLabel: false });
        p.on('drag', function () { if (q === 'P') st.P = Math.round(kep((p.X() - XR - 0.5) / kP, 0, 400) / 5) * 5; else if (q === 'b') st.b = Math.round(kep((p.Y() - YB) * 2 / k, 60, 240) / 5) * 5; else st.t = Math.round(kep(st.m === 2 ? (p.Y() - YC) * 2 / kt : (YC - p.Y()) / kt, 6, 24)); sl[q].set(st[q]); ve(); });
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
