/* ch02_luoi_nut.js — Bộ sinh lưới nút: Create/Translate Nodes (sao chép đều), Divide Nodes, Merge Nodes + đoạn *NODE của MCT */
(function () {
  'use strict';
  GeoWidget.register('ch02_luoi_nut', function (ui, el) {
    var st = { mode: 'copy', x1: 0, z1: 0, dx: 6, dz: 0, nc: 4, x2: 24, z2: 0, nd: 4, s: 1, dup: true, e: 0.5, tol: 1, merge: true, text: '' };
    var f = MK.f;
    ui.select({ label: 'Lệnh', value: st.mode, options: [['copy', 'Translate / Create: sao chép đều'], ['divide', 'Divide Nodes: chia đoạn']], onChange: function (v) { st.mode = v; draw(); } });
    var g = ui.group('Nút gốc và khoảng cách');
    function num(key, label, mn, mx, stp, int) { ui.number({ label: label, value: st[key], min: mn, max: mx, step: stp, onChange: function (v) { st[key] = int ? Math.max(mn, Math.round(v)) : v; draw(); } }, g); }
    num('x1', 'Nút gốc X (m)', -500, 500, 0.5); num('z1', 'Nút gốc Z (m)', -500, 500, 0.5);
    num('dx', 'Translate: dx (m)', -100, 100, 0.5); num('dz', 'Translate: dz (m)', -100, 100, 0.5); num('nc', 'Số lần copy', 1, 40, 1, true);
    num('x2', 'Divide: nút cuối X (m)', -500, 500, 0.5); num('z2', 'Divide: nút cuối Z (m)', -500, 500, 0.5); num('nd', 'Số đoạn chia', 2, 40, 1, true);
    num('s', 'Số hiệu nút đầu', 1, 999, 1, true);
    var g2 = ui.group('Nút trùng và Merge Nodes');
    ui.checkbox('Có một nút trùng tại nút cuối', st.dup, function (v) { st.dup = v; draw(); }, g2);
    ui.number({ label: 'Lệch của nút trùng (mm)', value: st.e, min: 0, max: 1000, step: 0.1, onChange: function (v) { st.e = v; draw(); } }, g2);
    ui.number({ label: 'Tolerance của Merge (mm)', value: st.tol, min: 0, max: 1000, step: 0.1, onChange: function (v) { st.tol = v; draw(); } }, g2);
    ui.checkbox('Bật Merge Duplicate Nodes', st.merge, function (v) { st.merge = v; draw(); }, g2);
    var out = ui.readout([['n', 'Số nút trên đường'], ['new', 'Nút mới tạo'], ['step', 'Khoảng cách hai nút kề'], ['len', 'Tổng chiều dài'], ['ids', 'Số hiệu nút'], ['mg', 'Nút sau Merge']]);
    var K = MK.svg(ui, 600, 262, draw);
    var pre = document.createElement('textarea'); pre.readOnly = true; pre.rows = 9;
    pre.style.cssText = 'width:100%;box-sizing:border-box;font:12px ui-monospace,monospace;margin-top:6px;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:6px';
    ui.stage.appendChild(pre);
    function pts() {
      var P = [], i;
      if (st.mode === 'copy') for (i = 0; i <= st.nc; i++) P.push([st.x1 + i * st.dx, st.z1 + i * st.dz]);
      else for (i = 0; i <= st.nd; i++) P.push([st.x1 + (st.x2 - st.x1) * i / st.nd, st.z1 + (st.z2 - st.z1) * i / st.nd]);
      return P;
    }
    function draw() {
      var C = K.C(), P = pts(), n = P.length, i;
      var step = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), len = step * (n - 1);
      var merged = st.dup && st.merge && st.e <= st.tol;
      var total = n + (st.dup ? 1 : 0), after = total - (merged ? 1 : 0);
      K.clear();
      var xs = P.map(function (p) { return p[0]; }), zs = P.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), z0 = Math.min.apply(null, zs), z1 = Math.max.apply(null, zs);
      var bw = Math.max(x1 - x0, 1e-6), bh = Math.max(z1 - z0, 1e-6);
      var sc = Math.min(500 / bw, 110 / bh); if (!isFinite(sc)) sc = 1;
      var ox = 50 + (500 - bw * sc) / 2, oz = 150 + (110 - bh * sc) / 2 + bh * sc;
      function X(x) { return ox + (x - x0) * sc; } function Z(z) { return oz - (z - z0) * sc; }
      K.line(X(P[0][0]), Z(P[0][1]), X(P[n - 1][0]), Z(P[n - 1][1]), { stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
      var every = Math.ceil(n / 12);
      for (i = 0; i < n; i++) {
        var end = (i === 0 || i === n - 1);
        K.circle(X(P[i][0]), Z(P[i][1]), end ? 8 : 6, { fill: i === 0 ? C.blue : (st.mode === 'divide' && end ? C.blue : C.orange), stroke: C.text, 'stroke-width': 1 });
        if (i % every === 0 || i === n - 1) K.text(X(P[i][0]), Z(P[i][1]) - 16, String(st.s + i), { 'text-anchor': 'middle', 'font-size': 18, fill: C.text });
      }
      if (st.dup) {
        var lx = X(P[n - 1][0]) + 14, lz = Z(P[n - 1][1]) + 14;
        K.circle(lx, lz, 6, { fill: merged ? 'none' : C.red, stroke: C.red, 'stroke-width': 2, 'stroke-dasharray': merged ? '3 3' : '0' });
        K.text(lx + 16, lz + 30, merged ? 'trùng → gộp' : String(st.s + n) + ' (còn thừa)', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      }
      K.text(300, 32, (st.mode === 'copy' ? 'Translate: ' + f(st.dx, 2) + '; ' + f(st.dz, 2) + ' m × ' + st.nc : 'Divide: ' + st.nd + ' đoạn bằng nhau'), { 'text-anchor': 'middle', 'font-size': 20, fill: C.text });
      K.text(300, 60, 'Chấm xanh: nút có sẵn, chấm cam: nút mới', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      out('n', n + ' nút (' + (n - 1) + ' đoạn)');
      out('new', (st.mode === 'copy' ? st.nc : st.nd - 1) + ' nút');
      out('step', f(step, 3) + ' m');
      out('len', f(len, 3) + ' m');
      out('ids', st.s + ' … ' + (st.s + n - 1) + (st.dup ? ', ' + (st.s + n) : ''));
      out('mg', after + ' nút' + (st.dup ? (merged ? ' (đã gộp 1)' : ' (còn trùng)') : ''));
      var L = ['*NODE', '; iNO, X, Y, Z'], k;
      var lim = Math.min(n, 24);
      for (k = 0; k < lim; k++) L.push('   ' + (st.s + k) + ', ' + (+P[k][0].toFixed(6)) + ', 0, ' + (+P[k][1].toFixed(6)));
      if (n > lim) L.push('; … (' + (n - lim) + ' nút nữa)');
      if (st.dup && !merged) L.push('   ' + (st.s + n) + ', ' + (+(P[n - 1][0] + st.e / 1000).toFixed(6)) + ', 0, ' + (+P[n - 1][1].toFixed(6)) + '   ; nút trùng chưa gộp');
      pre.value = L.join('\n');
      st.P = P; st.after = after;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
