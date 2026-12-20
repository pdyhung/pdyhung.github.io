/* ch05__lib.js — Tiện ích riêng của Chương 5 (Dàn thép).
   var L5 = GeoWidget.ch05;
   L5.truss({shape, web, L, n, h0, h}) → hình học dàn:
     shape: 'thang' (hình thang) | 'tamgiac' (tam giác) | 'songsong' (cánh song song) | 'cung' (cánh trên đa giác theo parabol)
     web:   'tamgiac_dung' (tam giác có thanh đứng phụ) | 'tamgiac' (tam giác, chỉ có thanh đứng giữa) | 'xien' (thanh xiên một chiều, có thanh đứng)
     L: nhịp (m), n: số khoang cánh trên (chẵn), h0: chiều cao đầu dàn, h: chiều cao giữa nhịp (m)
     → { nodes, members:[[i,j]], kind:['tren'|'duoi'|'dung'|'xien'], top:[nút cánh trên theo x], bottom:[...], sup:[trái, phải], name:[tên nút] }
   L5.mau() → dàn mẫu xuyên suốt của chương: hình thang L = 24 m, 8 khoang × 3 m, h0 = 2,2 m, giữa 3,4 m, hệ bụng tam giác có thanh đứng phụ.
   L5.loads(t, w) → lực nút do tải đều w (kN/m mặt bằng) chia theo diện chịu tải của từng nút cánh trên: [{n, Fy}]
   L5.model(t, loads, o) → mô hình cho GeoWidget.Frame.solve (o.frameTop: cánh trên là thanh khung liên tục)
   L5.angle(B, b, t) → thép góc (đều hoặc không đều cạnh) gần đúng, bỏ góc lượn; B: cạnh đứng, b: cạnh nằm (mm)
   L5.twoL(kind, B, b, t, tg) → hai thép góc ghép chữ T, khe (bản mã) tg: kind 'deu' | 'ngan' (không đều, ghép cạnh ngắn) | 'dai' (ghép cạnh dài)
       → {A (mm²), ix, iy (mm), Ix, Iy (mm⁴), one: thép góc đơn, V, H: cạnh đứng/cạnh nằm}
   L5.drawTwoL(board, C, s, cx, cy, sc) vẽ tiết diện hai thép góc và bản mã. */
