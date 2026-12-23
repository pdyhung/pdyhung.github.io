/* ch08_tam_giac.js — Khử 4 × 4 về tam giác trên (chỉ đổi chỗ và cộng bội dòng), theo dõi dấu, nhân đường chéo. */
(function () {
  'use strict';
  var PRE = [[1, 2, 0, 1], [2, 5, 1, 1], [0, 1, 3, 2], [1, 2, 1, 4]];
  function reduce(A) {
    var M = LA.mat(A), n = M.length, sign = 1, steps = [{ M: M.map(function (r) { return r.slice(); }), op: null, rows: [], sign: 1 }];
    function snap(op, rows) { steps.push({ M: M.map(function (r) { return r.slice(); }), op: op, rows: rows, sign: sign }); }
    for (var c = 0; c < n - 1; c++) {
      var p = c; while (p < n && LA.isZero(M[p][c])) p++;
      if (p === n) continue;
      if (p !== c) { var t = M[p]; M[p] = M[c]; M[c] = t; sign = -sign; snap('d_{' + (c + 1) + '} \\leftrightarrow d_{' + (p + 1) + '}', [c, p]); }
      for (var i = c + 1; i < n; i++) if (!LA.isZero(M[i][c])) {
        var f = LA.div(M[i][c], M[c][c]); M[i] = LA.vsub(M[i], LA.vscale(f, M[c]));
        var a = LA.num(f) > 0 ? f : LA.neg(f), k = LA.num(a) === 1 ? '' : LA.texN(a);
        snap('d_{' + (i + 1) + '} \\to d_{' + (i + 1) + '} ' + (LA.num(f) > 0 ? '- ' : '+ ') + k + 'd_{' + (c + 1) + '}', [i]);
      }
    }
    return steps;
  }
  GeoWidget.register('ch08_tam_giac', function (ui, el) {
    var st = { A: LA.mat(PRE), i: 0 }, S;
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$ (4 × 4)', value: PRE, onChange: function (M) { st.A = M; load(); } });
    var row = ui.row();
    ui.button(row, '⏮ Đầu', function () { go(0); }, 'btn secondary');
    ui.button(row, '◀ Lùi', function () { go(st.i - 1); }, 'btn secondary');
    ui.button(row, 'Bước sau ▶', function () { go(st.i + 1); }, 'btn');
    ui.button(row, 'Cuối ⏭', function () { go(S.length - 1); }, 'btn secondary');
    var row2 = ui.row('Ma trận mẫu');
    [['Mẫu 1', PRE], ['Cần đổi dòng', [[0, 1, 2, 1], [1, 1, 0, 2], [2, 0, 1, 1], [1, 2, 1, 0]]], ['Suy biến', [[1, 2, 3, 4], [2, 4, 6, 8], [0, 1, 1, 0], [1, 0, 1, 1]]]].forEach(function (p) {
      ui.button(row2, p[0], function () { st.A = LA.mat(p[1]); mi.set(st.A); load(); }, 'chip');
    });
    var out = ui.readout([['s', 'Bước'], ['g', 'Dấu tích lũy'], ['d', 'det A']]);
    var box = CH08.stage(ui);
    function load() { S = reduce(st.A); st.i = 0; show(); }
    function go(i) { st.i = Math.max(0, Math.min(S.length - 1, i)); show(); }
    function show() {
      var c = S[st.i], done = st.i === S.length - 1, diag = c.M.map(function (r, k) { return r[k]; });
      var det = LA.fr(c.sign); diag.forEach(function (x) { det = LA.mul(det, x); });
      out('s', st.i + ' / ' + (S.length - 1)); out('g', c.sign > 0 ? '+1' : '−1'); out('d', done ? CH08.str(det) : '…');
      var html = '<p>' + (c.op ? 'Vừa làm: $' + c.op + '$' : 'Ma trận ban đầu') + '</p><div class="c8-wrap">' +
        CH08.mat(c.M, function (i, j) { return done && i === j ? 'gr' : c.rows.indexOf(i) >= 0 ? 'hi' : done && i > j ? 'off' : ''; }) + '</div>';
      if (done) html += '<p>Đã là ma trận tam giác trên. $\\det A = ' + (c.sign < 0 ? '-' : '') + diag.map(CH08.par).join('\\cdot ') + ' = ' + LA.texN(det) + '$</p>';
      else html += '<p>Phép tiếp theo: $' + S[st.i + 1].op + '$</p>';
      LA.render(box, html);
    }
    load();
    el.__debug = function () { return { i: st.i, n: S.length - 1, det: LA.num(LA.det(st.A)) }; };
  });
})();
