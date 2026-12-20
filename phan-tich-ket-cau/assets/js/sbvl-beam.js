/* sbvl-beam.js — Bộ giải dầm phẳng dùng chung (chương 5, 6, 9).
   Đơn vị: x (m), lực tập trung P (kN, hướng xuống dương), tải phân bố w (kN/m, xuống dương),
   ngẫu lực C (kN·m, cùng chiều kim đồng hồ dương). M dương khi căng thớ dưới; V = dM/dx; EI (kN·m²) → độ võng (m, lên dương).
   Liên kết: ss (gối tại xa, xb, có thể có đầu thừa), cant (ngàm tại 0), pc (ngàm tại 0, gối di động tại xb),
   ff (ngàm hai đầu), cont (gối tại 0, xm, L). */
(function () {
  'use strict';
  function leftSum(items, x) {
    var V = 0, M = 0;
    items.forEach(function (q) {
      if (q.t === 'P') { if (q.x < x) { V -= q.v; M -= q.v * (x - q.x); } }
      else if (q.t === 'C') { if (q.x < x) M += q.v; }
      else if (q.t === 'w') {
        if (!(q.x2 - q.x1 > 1e-9)) return;
        var a = q.x1, b = Math.min(q.x2, x);
        if (b > a) { var l = b - a, w1 = q.v, w2 = q.v2 != null ? q.v2 : q.v;
          /* tải hình thang từ w1 tại x1 tới w2 tại x2: nội suy tuyến tính */
          var wb = w1 + (w2 - w1) * (b - a) / (q.x2 - q.x1);
          var F = (w1 + wb) / 2 * l, xc = l * (w1 + 2 * wb) / (3 * (w1 + wb) || 1);
          if (w1 + wb === 0) xc = l / 2;
          V -= F; M -= F * (x - (a + xc)); }
      }
    });
    return { V: V, M: M };
  }
  function totals(items, xo) {          // tổng lực xuống và tổng mômen thuận chiều kim đồng hồ quanh xo
    var F = 0, Mc = 0;
    items.forEach(function (q) {
      if (q.t === 'P') { F += q.v; Mc += q.v * (q.x - xo); }
      else if (q.t === 'C') Mc += q.v;
      else if (q.t === 'w') { var r = leftSum([q], q.x2 + 1); var f = -r.V; if (Math.abs(f) < 1e-12) return; F += f; var xc = q.x2 + 1 + r.M / f; Mc += f * (xc - xo); }
    });
    return { F: F, Mc: Mc };
  }
  function gridDefl(items, L, EI, N) {   // tích phân M/EI từ x = 0, θ(0) = y(0) = 0
    var xs = [], th = [0], y = [0], i, h = L / N, Mp = leftSum(items, 1e-12).M;
    for (i = 0; i <= N; i++) xs.push(i * h);
    for (i = 1; i <= N; i++) { var Mi = leftSum(items, xs[i] - 1e-12).M; th.push(th[i - 1] + (Mp + Mi) / 2 * h / EI); Mp = leftSum(items, xs[i] + 1e-12).M; y.push(y[i - 1] + (th[i - 1] + th[i]) / 2 * h); }
    return { xs: xs, th: th, y: y, h: h };
  }
  function at(g, arr, x) { var k = Math.min(g.xs.length - 2, Math.max(0, Math.floor(x / g.h))), t = (x - g.xs[k]) / g.h; return arr[k] + (arr[k + 1] - arr[k]) * t; }

  GeoWidget.beamSolve = function (def) {
    var L = def.L, loads = def.loads.map(function (q) { return Object.assign({}, q); }), sup = def.sup || 'ss', EI = def.EI || 1, N = 600;
    var reac = [], R = [], g, items, c1 = 0, c2 = 0;
    if (sup === 'ss' || sup === 'cont') {
      var xa = def.xa != null ? def.xa : 0, xb = def.xb != null ? def.xb : L;
      var base = function (ld) { var tA = totals(ld, xa), RB = tA.Mc / (xb - xa), RA = tA.F - RB; return [{ t: 'P', x: xa, v: -RA, r: 'A' }, { t: 'P', x: xb, v: -RB, r: 'B' }]; };
      if (sup === 'ss') reac = base(loads);
      else {
        var xm = def.xm != null ? def.xm : L / 2;
        var dfl = function (ld) { var it = ld.concat(base(ld)), gg = gridDefl(it, L, EI, N), y0 = at(gg, gg.y, xa), y1 = at(gg, gg.y, xb), s = (y1 - y0) / (xb - xa); return at(gg, gg.y, xm) - (y0 + s * (xm - xa)); };
        var unit = [{ t: 'P', x: xm, v: -1 }], d0 = dfl(loads), d1 = dfl(unit), Rm = -d0 / d1;
        var all = loads.concat([{ t: 'P', x: xm, v: -Rm }]);
        reac = base(all); reac.push({ t: 'P', x: xm, v: -Rm, r: 'C' });
      }
      items = loads.concat(reac);
      g = gridDefl(items, L, EI, N);
      var ya = at(g, g.y, xa), yb = at(g, g.y, xb); c1 = -(yb - ya) / (xb - xa); c2 = -ya - c1 * xa;
    } else {
      var cantR = function (ld) { var t = totals(ld, 0); return [{ t: 'P', x: 0, v: -t.F, r: 'A' }, { t: 'C', x: 0, v: -t.Mc, r: 'A' }]; };
      var redund = [];
      if (sup === 'pc' || sup === 'ff') {
        var xr = def.xb != null ? def.xb : L;
        var resp = function (ld) { var it = ld.concat(cantR(ld)), gg = gridDefl(it, L, EI, N); return [at(gg, gg.y, xr), at(gg, gg.th, xr)]; };
        var r0 = resp(loads), rP = resp([{ t: 'P', x: xr, v: -1 }]);
        if (sup === 'pc') { var Rb = -r0[0] / rP[0]; redund = [{ t: 'P', x: xr, v: -Rb, r: 'B' }]; }
        else {
          var rC = resp([{ t: 'C', x: xr, v: 1 }]);
          var a11 = rP[0], a12 = rC[0], a21 = rP[1], a22 = rC[1], det = a11 * a22 - a12 * a21;
          var X = (-r0[0] * a22 + r0[1] * a12) / det, Y = (-r0[1] * a11 + r0[0] * a21) / det;
          redund = [{ t: 'P', x: xr, v: -X, r: 'B' }, { t: 'C', x: xr, v: Y, r: 'B' }];
        }
      }
      var ld2 = loads.concat(redund);
      reac = cantR(ld2).concat(redund);
      items = loads.concat(reac);
      g = gridDefl(items, L, EI, N);
    }
    var res = {
      L: L, items: items, reac: reac,
      V: function (x) { return leftSum(items, x).V; },
      M: function (x) { return leftSum(items, x).M; },
      y: function (x) { return at(g, g.y, x) + c1 * x + c2; },
      th: function (x) { return at(g, g.th, x) + c1; }
    };
    /* điểm lấy mẫu: lưới đều + hai bên mỗi điểm gián đoạn */
    var cuts = [0, L];
    items.forEach(function (q) { if (q.t === 'w') { cuts.push(q.x1, q.x2); } else cuts.push(q.x); });
    var xs = []; for (var i = 0; i <= 240; i++) xs.push(L * i / 240);
    cuts.forEach(function (c) { if (c > 0 && c < L) xs.push(c - 1e-7, c + 1e-7); });
    xs.push(1e-9, L - 1e-9);
    xs = xs.filter(function (x) { return x >= 0 && x <= L; }).sort(function (a, b) { return a - b; });
    res.xs = xs;
    var ext = function (f) { var mx = -Infinity, mn = Infinity, xmx = 0, xmn = 0; xs.forEach(function (x) { if (x <= 0 || x >= L) return; var v = f(x); if (v > mx) { mx = v; xmx = x; } if (v < mn) { mn = v; xmn = x; } }); return { max: mx, xmax: xmx, min: mn, xmin: xmn }; };
    res.extV = ext(res.V); res.extM = ext(res.M); res.extY = ext(res.y);
    return res;
  };

  /* Bảng thép chữ I cán nóng (h, b, t_w, t_f mm); S tính gần đúng, bỏ qua góc lượn */
  GeoWidget.ISHAPES = [[100, 55, 4.5, 7.2], [120, 64, 4.8, 7.3], [140, 73, 4.9, 7.5], [160, 81, 5, 7.8], [180, 90, 5.1, 8.1], [200, 100, 5.2, 8.4], [220, 110, 5.4, 8.7], [240, 115, 5.6, 9.5], [270, 125, 6, 9.8], [300, 135, 6.5, 10.2], [330, 140, 7, 11.2], [360, 145, 7.5, 12.3], [400, 155, 8.3, 13], [450, 160, 9, 14.2], [500, 170, 10, 15.2]].map(function (a) {
    var h = a[0], b = a[1], tw = a[2], tf = a[3], I = b * h * h * h / 12 - (b - tw) * Math.pow(h - 2 * tf, 3) / 12;
    return { name: 'I' + (h / 10), h: h, b: b, tw: tw, tf: tf, I: I, S: I / (h / 2), A: 2 * b * tf + (h - 2 * tf) * tw };
  });
})();
