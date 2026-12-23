/* ch07_hang.js — Ma trận m×n: hạng quyết định đơn ánh, toàn ánh; kèm vectơ làm chứng. */
(function () {
  'use strict';
  var SIZES = {
    '2x2': [[1, 2], [2, 4]], '3x2': [[1, 0], [2, 1], [0, 3]], '2x3': [[1, 2, 0], [0, 1, 1]], '3x3': [[1, 2, 3], [0, 1, 4], [1, 3, 7]]
  };
  GeoWidget.register('ch07_hang', function (ui, el) {
    var H = window.CH07, st = { key: '3x2', A: null };
    ui.select({ label: 'Cỡ m×n của A', value: st.key, options: [['2x2', '2×2'], ['3x2', '3×2 (từ R² vào R³)'], ['2x3', '2×3 (từ R³ vào R²)'], ['3x3', '3×3']], onChange: function (v) { st.key = v; load(); } });
    var holder = document.createElement('div'); ui.side.appendChild(holder);
    var out = ui.readout([['r', 'Hạng của A'], ['i', 'Đơn ánh (hạng = số cột)'], ['s', 'Toàn ánh (hạng = số dòng)']]);
    var stage = H.htmlStage(ui);
    function load() {
      st.A = SIZES[st.key].map(function (r) { return r.slice(); }); holder.innerHTML = '';
      LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); render(); } }, holder);
      render();
    }
    function render() {
      var A = st.A, m = A.length, n = A[0].length, e = LA.rref(A), rk = e.pivots.length, inj = rk === n, sur = rk === m;
      out('r', String(rk)); out('i', inj ? 'có' : 'không'); out('s', sur ? 'có' : 'không');
      var w1, w2;
      if (inj) w1 = 'Không có biến tự do nên $N(A) = \\{\\vec 0\\}$: hai đầu vào khác nhau luôn cho hai đầu ra khác nhau.';
      else w1 = 'Vectơ $\\vec z = ' + LA.texV(LA.nullBasis(A)[0]) + ' \\ne \\vec 0$ có $A\\vec z = \\vec 0 = A\\vec 0$: hai đầu vào, một đầu ra.';
      if (sur) w2 = 'Dòng nào cũng có trụ nên $A\\vec x = \\vec b$ giải được với mọi $\\vec b$.';
      else {
        for (var i = 0; i < m; i++) {
          var b = A.map(function (_, k) { return k === i ? 1 : 0; });
          if (LA.solve(A, b).type === 'none') { w2 = 'Vectơ $\\vec b = ' + LA.texV(b) + '$ không thuộc $C(A)$: không đầu vào nào cho ra $\\vec b$ ấy.'; break; }
        }
      }
      LA.render(stage, '<p>$$A = ' + LA.texM(A) + ' \\quad\\longrightarrow\\quad \\operatorname{rref}(A) = ' + LA.texM(e.R, { pivots: e.pivots.map(function (j, i) { return [i, j]; }) }) + '$$</p><p>' + w1 + '</p><p>' + w2 + '</p>');
    }
    load();
    el.__debug = function () { return st; };
  });
})();
