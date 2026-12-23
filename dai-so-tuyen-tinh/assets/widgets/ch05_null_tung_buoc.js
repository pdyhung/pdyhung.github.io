/* ch05_null_tung_buoc.js — Khử Gauss–Jordan từng bước rồi viết nghiệm của Ax = 0. */
(function () {
  'use strict';
  var PRE = {
    '2x3': [[1, 2, 1], [2, 4, 3]],
    '3x3': [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
    '3x4': [[1, 2, 0, 3], [2, 4, 1, 4], [3, 6, 1, 7]],
    '2x4': [[1, -1, 2, 0], [2, -2, 5, 3]]
  };
  GeoWidget.register('ch05_null_tung_buoc', function (ui, el) {
    var st = { size: '3x4', A: PRE['3x4'], k: 0 };
    var holder = document.createElement('div'), mi;
    ui.select({ label: 'Cỡ ma trận', value: st.size, options: Object.keys(PRE).map(function (s) { return [s, s.replace('x', ' × ')]; }), onChange: function (s) { st.size = s; st.A = PRE[s]; st.k = 0; build(); show(); } });
    ui.side.appendChild(holder);
    function build() {
      holder.innerHTML = '';
      mi = LA.matrixInput(ui, { label: 'Ma trận $A$ (sửa được)', value: st.A, onChange: function (M) { st.A = M; st.k = 0; show(); } }, holder);
    }
    var row = ui.row('Các bước');
    ui.button(row, '⏮ Đầu', function () { st.k = 0; show(); }, 'chip');
    ui.button(row, '◀ Lùi', function () { st.k--; show(); }, 'chip');
    ui.button(row, 'Tiến ▶', function () { st.k++; show(); }, 'chip');
    ui.button(row, 'Cuối ⏭', function () { st.k = 999; show(); }, 'chip');
    var out = ui.readout([['b', 'Bước'], ['p', 'Biến trụ'], ['f', 'Biến tự do']]);
    ui.stage.style.height = 'auto';
    var box = document.createElement('div'); box.style.cssText = 'padding:12px 16px;overflow-x:auto;line-height:1.8';
    ui.stage.appendChild(box);
    function xs(list) { return list.length ? list.map(function (j) { return 'x' + (j + 1); }).join(', ') : 'không có'; }
    function show() {
      var e = LA.rref(st.A), total = e.steps.length, n = e.R[0].length;
      st.k = Math.max(0, Math.min(total, st.k));
      var M = st.k ? e.steps[st.k - 1].M : LA.mat(st.A);
      var free = []; for (var j = 0; j < n; j++) if (e.pivots.indexOf(j) < 0) free.push(j);
      var done = st.k === total;
      out('b', st.k + ' / ' + total); out('p', done ? xs(e.pivots) : '?'); out('f', done ? xs(free) : '?');
      var zero = M.map(function () { return 0; });
      var h = (st.k ? 'Phép biến đổi: $' + e.steps[st.k - 1].op + '$' : 'Ma trận mở rộng của $A\\vec x = \\vec 0$') +
        '$$' + LA.texM(LA.augment(M, zero), { bar: n, hl: st.k ? e.steps[st.k - 1].rows : [] }) + '$$';
      if (done) {
        h += 'Đã tới dạng bậc thang rút gọn. ';
        if (!free.length) h += 'Không có biến tự do nên chỉ có nghiệm tầm thường: $N(A) = \\{\\vec 0\\}$.';
        else {
          var basis = LA.nullBasis(st.A);
          h += 'Cho các biến tự do làm tham số:$$\\vec x = ' + basis.map(function (v, i) { return 'x_{' + (free[i] + 1) + '}' + LA.texV(v); }).join(' + ') + '$$' +
            '$$N(A) = \\operatorname{span}\\left(' + basis.map(function (v) { return LA.texV(v); }).join(',\\ ') + '\\right)$$';
        }
      } else h += 'Bấm “Tiến ▶” để làm bước tiếp theo.';
      LA.render(box, h);
    }
    build(); show();
    el.__debug = function () { return st; };
  });
})();
