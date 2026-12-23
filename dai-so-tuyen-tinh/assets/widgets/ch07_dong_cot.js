/* ch07_dong_cot.js — Tích hai ma trận: chọn một ô của AB để xem dòng nào của A ghép với cột nào của B. */
(function () {
  'use strict';
  var SIZES = {
    '2x3.3x2': [[[1, 2, 0], [-1, 3, 4]], [[2, 1], [0, -1], [3, 2]]],
    '2x2.2x2': [[[1, 2], [3, 4]], [[0, 1], [5, -2]]],
    '3x2.2x3': [[[2, 0], [1, -1], [0, 3]], [[1, 2, -1], [4, 0, 2]]],
    '1x3.3x1': [[[2, -1, 3]], [[4], [5], [1]]],
    '3x1.1x3': [[[4], [5], [1]], [[2, -1, 3]]]
  };
  GeoWidget.register('ch07_dong_cot', function (ui, el) {
    var H = window.CH07, st = { key: '2x3.3x2', A: null, B: null, i: 1, j: 1 }, boxes = null, ini = null, inj = null;
    var css = document.createElement('style');
    css.textContent = '.c7-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}.c7-m{border-collapse:collapse;border-left:2px solid var(--text);border-right:2px solid var(--text);margin:0;width:auto;display:table}.c7-m td{border:0;padding:6px 9px;text-align:center;min-width:22px;background:transparent}.c7-m td.hr{background:rgba(31,111,235,.22)}.c7-m td.hc{background:rgba(232,89,12,.24)}.c7-m td button{font:inherit;color:var(--text);background:transparent;border:1px solid var(--border);border-radius:6px;padding:2px 8px;cursor:pointer}.c7-m td.sel button{background:rgba(26,127,55,.25);border-color:#1a9e4b;font-weight:700}.c7-cap{font-size:13px;color:var(--muted);text-align:center}';
    document.head.appendChild(css);
    ui.select({ label: 'Cỡ hai ma trận', value: st.key, options: [['2x3.3x2', 'A: 2×3, B: 3×2'], ['2x2.2x2', 'A: 2×2, B: 2×2'], ['3x2.2x3', 'A: 3×2, B: 2×3'], ['1x3.3x1', 'A: 1×3, B: 3×1'], ['3x1.1x3', 'A: 3×1, B: 1×3']], onChange: function (v) { st.key = v; load(); } });
    var holder = document.createElement('div'); ui.side.appendChild(holder);
    var g = ui.group('Ô đang xét của AB');
    ini = ui.number({ label: 'Dòng i', value: 1, min: 1, max: 3, step: 1, onChange: function (v) { st.i = Math.round(v); render(); } }, g);
    inj = ui.number({ label: 'Cột j', value: 1, min: 1, max: 3, step: 1, onChange: function (v) { st.j = Math.round(v); render(); } }, g);
    var out = ui.readout([['size', 'Cỡ của AB'], ['cell', 'Phần tử (AB) đang xét'], ['ba', 'BA']]);
    var stage = H.htmlStage(ui), P = LA.panel(ui);
    function load() {
      var s = SIZES[st.key]; st.A = s[0].map(function (r) { return r.slice(); }); st.B = s[1].map(function (r) { return r.slice(); }); st.i = 1; st.j = 1;
      holder.innerHTML = '';
      LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); render(); } }, holder);
      LA.matrixInput(ui, { label: 'Ma trận $B$', value: st.B, onChange: function (M) { st.B = LA.num(M); render(); } }, holder);
      render();
    }
    function table(M, cls) {
      return '<table class="c7-m">' + M.map(function (r, i) { return '<tr>' + r.map(function (x, j) { return '<td class="' + cls(i, j) + '">' + H.f(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    }
    function render() {
      var A = st.A, B = st.B, C = LA.num(LA.mm(A, B)), m = A.length, p = B[0].length;
      st.i = Math.max(1, Math.min(m, st.i)); st.j = Math.max(1, Math.min(p, st.j));
      H.sync(ini, st.i); H.sync(inj, st.j);
      var i0 = st.i - 1, j0 = st.j - 1;
      var res = '<table class="c7-m">' + C.map(function (r, i) { return '<tr>' + r.map(function (x, j) { return '<td class="' + (i === i0 && j === j0 ? 'sel' : '') + '"><button type="button" data-i="' + i + '" data-j="' + j + '" aria-label="ô dòng ' + (i + 1) + ' cột ' + (j + 1) + '">' + H.f(x) + '</button></td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      stage.innerHTML = '<div class="c7-row"><div><div class="c7-cap">A</div>' + table(A, function (i) { return i === i0 ? 'hr' : ''; }) + '</div><div>×</div><div><div class="c7-cap">B</div>' + table(B, function (i, j) { return j === j0 ? 'hc' : ''; }) + '</div><div>=</div><div><div class="c7-cap">AB (bấm vào một ô)</div>' + res + '</div></div>';
      stage.querySelectorAll('button[data-i]').forEach(function (b) { b.addEventListener('click', function () { st.i = +b.dataset.i + 1; st.j = +b.dataset.j + 1; render(); }); });
      var terms = A[i0].map(function (a, k) { return '{\\color{#3b82f6}(' + H.tn(a) + ')}\\cdot{\\color{#e8590c}(' + H.tn(B[k][j0]) + ')}'; }).join(' + ');
      P('$$(AB)_{' + st.i + st.j + '} = ' + terms + ' = ' + H.tn(C[i0][j0]) + '$$');
      var BAok = B[0].length === A.length;
      out('size', m + '×' + p); out('cell', 'dòng ' + st.i + ', cột ' + st.j + ': ' + H.f(C[i0][j0]));
      out('ba', BAok ? 'có, cỡ ' + B.length + '×' + A[0].length : 'không xác định');
    }
    load();
    el.__debug = function () { return st; };
  });
})();
