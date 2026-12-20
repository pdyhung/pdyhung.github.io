/* ch07_hl93.js — Thư viện hoạt tải HL-93 trên dầm (window.CH7, dùng chung cho các widget Chương 7 và cho tools/src/ch07.js)
   + widget ch07_hl93: xe HL-93 chạy trên dầm giản đơn.
   CH7.axles(type, v) → [{o, P}]  (o: khoảng cách từ trục đầu; type 'truck' | 'tandem' | 'two' (2 xe tải cách 15 m))
   CH7.place(ax, x0, dir) → [{x, P}]   (trục đầu ở x0; dir = +1 xe chạy về phía +x, -1 ngược lại)
   CH7.model(spans, seg, at) → (at: hoành độ mặt cắt, dời nút gần nhất về đúng chỗ đó) mô hình MK.fem (EI = 1), thêm m.xs (hoành độ nút), m.L, m.supX
   CH7.il(m, kind, arg) → ĐAH {xs, y, k, x}: kind 'M' | 'V' (arg = x mặt cắt, lấy nút gần nhất) hoặc 'R' (arg = chỉ số gối)
   CH7.at(il, x), CH7.areas(il) → {pos, neg}, CH7.regions(il, sign) → các đoạn ĐAH cùng dấu
   CH7.scan(il, ax, o) → {max:{v, x0, dir}, min:{…}} (quét vị trí xe theo ĐAH)
   CH7.solve(m, pts, udls) → lời giải chính xác (tải tập trung và tải rải đều đặt đúng chỗ)
   CH7.eff(m, sol, kind, arg) → giá trị M, V hay R. */
