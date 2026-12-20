(function () {
  'use strict';
  /* Dàn có thanh chéo kép (chữ X) trong mỗi khoang: lời giải gần đúng (mỗi thanh chéo chịu nửa lực cắt, hoặc chỉ thanh chéo kéo làm việc)
     so với lời giải chính xác bằng bộ giải độ cứng. */
  GeoWidget.register('ch07_dan_cheo_kep', function (ui, el) {
    var D0 = { n: 3, d: 3, h: 4, P: 15, Q: 15, k: 1, ratio: 1, method: 'half', view: 'exact' };
    var st = JSON.parse(JSON.stringify(D0)), EA0 = 4e5;
    ui.select({ label: 'Giả thiết gần đúng', value: st.method, options: [['half', 'Mỗi thanh chéo chịu một nửa lực cắt'], ['tens', 'Thanh chéo nén bị bỏ qua (chỉ chịu kéo)']], onChange: function (v) { st.method = v; redraw(); } });
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; if (k === 'n' && st.k > v - 1) { st.k = v - 1; sl.k.set(st.k); } redraw(); } }); }
    S('n', 'Số khoang', 3, 6, 1, '');
    S('d', 'Chiều dài khoang d', 2, 5, 0.5, 'm', 1);
    S('h', 'Chiều cao dàn h', 2, 6, 0.5, 'm', 1);
    S('P', 'Lực P ở mỗi nút biên dưới', 0, 40, 1, 'kN');
    S('Q', 'Lực thêm Q', 0, 60, 1, 'kN');
    S('k', 'Q đặt tại nút biên dưới số', 1, 5, 1, '');
    S('ratio', 'EA thanh chéo / EA thanh biên', 0.1, 2, 0.1, '', 1);
    ui.select({ label: 'Hình vẽ', value: st.view, options: [['exact', 'Lực dọc chính xác'], ['appr', 'Lực dọc gần đúng']], onChange: function (v) { st.view = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['R', 'Phản lực R_trái / R_phải'], ['st', 'Lời giải chính xác']]);
    var tbl = document.createElement('div'); tbl.style.fontSize = '13px'; ui.side.appendChild(tbl);

    function geom() {
      var n = st.n, nodes = [], members = [], rise = [], fall = [], i;
      for (i = 0; i <= n; i++) nodes.push([i * st.d, 0]);
      for (i = 0; i <= n; i++) nodes.push([i * st.d, st.h]);
      var T = function (a, b, diag) { members.push({ i: a, j: b, type: 'truss', EA: diag ? st.ratio * EA0 : EA0 }); return members.length - 1; };
      for (i = 0; i < n; i++) T(i, i + 1);
      for (i = 0; i < n; i++) T(n + 1 + i, n + 2 + i);
      for (i = 0; i <= n; i++) T(i, n + 1 + i);
      for (i = 0; i < n; i++) { rise.push(T(i, n + 2 + i, 1)); fall.push(T(n + 1 + i, i + 1, 1)); }
      var loads = [];
      for (i = 1; i < n; i++) { var f = st.P + (i === Math.min(st.k, st.n - 1) ? st.Q : 0); if (f) loads.push({ t: 'P', n: i, Fy: -f, label: GeoWidget.fmt(f, 0) }); }
      return { nodes: nodes, members: members, supports: [{ n: 0, type: 'pin' }, { n: n, type: 'roller' }], loads: loads, rise: rise, fall: fall };
    }
    function shears(g) {
      var n = st.n, L = n * st.d, R0 = 0, V = [], i;
      g.loads.forEach(function (l) { R0 += -l.Fy * (L - g.nodes[l.n][0]) / L; });
      for (i = 0; i < n; i++) { var v = R0; g.loads.forEach(function (l) { if (l.n <= i) v += l.Fy; }); V.push(v); }
      return V;
    }
    function approx(g) {
      var V = shears(g), sn = st.h / Math.hypot(st.d, st.h), Fr = [], i;
      for (i = 0; i < st.n; i++) Fr.push(st.method === 'half' ? -V[i] / (2 * sn) : (V[i] < 0 ? -V[i] / sn : 0));
      // dàn tĩnh định: bỏ thanh chéo lên, thay bằng cặp lực nút đã biết
      var keep = g.members.map(function (m, mi) { return g.rise.indexOf(mi) < 0; });
      var mem2 = g.members.filter(function (m, mi) { return keep[mi]; }), loads2 = g.loads.slice();
      g.rise.forEach(function (mi, p) {
        var m = g.members[mi], a = g.nodes[m.i], b = g.nodes[m.j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
        loads2.push({ t: 'P', n: m.i, Fx: Fr[p] * ux, Fy: Fr[p] * uy }, { t: 'P', n: m.j, Fx: -Fr[p] * ux, Fy: -Fr[p] * uy });
      });
      var r = GeoWidget.Frame.solve({ nodes: g.nodes, members: mem2, supports: g.supports, loads: loads2 });
      if (!r.ok) return null;
      var N = [], k = 0;
      g.members.forEach(function (m, mi) { if (keep[mi]) { N[mi] = r.mem[k].N(r.mem[k].L / 2); k++; } else N[mi] = Fr[g.rise.indexOf(mi)]; });
      var Rr = r.R.slice(); return { N: N, V: V, R: Rr };
    }
    function exact(g) {
      var mem = g.members.map(function (m) { return Object.assign({}, m); }), r, it = 0;
      r = GeoWidget.Frame.solve({ nodes: g.nodes, members: mem, supports: g.supports, loads: g.loads });
      if (st.method === 'tens') {
        for (it = 0; it < 12; it++) {
          var changed = false;
          g.rise.concat(g.fall).forEach(function (mi) {
            var Nn = r.mem[mi].N(1), slack = mem[mi].EA < 1;
            if (!slack && Nn < -1e-6) { mem[mi].EA = 1e-3; changed = true; }
            else if (slack && elong(r, g, mi) > 0) { mem[mi].EA = g.members[mi].EA; changed = true; }
          });
          if (!changed) break;
          r = GeoWidget.Frame.solve({ nodes: g.nodes, members: mem, supports: g.supports, loads: g.loads });
        }
      }
      r.model = { nodes: g.nodes, members: mem, supports: g.supports, loads: g.loads };
      return r;
    }
    function elong(r, g, mi) { var m = g.members[mi], a = g.nodes[m.i], b = g.nodes[m.j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), du = r.d[m.j][0] - r.d[m.i][0], dv = r.d[m.j][1] - r.d[m.i][1]; return (du * (b[0] - a[0]) + dv * (b[1] - a[1])) / L; }
    var g, A, X;
    function fake(N, R) {
      return { ok: true, R: R, d: g.nodes.map(function () { return [0, 0, 0]; }), mem: g.members.map(function (m, mi) {
        var a = g.nodes[m.i], b = g.nodes[m.j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), v = N[mi];
        return { i: m.i, j: m.j, c: (b[0] - a[0]) / L, s: (b[1] - a[1]) / L, truss: true, L: L, ml: [], N: function () { return v; }, V: function () { return 0; }, M: function () { return 0; }, samples: [] };
      }) };
    }
    var W = function (x) { return GeoWidget.fmt(x, 2); };
    function table() {
      var h = '<table style="width:100%;border-collapse:collapse"><tr><th>Khoang</th><th>V</th><th colspan="2">Chéo ↗ (GĐ | CX)</th><th colspan="2">Chéo ↘ (GĐ | CX)</th></tr>';
      for (var i = 0; i < st.n; i++) {
        var r = g.rise[i], f = g.fall[i];
        h += '<tr><td>' + (i + 1) + '</td><td style="text-align:right">' + GeoWidget.fmt(A.V[i], 1) + '</td><td style="text-align:right">' + W(A.N[r]) + '</td><td style="text-align:right;color:var(--muted)">' + W(X.mem[r].N(1)) + '</td><td style="text-align:right">' + W(A.N[f]) + '</td><td style="text-align:right;color:var(--muted)">' + W(X.mem[f].N(1)) + '</td></tr>';
      }
      tbl.innerHTML = h + '</table><div class="ctl-note">kN; dương là kéo. GĐ: gần đúng, CX: chính xác. V: lực cắt khoang (tổng lực đứng bên trái mặt cắt, dương hướng lên).</div>';
    }
    var B = GeoWidget.board2d(ui, { bbox: [-1, 6, 13, -2], axis: false, grid: false, ratio: 0.55, maxH: 420,
      hint: 'Cam: thanh kéo, xanh: thanh nén, độ dày tỷ lệ lực dọc (kN). Mỗi khoang có hai thanh chéo bắt chéo nhau.', aria: 'Dàn có thanh chéo kép và lực dọc trong các thanh' });
    function bbox() { var L = st.n * st.d, pad = 0.12 * Math.max(L, st.h); return [-pad * 1.6, st.h + pad * 2.2, L + pad * 1.6, -pad * 2.6]; }
    function draw(board, C) {
      var res = st.view === 'exact' ? X : fake(A.N, A.R);
      var sz = Math.max(st.n * st.d, st.h) / 40;
      GeoWidget.drawFrame(board, C, st.view === 'exact' ? X.model : g, res, { size: sz, diagram: 'N', showReactions: true, values: false, showLoads: false });
      var M = GeoWidget.mech(board, C), big = 1e-9;
      res.mem.forEach(function (o) { big = Math.max(big, Math.abs(o.N(1))); });
      g.members.forEach(function (m, mi) {
        var a = g.nodes[m.i], b = g.nodes[m.j], v = res.mem[mi].N(1), diag = g.rise.indexOf(mi) >= 0 || g.fall.indexOf(mi) >= 0;
        if (Math.abs(v) < big * 0.005) v = 0;
        var t = diag ? 0.27 : 0.5, L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, off = diag ? 0 : sz * 1.1;
        if (Math.abs(b[0] - a[0]) < 1e-9) { nx = -1; ny = 0; off = sz * 2.1; }
        var p = [a[0] + (b[0] - a[0]) * t + nx * off, a[1] + (b[1] - a[1]) * t + ny * off];
        if (diag) M.dot(p, { size: 9, color: C.bg, fill: C.bg });
        M.text(p, GeoWidget.fmt(v, 2), { color: v > 0 ? C.orange : v < 0 ? C.blue : C.muted, size: 12 });
      });
      g.loads.forEach(function (l) { var p = g.nodes[l.n], len = sz * 4.5; M.force([p[0], p[1] - sz * 0.3], [p[0], p[1] - len], l.label + ' kN', { labelAt: [p[0] + sz * 1.9, p[1] - len * 0.75], fontSize: 13 }); });
    }
    function redraw() {
      g = geom(); A = approx(g); X = exact(g);
      out('R', W(X.R[0][1]) + ' / ' + W(X.R[st.n][1]) + ' kN');
      out('st', st.method === 'tens' ? 'thanh chéo nén được cho "chùng" (EA ≈ 0), giải lặp' : 'mọi thanh chéo cùng làm việc');
      table();
      if (B) { B.build(draw); if (B.board) B.board.setBoundingBox(bbox(), true); }
    }
    redraw();
    el.__debug = function () { return { st: st, A: A, X: X.mem.map(function (o) { return o.N(1); }) }; };
  });
})();
