/* ch05_hang_so_khuyet.js — Mỗi cột hoặc là cột trụ hoặc ứng với biến tự do: rank + nullity = n. */
(function () {
  'use strict';
  GeoWidget.register('ch05_hang_so_khuyet', function (ui, el) {
    var st = { m: 3, n: 5, A: [[1, 2, 0, 1, 3], [0, 0, 1, 2, 1], [1, 2, 1, 3, 4]] };
    var holder = document.createElement('div'), mi;
    function resize() {
      var old = st.A;
      st.A = []; for (var i = 0; i < st.m; i++) { st.A.push([]); for (var j = 0; j < st.n; j++) st.A[i].push(old[i] && old[i][j] !== undefined ? old[i][j] : 0); }
      build(); show();
    }
    ui.select({ label: 'Số dòng m', value: '3', options: [['2', '2'], ['3', '3'], ['4', '4']], onChange: function (v) { st.m = +v; resize(); } });
    ui.select({ label: 'Số cột n', value: '5', options: [['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']], onChange: function (v) { st.n = +v; resize(); } });
    ui.side.appendChild(holder);
    function build() {
      holder.innerHTML = '';
      mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = M; show(); } }, holder);
      var g = holder.querySelector('.la-mat');
      g.style.gridTemplateColumns = 'repeat(' + st.n + ', 40px)';
      g.querySelectorAll('input').forEach(function (i) { i.style.width = '40px'; });
    }
    ui.button(ui.row(), '🎲 Ma trận ngẫu nhiên', function () {
      var k = 1 + Math.floor(Math.random() * Math.min(st.m, st.n)), rows = [], i, j;
      var rnd = function () { return Math.floor(Math.random() * 5) - 2; };
      for (i = 0; i < k; i++) { rows.push([]); for (j = 0; j < st.n; j++) rows[i].push(rnd()); }
      st.A = [];
      for (i = 0; i < st.m; i++) {
        var c = rows.map(function (_, t) { return i < k ? +(i === t) : rnd(); });
        st.A.push(rows[0].map(function (_, q) { return rows.reduce(function (s, r, t) { return s + c[t] * r[q]; }, 0); }));
      }
      mi.set(st.A); show();
    }, 'btn secondary');
    var out = ui.readout([['r', 'Hạng rank(A)'], ['k', 'Số khuyết nullity(A)'], ['s', 'Tổng = n']]);
    ui.stage.style.height = 'auto';
    var box = document.createElement('div'); box.style.cssText = 'padding:12px 16px;overflow-x:auto;line-height:1.8';
    ui.stage.appendChild(box);
    function show() {
      var e = LA.rref(st.A), r = e.pivots.length, n = st.n, mark = e.pivots.map(function (j, i) { return [i, j]; });
      out('r', String(r)); out('k', String(n - r)); out('s', r + ' + ' + (n - r) + ' = ' + n);
      var cells = '';
      for (var j = 0; j < n; j++) {
        var p = e.pivots.indexOf(j) >= 0;
        cells += '<div style="flex:1;min-width:0;max-width:96px;padding:8px 2px;text-align:center;border-radius:8px;border:2px solid ' + (p ? '#e8590c' : '#3b82f6') + ';background:' + (p ? 'rgba(232,89,12,.16)' : 'rgba(59,130,246,.14)') + '">cột ' + (j + 1) + '<br><b>' + (p ? 'trụ' : 'tự do') + '</b></div>';
      }
      LA.render(box, '$$\\operatorname{rref}(A) = ' + LA.texM(e.R, { pivots: mark }) + '$$' +
        '<div style="display:flex;gap:6px">' + cells + '</div>' +
        '<p>Cột <span style="color:#e8590c">trụ</span>: $' + r + '$ cột, cho $\\dim C(A) = ' + r + '$. Cột <span style="color:#3b82f6">tự do</span>: $' + (n - r) + '$ cột, cho $\\dim N(A) = ' + (n - r) + '$.</p>');
    }
    build(); show();
    el.__debug = function () { return st; };
  });
})();
