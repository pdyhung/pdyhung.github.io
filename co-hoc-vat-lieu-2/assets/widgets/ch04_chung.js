/* ch04_chung.js — Phần vẽ dùng chung của chương 4 (nạp sau 'co', 'vl', 'xo'). Đơn vị giao diện: L (m), D (mm), M và T (kN·m), G (GPa). */
(function () {
  'use strict';
  var Z = window.CH4 = {};
  Z.s = function (x, d) { return CO.s(Math.abs(x) < 0.0005 ? 0 : x, d == null ? 2 : d); };
  Z.deg = 180 / Math.PI;
  /* o: {L, D, d, G: mảng theo đoạn; M: [M0…Mn]; ngam} → {T (kN·m), tau (MPa), phi (rad tại nút), dphi, R, J (mm⁴)} */
  Z.tinh = function (o) {
    var k = XO.truc({ doan: o.L.map(function (L, i) { return { L: L * 1000, D: o.D[i], d: o.d ? o.d[i] : 0, G: (o.G ? o.G[i] : 80) * 1000 }; }), M: o.M.map(function (m) { return m * 1e6; }), ngam: o.ngam || 'trai' });
    return { T: k.T.map(function (x) { return x / 1e6; }), tau: k.tau, phi: k.phi, dphi: k.dphi, J: k.J, M: k.M.map(function (x) { return x / 1e6; }), R: k.R };
  };
  /* Hoành độ các nút trên đoạn [0; 10], mỗi đoạn tối thiểu 0,2 tổng */
  Z.X = function (L) {
    var tot = L.reduce(function (a, b) { return a + b; }, 0), l = L.map(function (x) { return Math.max(x / tot, 0.2); }), s = l.reduce(function (a, b) { return a + b; }, 0), X = [0];
    l.forEach(function (v, i) { X.push(X[i] + 10 * v / s); }); return X;
  };
  /* Vẽ trục + mômen ngoài + biểu đồ T (và φ nếu có). get() → {L, D, d, M (đủ n+1 nút, gồm phản lực), T, hl(i), phi (độ, n+1 nút) | null, x (hoành độ dò, m) | null} */
  Z.ve = function (board, C, get) {
    var m0 = get(), n = m0.L.length, y0 = 3, yT = -0.5, yP = -4.1, ten = ['A', 'B', 'C', 'D', 'E'], coPhi = !!m0.phi;
    var X = function () { return Z.X(get().L); };
    var R = function (i) { var m = get(), Dm = Math.max.apply(null, m.D); return 0.25 + 0.55 * m.D[i] / Math.max(Dm, 1); };
    var seg = function (i) {
      var g = function () { var x = X(); return XO.shape.tru(x[i], x[i + 1], R(i), { y: y0 }); };
      CO.draw(board, function () { return get().hl && get().hl(i) ? [] : g().than; }, { color: C.text, width: 0, fill: C.muted, opacity: 0.18 });
      CO.draw(board, function () { return get().hl && get().hl(i) ? g().than : []; }, { color: C.red, width: 0, fill: C.red, opacity: 0.35 });
      CO.draw(board, function () { return g().vien; }, { color: C.text, width: 1.6 });
      CO.draw(board, function () { var m = get(); if (!m.d || !(m.d[i] > 0)) return []; var x = X(), r = R(i) * m.d[i] / m.D[i]; return [[[x[i], y0 + r], [x[i + 1], y0 + r]], [[x[i], y0 - r], [x[i + 1], y0 - r]]]; }, { color: C.muted, width: 1.2, dash: 2 });
      CO.text(board, function () { var x = X(); return [(x[i] + x[i + 1]) / 2 - 0.12, y0]; }, function () { var m = get(); return '⌀' + Z.s(m.D[i], 0); }, C.text, { fontSize: 13 });
    };
    for (var i = 0; i < n; i++) seg(i);
    CO.draw(board, function () { var r = 1.0, L = [[[-0.2, y0 - r], [-0.2, y0 + r]]], k; for (k = 0; k < 7; k++) { var y = y0 - r + k * r / 3; L.push([[-0.2, y], [-0.5, y - 0.25]]); } return L; }, { color: C.muted, width: 1.6 });
    var node = function (j) {
      var rr = function () { return Math.max(R(Math.max(0, j - 1)), R(Math.min(n - 1, j))) + 0.3; };
      var x = function () { return X()[j] + (j === n ? 0.12 : 0); };
      CO.draw(board, function () { var v = get().M[j]; return Math.abs(v) < 1e-9 ? [] : XO.shape.mm(x(), rr(), v, { y: y0 }); }, { color: C.purple, width: 2.6 });
      CO.text(board, function () { return [x(), y0 + rr() + 0.45]; }, function () { var v = get().M[j]; return Math.abs(v) < 1e-9 ? '' : Z.s(Math.abs(v)); }, C.purple, { fontSize: 14 });
    };
    for (var j = 1; j <= n; j++) node(j);
    for (var k = 0; k <= n; k++) (function (k) { CO.text(board, function () { return [X()[k] - 0.38, y0 - 1.3]; }, ten[k], C.text, { fontSize: 14 }); })(k);
    var bd = function (yb, mau, vals, tenTruc, dang) {
      var h = function (v) { var a = vals().map(Math.abs), mx = Math.max.apply(null, a.concat([1e-9])); return yb + 1.1 * v / mx; };
      CO.draw(board, [[[-0.2, yb], [10.6, yb]]], { color: C.text, width: 1.2 });
      CO.text(board, [-0.8, yb], tenTruc, mau, { fontSize: 15 });
      CO.draw(board, function () {
        var x = X(), v = vals(), L = [], i;
        if (dang === 'bac') for (i = 0; i < n; i++) L.push([[x[i], yb], [x[i], h(v[i])], [x[i + 1], h(v[i])], [x[i + 1], yb]]);
        else L.push([[x[0], yb]].concat(v.map(function (a, i) { return [x[i], h(a)]; }), [[x[n], yb]]));
        return L;
      }, { color: mau, width: 2, fill: mau, opacity: 0.14 });
      var cnt = dang === 'bac' ? n : n + 1;
      for (var i = (dang === 'bac' ? 0 : 1); i < cnt; i++) (function (i) {
        CO.text(board, function () { var x = X(), v = vals()[i], px = dang === 'bac' ? (x[i] + x[i + 1]) / 2 : x[i] + (i === n ? 0.35 : 0); return [px, h(v) + (v < 0 ? -0.33 : 0.33)]; }, function () { return Z.s(vals()[i]); }, mau, { fontSize: 13 });
      })(i);
      return h;
    };
    bd(yT, C.purple, function () { return get().T; }, 'T', 'bac');
    var hp = coPhi ? bd(yP, C.green, function () { return get().phi; }, 'φ (°)', 'gay') : null;
    if (m0.x != null) {
      CO.draw(board, function () {
        var m = get(), x = X(), a = 0, i = 0; while (i < n - 1 && m.x > a + m.L[i]) a += m.L[i++];
        var p = x[i] + (x[i + 1] - x[i]) * Math.min(1, Math.max(0, (m.x - a) / m.L[i])); return [[[p, y0 + 1.1], [p, coPhi ? yP - 1.2 : yT - 1.2]]];
      }, { color: C.orange, width: 2, dash: 2 });
    }
  };
  /* Nút đặt sẵn: ds = [[tên, giá trị]] */
  Z.mau = function (ui, ds, on) { var row = ui.row('Bài toán mẫu'); ds.forEach(function (q) { ui.button(row, q[0], function () { on(q[1]); }, 'chip'); }); };
  /* ---- Hoạt hình: trục nằm ngang trên khung S; X: hoành độ nút, r: bán kính vẽ từng đoạn, y: cao độ tâm ---- */
  Z.anTruc = function (S, K, X, r, y, mau) {
    var o = [], i;
    for (i = 0; i < r.length; i++) {
      var g = XO.shape.tru(X[i], X[i + 1], r[i], { y: y });
      o.push(S.polygon(g.than[0].slice(0, -1), { width: 0, fill: (mau && mau[i]) || K.grey, fillOpacity: 0.25 }));
      o = o.concat(CO.anim(S, g.vien, { color: K.white, width: 2.5 }));
    }
    return o;
  };
  Z.anNgam = function (S, K, x, y, h) {
    var o = [S.segment([x, y - h], [x, y + h], { color: K.grey, width: 4 })];
    for (var k = 0; k < 7; k++) { var a = y - h + k * h / 3; o.push(S.segment([x, a], [x - 0.35, a - 0.3], { color: K.grey, width: 2 })); }
    return o;
  };
  Z.anMM = function (S, K, x, r, dau, y, mau) { return CO.anim(S, XO.shape.mm(x, r, dau, { y: y }), { color: mau || K.purple, width: 4 }); };
})();
