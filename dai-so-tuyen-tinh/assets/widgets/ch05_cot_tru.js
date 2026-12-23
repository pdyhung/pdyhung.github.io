/* ch05_cot_tru.js — Cột trụ của rref(A) chỉ ra cột nào của A lập thành cơ sở của C(A). */
(function () {
  'use strict';
  var PRE = [['Mẫu 1', [[1, 2, 0, 1], [1, 2, 1, 3], [2, 4, 1, 4]]], ['Mẫu 2', [[1, 0, 2, 1], [0, 1, 1, 1], [1, 1, 3, 3]]], ['Cột đầu bằng 0', [[0, 1, 2, 3], [0, 2, 4, 6], [0, 1, 3, 5]]]];
  GeoWidget.register('ch05_cot_tru', function (ui, el) {
    var st = { A: PRE[0][1] };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$ cỡ 3 × 4', value: st.A, onChange: function (M) { st.A = M; show(); } });
    var row = ui.row('Mẫu');
    PRE.forEach(function (p) { ui.button(row, p[0], function () { st.A = p[1]; mi.set(st.A); show(); }, 'chip'); });
    var out = ui.readout([['p', 'Cột trụ'], ['d', 'Số chiều của C(A)']]);
    ui.stage.style.height = 'auto';
    var box = document.createElement('div'); box.style.cssText = 'padding:12px 16px;overflow-x:auto;line-height:1.8';
    ui.stage.appendChild(box);
    function show() {
      var e = LA.rref(st.A), piv = e.pivots, cols = LA.cols(st.A), n = cols.length;
      var mark = []; for (var i = 0; i < st.A.length; i++) piv.forEach(function (j) { mark.push([i, j]); });
      out('p', piv.length ? piv.map(function (j) { return j + 1; }).join(', ') : 'không có'); out('d', String(piv.length));
      var h = 'Ma trận $A$ và $\\operatorname{rref}(A)$ (cột trụ tô cam):$$A = ' + LA.texM(st.A, { pivots: mark }) + '$$$$\\operatorname{rref}(A) = ' + LA.texM(e.R, { pivots: mark }) + '$$';
      var rel = [];
      for (var f = 0; f < n; f++) if (piv.indexOf(f) < 0) {
        rel.push('\\vec a_{' + (f + 1) + '} = ' + LA.texComb(piv.map(function (_, k) { return e.R[k][f]; }), piv.map(function (j) { return '\\vec a_{' + (j + 1) + '}'; })).replace(/^0$/, '\\vec 0'));
      }
      h += rel.length ? 'Cột không trụ đọc được từ $\\operatorname{rref}(A)$, và hệ thức ấy đúng cho cả cột của $A$:$$' + rel.join(',\\qquad ') + '$$' : 'Mọi cột đều là cột trụ: các cột độc lập tuyến tính.';
      h += piv.length ? 'Cơ sở của $C(A)$ lấy từ <b>chính $A$</b>:$$\\left\\{' + piv.map(function (j) { return LA.texV(cols[j]); }).join(',\\ ') + '\\right\\}$$' : '$C(A) = \\{\\vec 0\\}$, cơ sở là tập rỗng.';
      LA.render(box, h);
    }
    show();
    el.__debug = function () { return st; };
  });
})();
