/* ch10_mat_cat.js — Chương 10: thư viện mặt cắt liên hợp (window.CH10) + widget tính đặc trưng mặt cắt thép–BTCT
   CH10.sec(p, nn): p = {bc, ts, hh, b1, tf1, hw, tw, b2, tf2} (m); nn = hệ số quy đổi bê tông → thép (0 hoặc rỗng = chỉ dầm thép)
     → { A, yb (từ mép dưới dầm thép), I, H (cao dầm thép), yt, yslab (mép trên bản), Wb, Wt, Wc, As, Is }
   CH10.sig(M, s, y)    ứng suất pháp (kN/m², kéo dương) tại cao độ y (từ mép dưới dầm thép) do M (sagging dương)
   CH10.beff(L, S, ts, b1, tw)  bề rộng có hiệu bản (AASHTO LRFD 4.6.2.6.1, dầm giữa)
   Đơn vị kN, m. */
(function () {
  'use strict';
  var CH10 = window.CH10 = window.CH10 || {};
  CH10.beff = function (L, S, ts, b1, tw) { return Math.min(L / 4, 12 * ts + Math.max(tw, b1 / 2), S); };
  CH10.sec = function (p, nn) {
    var parts = [
      { a: p.b2 * p.tf2, y: p.tf2 / 2, i: p.b2 * Math.pow(p.tf2, 3) / 12 },
      { a: p.tw * p.hw, y: p.tf2 + p.hw / 2, i: p.tw * Math.pow(p.hw, 3) / 12 },
      { a: p.b1 * p.tf1, y: p.tf2 + p.hw + p.tf1 / 2, i: p.b1 * Math.pow(p.tf1, 3) / 12 }];
    var H = p.tf2 + p.hw + p.tf1, As = 0, S1 = 0, Is = 0, k, yc = H + (p.hh || 0) + p.ts / 2;
    parts.forEach(function (q) { As += q.a; S1 += q.a * q.y; });
    var ys = S1 / As; parts.forEach(function (q) { Is += q.i + q.a * Math.pow(q.y - ys, 2); });
    var A = As, yb = ys, I = Is;
    if (nn) {
      var Ac = p.bc * p.ts / nn, Ic = p.bc * Math.pow(p.ts, 3) / 12 / nn;
      A = As + Ac; yb = (S1 + Ac * yc) / A;
      I = Is + As * Math.pow(ys - yb, 2) + Ic + Ac * Math.pow(yc - yb, 2);
    }
    var ytop = H + (p.hh || 0) + p.ts;
    return { A: A, yb: yb, I: I, H: H, yt: H - yb, yc: yc, yslab: ytop, Wb: I / yb, Wt: I / (H - yb), Wc: I / (ytop - yb), As: As, ys: ys, Is: Is, nn: nn || 0 };
  };
  CH10.sig = function (M, s, y) { return -M * (y - s.yb) / s.I; };

  /* Hoạt tải HL93 trên dầm giản đơn (kN, m): xe tải 35/145/145 (cách nhau 4,3 m), xe hai trục 110/110 (cách 1,2 m), tải làn 9,3 kN/m.
     CH10.veh(L, x, kind) → {M, V}: M lớn nhất, |V| lớn nhất tại mặt cắt x (chưa nhân IM, hệ số phân bố). kind: 'truck' | 'tandem'. */
  function ilM(L, x, a) { return a <= x ? a * (L - x) / L : x * (L - a) / L; }
  function ilV(L, x, a) { return a < x ? -a / L : (L - a) / L; }
  CH10.veh = function (L, x, kind) {
    var sets = kind === 'tandem' ? [[[0, 110], [1.2, 110]]] : [[[0, 145], [4.3, 145], [8.6, 35]], [[0, 35], [4.3, 145], [8.6, 145]]];
    var bM = 0, bV = 0;
    sets.forEach(function (ax) {
      for (var d = -9; d <= L + 9; d += 0.05) {
        var m = 0, vp = 0, vn = 0;
        ax.forEach(function (a) { var pos = d - a[0]; if (pos < 0 || pos > L) return; m += a[1] * ilM(L, x, pos); var v = a[1] * ilV(L, x, pos); if (v > 0) vp += v; else vn += v; });
        bM = Math.max(bM, m); bV = Math.max(bV, vp, -vn);
      }
    });
    return { M: bM, V: bV };
  };
  CH10.lane = function (L, x, q) { q = q === undefined ? 9.3 : q; return { M: q * x * (L - x) / 2, V: q * Math.pow(Math.max(L - x, x), 2) / (2 * L) }; };
  CH10.P0 = { bc: 2.575, ts: 0.2, hh: 0, b1: 0.35, tf1: 0.025, hw: 1.3, tw: 0.016, b2: 0.5, tf2: 0.035 };
  CH10.fmt = function (x, d) { return MK.f(x, d); };
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch10_mat_cat', function (ui, el) {
    var st = { L: 32.4, S: 2.8, bc: 2.575, ts: 0.2, b1: 0.35, tf1: 0.025, hw: 1.3, tw: 0.016, b2: 0.5, tf2: 0.035, Ec: 29440, Es: 200000, mode: 'n' };
    var g = ui.group('Dầm thép (m)'), g2 = ui.group('Bản bê tông và vật liệu');
    function redo() { draw(); }
    [['b1', 'Cánh trên b1', 0.1, 1.5, 0.01], ['tf1', 'Dày cánh trên tf1', 0.01, 0.1, 0.001], ['hw', 'Cao bụng hw', 0.4, 4, 0.05], ['tw', 'Dày bụng tw', 0.008, 0.05, 0.001], ['b2', 'Cánh dưới b2', 0.1, 1.5, 0.01], ['tf2', 'Dày cánh dưới tf2', 0.01, 0.1, 0.001]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; redo(); } }, g);
    });
    [['L', 'Nhịp L (m)', 5, 150, 0.1], ['S', 'Khoảng cách dầm S (m)', 1, 6, 0.05], ['ts', 'Dày bản ts (m)', 0.1, 0.4, 0.01], ['Ec', 'Ec bê tông (MPa)', 15000, 45000, 100], ['Es', 'Es thép (MPa)', 190000, 210000, 1000]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; redo(); } }, g2);
    });
    var out = ui.readout([['be', 'Bề rộng có hiệu bc'], ['n', 'Tỉ số n = Es/Ec'], ['s0', 'Dầm thép: A, I'], ['y0', 'Dầm thép: y đáy, Wđáy'], ['s1', 'Liên hợp n: I'], ['y1', 'Liên hợp n: y đáy, Wđáy'], ['s3', 'Liên hợp 3n: I'], ['r', 'I(n) / I thép']]);
    var K = MK.svg(ui, 600, 440, draw);
    function draw() {
      var C = K.C(); K.clear();
      st.bc = CH10.beff(st.L, st.S, st.ts, st.b1, st.tw); var n = st.Es / st.Ec;
      var s0 = CH10.sec(st, 0), s1 = CH10.sec(st, n), s3 = CH10.sec(st, 3 * n);
      st.res = { bc: st.bc, n: n, s0: s0, s1: s1, s3: s3 };
      out('be', MK.f(st.bc, 3) + ' m'); out('n', MK.f(n, 2) + ' (3n = ' + MK.f(3 * n, 2) + ')');
      out('s0', MK.f(s0.As * 1e4, 0) + ' cm², ' + MK.f(s0.I, 4) + ' m⁴'); out('y0', MK.f(s0.yb, 3) + ' m; ' + MK.f(s0.Wb, 4) + ' m³');
      out('s1', MK.f(s1.I, 4) + ' m⁴'); out('y1', MK.f(s1.yb, 3) + ' m; ' + MK.f(s1.Wb, 4) + ' m³');
      out('s3', MK.f(s3.I, 4) + ' m⁴'); out('r', MK.f(s1.I / s0.I, 2) + ' lần');
      var Htot = s1.yslab, sc = 330 / Math.max(Htot, 0.5), cx = 300, base = 410, wmax = Math.max(st.bc, st.b2, st.b1), sx = Math.min(sc, 540 / wmax);
      function Y(y) { return base - y * sc; }
      var yh = st.hh || 0;
      K.poly([[cx - st.bc / 2 * sx, Y(s1.H + yh)], [cx + st.bc / 2 * sx, Y(s1.H + yh)], [cx + st.bc / 2 * sx, Y(s1.yslab)], [cx - st.bc / 2 * sx, Y(s1.yslab)]], { fill: C.concrete, stroke: C.muted });
      K.poly([[cx - st.b2 / 2 * sx, Y(0)], [cx + st.b2 / 2 * sx, Y(0)], [cx + st.b2 / 2 * sx, Y(st.tf2)], [cx + st.tw / 2 * sx, Y(st.tf2)], [cx + st.tw / 2 * sx, Y(st.tf2 + st.hw)], [cx + st.b1 / 2 * sx, Y(st.tf2 + st.hw)], [cx + st.b1 / 2 * sx, Y(s1.H)], [cx - st.b1 / 2 * sx, Y(s1.H)], [cx - st.b1 / 2 * sx, Y(st.tf2 + st.hw)], [cx - st.tw / 2 * sx, Y(st.tf2 + st.hw)], [cx - st.tw / 2 * sx, Y(st.tf2)], [cx - st.b2 / 2 * sx, Y(st.tf2)]], { fill: C.steel, stroke: C.text });
      [[s0.yb, C.red, 'TTr thép'], [s1.yb, C.blue, 'TTr n'], [s3.yb, C.green, 'TTr 3n']].forEach(function (a, i) {
        K.line(cx - 270, Y(a[0]), cx + 270, Y(a[0]), { stroke: a[1], 'stroke-dasharray': '7 5', 'stroke-width': 2 });
        K.text(i === 0 ? 20 : (i === 1 ? 20 : 20), Y(a[0]) - 6 - 0, a[2], { fill: a[1], 'font-size': 18 });
      });
      K.text(cx, 30, 'bc = ' + MK.f(st.bc, 3) + ' m', { 'text-anchor': 'middle', 'font-size': 20 });
      K.text(580, base - 6, 'H = ' + MK.f(s1.H, 2) + ' m', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
