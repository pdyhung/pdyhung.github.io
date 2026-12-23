/* ch09_tich.js — Đối chiếu (AB)ᵀ với BᵀAᵀ từng phần tử; A cỡ 2×3, B cỡ 3×2. */
(function () {
  'use strict';
  var BLUE = '#3b82f6', ORANGE = '#e8590c';
  GeoWidget.register('ch09_tich', function (ui, el) {
    var A0 = [[1, 2, 0], [-1, 3, 1]], B0 = [[2, 1], [0, -1], [4, 3]];
    var st = { A: LA.mat(A0), B: LA.mat(B0), i: 0, j: 0 };
    var ma = LA.matrixInput(ui, { label: 'Ma trận $A$ (2×3)', value: A0, onChange: function (M) { st.A = M; show(); } });
    var mb = LA.matrixInput(ui, { label: 'Ma trận $B$ (3×2)', value: B0, onChange: function (M) { st.B = M; show(); } });
    ui.select({ label: 'Xét phần tử (dòng, cột) của (AB)ᵀ', value: '0,0', options: [['0,0', '(1, 1)'], ['0,1', '(1, 2)'], ['1,0', '(2, 1)'], ['1,1', '(2, 2)']], onChange: function (v) { var p = v.split(','); st.i = +p[0]; st.j = +p[1]; show(); } });
    ui.button(ui.row(), '↺ Đặt lại số', function () { ma.set(A0); mb.set(B0); st.A = LA.mat(A0); st.B = LA.mat(B0); show(); }, 'btn secondary');
    var out = ui.readout([['e', 'Phần tử đang xét'], ['s', '(AB)ᵀ = BᵀAᵀ ?']]);
    var box = document.createElement('div'); ui.stage.appendChild(box);
    ui.stage.style.height = 'auto'; box.style.cssText = 'padding:12px 16px;overflow-x:auto;width:100%;box-sizing:border-box';
    function mat(M, mark) {
      return '\\begin{bmatrix}' + M.map(function (r, i) { return r.map(function (x, j) { var c = mark(i, j), s = LA.texN(x); return c ? '{\\color{' + c + '}\\boxed{' + s + '}}' : s; }).join('&'); }).join('\\\\') + '\\end{bmatrix}';
    }
    function show() {
      var i = st.i, j = st.j, At = LA.T(st.A), Bt = LA.T(st.B), L = LA.T(LA.mm(st.A, st.B)), Rr = LA.mm(Bt, At), W = LA.mm(At, Bt);
      var same = JSON.stringify(L) === JSON.stringify(Rr), e = function (r, c) { return r === i && c === j ? '#8b5cf6' : ''; };
      var terms = [0, 1, 2].map(function (k) { return '({\\color{' + ORANGE + '}' + LA.texN(Bt[i][k]) + '})({\\color{' + BLUE + '}' + LA.texN(At[k][j]) + '})'; }).join(' + ');
      LA.render(box,
        '$$A = ' + mat(st.A, function (r) { return r === j ? BLUE : ''; }) + '\\quad B = ' + mat(st.B, function (r, c) { return c === i ? ORANGE : ''; }) + '$$' +
        '$$(AB)^T = ' + mat(L, e) + '$$' +
        '$$B^TA^T = ' + mat(Bt, function (r) { return r === i ? ORANGE : ''; }) + mat(At, function (r, c) { return c === j ? BLUE : ''; }) + ' = ' + mat(Rr, e) + '$$' +
        '<p>Dòng ' + (i + 1) + ' của $B^T$ nhân cột ' + (j + 1) + ' của $A^T$:</p>$$' + terms + ' = ' + LA.texN(Rr[i][j]) + '$$' +
        '<p>Nếu giữ nguyên thứ tự, $A^TB^T$ có cỡ $3\\times 3$, không thể bằng $(AB)^T$:</p>$$A^TB^T = ' + mat(W, function () { return ''; }) + '$$');
      out('e', '(' + (i + 1) + ', ' + (j + 1) + ') = ' + LA.num(L[i][j]).toString().replace('.', ','));
      out('s', same ? 'Bằng nhau ở cả 4 phần tử' : 'Khác nhau');
    }
    show();
    el.__debug = function () { return st; };
  });
})();
