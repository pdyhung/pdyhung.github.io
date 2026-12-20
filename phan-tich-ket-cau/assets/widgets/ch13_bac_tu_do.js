(function () {
  'use strict';
  /* Bài 13.1 — Nút, phần tử, bậc tự do và mã số. Chọn kết cấu và kiểu gối; widget đánh số bậc tự do
     (tự do trước, bị giữ sau) và liệt kê mã số của từng phần tử. */
  GeoWidget.register('ch13_bac_tu_do', function (ui, el) {
    var X = GeoWidget.MX, f = GeoWidget.fmt;
    var P = [
      { title: 'Dàn 5 nút, 7 thanh', kind: 'truss', nodes: [[0, 0], [4, 0], [8, 0], [2, 3], [6, 3]], els: [[0, 1], [1, 2], [0, 3], [3, 1], [1, 4], [4, 2], [3, 4]],
        vars: [['Nút 1 gối cố định, nút 3 gối di động', { 0: [1, 1], 2: [0, 1] }], ['Nút 1 và nút 3 đều gối cố định', { 0: [1, 1], 2: [1, 1] }]] },
      { title: 'Dầm hai nhịp (bỏ qua biến dạng dọc)', kind: 'beam', nodes: [[0, 0], [6, 0], [10, 0]], els: [[0, 1], [1, 2]],
        vars: [['A ngàm, B và C gối di động', { 0: [1, 1], 1: [1, 0], 2: [1, 0] }], ['A khớp, B và C gối di động', { 0: [1, 0], 1: [1, 0], 2: [1, 0] }], ['A ngàm, B gối, C ngàm', { 0: [1, 1], 1: [1, 0], 2: [1, 1] }]] },
      { title: 'Khung cổng', kind: 'frame', nodes: [[0, 0], [0, 4], [6, 4], [6, 0]], els: [[0, 1], [1, 2], [3, 2]],
        vars: [['Chân cột ngàm', { 0: [1, 1, 1], 3: [1, 1, 1] }], ['Chân cột khớp', { 0: [1, 1, 0], 3: [1, 1, 0] }], ['Chân ngàm, thêm giằng ngang tại C', { 0: [1, 1, 1], 3: [1, 1, 1], 2: [1, 0, 0] }]] }
    ];
    var st = { p: 0, v: 0, freeFirst: true };
    var s1 = ui.select({ label: 'Kết cấu', value: '0', options: P.map(function (p, i) { return [String(i), p.title]; }), onChange: function (v) { st.p = +v; st.v = 0; fillVars(); redraw(); } });
    var s2 = ui.select({ label: 'Liên kết', value: '0', options: [['0', '']], onChange: function (v) { st.v = +v; redraw(); } });
    ui.checkbox('Đánh số bậc tự do tự do trước', st.freeFirst, function (v) { st.freeFirst = v; redraw(); });
    var out = ui.readout([['n', 'Số nút ; số phần tử'], ['t', 'Tổng số bậc tự do'], ['f', 'Bậc tự do tự do (ẩn chuyển vị)'], ['r', 'Bậc tự do bị giữ (phản lực)'], ['k', 'Kích thước K ; K_ff']]);
    var panel = X.panel(ui), B = null;
    function fillVars() {
      s2.innerHTML = '';
      P[st.p].vars.forEach(function (v, i) { var o = document.createElement('option'); o.value = String(i); o.textContent = v[0]; s2.appendChild(o); });
      s2.value = '0';
    }
    function number() {
      var p = P[st.p], nd = p.kind === 'frame' ? 3 : 2, sup = p.vars[st.v][1], list = [];
      p.nodes.forEach(function (_, n) { for (var q = 0; q < nd; q++) list.push({ n: n, q: q, fixed: !!(sup[n] && sup[n][q]) }); });
      var c = 0;
      if (st.freeFirst) { list.forEach(function (d) { if (!d.fixed) d.code = ++c; }); list.forEach(function (d) { if (d.fixed) d.code = ++c; }); }
      else list.forEach(function (d) { d.code = ++c; });
      return { p: p, nd: nd, list: list, nfree: list.filter(function (d) { return !d.fixed; }).length };
    }
    function redraw() {
      var N = number(), p = N.p, nd = N.nd, list = N.list, tot = list.length;
      out('n', p.nodes.length + ' ; ' + p.els.length); out('t', String(tot)); out('f', String(N.nfree)); out('r', String(tot - N.nfree));
      out('k', tot + '×' + tot + ' ; ' + N.nfree + '×' + N.nfree);
      var qn = p.kind === 'truss' ? ['x', 'y'] : p.kind === 'beam' ? ['v', 'θ'] : ['x', 'y', 'θ'];
      var h = '<table class="so-lieu" style="margin:.3em 0;font-size:14px;width:auto"><tr><th>Phần tử</th><th>Nút đầu i → nút đầu j</th><th>Mã số bậc tự do (' + qn.join(', ') + ' tại i; rồi tại j)</th></tr>';
      p.els.forEach(function (e, k) {
        var codes = [];
        [e[0], e[1]].forEach(function (n) { for (var q = 0; q < nd; q++) codes.push(list[n * nd + q]); });
        h += '<tr><td>' + (k + 1) + '</td><td>' + (e[0] + 1) + ' → ' + (e[1] + 1) + '</td><td>' + codes.map(function (d) { return d.fixed ? '<span style="color:var(--muted)">' + d.code + '</span>' : '<b style="color:var(--accent)">' + d.code + '</b>'; }).join(', ') + '</td></tr>';
      });
      panel.innerHTML = h + '</table><span style="color:var(--muted);font-size:14px">Số đậm màu xanh: bậc tự do tự do (chuyển vị chưa biết); số xám: bậc tự do bị gối giữ (chuyển vị đã biết, thường bằng 0). Khi đánh số tự do trước, K_ff là khối góc trên bên trái của K.</span>';
      var xs = p.nodes.map(function (q) { return q[0]; }), ys = p.nodes.map(function (q) { return q[1]; });
      var bb = [Math.min.apply(null, xs) - 2, Math.max.apply(null, ys) + 2.4, Math.max.apply(null, xs) + 2, Math.min.apply(null, ys) - 2];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.6, maxH: 400, hint: 'Mũi tên: bậc tự do tịnh tiến · ↺: bậc tự do xoay · số trong khung vuông: số hiệu nút, trong ngoặc: số hiệu phần tử', aria: 'Kết cấu với số hiệu nút, phần tử và mã số bậc tự do' });
      if (B) {
        B.build(function (board, C) {
          var M = GeoWidget.mech(board, C), sz = 0.28, sup = p.vars[st.v][1];
          p.els.forEach(function (e, k) {
            var a = p.nodes[e[0]], b = p.nodes[e[1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
            M.line(a, b, { width: p.kind === 'truss' ? 2.5 : 4 });
            M.text([(a[0] + b[0]) / 2 - (b[1] - a[1]) / L * 0.45, (a[1] + b[1]) / 2 + (b[0] - a[0]) / L * 0.45], '(' + (k + 1) + ')', { color: C.purple, size: 13 });
          });
          p.nodes.forEach(function (q, n) {
            var s = sup[n];
            if (s) {
              if (p.kind === 'frame' && s[2]) M.hatch([q[0] - 0.5, q[1]], [q[0] + 0.5, q[1]], [0, -1], 0.2, 6);
              else if (p.kind === 'beam' && s[1]) M.hatch([q[0], q[1] - 0.5], [q[0], q[1] + 0.5], [q[0] > 5 ? 1 : -1, 0], 0.2, 6);
              else if (p.kind === 'beam') { if (n === 0) M.pin(q, sz); else M.roller(q, sz); }
              else if (s[0] && s[1]) M.pin(q, sz);
              else if (p.kind === 'frame' && s[0] && !s[1]) M.text([q[0] + 0.9, q[1]], '⊣', { size: 18, color: C.text });
              else M.roller(q, sz);
            }
            M.dot(q, { size: 3, fill: C.bg });
            M.text([q[0] - 0.42, q[1] + 0.42], String(n + 1), { size: 12, color: C.muted });
            for (var t = 0; t < nd; t++) {
              var d = list[n * nd + t], col = d.fixed ? C.muted : C.blue, lab = String(d.code);
              var kind = p.kind === 'beam' ? (t ? 'r' : 'y') : (t === 0 ? 'x' : t === 1 ? 'y' : 'r');
              if (kind === 'x') M.force([q[0] + 0.15, q[1] - 0.35], [q[0] + 1.25, q[1] - 0.35], lab, { color: col, width: 2, fontSize: 12, labelAt: [q[0] + 1.45, q[1] - 0.35] });
              else if (kind === 'y') M.force([q[0] + 0.35, q[1] + 0.15], [q[0] + 0.35, q[1] + 1.25], lab, { color: col, width: 2, fontSize: 12, labelAt: [q[0] + 0.35, q[1] + 1.5] });
              else M.text([q[0] - 0.55, q[1] + 1.05], '↺' + lab, { color: col, size: 13 });
            }
          });
        });
        X.fit(B, bb);
      }
      el.__st = { tot: tot, nfree: N.nfree };
    }
    fillVars(); redraw();
    el.__debug = function () { return el.__st; };
  });
})();