(function () {
  'use strict';
  var EPS = 1e-9;

  function truss(o) {
    var L = o.L, n = o.n, a = L / n, shape = o.shape || 'thang', web = o.web || 'tamgiac_dung';
    var h = o.h, h0 = (shape === 'tamgiac' || shape === 'cung') ? 0 : (shape === 'songsong' ? h : o.h0);
    function yT(x) {
      if (shape === 'songsong') return h;
      if (shape === 'cung') return h * 4 * x * (L - x) / (L * L);
      return h0 + (h - h0) * (1 - Math.abs(2 * x / L - 1));
    }
    var nodes = [], name = [], T = {}, B = {};
    var hasT = function (k) {
      if (web === 'tamgiac') return k % 2 === 1 || k === n / 2 || ((k === 0 || k === n) && h0 > EPS);
      return true;
    };
    var hasB = function (k) { return web === 'xien' ? true : k % 2 === 0; };
    var k;
    for (k = 0; k <= n; k++) if (hasB(k)) { B[k] = nodes.length; nodes.push([k * a, 0]); }
    for (k = 0; k <= n; k++) {
      if (!hasT(k)) continue;
      if ((k === 0 || k === n) && h0 < EPS) { T[k] = B[k]; continue; }
      T[k] = nodes.length; nodes.push([k * a, yT(k * a)]);
    }
    var mem = [], kind = [], seen = {};
    function add(i, j, kd) {
      if (i == null || j == null || i === j) return;
      var key = Math.min(i, j) + '_' + Math.max(i, j); if (seen[key]) return; seen[key] = 1;
      mem.push([i, j]); kind.push(kd);
    }
    var bl = Object.keys(B).map(Number).sort(function (x, y) { return x - y; });
    var tl = Object.keys(T).map(Number).sort(function (x, y) { return x - y; });
    var i;
    for (i = 0; i < bl.length - 1; i++) add(B[bl[i]], B[bl[i + 1]], 'duoi');
    for (i = 0; i < tl.length - 1; i++) add(T[tl[i]], T[tl[i + 1]], 'tren');
    if (web === 'xien') {
      for (k = 0; k < n; k++) { if (k < n / 2) add(T[k], B[k + 1], 'xien'); else add(B[k], T[k + 1], 'xien'); }
    } else {
      for (k = 1; k < n; k += 2) { add(T[k], B[k - 1], 'xien'); add(T[k], B[k + 1], 'xien'); }
    }
    for (k = 0; k <= n; k++) if (T[k] != null && B[k] != null && T[k] !== B[k]) add(B[k], T[k], 'dung');
    var LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    nodes.forEach(function (p, idx) { name[idx] = ''; });
    // tên nút: cánh dưới chữ thường kiểu B0…, cánh trên T0…
    Object.keys(B).forEach(function (kk) { name[B[kk]] = 'B' + kk; });
    Object.keys(T).forEach(function (kk) { if (T[kk] !== B[kk]) name[T[kk]] = 'T' + kk; });
    void LET;
    return { nodes: nodes, members: mem, kind: kind, T: T, B: B, top: tl.map(function (q) { return T[q]; }), bottom: bl.map(function (q) { return B[q]; }),
      sup: [B[0], B[n]], name: name, L: L, n: n, a: a, h0: h0, h: h, shape: shape, web: web };
  }

  function mau() { return truss({ shape: 'thang', web: 'tamgiac_dung', L: 24, n: 8, h0: 2.2, h: 3.4 }); }

  /* tải đều w (kN/m mặt bằng) → lực nút theo diện chịu tải dọc x của các nút cánh trên */
  function loads(t, w, x1, x2) {
    var xs = t.top.map(function (q) { return t.nodes[q][0]; }), res = [];
    if (x1 == null) x1 = -1e9; if (x2 == null) x2 = 1e9;
    t.top.forEach(function (q, idx) {
      var l = idx > 0 ? (xs[idx] + xs[idx - 1]) / 2 : xs[idx], r = idx < xs.length - 1 ? (xs[idx] + xs[idx + 1]) / 2 : xs[idx];
      var aa = Math.max(l, x1), bb = Math.min(r, x2);
      if (bb - aa > EPS) res.push({ n: q, Fy: -w * (bb - aa) });
    });
    return res;
  }

  function model(t, ld, o) {
    o = o || {};
    var members = t.members.map(function (m, idx) {
      var fr = o.frameTop && t.kind[idx] === 'tren';
      return { i: m[0], j: m[1], type: fr ? 'frame' : 'truss', EI: o.EI || 2000, EA: o.EA || 1e6 };
    });
    var L = (ld || []).map(function (l) { return l.t ? l : { t: 'P', n: l.n, Fx: l.Fx || 0, Fy: l.Fy || 0 }; });
    return { nodes: t.nodes, members: members, supports: [{ n: t.sup[0], type: 'pin' }, { n: t.sup[1], type: 'roller' }], loads: L, EA: o.EA || 1e6, EI: o.EI || 2000 };
  }

  /* tìm chỉ số thanh nối hai nút có tên (vd 'B0','T1') */
  function find(t, a, b) {
    var ia = t.name.indexOf(a), ib = t.name.indexOf(b);
    for (var m = 0; m < t.members.length; m++) { var q = t.members[m]; if ((q[0] === ia && q[1] === ib) || (q[0] === ib && q[1] === ia)) return m; }
    return -1;
  }
  function len(t, m) { var q = t.members[m], p = t.nodes[q[0]], r = t.nodes[q[1]]; return Math.hypot(r[0] - p[0], r[1] - p[1]); }

  /* Vẽ dàn với lực dọc (giống GeoWidget.drawFrame), lực nút vẽ phía trên nút cánh trên */
  function draw(board, C, mdl, res, o) {
    o = o || {};
    var sz = o.size || 0.4, nodes = mdl.nodes;
    var noLoad = Object.assign({}, mdl, { loads: [] });
    GeoWidget.drawFrame(board, C, noLoad, res, { size: sz, diagram: o.diagram || 'N', showReactions: o.showReactions, values: o.values, labels: o.labels, labelOff: o.labelOff, showLoads: false, memberColor: o.memberColor, scale: o.scale });
    var M = GeoWidget.mech(board, C), mx = 0;
    (mdl.loads || []).forEach(function (l) { mx = Math.max(mx, Math.abs(l.Fy || 0)); });
    if (o.showLoads === false) return;
    (mdl.loads || []).forEach(function (l) {
      if (!l.Fy || (l.t !== 'P' && l.t !== 'Pg')) return;
      var p = nodes[l.n];
      if (l.t === 'Pg') { var mm = mdl.members[l.m], pa = nodes[mm.i], pb = nodes[mm.j], Lm = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]); p = [pa[0] + (pb[0] - pa[0]) * l.a / Lm, pa[1] + (pb[1] - pa[1]) * l.a / Lm]; }
      var ln = sz * (1.6 + 1.6 * Math.abs(l.Fy) / (mx || 1));
      M.force([p[0], p[1] + sz * 0.3 + ln], [p[0], p[1] + sz * 0.3], null, { color: C.red, width: 2 });
      if (o.loadValues !== false) M.text([p[0], p[1] + sz * 0.3 + ln + sz * 0.6], GeoWidget.fmt(Math.abs(l.Fy), Math.abs(l.Fy) < 10 ? 1 : 0), { color: C.red, size: 11 });
    });
  }

  /* Nới khung nhìn cho đúng tỉ lệ khung vẽ rồi vẽ lại */
  function view(ui, Bd, bb, ratio, maxH, drawFn) {
    if (!Bd) return;
    var W = (Bd.board && Bd.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (Bd.board && Bd.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], asp = W / H, f;
    if (w / h > asp) { var d = (w / asp - h) / 2; f = [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    else { var e = (h * asp - w) / 2; f = [bb[0] - e, bb[1], bb[2] + e, bb[3]]; }
    if (Bd.board) Bd.board.setBoundingBox(f, true); else Bd.bbox = f;
    Bd.build(drawFn);
  }

  /* Thép góc B (cạnh đứng) × b (cạnh nằm) × t (mm), góc ở gốc toạ độ, lưng cạnh đứng tại x = 0, lưng cạnh nằm tại y = 0.
     Bỏ qua góc lượn trong và vát mép: A nhỏ hơn bảng thép khoảng 1–3 %. */
  function angle(B, b, t) {
    var A1 = B * t, A2 = (b - t) * t, A = A1 + A2;
    var xc = (A1 * t / 2 + A2 * (t + (b - t) / 2)) / A, yc = (A1 * B / 2 + A2 * t / 2) / A;
    var Ix = t * B * B * B / 12 + A1 * Math.pow(B / 2 - yc, 2) + (b - t) * t * t * t / 12 + A2 * Math.pow(t / 2 - yc, 2);
    var Iy = B * t * t * t / 12 + A1 * Math.pow(t / 2 - xc, 2) + t * Math.pow(b - t, 3) / 12 + A2 * Math.pow(t + (b - t) / 2 - xc, 2);
    var Ixy = A1 * (t / 2 - xc) * (B / 2 - yc) + A2 * (t + (b - t) / 2 - xc) * (t / 2 - yc);
    var m = (Ix + Iy) / 2, r = Math.sqrt(Math.pow((Ix - Iy) / 2, 2) + Ixy * Ixy);
    return { B: B, b: b, t: t, A: A, xc: xc, yc: yc, Ix: Ix, Iy: Iy, ix: Math.sqrt(Ix / A), iy: Math.sqrt(Iy / A), imin: Math.sqrt((m - r) / A) };
  }
  /* Hai thép góc ghép chữ T qua bản mã dày tg. Trục x nằm ngang (uốn trong mặt phẳng dàn), trục y dọc bản mã (uốn ngoài mặt phẳng). */
  function twoL(kind, B, b, t, tg) {
    var V, H;
    if (kind === 'deu') { V = B; H = B; }
    else if (kind === 'ngan') { V = Math.min(B, b); H = Math.max(B, b); }
    else { V = Math.max(B, b); H = Math.min(B, b); }
    var one = angle(V, H, t);
    var A = 2 * one.A, Ix = 2 * one.Ix, Iy = 2 * (one.Iy + one.A * Math.pow(one.xc + tg / 2, 2));
    return { kind: kind, V: V, H: H, t: t, tg: tg, one: one, A: A, Ix: Ix, Iy: Iy, ix: Math.sqrt(Ix / A), iy: Math.sqrt(Iy / A), yc: one.yc };
  }
  /* Vẽ tiết diện hai thép góc: tâm (cx, cy) là trọng tâm tiết diện, sc: đơn vị bản vẽ trên 1 mm */
  function drawTwoL(board, C, s, cx, cy, sc, o) {
    o = o || {};
    var M = GeoWidget.mech(board, C), V = s.V, H = s.H, t = s.t, g = s.tg / 2, y0 = cy - s.yc * sc;
    function P(x, y) { return [cx + x * sc, y0 + y * sc]; }
    [1, -1].forEach(function (sg) {
      var pts = [[g, 0], [g + H, 0], [g + H, t], [g + t, t], [g + t, V], [g, V]].map(function (q) { return P(sg * q[0], q[1]); });
      M.poly(pts, { fill: C.fillBlue, color: C.blue, width: 1.5 });
    });
    if (s.tg > 0) M.poly([P(-g, -0.25 * V), P(g, -0.25 * V), P(g, V * 1.35), P(-g, V * 1.35)], { fill: C.fillOrange, color: C.orange, width: 1 });
    if (o.axes !== false) {
      var ext = (H + g) * 1.25;
      M.line(P(-ext, s.yc), P(ext, s.yc), { color: C.muted, width: 1, dash: 2 });
      M.line(P(0, -0.45 * V), P(0, V * 1.5), { color: C.muted, width: 1, dash: 2 });
      M.text(P(ext + 0.06 * ext, s.yc), 'x', { color: C.muted, size: 13 });
      M.text(P(0.1 * ext, V * 1.55), 'y', { color: C.muted, size: 13 });
    }
  }

  GeoWidget.ch05 = { truss: truss, mau: mau, loads: loads, model: model, find: find, len: len, draw: draw, view: view, angle: angle, twoL: twoL, drawTwoL: drawTwoL };
})();