(function () {
  'use strict';
  var MK = window.MK;
  var CH7 = window.CH7 = {};
  CH7.LANE = 9.3; CH7.PED = 3.0;
  CH7.axles = function (type, v) {
    v = v === undefined ? 4.3 : v;
    if (type === 'tandem') return [{ o: 0, P: 110 }, { o: 1.2, P: 110 }];
    var t = [{ o: 0, P: 35 }, { o: 4.3, P: 145 }, { o: 4.3 + v, P: 145 }];
    if (type !== 'two') return t;
    var gap = 8.6 + 15;
    return t.slice(0, 2).concat([{ o: 8.6, P: 145 }], [{ o: gap, P: 35 }, { o: gap + 4.3, P: 145 }, { o: gap + 8.6, P: 145 }]);
  };
  CH7.place = function (ax, x0, dir) { return ax.map(function (a) { return { x: x0 - dir * a.o, P: a.P }; }); };
  CH7.model = function (spans, seg, at) {
    var m = MK.fem.beam(spans, { E: 1, A: 1, I: 1, seg: seg });
    if (at > 0 && at < m.nodes[m.nodes.length - 1][0]) {
      var exact = m.nodes.some(function (n) { return Math.abs(n[0] - at) < 1e-9; }), kb = -1, db = 1e9;
      if (!exact) {
        m.nodes.forEach(function (n, i) { if (m.supNodes.indexOf(i) < 0 && Math.abs(n[0] - at) < db) { db = Math.abs(n[0] - at); kb = i; } });
        if (kb >= 0) m.nodes[kb][0] = at;
      }
    }
    m.xs = m.nodes.map(function (n) { return n[0]; });
    m.L = m.xs[m.xs.length - 1];
    m.supX = m.supNodes.map(function (i) { return m.xs[i]; });
    return m;
  };
  function elemAt(m, x, side) {
    var n = m.xs.length - 1, e = 0;
    if (side > 0) while (e < n - 1 && x >= m.xs[e + 1] - 1e-9) e++;
    else while (e < n - 1 && x > m.xs[e + 1] + 1e-9) e++;
    return e;
  }
  CH7.mAt = function (m, sol, x) { var e = elemAt(m, x, -1); return sol.at(e, Math.min(Math.max(x - m.xs[e], 0), m.xs[e + 1] - m.xs[e])).M; };
  CH7.vAt = function (m, sol, x) { var e = elemAt(m, x, 1); return sol.at(e, Math.min(Math.max(x - m.xs[e], 0), m.xs[e + 1] - m.xs[e])).V; };
  CH7.eff = function (m, sol, kind, arg) {
    if (kind === 'R') return sol.R[m.supNodes[arg]][1];
    return kind === 'M' ? CH7.mAt(m, sol, arg) : CH7.vAt(m, sol, arg);
  };
  function nearest(m, x) { var k = 0, b = 1e9; m.xs.forEach(function (v, i) { if (Math.abs(v - x) < b - 1e-9) { b = Math.abs(v - x); k = i; } }); return k; }
  CH7.il = function (m, kind, arg) {
    m.elems.forEach(function (e) { e.loads = []; });
    var all = m.xs.map(function (v, i) { return i; }), n = m.xs.length - 1, y;
    if (kind === 'R') {
      y = MK.fem.influence(m, function (s) { return CH7.eff(m, s, 'R', arg); }, all);
      return { xs: m.xs.slice(), y: y, x: m.supX[arg], kind: kind };
    }
    var k = nearest(m, arg), xk = m.xs[k];
    if (kind === 'M') {
      y = MK.fem.influence(m, function (s) { return CH7.mAt(m, s, xk); }, all);
      return { xs: m.xs.slice(), y: y, x: xk, kind: kind };
    }
    var yy = MK.fem.influence(m, function (s) {
      return k < n ? s.at(k, 0).V : s.at(n - 1, m.xs[n] - m.xs[n - 1]).V;
    }, all), xs = [], ys = [];
    all.forEach(function (i) {
      xs.push(m.xs[i]); ys.push(yy[i]);
      if (i === k && k < n) { xs.push(xk); ys.push(yy[i] + 1); }
    });
    return { xs: xs, y: ys, x: xk, kind: kind };
  };
  CH7.at = function (il, x) {
    var xs = il.xs, n = xs.length - 1;
    if (x < xs[0] - 1e-9 || x > xs[n] + 1e-9) return 0;
    var lo = 0, hi = n;
    while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (xs[mid] <= x) lo = mid; else hi = mid; }
    var d = xs[hi] - xs[lo]; if (d < 1e-12) return il.y[hi];
    var t = (x - xs[lo]) / d;
    return il.y[lo] + t * (il.y[hi] - il.y[lo]);
  };
  CH7.areas = function (il) {
    var p = 0, q = 0;
    for (var i = 0; i < il.xs.length - 1; i++) {
      var h = il.xs[i + 1] - il.xs[i], a = il.y[i], b = il.y[i + 1];
      if (a * b >= 0) { var s = (a + b) / 2 * h; if (s >= 0) p += s; else q += s; }
      else { var z = h * a / (a - b); if (a > 0) { p += a * z / 2; q += b * (h - z) / 2; } else { q += a * z / 2; p += b * (h - z) / 2; } }
    }
    return { pos: p, neg: q };
  };
  CH7.regions = function (il, sign) {
    var out = [], cur = null;
    function add(a, b) { if (b - a < 1e-9) return; if (cur && Math.abs(cur[1] - a) < 1e-9) cur[1] = b; else { cur = [a, b]; out.push(cur); } }
    for (var i = 0; i < il.xs.length - 1; i++) {
      var x1 = il.xs[i], x2 = il.xs[i + 1], a = il.y[i] * sign, b = il.y[i + 1] * sign;
      if (a >= 0 && b >= 0) { if (a + b > 1e-12) add(x1, x2); }
      else if (a > 0 && b < 0) add(x1, x1 + (x2 - x1) * a / (a - b));
      else if (a < 0 && b > 0) add(x1 + (x2 - x1) * (-a) / (b - a), x2);
    }
    return out;
  };
  function sweep(il, ax, dir, x0s, o) {
    var best = o;
    for (var i = 0; i < x0s.length; i++) {
      var x0 = x0s[i], s = 0;
      for (var j = 0; j < ax.length; j++) s += ax[j].P * CH7.at(il, x0 - dir * ax[j].o);
      if (s > best.max.v) best.max = { v: s, x0: x0, dir: dir };
      if (s < best.min.v) best.min = { v: s, x0: x0, dir: dir };
    }
    return best;
  }
  CH7.scan = function (il, ax, o) {
    o = o || {}; var step = o.step || 0.1, L = il.xs[il.xs.length - 1], tot = ax[ax.length - 1].o;
    var res = { max: { v: -1e18 }, min: { v: 1e18 } };
    [1, -1].forEach(function (dir) {
      if (o.dir && o.dir !== dir) return;
      var a = dir > 0 ? 0 : -tot, b = dir > 0 ? L + tot : L, xs = [];
      for (var x = a; x <= b + 1e-9; x += step) xs.push(x);
      sweep(il, ax, dir, xs, res);
    });
    ['max', 'min'].forEach(function (w) {
      var r = res[w], d = r.dir, xs = [];
      for (var x = r.x0 - step; x <= r.x0 + step + 1e-12; x += step / 40) xs.push(x);
      var z = { max: { v: -1e18 }, min: { v: 1e18 } }; sweep(il, ax, d, xs, z); res[w] = z[w]; res[w].dir = d;
    });
    return res;
  };
  CH7.solve = function (m, pts, udls) {
    m.nodal = []; var n = m.xs.length - 1;
    m.elems.forEach(function (e) { e.loads = []; });
    (pts || []).forEach(function (p) {
      if (p.x < -1e-9 || p.x > m.xs[n] + 1e-9) return;
      var e = elemAt(m, p.x, -1); m.elems[e].loads.push({ t: 'point', dir: 'gz', P: -p.P, a: Math.min(p.x - m.xs[e], m.xs[e + 1] - m.xs[e]) });
    });
    (udls || []).forEach(function (u) {
      for (var e = 0; e < n; e++) {
        var a = Math.max(u.a, m.xs[e]), b = Math.min(u.b, m.xs[e + 1]);
        if (b - a > 1e-9) m.elems[e].loads.push({ t: 'dist', dir: 'gz', w1: -u.w, w2: -u.w, a: a - m.xs[e], b: b - m.xs[e] });
      }
    });
    return MK.fem.solve(m);
  };

  /* ================= Widget: xe HL-93 trên dầm giản đơn ================= */
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch07_hl93', function (ui, el) {
    var st = { L: 32.4, type: 'truck', v: 4.3, x0: 20.5, dir: 1, xs: 16.2, im: 25, g: 0.781, lane: true };
    var m = null, sol = null;
    var g1 = ui.group('Dầm và xe');
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 6, max: 100, step: 0.1, onChange: function (v) { st.L = v; st.xs = Math.min(st.xs, v); build(); draw(); } }, g1);
    ui.select({ label: 'Xe', value: st.type, options: [['truck', 'Xe tải 35 + 145 + 145 kN'], ['tandem', 'Xe hai trục 2 × 110 kN'], ['lane', 'Chỉ tải trọng làn']], onChange: function (v) { st.type = v; draw(); } });
    ui.number({ label: 'Cự ly trục sau v (m, 4,3 đến 9)', value: st.v, min: 4.3, max: 9, step: 0.1, onChange: function (v) { st.v = v; draw(); } }, g1);
    ui.number({ label: 'Mặt cắt xét x (m)', value: st.xs, min: 0, max: 100, step: 0.1, onChange: function (v) { st.xs = Math.min(v, st.L); draw(); } }, g1);
    ui.number({ label: 'Xung kích IM (%)', value: st.im, min: 0, max: 75, step: 1, onChange: function (v) { st.im = v; draw(); } }, g1);
    ui.number({ label: 'Hệ số phân bố g', value: st.g, min: 0, max: 2, step: 0.001, onChange: function (v) { st.g = v; draw(); } }, g1);
    ui.checkbox('Kèm tải trọng làn 9,3 kN/m', st.lane, function (v) { st.lane = v; draw(); }, g1);
    ui.checkbox('Xe chạy ngược chiều (trục 35 kN ở bên trái)', false, function (v) { st.dir = v ? -1 : 1; draw(); }, g1);
    var sl = ui.slider({ label: 'Vị trí trục đầu x₀ (m)', min: -15, max: 120, step: 0.1, value: st.x0, decimals: 1, unit: 'm', onInput: function (v) { st.x0 = v; draw(); } });
    var row = ui.row();
    ui.button(row, 'Đặt xe vào vị trí làm M tại mặt cắt lớn nhất', function () {
      var il = CH7.il(m, 'M', st.xs), r = CH7.scan(il, CH7.axles(st.type === 'lane' ? 'truck' : st.type, st.v), { dir: st.dir });
      if (st.type !== 'lane') { st.x0 = r.max.x0; sl.set(st.x0); draw(); }
    }, 'btn');
    var out = ui.readout([['W', 'Tổng tải xe trên nhịp'], ['R', 'Phản lực gối trái do xe'], ['Mv', 'M tại mặt cắt do xe (chưa nhân hệ số)'], ['Ml', 'M tại mặt cắt do tải làn'], ['Mt', 'M thiết kế một dầm = g·[(1+IM)·Mxe + Mlàn]'], ['Mm', 'M lớn nhất trên dầm (xe + làn)']]);
    var K = MK.svg(ui, 600, 330, draw);
    function build() { m = CH7.model([st.L], Math.max(20, Math.min(160, Math.ceil(st.L / 0.5)))); }
    function draw() {
      var C = K.C(); K.clear();
      var x0p = 40, W = 520, s = W / st.L, yb = 128;
      var pts = st.type === 'lane' ? [] : CH7.place(CH7.axles(st.type, st.v), st.x0, st.dir);
      var inside = pts.filter(function (p) { return p.x >= -1e-9 && p.x <= st.L + 1e-9; });
      sol = CH7.solve(m, inside, []);
      var solL = CH7.solve(m, [], st.lane || st.type === 'lane' ? [{ a: 0, b: st.L, w: CH7.LANE }] : []);
      var Mv = CH7.mAt(m, sol, st.xs), Ml = CH7.mAt(m, solL, st.xs);
      var W0 = inside.reduce(function (a, p) { return a + p.P; }, 0);
      var im = st.type === 'lane' ? 0 : st.im / 100;
      var Mt = st.g * ((1 + im) * Mv + Ml);
      // M lớn nhất trên dầm (tổng xe + làn, chưa hệ số)
      var N = 80, Mmax = 0, i, prof = [];
      for (i = 0; i <= N; i++) { var xx = st.L * i / N, mm = CH7.mAt(m, sol, xx) + CH7.mAt(m, solL, xx); prof.push(mm); if (mm > Mmax) Mmax = mm; }
      // dầm, gối
      K.line(x0p, yb, x0p + W, yb, { stroke: C.blue, 'stroke-width': 7 });
      K.poly([[x0p, yb + 4], [x0p - 12, yb + 26], [x0p + 12, yb + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.poly([[x0p + W, yb + 4], [x0p + W - 12, yb + 26], [x0p + W + 12, yb + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.circle(x0p + W, yb + 31, 5, { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      if (st.lane || st.type === 'lane') {
        K.poly([[x0p, yb - 22], [x0p + W, yb - 22], [x0p + W, yb - 8], [x0p, yb - 8]], { fill: C.fillOrange, stroke: C.orange });
        K.text(x0p + W / 2, yb - 27, 'q = 9,3 kN/m', { 'text-anchor': 'middle', fill: C.orange, 'font-size': 18 });
      }
      pts.forEach(function (p, j) {
        var px = x0p + p.x * s, on = p.x >= 0 && p.x <= st.L;
        if (px < 8 || px > 592) return;
        K.arrow(px, 38, px, yb - 4, on ? C.red : C.muted, 3);
        var lab = String(p.P);
        if (st.type === 'tandem') { if (j === 0) K.text(px + 10, 28, '2 × 110', { 'text-anchor': 'middle', fill: C.red, 'font-size': 18 }); }
        else K.text(px, 30, lab, { 'text-anchor': 'middle', fill: on ? C.red : C.muted, 'font-size': 18 });
      });
      var xm = x0p + st.xs * s;
      K.line(xm, yb - 4, xm, 292, { stroke: C.purple, 'stroke-dasharray': '5 4' });
      K.text(xm, 318, 'x = ' + MK.f(st.xs, 1) + ' m', { 'text-anchor': 'middle', fill: C.purple, 'font-size': 18 });
      // biểu đồ M (dương vẽ xuống dưới, phía thớ dưới)
      var yz = 188, hmax = 88, sc = Mmax > 0 ? hmax / Mmax : 0;
      K.line(x0p, yz, x0p + W, yz, { stroke: C.muted });
      var poly = [[x0p, yz]];
      prof.forEach(function (v, j) { poly.push([x0p + W * j / N, yz + v * sc]); });
      poly.push([x0p + W, yz]);
      K.poly(poly, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
      K.text(x0p, yz - 8, 'M (kN·m), vẽ về phía thớ căng', { fill: C.muted, 'font-size': 18 });
      K.text(x0p + W - 4, yz + 22, 'Mmax = ' + MK.f(Mmax, 0), { 'text-anchor': 'end', fill: C.blue, 'font-size': 18 });
      out('W', MK.f(W0, 1) + ' kN');
      out('R', MK.f(sol.R[0][1], 1) + ' kN');
      out('Mv', MK.f(Mv, 1) + ' kN·m');
      out('Ml', MK.f(Ml, 1) + ' kN·m');
      out('Mt', MK.f(Mt, 1) + ' kN·m');
      out('Mm', MK.f(Mmax, 1) + ' kN·m');
      st.res = { W: W0, Mv: Mv, Ml: Ml, Mt: Mt, Mmax: Mmax };
    }
    build(); draw();
    el.__debug = function () { return st; };
  });
})();
