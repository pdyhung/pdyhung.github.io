/* ch02_chung.js — Phần dùng chung của các widget Chương 2 (giàn phẳng). Nạp sau 'co', 'kc'. */
(function (root) {
  'use strict';
  var CH = {};
  /* Phân loại giàn bằng hạng ma trận cân bằng → {m, r, j, hang, trang: 'thieu'|'bienhinh'|'sieutinh'|'tinhdinh'} */
  CH.phanLoai = function (T, KC) {
    var nm = Object.keys(T.nodes), cot = [], j = nm.length, m = T.members.length;
    T.members.forEach(function (mm) {
      var e = KC.ends(mm), p = T.nodes[e[0]], q = T.nodes[e[1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), v = new Array(2 * j).fill(0);
      [0, 1].forEach(function (i) { v[nm.indexOf(e[0]) * 2 + i] += (q[i] - p[i]) / l; v[nm.indexOf(e[1]) * 2 + i] -= (q[i] - p[i]) / l; });
      cot.push(v);
    });
    var r = 0;
    Object.keys(T.supports).forEach(function (k) { T.supports[k].forEach(function (s) { var v = new Array(2 * j).fill(0); v[nm.indexOf(k) * 2 + (s === 'x' ? 0 : 1)] = 1; cot.push(v); r++; }); });
    var R = cot.map(function (c) { return c.slice(); }), hang = 0, i, a, b, p, t;
    for (i = 0; i < 2 * j && hang < R.length; i++) {
      for (p = hang, a = hang + 1; a < R.length; a++) if (Math.abs(R[a][i]) > Math.abs(R[p][i])) p = a;
      if (Math.abs(R[p][i]) < 1e-8) continue;
      t = R[hang]; R[hang] = R[p]; R[p] = t;
      for (a = hang + 1; a < R.length; a++) { t = R[a][i] / R[hang][i]; for (b = i; b < 2 * j; b++) R[a][b] -= t * R[hang][b]; }
      hang++;
    }
    var trang = m + r < 2 * j ? 'thieu' : hang < 2 * j ? 'bienhinh' : m + r > 2 * j ? 'sieutinh' : 'tinhdinh';
    return { m: m, r: r, j: j, hang: hang, trang: trang };
  };
  if (typeof document !== 'undefined') {
    /* Bảng vẽ 2D có khung nhìn luôn NỚI theo tỉ lệ khung vẽ (không cắt mất hình ở màn hẹp hay rộng) */
    CH.board = function (ui, opts) {
      var goc = opts.bbox.slice(), bbox = goc.slice();
      function no() {
        var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(520, Math.round(w * 0.72))), a = w / h;
        var W = goc[2] - goc[0], H = goc[1] - goc[3], W2 = Math.max(W, H * a), H2 = Math.max(H, W / a), cx = (goc[0] + goc[2]) / 2, cy = (goc[1] + goc[3]) / 2;
        bbox[0] = cx - W2 / 2; bbox[1] = cy + H2 / 2; bbox[2] = cx + W2 / 2; bbox[3] = cy - H2 / 2;
      }
      no(); new ResizeObserver(no).observe(ui.stage);
      return root.GeoWidget.board2d(ui, Object.assign({}, opts, { bbox: bbox }));
    };
    /* Vẽ giàn: get() → {T, N (hoặc null), mo: [khóa thanh vẽ mờ], vang: [khóa thanh tô vàng]}; o: {keys, goi: cỡ gối, nhanThanh: bool, nhanNut: bool} */
    CH.ve = function (board, C, get, o) {
      o = o || {};
      var KC = root.KC, CO = root.CO;
      var seg = function (loc) {
        return function () {
          var s = get(); return s.T.members.map(function (m) { var e = KC.ends(m), k = e.join(''); return loc(s, k) ? [s.T.nodes[e[0]], s.T.nodes[e[1]]] : null; }).filter(Boolean);
        };
      };
      var an = function (s, k) { return s.an && s.an.indexOf(k) >= 0; }, mo = function (s, k) { return s.mo && s.mo.indexOf(k) >= 0; };
      var loai = function (s, k) { if (!s.N) return 'x'; var v = s.N[k]; return Math.abs(v) < 1e-6 ? 'z' : v > 0 ? 'k' : 'n'; };
      CO.draw(board, seg(function (s, k) { return s.vang && s.vang.indexOf(k) >= 0; }), { color: '#e0b020', width: 10 });
      CO.draw(board, seg(function (s, k) { return !an(s, k) && mo(s, k); }), { color: C.muted, width: 1.5, dash: 2 });
      [['x', C.text, 0], ['k', C.green, 0], ['n', C.red, 0], ['z', C.muted, 3]].forEach(function (d) {
        CO.draw(board, seg(function (s, k) { return !an(s, k) && !mo(s, k) && loai(s, k) === d[0]; }), { color: d[1], width: d[0] === 'z' ? 2 : 3.5, dash: d[2] });
      });
      var T0 = get().T;
      if (o.goi !== 0) Object.keys(T0.supports || {}).forEach(function (k) {
        CO.draw(board, function () { var T = get().T, u = T.supports[k]; if (!u) return []; return CO.shape[u.length > 1 ? 'pin' : 'roller'](T.nodes[k], o.goi || 0.5, u.length === 1 && u[0] === 'x' ? -90 : 0); }, { color: C.muted, width: 1.5 });
      });
      Object.keys(T0.nodes).forEach(function (k) {
        var p = function () { return get().T.nodes[k]; };
        CO.draw(board, function () { return CO.shape.circle(p(), 0.07); }, { color: C.text, fill: C.text, opacity: 1, width: 2 });
        if (o.nhanNut !== false) CO.text(board, function () { var q = p(), T = get().T, ys = Object.values(T.nodes).map(function (v) { return v[1]; }); var xs = Object.values(T.nodes).map(function (v) { return v[0]; }), phai = q[0] > (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2 + 1e-9; return [q[0] + (phai ? 0.34 : -0.38), q[1] + (q[1] >= (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2 ? 0.3 : -0.3)]; }, k, C.text, { fontSize: 15, cssStyle: 'font-weight:700' });
      });
      if (o.nhanThanh) T0.members.forEach(function (m) {
        var e = KC.ends(m), k = e.join('');
        [['k', C.green], ['n', C.red], ['z', C.muted]].forEach(function (d) {
          CO.text(board, function () { var T = get().T, a = T.nodes[e[0]], b = T.nodes[e[1]], xien = a[0] !== b[0] && a[1] !== b[1], w = xien ? 0.45 : 0.5, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; if (ny < 0) { nx = -nx; ny = -ny; } var h = xien ? 0.34 : a[1] === b[1] ? 0.22 : 0; return [a[0] + w * (b[0] - a[0]) + (xien ? h * nx : 0), a[1] + w * (b[1] - a[1]) + (xien ? h * ny : h)]; },
            function () { var s = get(); if (an(s, k) || mo(s, k) || loai(s, k) !== d[0]) return ''; return d[0] === 'z' ? '0' : CO.s(Math.abs(s.N[k]), 1) + (d[0] === 'k' ? ' (K)' : ' (N)'); }, d[1], { fontSize: 13, cssStyle: 'font-weight:600' });
        });
      });
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = CH; else root.CH02 = CH;
})(typeof window !== 'undefined' ? window : this);
