/* ch02_extrude.js — Extrude / Translate phần tử với khoảng cách đều và không đều, rồi Divide Elements */
(function () {
  'use strict';
  GeoWidget.register('ch02_extrude', function (ui, el) {
    var st = { n1: 2, d1: 5, n2: 3, d2: 4, k: 1, s: 1 };
    var f = MK.f;
    var g = ui.group('Extrude: nút → phần tử dầm');
    function num(key, label, mn, mx, stp, int) { ui.number({ label: label, value: st[key], min: mn, max: mx, step: stp, onChange: function (v) { st[key] = int ? Math.max(mn, Math.round(v)) : v; draw(); } }, g); }
    num('n1', 'Nhóm 1: số phần tử', 0, 20, 1, true); num('d1', 'Nhóm 1: dài mỗi phần tử (m)', 0.5, 50, 0.5);
    num('n2', 'Nhóm 2: số phần tử', 0, 20, 1, true); num('d2', 'Nhóm 2: dài mỗi phần tử (m)', 0.5, 50, 0.5);
    var g2 = ui.group('Divide Elements');
    ui.number({ label: 'Chia mỗi phần tử thành k phần bằng nhau', value: st.k, min: 1, max: 10, step: 1, onChange: function (v) { st.k = Math.max(1, Math.round(v)); draw(); } }, g2);
    ui.number({ label: 'Số hiệu nút đầu', value: st.s, min: 1, max: 999, step: 1, onChange: function (v) { st.s = Math.max(1, Math.round(v)); draw(); } }, g2);
    var out = ui.readout([['ne', 'Số phần tử (trước / sau chia)'], ['nn', 'Số nút (trước / sau chia)'], ['len', 'Tổng chiều dài'], ['l1', 'Dài phần tử sau chia'], ['dof', 'Số bậc tự do (dầm phẳng X-Z)']]);
    var K = MK.svg(ui, 600, 220, draw);
    var pre = document.createElement('textarea'); pre.readOnly = true; pre.rows = 9;
    pre.style.cssText = 'width:100%;box-sizing:border-box;font:12px ui-monospace,monospace;margin-top:6px;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:6px';
    ui.stage.appendChild(pre);
    function draw() {
      var C = K.C(); K.clear();
      var L = [], i, j;
      for (i = 0; i < st.n1; i++) L.push(st.d1);
      for (i = 0; i < st.n2; i++) L.push(st.d2);
      if (!L.length) L.push(st.d1);
      var ne = L.length, tot = L.reduce(function (a, b) { return a + b; }, 0);
      var xs = [0]; L.forEach(function (l) { xs.push(xs[xs.length - 1] + l); });
      var sc = 500 / tot, x0 = 50, y = 120;
      K.line(x0, y, x0 + 500, y, { stroke: C.muted, 'stroke-width': 1 });
      var every = Math.ceil((ne + 1) / 12);
      for (i = 0; i < ne; i++) {
        var colr = i < st.n1 ? C.blue : C.orange;
        K.line(x0 + xs[i] * sc, y, x0 + xs[i + 1] * sc, y, { stroke: colr, 'stroke-width': 7 });
        if (st.k > 1 && ne * st.k <= 40) for (j = 1; j < st.k; j++) K.circle(x0 + (xs[i] + L[i] * j / st.k) * sc, y, 4, { fill: C.bg, stroke: C.text, 'stroke-width': 1.5 });
        if (ne <= 12) K.text(x0 + (xs[i] + xs[i + 1]) * sc / 2, y + 36, 'E' + (i + 1), { 'text-anchor': 'middle', 'font-size': 18, fill: colr });
      }
      for (i = 0; i <= ne; i++) {
        K.circle(x0 + xs[i] * sc, y, 7, { fill: C.text });
        if (i % every === 0 || i === ne) K.text(x0 + xs[i] * sc, y - 18, String(st.s + i), { 'text-anchor': 'middle', 'font-size': 18, fill: C.text });
      }
      K.dim(x0, x0 + 500, y + 78, 'Tổng ' + f(tot, 2) + ' m', C.muted);
      K.text(300, 32, 'Xanh: nhóm 1 (' + st.n1 + '@' + f(st.d1, 2) + ' m), cam: nhóm 2 (' + st.n2 + '@' + f(st.d2, 2) + ' m)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var ne2 = ne * st.k, nn2 = ne2 + 1;
      out('ne', ne + ' / ' + ne2);
      out('nn', (ne + 1) + ' / ' + nn2);
      out('len', f(tot, 2) + ' m');
      out('l1', st.n1 && st.n2 && st.d1 !== st.d2 ? f(st.d1 / st.k, 3) + '; ' + f(st.d2 / st.k, 3) + ' m' : f(L[0] / st.k, 3) + ' m');
      out('dof', (3 * nn2) + ' (3 mỗi nút)');
      var T = ['; Phần tử sau Extrude (trước khi Divide): iEL, nút i, nút j, dài'], e;
      for (e = 0; e < Math.min(ne, 20); e++) T.push('   ' + (e + 1) + ', ' + (st.s + e) + ', ' + (st.s + e + 1) + ', ' + f(L[e], 3) + ' m (x = ' + f(xs[e], 2) + ' → ' + f(xs[e + 1], 2) + ')');
      pre.value = T.join('\n');
      st.L = L; st.ne = ne; st.ne2 = ne2; st.nn2 = nn2; st.tot = tot;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
