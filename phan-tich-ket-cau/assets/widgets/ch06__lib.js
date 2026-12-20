/* ch06__lib.js — Tiện ích đường ảnh hưởng (ĐAH) cho chương 6, dùng bộ giải GeoWidget.Frame.
   GeoWidget.IL.beam(spec): spec = { xs: [x0, x1, …] (toạ độ nút trên trục dầm), sup: [[k,'pin'|'roller'|'fixed'], …], hinge: [k, …] (khớp nối tại nút k) }
     → { L0, L1, model(loads), quantity(res, q), ord(q, x), line(q, n), nodesAt }
   q: { k: 'R', n } phản lực đứng tại nút n (dương hướng lên); { k: 'Rm', n } mômen ngàm (dương ngược chiều kim đồng hồ);
      { k: 'V', x } lực cắt tại mặt cắt x; { k: 'M', x } mômen tại mặt cắt x (dương căng thớ dưới).
   GeoWidget.IL.draw(board, C, pts, o): vẽ ĐAH (pts = [[x, y], …]) quanh đường chuẩn y = o.y0, tỷ lệ o.sc (đơn vị bản vẽ cho tung độ 1). */
(function () {
  'use strict';
  var IL = GeoWidget.IL = {};
  var EPS = 1e-6;
  IL.beam = function (spec) {
    var xs = spec.xs, n = xs.length, hinge = spec.hinge || [];
    var nodes = xs.map(function (x) { return [x, 0]; });
    var members = [];
    for (var i = 0; i < n - 1; i++) members.push({ i: i, j: i + 1, type: 'frame', hinge: [false, hinge.indexOf(i + 1) >= 0] });
    var supports = spec.sup.map(function (s) { return { n: s[0], type: s[1], dir: s[2] }; });
    function memAt(x) {
      for (var m = 0; m < n - 1; m++) if (x <= xs[m + 1] + 1e-12) return m;
      return n - 2;
    }
    function model(loads) { return { nodes: nodes, members: members, supports: supports, loads: loads || [], EI: 1e5, EA: 1e9 }; }
    function unitAt(x) {
      var m = memAt(Math.max(xs[0], Math.min(xs[n - 1], x)));
      return [{ t: 'Pg', m: m, a: Math.max(0, Math.min(xs[m + 1] - xs[m], x - xs[m])), Fy: -1 }];
    }
    function quantity(res, q) {
      if (!res || !res.ok) return NaN;
      if (q.k === 'R') return res.R[q.n] ? res.R[q.n][1] : 0;
      if (q.k === 'Rm') return res.R[q.n] ? res.R[q.n][2] : 0;
      var m = memAt(q.x), o = res.mem[m], xl = q.x - xs[m];
      return q.k === 'V' ? o.V(xl) : o.M(xl);
    }
    function ord(q, x) { return quantity(GeoWidget.Frame.solve(model(unitAt(x))), q); }
    /* điểm của ĐAH: tại các nút, hai bên mặt cắt (bước nhảy của V) và một số điểm giữa */
    function line(q, nn) {
      var pts = [], ps = xs.slice();
      nn = nn || 4;
      for (var i = 0; i < n - 1; i++) for (var k = 1; k < nn; k++) ps.push(xs[i] + (xs[i + 1] - xs[i]) * k / nn);
      if (q.x != null) { ps = ps.filter(function (x) { return Math.abs(x - q.x) > 3 * EPS; }); ps.push(q.x - EPS, q.x + EPS); }
      ps = ps.filter(function (x) { return x >= xs[0] - 1e-12 && x <= xs[n - 1] + 1e-12; }).sort(function (a, b) { return a - b; });
      ps.forEach(function (x) { pts.push([x, ord(q, x)]); });
      return pts;
    }
    return { xs: xs, L0: xs[0], L1: xs[n - 1], nodes: nodes, members: members, supports: supports, model: model, unitAt: unitAt, quantity: quantity, ord: ord, line: line, memAt: memAt };
  };
  /* nội suy tuyến tính trên danh sách điểm (x tăng dần) */
  IL.interp = function (pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
      var a = pts[i - 1], b = pts[i], d = b[0] - a[0];
      return d < 1e-9 ? b[1] : a[1] + (b[1] - a[1]) * (x - a[0]) / d;
    }
    return pts[pts.length - 1][1];
  };
  /* diện tích dương và âm của ĐAH */
  IL.areas = function (pts) {
    var pos = 0, neg = 0;
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], dx = b[0] - a[0];
      if (dx <= 0) continue;
      if (a[1] * b[1] >= 0) { var s = (a[1] + b[1]) / 2 * dx; if (a[1] + b[1] >= 0) pos += s; else neg += s; }
      else { var xz = dx * a[1] / (a[1] - b[1]); var s1 = a[1] / 2 * xz, s2 = b[1] / 2 * (dx - xz); if (a[1] > 0) { pos += s1; neg += s2; } else { neg += s1; pos += s2; } }
    }
    return { pos: pos, neg: neg };
  };
  IL.fmtY = function (y) { var a = Math.abs(y); return GeoWidget.fmt(y, a >= 10 ? 1 : a >= 1 ? 2 : 3); };
  /* Vẽ ĐAH. o: { y0, sc, x0, x1 (trục chuẩn), label, color, values: true (ghi tung độ tại điểm gãy), sign: true } */
  IL.draw = function (board, C, pts, o) {
    o = o || {};
    var Mh = GeoWidget.mech(board, C), y0 = o.y0 || 0, sc = o.sc || 1;
    var x0 = o.x0 != null ? o.x0 : pts[0][0], x1 = o.x1 != null ? o.x1 : pts[pts.length - 1][0];
    Mh.line([x0, y0], [x1, y0], { color: C.muted, width: 1.5 });
    // tô từng đoạn: dương xanh, âm cam
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i];
      if (b[0] - a[0] < 1e-9) continue;
      var segs = [];
      if (a[1] * b[1] < 0) { var xz = a[0] + (b[0] - a[0]) * a[1] / (a[1] - b[1]); segs.push([a, [xz, 0]], [[xz, 0], b]); } else segs.push([a, b]);
      segs.forEach(function (s) {
        var pos = s[0][1] + s[1][1] >= 0;
        if (Math.abs(s[0][1]) + Math.abs(s[1][1]) < 1e-9) return;
        board.create('polygon', [[s[0][0], y0], [s[0][0], y0 + s[0][1] * sc], [s[1][0], y0 + s[1][1] * sc], [s[1][0], y0]],
          { fixed: true, highlight: false, fillColor: pos ? C.fillBlue : C.fillOrange, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      });
    }
    board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return y0 + p[1] * sc; })], { strokeColor: o.color || C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
    if (o.label) {
      if (o.labelAt) Mh.text(o.labelAt, o.label, { ax: 'left', size: 14, color: o.color || C.blue });
      else Mh.text([x0 - (o.labelDx || 0.2), y0], o.label, { ax: 'right', size: 14, color: o.color || C.blue });
    }
    if (o.values !== false) {
      var big = 0; pts.forEach(function (p) { big = Math.max(big, Math.abs(p[1])); });
      var done = [];
      pts.forEach(function (p, k) {
        if (Math.abs(p[1]) < big * 0.03 + 1e-9) return;
        var prev = pts[k - 1], next = pts[k + 1], kink = !prev || !next;
        if (!kink) {
          var s1 = (p[1] - prev[1]) / Math.max(1e-9, p[0] - prev[0]), s2 = (next[1] - p[1]) / Math.max(1e-9, next[0] - p[0]);
          kink = Math.abs(s1 - s2) > 1e-6 || next[0] - p[0] < 1e-5 || p[0] - prev[0] < 1e-5;
        }
        if (!kink) return;
        var key = Math.round(p[0] * 20) + ':' + Math.round(p[1] * 1000);
        if (done.indexOf(key) >= 0) return; done.push(key);
        var side = p[1] >= 0 ? 1 : -1, dx = 0;
        if (next && next[0] - p[0] < 1e-5) dx = -0.25 * (o.dx || 1);
        if (prev && p[0] - prev[0] < 1e-5) dx = 0.25 * (o.dx || 1);
        Mh.text([p[0] + dx, y0 + p[1] * sc + side * (o.off || 0.32)], IL.fmtY(p[1]), { color: p[1] >= 0 ? C.blue : C.orange, size: 12 });
      });
    }
    if (o.sign !== false) {
      var ar = IL.areas(pts);
      void ar;
    }
  };
  /* Mũi tên tải đơn vị (có thể là hàm vị trí) */
  IL.unitArrow = function (board, C, xf, ytop, ybot, label) {
    var X = typeof xf === 'function' ? xf : function () { return xf; };
    board.create('arrow', [[function () { return X(); }, ytop], [function () { return X(); }, ybot]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 3, lastArrow: { type: 2, size: 5 } });
    board.create('text', [function () { return X() + 0.18; }, ytop - 0.1, label || 'P = 1'], { fixed: true, highlight: false, color: C.red, fontSize: 14, anchorX: 'left', anchorY: 'middle', parse: false, useKatex: false });
  };
})();
