/* ch02_wizard.js — Structure Wizard: dàn Pratt, dàn Warren, vòm parabol, vòm tròn. Đếm nút, phần tử; dàn giải bằng MK.fem */
(function () {
  'use strict';
  GeoWidget.register('ch02_wizard', function (ui, el) {
    var st = { type: 'pratt', L: 24, H: 4, n: 6, P: 100 };
    var f = MK.f;
    ui.select({ label: 'Structure Wizard', value: st.type, options: [['pratt', 'Truss: Pratt (có thanh đứng)'], ['warren', 'Truss: Warren (không thanh đứng)'], ['arcp', 'Arch: parabol'], ['arcc', 'Arch: cung tròn']], onChange: function (v) { st.type = v; draw(); } });
    var g = ui.group('Thông số Wizard');
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 4, max: 300, step: 1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao H (m)', value: st.H, min: 0.5, max: 100, step: 0.5, onChange: function (v) { st.H = v; draw(); } }, g);
    ui.number({ label: 'Số khoang / số đoạn n', value: st.n, min: 2, max: 24, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Dàn: lực P ở mỗi nút đáy (kN)', value: st.P, min: 0, max: 2000, step: 10, onChange: function (v) { st.P = v; draw(); } }, g);
    var out = ui.readout([['nn', 'Số nút'], ['ne', 'Số phần tử'], ['R', 'Dàn: phản lực mỗi gối'], ['T', 'Dàn: kéo lớn nhất'], ['Cc', 'Dàn: nén lớn nhất'], ['chk', 'Dàn: m + 3 = 2j'], ['rad', 'Vòm tròn: bán kính R'], ['ang', 'Vòm tròn: góc ở tâm'], ['len', 'Vòm: dài đường gấp khúc'], ['seg', 'Vòm: dài một đoạn (TB)']]);
    var K = MK.svg(ui, 600, 300, draw);
    function truss() {
      var n = Math.max(4, 2 * Math.round(st.n / 2)), L = st.L, H = st.H, N = [], E = [], i, m = n / 2;
      if (st.type === 'pratt') {
        for (i = 0; i <= n; i++) N.push([L * i / n, 0]);
        for (i = 0; i <= n; i++) N.push([L * i / n, H]);
        for (i = 0; i < n; i++) { E.push([i, i + 1, 'b']); E.push([n + 1 + i, n + 2 + i, 't']); }
        for (i = 0; i <= n; i++) E.push([i, n + 1 + i, 'v']);
        for (i = 0; i < n; i++) E.push(i < m ? [n + 1 + i, i + 1, 'd'] : [i, n + 2 + i, 'd']);
      } else {
        for (i = 0; i <= m; i++) N.push([L * i / m, 0]);
        for (i = 0; i < m; i++) N.push([L * (i + 0.5) / m, H]);
        for (i = 0; i < m; i++) E.push([i, i + 1, 'b']);
        for (i = 0; i < m - 1; i++) E.push([m + 1 + i, m + 2 + i, 't']);
        for (i = 0; i < m; i++) { E.push([i, m + 1 + i, 'd']); E.push([m + 1 + i, i + 1, 'd']); }
      }
      var nb = (st.type === 'pratt' ? n : m) + 1, nodal = [];
      for (i = 1; i < nb - 1; i++) nodal.push({ node: i, Fz: -st.P });
      var mdl = { nodes: N, elems: E.map(function (e) { return { n: [e[0], e[1]], E: 2.1e8, A: 0.01, I: 1e-4, type: 'truss' }; }), sup: [{ node: 0, ux: 1, uz: 1 }, { node: nb - 1, uz: 1 }], nodal: nodal };
      var s = MK.fem.solve(mdl), mx = -1e99, mn = 1e99, F = E.map(function (e, k) { var v = s.at(k, 0).N; mx = Math.max(mx, v); mn = Math.min(mn, v); return v; });
      return { N: N, E: E, F: F, s: s, mx: mx, mn: mn, R: s.R[0][1], nb: nb };
    }
    function arch() {
      var n = st.n, L = st.L, H = st.H, N = [], i, R = 0, al = 0;
      if (st.type === 'arcp') for (i = 0; i <= n; i++) { var x = L * i / n; N.push([x, 4 * H * x * (L - x) / (L * L)]); }
      else {
        R = (L * L / 4 + H * H) / (2 * H); al = Math.atan2(L / 2, R - H);
        for (i = 0; i <= n; i++) { var ph = -al + 2 * al * i / n; N.push([L / 2 + R * Math.sin(ph), H - R + R * Math.cos(ph)]); }
      }
      var len = 0; for (i = 0; i < n; i++) len += Math.hypot(N[i + 1][0] - N[i][0], N[i + 1][1] - N[i][1]);
      return { N: N, len: len, R: R, al: al };
    }
    function draw() {
      var C = K.C(); K.clear();
      var isT = st.type === 'pratt' || st.type === 'warren', i;
      var d = isT ? truss() : arch(), N = d.N, L = st.L, H = st.H;
      var sc = Math.min(500 / L, 150 / Math.max(H, 0.1)), ox = 50 + (500 - L * sc) / 2, oz = 245;
      function X(x) { return ox + x * sc; } function Z(z) { return oz - z * sc; }
      if (isT) {
        d.E.forEach(function (e, k) {
          var v = d.F[k], col = Math.abs(v) < 1e-6 ? C.muted : (v > 0 ? C.red : C.blue);
          K.line(X(N[e[0]][0]), Z(N[e[0]][1]), X(N[e[1]][0]), Z(N[e[1]][1]), { stroke: col, 'stroke-width': e[2] === 'b' || e[2] === 't' ? 5 : 3 });
        });
        N.forEach(function (p, k) { K.circle(X(p[0]), Z(p[1]), 5, { fill: C.text }); });
        if (N.length <= 18) N.forEach(function (p, k) { K.text(X(p[0]), p[1] === 0 ? Z(0) + 44 : Z(H) - 12, String(k + 1), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); });
        [0, L].forEach(function (x) { K.poly([[X(x), Z(0) + 3], [X(x) - 11, Z(0) + 24], [X(x) + 11, Z(0) + 24]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); });
        K.text(300, 30, 'Đỏ: thanh kéo, xanh: thanh nén (tải P ở các nút đáy)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
        var nb = d.nb, ne = d.E.length, nn = N.length;
        out('nn', nn + ' nút'); out('ne', ne + ' phần tử');
        out('R', f(d.R, 2) + ' kN'); out('T', f(d.mx, 2) + ' kN'); out('Cc', f(d.mn, 2) + ' kN');
        out('chk', (ne + 3) + ' = ' + (2 * nn));
        out('rad', '–'); out('ang', '–'); out('len', '–'); out('seg', '–');
        st.res = { nn: nn, ne: ne, R: d.R, T: d.mx, Cc: d.mn };
      } else {
        K.poly(N.map(function (p) { return [X(p[0]), Z(p[1])]; }), { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 5 });
        N.forEach(function (p) { K.circle(X(p[0]), Z(p[1]), 6, { fill: C.text }); });
        [0, L].forEach(function (x) { K.poly([[X(x), Z(0) + 3], [X(x) - 11, Z(0) + 24], [X(x) + 11, Z(0) + 24]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); });
        K.dim(X(0), X(L), 285, 'L = ' + f(L, 1) + ' m', C.muted);
        K.line(X(L / 2), Z(0), X(L / 2), Z(H), { stroke: C.muted, 'stroke-dasharray': '5 5' });
        K.text(X(L / 2) + 8, Z(H / 2), 'H = ' + f(H, 1) + ' m', { 'font-size': 18, fill: C.muted });
        var n = st.n;
        out('nn', (n + 1) + ' nút'); out('ne', n + ' phần tử');
        out('R', '–'); out('T', '–'); out('Cc', '–'); out('chk', '–');
        out('rad', st.type === 'arcc' ? f(d.R, 3) + ' m' : '–');
        out('ang', st.type === 'arcc' ? f(2 * d.al * 180 / Math.PI, 2) + '°' : '–');
        out('len', f(d.len, 3) + ' m'); out('seg', f(d.len / n, 3) + ' m');
        st.res = { nn: n + 1, ne: n, len: d.len, R: d.R };
      }
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
