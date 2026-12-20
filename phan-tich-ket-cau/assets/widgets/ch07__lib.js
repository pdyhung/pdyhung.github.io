/* ch07__lib.js — Tiện ích chung cho chương 7 (phân tích gần đúng): tạo khung nhiều tầng nhiều nhịp,
   phương pháp cổng, phương pháp công xôn, vẽ biểu đồ mômen gần đúng chồng lên biểu đồ chính xác.
   Quy ước dấu giống bộ giải GeoWidget.Frame: cột vẽ từ chân lên đỉnh, dầm từ trái sang phải,
   M > 0 căng thớ phía −y cục bộ (dầm: thớ dưới; cột: thớ bên phải). */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});

  /* o: { ns: số tầng, nb: số nhịp, h: chiều cao tầng, b: nhịp (số hoặc mảng), F: [lực ngang tại sàn 1..ns] (kN, hướng +x, đặt ở nút trái),
          EIc, EIb, EA, kin: hệ số độ cứng cột giữa so với cột biên, base: 'fixed' | 'pin', wg: tải đứng đều trên dầm (tuỳ chọn) } */
  function frame(o) {
    var ns = o.ns, nb = o.nb, bw = Array.isArray(o.b) ? o.b : new Array(nb).fill(o.b), xs = [0];
    for (var j = 0; j < nb; j++) xs.push(xs[j] + bw[j]);
    var nodes = [], members = [], supports = [], loads = [], cols = [], girs = [];
    for (var k = 0; k <= ns; k++) for (var c = 0; c <= nb; c++) nodes.push([xs[c], k * o.h]);
    var id = function (k, c) { return k * (nb + 1) + c; };
    for (var s = 1; s <= ns; s++) for (c = 0; c <= nb; c++) { cols.push({ s: s, c: c, m: members.length }); members.push({ i: id(s - 1, c), j: id(s, c), EI: o.EIc * (c > 0 && c < nb && o.kin ? o.kin : 1), EA: o.EA }); }
    for (k = 1; k <= ns; k++) for (j = 0; j < nb; j++) { girs.push({ k: k, j: j, m: members.length, b: bw[j] }); members.push({ i: id(k, j), j: id(k, j + 1), EI: o.EIb, EA: o.EA }); }
    for (c = 0; c <= nb; c++) supports.push({ n: id(0, c), type: o.base || 'fixed', dir: [0, -1] });
    for (k = 1; k <= ns; k++) if (o.F[k - 1]) loads.push({ t: 'P', n: id(k, 0), Fx: o.F[k - 1], label: '', val: o.F[k - 1] });
    if (o.wg) girs.forEach(function (g) { loads.push({ t: 'wg', m: g.m, w: o.wg }); });
    return { nodes: nodes, members: members, supports: supports, loads: loads, EI: o.EIb, EA: o.EA, cols: cols, girs: girs, xs: xs, id: id, ns: ns, nb: nb, h: o.h };
  }

  /* Lực cắt cột đã biết (v[s][c]) → mômen dầm từ cân bằng nút, rồi lực cắt dầm, lực dọc cột.
     Trả về mảng theo thanh: { Mi, Mj, V, N } (quy ước bộ giải). */
  function finish(md, v, Ncol) {
    var ns = md.ns, nb = md.nb, h = md.h, res = [], Mg = {}, Vg = {};
    md.cols.forEach(function (cc) { var vv = v[cc.s][cc.c]; res[cc.m] = { Mi: -vv * h / 2, Mj: vv * h / 2, V: vv, N: 0, kind: 'col', s: cc.s, c: cc.c }; });
    for (var k = 1; k <= ns; k++) {
      var Mleft0 = 0;
      for (var c = 0; c < nb; c++) {
        var S = (v[k][c] * h + (k < ns ? v[k + 1][c] * h : 0)) / 2;   // tổng mômen hai đầu cột tại nút
        var MR = S - Mleft0;                                        // mômen đầu trái dầm bên phải nút
        Mg[k + ',' + c] = MR; Mleft0 = MR;
      }
    }
    md.girs.forEach(function (g) { var ML = Mg[g.k + ',' + g.j]; Vg[g.k + ',' + g.j] = -2 * ML / g.b; res[g.m] = { Mi: ML, Mj: -ML, V: -2 * ML / g.b, N: 0, kind: 'gir', k: g.k, j: g.j }; });
    if (!Ncol) {                                                    // lực dọc cột từ lực cắt dầm, đi từ mái xuống
      Ncol = {};
      for (c = 0; c <= nb; c++) {
        var Nabove = 0;
        for (k = ns; k >= 1; k--) {
          var VgR = c < nb ? Vg[k + ',' + c] : 0, VgL = c > 0 ? Vg[k + ',' + (c - 1)] : 0;
          var Nb = Nabove - VgR + VgL; Ncol[k + ',' + c] = Nb; Nabove = Nb;
        }
      }
    }
    md.cols.forEach(function (cc) { res[cc.m].N = Ncol[cc.s + ',' + cc.c]; });
    return res;
  }

  function storyShear(md, F) { var V = []; for (var s = 1; s <= md.ns; s++) { var t = 0; for (var k = s; k <= md.ns; k++) t += F[k - 1] || 0; V[s] = t; } return V; }

  /* Phương pháp cổng: khớp giữa cột, giữa dầm; cột biên chịu V/(2nb), cột giữa chịu V/nb. */
  function portal(md, F) {
    var V = storyShear(md, F), v = [];
    for (var s = 1; s <= md.ns; s++) { v[s] = []; for (var c = 0; c <= md.nb; c++) v[s][c] = V[s] / (2 * md.nb) * (c === 0 || c === md.nb ? 1 : 2); }
    return finish(md, v);
  }

  /* Phương pháp công xôn: khớp giữa cột, giữa dầm; lực dọc cột tỉ lệ khoảng cách tới trọng tâm (các cột cùng diện tích). */
  function cantilever(md, F) {
    var ns = md.ns, nb = md.nb, h = md.h, xs = md.xs, xbar = xs.reduce(function (a, b) { return a + b; }, 0) / xs.length;
    var I = xs.reduce(function (a, x) { return a + (x - xbar) * (x - xbar); }, 0), Ncol = {}, Vg = {}, Mg = {}, v = [];
    for (var s = 1; s <= ns; s++) {
      var ym = (s - 0.5) * h, Mot = 0;
      for (var k = s; k <= ns; k++) Mot += (F[k - 1] || 0) * (k * h - ym);
      for (var c = 0; c <= nb; c++) Ncol[s + ',' + c] = -Mot * (xs[c] - xbar) / I;
    }
    for (k = 1; k <= ns; k++) {
      var VgL = 0;
      for (c = 0; c < nb; c++) {
        var Na = k < ns ? Ncol[(k + 1) + ',' + c] : 0, Nb = Ncol[k + ',' + c];
        var VgR = Na - Nb + VgL; Vg[k + ',' + c] = VgR; VgL = VgR;
        Mg[k + ',' + c] = -VgR * (xs[c + 1] - xs[c]) / 2;
      }
    }
    // lực cắt cột từ cân bằng mômen nút, đi từ mái xuống
    for (s = 1; s <= ns; s++) v[s] = [];
    for (k = ns; k >= 1; k--) for (c = 0; c <= nb; c++) {
      var MR = c < nb ? Mg[k + ',' + c] : 0, ML0 = c > 0 ? Mg[k + ',' + (c - 1)] : 0, vab = k < ns ? v[k + 1][c] : 0;
      v[k][c] = (2 * (MR + ML0) - vab * h) / h;
    }
    var res = finish(md, v, Ncol);
    md.girs.forEach(function (g) { var ML = Mg[g.k + ',' + g.j]; res[g.m].Mi = ML; res[g.m].Mj = -ML; res[g.m].V = Vg[g.k + ',' + g.j]; });
    return res;
  }

  /* Vẽ biểu đồ mômen tuyến tính (gần đúng) chồng lên: cùng tỷ lệ sc (đơn vị bản vẽ / kN·m), về phía thớ căng */
  function drawLinearM(board, C, md, appr, sc, o) {
    o = o || {};
    var M = GW.mech(board, C);
    md.members.forEach(function (m, mi) {
      var a = appr[mi]; if (!a) return;
      var p = md.nodes[m.i], q = md.nodes[m.j], L = Math.hypot(q[0] - p[0], q[1] - p[1]), c = (q[0] - p[0]) / L, s = (q[1] - p[1]) / L, nx = -s, ny = c;
      var A = [p[0] - nx * a.Mi * sc, p[1] - ny * a.Mi * sc], B = [q[0] - nx * a.Mj * sc, q[1] - ny * a.Mj * sc];
      M.line(A, B, { color: o.color || C.orange, width: 2.2, dash: 2 });
      M.line(p, A, { color: o.color || C.orange, width: 1, dash: 1 }); M.line(q, B, { color: o.color || C.orange, width: 1, dash: 1 });
    });
  }

  /* Nhãn lực ngang đặt phía trên mũi tên (để không đè lên thân mũi tên) */
  function loadLabels(board, C, md, sz) {
    var M = GW.mech(board, C);
    md.loads.forEach(function (l) { if (l.t !== 'P' || !l.Fx) return; var p = md.nodes[l.n]; M.text([p[0] - sz * 2.2, p[1] + sz * 1.1], GW.fmt(Math.abs(l.Fx), 1) + ' kN', { color: C.red, size: 13 }); });
  }

  GW.ch07 = { loadLabels: loadLabels, frame: frame, portal: portal, cantilever: cantilever, storyShear: storyShear, drawLinearM: drawLinearM };
})();
