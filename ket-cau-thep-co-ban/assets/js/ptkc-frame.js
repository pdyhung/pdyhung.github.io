/* ptkc-frame.js — Bộ giải kết cấu phẳng bằng phương pháp độ cứng (dầm, khung, dàn) và hàm vẽ dùng chung
   cho sách Phân tích kết cấu. Đơn vị gợi ý: kN, m, kN·m; EI (kN·m²), EA (kN).

   var res = GeoWidget.Frame.solve(model);
   model = {
     nodes: [[x, y], …],
     members: [{ i: 0, j: 1, type: 'frame' | 'truss', EI: 2e4, EA: 2e6, hinge: [false, true] }, …],
     supports: [{ n: 0, type: 'pin' | 'roller' | 'rollerX' | 'fixed' | 'guide' | 'free', ux, uy, rz (1 = giữ), kx, ky, kr (lò xo), dx, dy, dr (lún cho trước) }],
     loads: [ { t: 'P', n, Fx, Fy, Mz }                     // lực nút, theo trục tổng thể (Fy dương hướng lên)
              { t: 'w', m, w, w2 }                          // tải phân bố vuông góc thanh (theo trục y cục bộ), w2: tải hình thang
              { t: 'wg', m, w }                             // tải đứng phân bố trên chiều dài thanh (w > 0 hướng xuống)
              { t: 'wx', m, w }                             // tải ngang tổng thể phân bố trên chiều dài thanh (w > 0 hướng +x)
              { t: 'Pm', m, a, P, Px }                      // lực tập trung trên thanh cách đầu i một đoạn a (P theo y cục bộ, dương hướng lên với thanh nằm ngang)
              { t: 'Pg', m, a, Fx, Fy }                     // lực tập trung trên thanh, theo trục tổng thể
              { t: 'dL', m, d } ]                           // thanh dài hơn thiết kế d (chế tạo sai, nhiệt độ: d = α ΔT L)
   };
   res: { ok, unstable, d: [[ux, uy, rz], …], R: [[Rx, Ry, Mz] | null, …], mem: [{ L, c, s, f: [Ni, Vi, Mi, Nj, Vj, Mj] (lực đầu thanh cục bộ tác dụng lên thanh),
          N(x), V(x), M(x), v(x) (độ võng cục bộ), u(x), samples }] }
   Quy ước nội lực: N > 0 kéo; với thanh đi từ i sang j, nhìn từ phía trên (y cục bộ quay +90° từ trục thanh):
   V > 0 khi tổng lực phía i hướng theo +y; M > 0 khi căng thớ phía −y (thớ dưới của thanh nằm ngang đi trái → phải). */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});

  /* ---------- đại số tuyến tính ---------- */
  function zeros(n, m) { var a = []; for (var i = 0; i < n; i++) { a.push(new Array(m === undefined ? 0 : m).fill(0)); } return m === undefined ? new Array(n).fill(0) : a; }
  function solveLin(A, b) {                                   // khử Gauss có chọn trụ; trả null nếu suy biến
    var n = b.length, M = A.map(function (r, i) { return r.slice().concat([b[i]]); }), colMax = [];
    for (var j = 0; j < n; j++) { var cm = 0; for (var i = 0; i < n; i++) cm = Math.max(cm, Math.abs(A[i][j])); colMax.push(cm); }
    for (var c = 0; c < n; c++) {
      var p = c;
      for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < (colMax[c] || 1) * 1e-10) return null;       // trụ quá nhỏ so với cột ban đầu: suy biến
      var t = M[c]; M[c] = M[p]; M[p] = t;
      for (r = c + 1; r < n; r++) {
        var f = M[r][c] / M[c][c]; if (!f) continue;
        for (var k = c; k <= n; k++) M[r][k] -= f * M[c][k];
      }
    }
    var x = zeros(n);
    for (i = n - 1; i >= 0; i--) { var s = M[i][n]; for (j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
    return x;
  }

  /* ---------- phần tử ---------- */
  function localK(EA, EI, L, truss) {
    var k = zeros(6, 6), a = EA / L;
    k[0][0] = k[3][3] = a; k[0][3] = k[3][0] = -a;
    if (truss) return k;
    var b = 12 * EI / (L * L * L), c = 6 * EI / (L * L), d = 4 * EI / L, e = 2 * EI / L;
    k[1][1] = k[4][4] = b; k[1][4] = k[4][1] = -b;
    k[1][2] = k[2][1] = k[1][5] = k[5][1] = c;
    k[2][4] = k[4][2] = k[4][5] = k[5][4] = -c;
    k[2][2] = k[5][5] = d; k[2][5] = k[5][2] = e;
    return k;
  }
  /* Hàm dạng Hermite: chuyển vị ngang thanh do chuyển vị đầu (v1, θ1, v2, θ2) */
  function hermite(x, L) {
    var s = x / L, s2 = s * s, s3 = s2 * s;
    return [1 - 3 * s2 + 2 * s3, L * (s - 2 * s2 + s3), 3 * s2 - 2 * s3, L * (-s2 + s3)];
  }
  /* Tải tương đương nút (cục bộ) của các tải trên thanh: ∫ Nᵀ q dx + Σ Nᵀ(a) P */
  var GP = [[-0.9061798459386640, 0.2369268850561891], [-0.5384693101056831, 0.4786286704993665], [0, 0.5688888888888889],
    [0.5384693101056831, 0.4786286704993665], [0.9061798459386640, 0.2369268850561891]];
  function memberLoadsLocal(mem, loads, idx) {
    var out = [];
    loads.forEach(function (ld) {
      if (ld.m !== idx) return;
      var c = mem.c, s = mem.s, L = mem.L;
      if (ld.t === 'w') out.push({ k: 'q', px1: 0, px2: 0, py1: +ld.w || 0, py2: ld.w2 != null ? +ld.w2 : (+ld.w || 0), a: ld.a != null ? +ld.a : 0, b: ld.b != null ? +ld.b : L });
      else if (ld.t === 'wg') { var w = -(+ld.w || 0); out.push({ k: 'q', px1: w * s, px2: w * s, py1: w * c, py2: w * c, a: ld.a != null ? +ld.a : 0, b: ld.b != null ? +ld.b : L }); }
      else if (ld.t === 'wx') { var q = +ld.w || 0; out.push({ k: 'q', px1: q * c, px2: q * c, py1: -q * s, py2: -q * s, a: ld.a != null ? +ld.a : 0, b: ld.b != null ? +ld.b : L }); }
      else if (ld.t === 'Pm') out.push({ k: 'P', a: +ld.a, Px: +ld.Px || 0, Py: +ld.P || 0, Mz: +ld.M || 0 });
      else if (ld.t === 'Pg') { var Fx = +ld.Fx || 0, Fy = +ld.Fy || 0; out.push({ k: 'P', a: +ld.a, Px: Fx * c + Fy * s, Py: -Fx * s + Fy * c, Mz: 0 }); }
      else if (ld.t === 'Mm') out.push({ k: 'P', a: +ld.a, Px: 0, Py: 0, Mz: +ld.M || 0 });
    });
    return out;
  }
  function equivLocal(L, ml, truss) {
    var f = zeros(6);
    ml.forEach(function (q) {
      if (q.k === 'q') {
        var a = Math.max(0, q.a), b = Math.min(L, q.b);
        if (b <= a) return;
        for (var g = 0; g < GP.length; g++) {
          var x = (a + b) / 2 + (b - a) / 2 * GP[g][0], wt = (b - a) / 2 * GP[g][1], t = (x - q.a) / ((q.b - q.a) || 1);
          var px = q.px1 + (q.px2 - q.px1) * t, py = q.py1 + (q.py2 - q.py1) * t, H = hermite(x, L);
          f[0] += px * (1 - x / L) * wt; f[3] += px * (x / L) * wt;
          if (truss) { f[1] += py * (1 - x / L) * wt; f[4] += py * (x / L) * wt; }
          else { f[1] += py * H[0] * wt; f[2] += py * H[1] * wt; f[4] += py * H[2] * wt; f[5] += py * H[3] * wt; }
        }
      } else {
        var x0 = Math.max(0, Math.min(L, q.a)), H0 = hermite(x0, L), s = x0 / L;
        f[0] += q.Px * (1 - s); f[3] += q.Px * s;
        if (truss) { f[1] += q.Py * (1 - s); f[4] += q.Py * s; }
        else {
          f[1] += q.Py * H0[0]; f[2] += q.Py * H0[1]; f[4] += q.Py * H0[2]; f[5] += q.Py * H0[3];
          if (q.Mz) {                                         // ngẫu lực: đạo hàm hàm dạng
            var s2 = s * s;
            f[1] += q.Mz * (-6 * s + 6 * s2) / L; f[2] += q.Mz * (1 - 4 * s + 3 * s2);
            f[4] += q.Mz * (6 * s - 6 * s2) / L; f[5] += q.Mz * (-2 * s + 3 * s2);
          }
        }
      }
    });
    return f;
  }
  /* Ngưng tụ tĩnh các bậc tự do xoay được giải phóng (khớp ở đầu thanh) */
  function condense(k, f, rel) {
    if (!rel.length) return { k: k, f: f };
    var keep = [0, 1, 2, 3, 4, 5].filter(function (i) { return rel.indexOf(i) < 0; });
    var Kbb = rel.map(function (r) { return rel.map(function (c) { return k[r][c]; }); });
    var K = zeros(6, 6), F = zeros(6);
    // giải Kbb X = [Kba | fb]
    var cols = keep.map(function (c) { return rel.map(function (r) { return k[r][c]; }); });
    var X = cols.map(function (col) { return solveLin(Kbb, col) || col.map(function () { return 0; }); });
    var xf = solveLin(Kbb, rel.map(function (r) { return f[r]; })) || rel.map(function () { return 0; });
    keep.forEach(function (i, ii) {
      keep.forEach(function (j, jj) {
        var s = k[i][j];
        rel.forEach(function (r, rr) { s -= k[i][r] * X[jj][rr]; });
        K[i][j] = s;
      });
      var t = f[i]; rel.forEach(function (r, rr) { t -= k[i][r] * xf[rr]; }); F[i] = t;
    });
    return { k: K, f: F };
  }
  function Tmat(c, s) {
    var T = zeros(6, 6);
    [0, 3].forEach(function (o) { T[o][o] = c; T[o][o + 1] = s; T[o + 1][o] = -s; T[o + 1][o + 1] = c; T[o + 2][o + 2] = 1; });
    return T;
  }
  function mul(A, x) { return A.map(function (r) { return r.reduce(function (s, v, j) { return s + v * x[j]; }, 0); }); }
  function mulT(A, x) { var n = A[0].length, y = zeros(n); A.forEach(function (r, i) { for (var j = 0; j < n; j++) y[j] += r[j] * x[i]; }); return y; }
  function TtKT(T, k) {
    var n = 6, R = zeros(n, n), KT = zeros(n, n), i, j, m;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var s = 0; for (m = 0; m < n; m++) s += k[i][m] * T[m][j]; KT[i][j] = s; }
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var t = 0; for (m = 0; m < n; m++) t += T[m][i] * KT[m][j]; R[i][j] = t; }
    return R;
  }

  var SUP = { pin: [1, 1, 0], roller: [0, 1, 0], rollerX: [1, 0, 0], fixed: [1, 1, 1], guide: [1, 0, 1], guideY: [0, 1, 1], free: [0, 0, 0] };

  function solve(model) {
    var nodes = model.nodes, nn = nodes.length, nd = 3 * nn;
    var K = zeros(nd, nd), F = zeros(nd), Ksp = zeros(nd);
    var mems = (model.members || []).map(function (m, idx) {
      var a = nodes[m.i], b = nodes[m.j], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
      var truss = m.type === 'truss';
      var EI = m.EI != null ? +m.EI : (model.EI != null ? +model.EI : 1e4), EA = m.EA != null ? +m.EA : (model.EA != null ? +model.EA : (truss ? 1e5 : 1e7));
      var o = { i: m.i, j: m.j, L: L, c: dx / L, s: dy / L, truss: truss, EI: EI, EA: EA, hinge: m.hinge || [false, false], idx: idx };
      o.ml = memberLoadsLocal(o, model.loads || [], idx);
      var k = localK(EA, EI, L, truss), feq = equivLocal(L, o.ml, truss);
      (model.loads || []).forEach(function (ld) { if (ld.m === idx && ld.t === 'dL') { var p = EA * (+ld.d || 0) / L; feq[0] -= p; feq[3] += p; } });
      var rel = [];
      if (!truss) { if (o.hinge[0]) rel.push(2); if (o.hinge[1]) rel.push(5); }
      var cd = condense(k, feq, rel);
      o.k = cd.k; o.feq = cd.f; o.k0 = k; o.feq0 = feq; o.rel = rel;
      o.T = Tmat(o.c, o.s);
      var Kg = TtKT(o.T, o.k), Fg = mulT(o.T, o.feq), dofs = [3 * m.i, 3 * m.i + 1, 3 * m.i + 2, 3 * m.j, 3 * m.j + 1, 3 * m.j + 2];
      o.dofs = dofs;
      for (var r = 0; r < 6; r++) { F[dofs[r]] += Fg[r]; for (var c = 0; c < 6; c++) K[dofs[r]][dofs[c]] += Kg[r][c]; }
      return o;
    });
    (model.loads || []).forEach(function (ld) {
      if (ld.t === 'P') { F[3 * ld.n] += +ld.Fx || 0; F[3 * ld.n + 1] += +ld.Fy || 0; F[3 * ld.n + 2] += +ld.Mz || 0; }
    });
    var fixedDof = zeros(nd), presc = zeros(nd), supAt = {};
    (model.supports || []).forEach(function (sp) {
      var base = SUP[sp.type] || [0, 0, 0], u = [sp.ux != null ? sp.ux : base[0], sp.uy != null ? sp.uy : base[1], sp.rz != null ? sp.rz : base[2]];
      var kk = [sp.kx || 0, sp.ky || 0, sp.kr || 0], pd = [sp.dx || 0, sp.dy || 0, sp.dr || 0];
      for (var q = 0; q < 3; q++) {
        var d = 3 * sp.n + q;
        if (u[q]) { fixedDof[d] = 1; presc[d] = pd[q]; }
        if (kk[q]) { K[d][d] += kk[q]; Ksp[d] += kk[q]; }
      }
      supAt[sp.n] = sp;
    });
    // nút chỉ nối với thanh dàn hoặc đầu khớp: khoá xoay (không ảnh hưởng nội lực)
    var rotStiff = zeros(nn);
    mems.forEach(function (o) { if (o.truss) return; if (!o.hinge[0]) rotStiff[o.i] = 1; if (!o.hinge[1]) rotStiff[o.j] = 1; });
    var autoFix = zeros(nd);
    for (var n = 0; n < nn; n++) if (!rotStiff[n] && !fixedDof[3 * n + 2] && !Ksp[3 * n + 2]) { autoFix[3 * n + 2] = 1; }
    var free = [];
    for (var d = 0; d < nd; d++) if (!fixedDof[d] && !autoFix[d]) free.push(d);
    var Kff = free.map(function (r) { return free.map(function (c) { return K[r][c]; }); });
    var rhs = free.map(function (r) { var s = F[r]; for (var c = 0; c < nd; c++) if (fixedDof[c] && presc[c]) s -= K[r][c] * presc[c]; return s; });
    var x = free.length ? solveLin(Kff, rhs) : [];
    if (!x) return { ok: false, unstable: true };
    var D = zeros(nd);
    for (d = 0; d < nd; d++) if (fixedDof[d]) D[d] = presc[d];
    free.forEach(function (r, i) { D[r] = x[i]; });
    // phản lực
    var R = [];
    for (n = 0; n < nn; n++) R.push(null);
    Object.keys(supAt).forEach(function (key) {
      var nI = +key, r = [0, 0, 0];
      for (var q = 0; q < 3; q++) {
        var dd = 3 * nI + q;
        if (fixedDof[dd]) { var s = -F[dd]; for (var c = 0; c < nd; c++) s += K[dd][c] * D[c]; r[q] = s; }
        else if (Ksp[dd]) r[q] = -Ksp[dd] * D[dd];
      }
      R[nI] = r;
    });
    // nội lực thanh
    mems.forEach(function (o) {
      var dg = o.dofs.map(function (q) { return D[q]; }), dl = mul(o.T, dg);
      // khôi phục xoay đầu khớp (giải phóng) để vẽ biến dạng
      if (o.rel.length) {
        var keep = [0, 1, 2, 3, 4, 5].filter(function (i) { return o.rel.indexOf(i) < 0; });
        var Kbb = o.rel.map(function (r) { return o.rel.map(function (c) { return o.k0[r][c]; }); });
        var rhs2 = o.rel.map(function (r) { var s = o.feq0[r]; keep.forEach(function (c) { s -= o.k0[r][c] * dl[c]; }); return s; });
        var xr = solveLin(Kbb, rhs2) || rhs2.map(function () { return 0; });
        o.rel.forEach(function (r, rr) { dl[r] = xr[rr]; });
      }
      var f = mul(o.k0, dl).map(function (v, i) { return v - o.feq0[i]; });
      o.dl = dl; o.f = f;
      buildFns(o);
    });
    var res = { ok: true, unstable: false, d: [], R: R, mem: mems, model: model };
    for (n = 0; n < nn; n++) res.d.push([D[3 * n], D[3 * n + 1], D[3 * n + 2]]);
    return res;
  }

  /* Hàm nội lực và độ võng dọc thanh, tính từ lực đầu i và tải trên thanh */
  function buildFns(o) {
    var L = o.L, f = o.f, ml = o.ml;
    function loadsUpTo(x) {               // tổng lực dọc, ngang và mômen (quanh x) của tải trên đoạn [0, x]
      var sx = 0, sy = 0, sm = 0;
      ml.forEach(function (q) {
        if (q.k === 'q') {
          var a = Math.max(0, q.a), b = Math.min(x, q.b);
          if (b <= a) return;
          for (var g = 0; g < GP.length; g++) {
            var t = (a + b) / 2 + (b - a) / 2 * GP[g][0], wt = (b - a) / 2 * GP[g][1], u = (t - q.a) / ((q.b - q.a) || 1);
            var px = q.px1 + (q.px2 - q.px1) * u, py = q.py1 + (q.py2 - q.py1) * u;
            sx += px * wt; sy += py * wt; sm += py * (x - t) * wt;
          }
        } else if (q.a < x - 1e-12 || (q.a <= 1e-12 && x > 0)) { sx += q.Px; sy += q.Py; sm += q.Py * (x - q.a) - (q.Mz || 0); }
      });
      return [sx, sy, sm];
    }
    o.N = function (x) { return -f[0] - loadsUpTo(x)[0]; };
    o.V = function (x) { return f[1] + loadsUpTo(x)[1]; };
    o.M = function (x) { var l = loadsUpTo(x); return -f[2] + f[1] * x + l[2]; };
    // độ võng: v = nội suy tuyến tính + w, w'' = M/EI, w(0) = w(L) = 0 (đúng cả khi có khớp)
    var n = 60, xs = [], Ms = [], w = [], th = [0];
    for (var i = 0; i <= n; i++) { var x = L * i / n; xs.push(x); Ms.push(o.M(x)); }
    var EI = o.truss ? Infinity : o.EI, h = L / n;
    for (i = 1; i <= n; i++) th.push(th[i - 1] + (Ms[i - 1] + Ms[i]) / 2 / EI * h);
    w.push(0);
    for (i = 1; i <= n; i++) w.push(w[i - 1] + (th[i - 1] + th[i]) / 2 * h);
    var corr = w[n] / L;
    var v1 = o.dl[1], v2 = o.dl[4], u1 = o.dl[0], u2 = o.dl[3];
    o.samples = xs.map(function (x, k) {
      var lin = v1 + (v2 - v1) * x / L;
      return { x: x, M: Ms[k], v: o.truss ? lin : lin + w[k] - corr * x, u: u1 + (u2 - u1) * x / L };
    });
    o.v = function (x) { var k = Math.max(0, Math.min(n, Math.round(x / L * n))); return o.samples[k].v; };
    o.u = function (x) { return u1 + (u2 - u1) * x / L; };
  }

  /* Lấy mẫu một hàm nội lực trên thanh, kèm các điểm nhảy (lực tập trung) để biểu đồ đứng thẳng */
  function sampleFn(o, key, n) {
    n = n || 60;
    var xs = [], i, L = o.L, eps = L * 1e-6;
    for (i = 0; i <= n; i++) xs.push(L * i / n);
    o.ml.forEach(function (q) { if (q.k === 'P') { xs.push(Math.max(0, q.a - eps), Math.min(L, q.a + eps)); } else { [q.a, q.b].forEach(function (a) { if (a > 0 && a < L) xs.push(a); }); } });
    xs.sort(function (a, b) { return a - b; });
    return xs.map(function (x) { return [x, o[key](x)]; });
  }
  function extremes(res, key) {
    var best = { max: -Infinity, min: Infinity };
    res.mem.forEach(function (o, mi) {
      if (o.truss && key !== 'N') return;
      sampleFn(o, key, 120).forEach(function (p) {
        if (p[1] > best.max) { best.max = p[1]; best.maxAt = [mi, p[0]]; }
        if (p[1] < best.min) { best.min = p[1]; best.minAt = [mi, p[0]]; }
      });
    });
    return best;
  }

  GW.Frame = { solve: solve, sample: sampleFn, extremes: extremes, solveLin: solveLin, SUP: SUP };

  /* ---------- vẽ ---------- */
  function fmt(x, d) { return GW.fmt ? GW.fmt(x, d) : (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toString().replace('.', ','); }
  function nice(x) { var a = Math.abs(x); return fmt(x, a >= 100 ? 0 : a >= 10 ? 1 : 2); }

  /* Vẽ mô hình và kết quả lên bảng. opts: { size: kích thước gối (đơn vị bản vẽ), diagram: 'M'|'V'|'N'|'def'|'none', scale (tỷ lệ biểu đồ, đơn vị bản vẽ cho giá trị lớn nhất),
     defScale, showLoads, showReactions, labels: ['A','B',…], values (ghi giá trị cực trị), memberColor(mi),
     mTension (mặc định true: biểu đồ M vẽ về phía thớ căng; false: M dương vẽ về phía +y của thanh) }
     Biểu đồ V, N: giá trị dương vẽ về phía +y cục bộ của thanh (phía trên với thanh nằm ngang đi trái → phải). */
  GW.drawFrame = function (board, C, model, res, opts) {
    opts = opts || {};
    var Mh = GW.mech(board, C), sz = opts.size || 0.35, nodes = model.nodes;
    var diag = opts.diagram || 'none';
    // biểu đồ
    if (res && res.ok && (diag === 'M' || diag === 'V' || diag === 'N')) {
      var ext = extremes(res, diag), big = Math.max(Math.abs(ext.max), Math.abs(ext.min)), seenLab = [];
      var ref = 0; (model.loads || []).forEach(function (l) { ['Fx', 'Fy', 'Mz', 'P', 'w', 'w2', 'M'].forEach(function (k) { if (l[k]) ref = Math.max(ref, Math.abs(+l[k])); }); });
      var tiny = big < 1e-7 * Math.max(ref, 1);                 // nội lực ≈ 0 (vd vòm, dây theo đường áp lực): không phóng nhiễu số
      if (tiny) big = 1;
      var sc = (opts.scale || 1) / (big || 1);
      var col = diag === 'M' ? C.blue : diag === 'V' ? C.orange : C.purple, fill = diag === 'M' ? C.fillBlue : diag === 'V' ? C.fillOrange : C.fillPurple;
      res.mem.forEach(function (o, mi) {
        if (o.truss && diag !== 'N') return;
        var a = nodes[o.i], nx = -o.s, ny = o.c, sgn = diag === 'M' ? (opts.mTension === false ? 1 : -1) : 1;   // mặc định: M vẽ về phía thớ căng
        var pts = sampleFn(o, diag, 60), poly = [[a[0], a[1]]];
        if (o.truss) {   // dàn: dải màu theo lực dọc
          var Nv = o.N(o.L / 2), b = nodes[o.j];
          Mh.line(a, b, { color: Nv >= 0 ? C.orange : C.blue, width: 2 + 5 * Math.abs(Nv) / big });
          if (opts.values !== false && !tiny) Mh.text([(a[0] + b[0]) / 2 + nx * sz * 0.9, (a[1] + b[1]) / 2 + ny * sz * 0.9], nice(Nv), { color: Nv >= 0 ? C.orange : C.blue, size: 12 });
          return;
        }
        if (tiny) return;
        pts.forEach(function (p) { var x = a[0] + o.c * p[0], y = a[1] + o.s * p[0]; poly.push([x + nx * p[1] * sc * sgn, y + ny * p[1] * sc * sgn]); });
        var b2 = nodes[o.j]; poly.push([b2[0], b2[1]]);
        board.create('polygon', poly, { fixed: true, highlight: false, fillColor: fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [poly.slice(1, -1).map(function (p) { return p[0]; }), poly.slice(1, -1).map(function (p) { return p[1]; })], { strokeColor: col, strokeWidth: 2, fixed: true, highlight: false });
        if (opts.values !== false) {
          var mx = pts[0], mn = pts[0];
          pts.forEach(function (p) { if (p[1] > mx[1]) mx = p; if (p[1] < mn[1]) mn = p; });
          var lab = [pts[0], pts[pts.length - 1], mx, mn], seen = [];
          lab.forEach(function (p) {
            if (Math.abs(p[1]) < big * 0.04) return;
            var key = Math.round(p[1] * 100) + ':' + Math.round(p[0] / o.L * 10);
            if (seen.indexOf(key) >= 0) return; seen.push(key);
            var x = a[0] + o.c * p[0], y = a[1] + o.s * p[0], off = p[1] * sc * sgn + (p[1] * sgn >= 0 ? 1 : -1) * sz * 0.7;
            var tx = x + nx * off, ty = y + ny * off, txt = nice(p[1]);
            if (seenLab.some(function (q) { return q[2] === txt && Math.hypot(q[0] - tx, q[1] - ty) < sz * 2.5; })) return;   // cùng giá trị ở hai đầu thanh gặp nhau tại nút
            seenLab.push([tx, ty, txt]);
            Mh.text([tx, ty], txt, { color: col, size: 12 });
          });
        }
      });
    }
    // thanh
    var def = res && res.ok && diag === 'def';
    var dsc = 0;
    if (def) {
      var vm = 0;
      res.mem.forEach(function (o) { o.samples.forEach(function (s) { vm = Math.max(vm, Math.abs(s.v), Math.abs(s.u)); }); });
      res.d.forEach(function (d) { vm = Math.max(vm, Math.abs(d[0]), Math.abs(d[1])); });
      dsc = vm ? (opts.defScale || 0.8) / vm : 0;
    }
    (model.members || []).forEach(function (m, mi) {
      var a = nodes[m.i], b = nodes[m.j], tr = m.type === 'truss';
      Mh.line(a, b, { color: opts.memberColor ? opts.memberColor(mi) : C.text, width: tr ? 2.5 : 4, dash: def ? 2 : 0 });
      if (m.hinge) [0, 1].forEach(function (e) { if (m.hinge[e]) { var p = e ? b : a, q = e ? a : b, L = Math.hypot(q[0] - p[0], q[1] - p[1]); Mh.dot([p[0] + (q[0] - p[0]) / L * sz * 0.35, p[1] + (q[1] - p[1]) / L * sz * 0.35], { size: 3.5, fill: C.bg }); } });
      if (def) {
        var o = res.mem[mi], nx = -o.s, ny = o.c, xs = [], ys = [];
        o.samples.forEach(function (s) { xs.push(a[0] + o.c * (s.x + s.u * dsc) + nx * s.v * dsc); ys.push(a[1] + o.s * (s.x + s.u * dsc) + ny * s.v * dsc); });
        board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      }
      if (opts.memberLabels) { var mlab = opts.memberLabels[mi]; if (mlab) { var L2 = Math.hypot(b[0] - a[0], b[1] - a[1]); Mh.text([(a[0] + b[0]) / 2 - (b[1] - a[1]) / L2 * sz * 0.8, (a[1] + b[1]) / 2 + (b[0] - a[0]) / L2 * sz * 0.8], mlab, { color: C.muted, size: 12 }); } }
    });
    // gối
    (model.supports || []).forEach(function (sp) {
      var p = nodes[sp.n];
      if (sp.type === 'pin') Mh.pin(p, sz);
      else if (sp.type === 'roller') Mh.roller(p, sz);
      else if (sp.type === 'rollerX') drawRollerX(Mh, board, C, p, sz, sp.side || -1);
      else if (sp.type === 'fixed' || sp.type === 'guide') drawFixed(Mh, C, p, sz, sp.dir || [0, -1], sp.type === 'guide');
      if (sp.ky || sp.kx) { Mh.text([p[0] + sz * 1.6, p[1] - sz], 'k', { color: C.muted, size: 13 }); }
    });
    // nút
    nodes.forEach(function (p, i) {
      if (opts.dots !== false) Mh.dot(p, { size: 2.5, fill: C.bg });
      if (opts.labels && opts.labels[i]) { var off = (opts.labelOff && opts.labelOff[i]) || [-0.6, 0.6]; Mh.text([p[0] + off[0] * sz, p[1] + off[1] * sz], opts.labels[i], { size: 14 }); }
    });
    // tải
    if (opts.showLoads !== false) drawLoads(board, C, Mh, model, res, opts, sz);
    // phản lực
    if (res && res.ok && opts.showReactions) {
      res.R.forEach(function (r, n) {
        if (!r) return; var p = nodes[n], L = sz * 2.6;
        if (Math.abs(r[1]) > 1e-6) { var up = r[1] > 0; Mh.force([p[0], p[1] - sz * 1.6 - (up ? L : 0)], [p[0], p[1] - sz * 1.6 - (up ? 0 : L)], nice(Math.abs(r[1])), { color: C.green, width: 2.5, labelAt: [p[0] + sz * 1.1, p[1] - sz * 1.6 - L * 0.6], fontSize: 12 }); }
        if (Math.abs(r[0]) > 1e-6) { var rt = r[0] > 0; Mh.force([p[0] - sz * 1.2 - (rt ? L : 0), p[1] - sz * 0.6], [p[0] - sz * 1.2 - (rt ? 0 : L), p[1] - sz * 0.6], nice(Math.abs(r[0])), { color: C.green, width: 2.5, labelAt: [p[0] - sz * 1.2 - L * 0.5, p[1] - sz * 0.05], fontSize: 12 }); }
        if (Math.abs(r[2]) > 1e-6) { Mh.text([p[0] + sz * 1.3, p[1] + sz * 0.6], (r[2] > 0 ? '↺ ' : '↻ ') + nice(Math.abs(r[2])), { color: C.green, size: 12 }); }
      });
    }
  };
  function drawFixed(Mh, C, p, s, dir, guide) {
    var d = dir, t = [-d[1], d[0]], a = [p[0] + t[0] * s * 1.4, p[1] + t[1] * s * 1.4], b = [p[0] - t[0] * s * 1.4, p[1] - t[1] * s * 1.4];
    if (guide) { a = [a[0] + d[0] * s * 0.5, a[1] + d[1] * s * 0.5]; b = [b[0] + d[0] * s * 0.5, b[1] + d[1] * s * 0.5]; Mh.line(p, [p[0] + d[0] * s * 0.5, p[1] + d[1] * s * 0.5], { width: 2 }); }
    Mh.hatch(a, b, d, s * 0.6, 7);
  }
  function drawRollerX(Mh, board, C, p, s, side) {
    var q = [p[0] + side * s * 1.1, p[1]];
    Mh.poly([[p[0], p[1]], [q[0], p[1] - s], [q[0], p[1] + s]], { fill: C.bg, color: C.text });
    Mh.hatch([q[0] + side * s * 0.35, p[1] - s * 1.4], [q[0] + side * s * 0.35, p[1] + s * 1.4], [side, 0], s * 0.5, 6);
  }
  function drawLoads(board, C, Mh, model, res, opts, sz) {
    var nodes = model.nodes, Lf = sz * 3.2, mx = 0;
    (model.loads || []).forEach(function (ld) { if (ld.t === 'P') mx = Math.max(mx, Math.abs(ld.Fx || 0), Math.abs(ld.Fy || 0)); if (ld.t === 'Pm' || ld.t === 'Pg') mx = Math.max(mx, Math.abs(ld.P || 0), Math.abs(ld.Fx || 0), Math.abs(ld.Fy || 0)); });
    function arrowTo(p, dx, dy, mag, label) {
      if (!mag) return;
      var len = Lf * (0.55 + 0.45 * Math.abs(mag) / (mx || 1)), L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      var px = -uy, py = ux; if (py < 0 || (py === 0 && px < 0)) { px = -px; py = -py; }   // nhãn lệch sang bên (phía trên với lực ngang) để không đè thân mũi tên
      Mh.force([p[0] - ux * (len + sz * 0.15), p[1] - uy * (len + sz * 0.15)], [p[0] - ux * sz * 0.15, p[1] - uy * sz * 0.15], label, { labelAt: [p[0] - ux * (len * 0.6 + sz * 0.15) + px * sz * 0.6, p[1] - uy * (len * 0.6 + sz * 0.15) + py * sz * 0.6], fontSize: 13 });
    }
    (model.loads || []).forEach(function (ld) {
      var lab = ld.label != null ? ld.label : null;
      if (ld.t === 'P') {
        var p = nodes[ld.n];
        if (ld.Fx) arrowTo(p, ld.Fx, 0, ld.Fx, lab != null ? lab : nice(Math.abs(ld.Fx)));
        if (ld.Fy) arrowTo(p, 0, ld.Fy, ld.Fy, lab != null ? (ld.Fx ? null : lab) : nice(Math.abs(ld.Fy)));
        if (ld.Mz) Mh.text([p[0] + sz, p[1] + sz], (ld.Mz > 0 ? '↺ ' : '↻ ') + (lab != null ? lab : nice(Math.abs(ld.Mz))), { color: C.red, size: 14 });
        return;
      }
      var m = model.members[ld.m]; if (!m) return;
      var a = nodes[m.i], b = nodes[m.j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = (b[0] - a[0]) / L, s = (b[1] - a[1]) / L;
      if (ld.t === 'Pm' || ld.t === 'Pg' || ld.t === 'Mm') {
        var q = [a[0] + c * ld.a, a[1] + s * ld.a];
        if (ld.t === 'Mm') { Mh.text([q[0], q[1] + sz], (ld.M > 0 ? '↺ ' : '↻ ') + (lab != null ? lab : nice(Math.abs(ld.M))), { color: C.red, size: 14 }); return; }
        if (ld.t === 'Pm') { if (ld.P) arrowTo(q, -s * ld.P, c * ld.P, ld.P, lab != null ? lab : nice(Math.abs(ld.P))); }
        else { if (ld.Fy) arrowTo(q, 0, ld.Fy, ld.Fy, lab != null ? lab : nice(Math.abs(ld.Fy))); if (ld.Fx) arrowTo(q, ld.Fx, 0, ld.Fx, ld.Fy ? null : (lab != null ? lab : nice(Math.abs(ld.Fx)))); }
        return;
      }
      if (ld.t === 'w' || ld.t === 'wg' || ld.t === 'wx') {
        var w1 = +ld.w || 0, w2 = ld.w2 != null ? +ld.w2 : w1; if (!w1 && !w2) return;
        var x1 = ld.a != null ? ld.a : 0, x2 = ld.b != null ? ld.b : L, n = Math.max(3, Math.round((x2 - x1) / (sz * 1.6)));
        var dir, wm = Math.max(Math.abs(w1), Math.abs(w2));
        if (ld.t === 'w') dir = [-s, c]; else if (ld.t === 'wg') dir = [0, -1]; else dir = [1, 0];
        var sign = ld.t === 'w' ? -1 : 1;     // 'w' dương theo +y cục bộ: mũi tên hướng theo +y, đuôi ở phía −y? vẽ đuôi phía ngược hướng lực
        var hh = sz * 2.2, top = [];
        for (var i = 0; i <= n; i++) {
          var x = x1 + (x2 - x1) * i / n, w = w1 + (w2 - w1) * i / n, pt = [a[0] + c * x, a[1] + s * x];
          var fx = dir[0] * (ld.t === 'w' ? Math.sign(w) || 1 : Math.sign(w) || 1), fy = dir[1] * (Math.sign(w) || 1);
          var len = hh * (0.25 + 0.75 * Math.abs(w) / wm), tail = [pt[0] - fx * (len + sz * 0.1), pt[1] - fy * (len + sz * 0.1)];
          top.push(tail);
          if (Math.abs(w) > wm * 0.02) board.create('arrow', [tail, [pt[0] - fx * sz * 0.1, pt[1] - fy * sz * 0.1]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1.5, lastArrow: { type: 2, size: 3 } });
        }
        board.create('curve', [top.map(function (p) { return p[0]; }), top.map(function (p) { return p[1]; })], { strokeColor: C.red, strokeWidth: 1.5, fixed: true, highlight: false });
        var mid = top[Math.floor(top.length / 2)], ex = top[top.length - 1][0] - top[0][0], ey = top[top.length - 1][1] - top[0][1], el = Math.hypot(ex, ey) || 1;
        var lx = mid[0] - ey / el * sz * 0.7 * (ld.t === 'wx' ? -1 : 1), ly = mid[1] + ex / el * sz * 0.7 * (ld.t === 'wx' ? -1 : 1);
        if (ld.t === 'wg' || (ld.t === 'w' && Math.abs(s) < 0.3)) { lx = mid[0]; ly = Math.max.apply(null, top.map(function (p) { return p[1]; })) + sz * 0.6; }
        Mh.text([lx, ly], lab != null ? lab : (w2 !== w1 ? nice(Math.abs(w1)) + '…' + nice(Math.abs(w2)) : nice(Math.abs(w1))) + ' kN/m', { color: C.red, size: 13 });
        void sign;
      }
    });
  }
})();
