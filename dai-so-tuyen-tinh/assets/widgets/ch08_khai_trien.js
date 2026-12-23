/* ch08_khai_trien.js — Khai triển định thức theo một dòng hoặc cột bất kỳ (3 × 3, 4 × 4). */
(function () {
  'use strict';
  var PRE = { 3: [[2, 1, 3], [0, -1, 0], [4, 1, 1]], 4: [[1, 2, 0, 1], [0, 3, 0, 0], [2, 1, 4, -1], [1, 0, 0, 2]] };
  GeoWidget.register('ch08_khai_trien', function (ui, el) {
    var st = { n: 4, A: LA.mat(PRE[4]), by: 'row', idx: 1, t: 0 };
    ui.select({ label: 'Cỡ ma trận', value: '4', options: [['3', '3 × 3'], ['4', '4 × 4']], onChange: function (v) { st.n = +v; st.A = mi[st.n].get(); st.idx = Math.min(st.idx, st.n - 1); st.t = 0; fill(); vis(); show(); } });
    var wrap = {}, mi = {};
    [3, 4].forEach(function (n) {
      wrap[n] = document.createElement('div'); ui.side.appendChild(wrap[n]);
      mi[n] = LA.matrixInput(ui, { label: 'Ma trận $A$ (' + n + ' × ' + n + ')', value: PRE[n], onChange: function (M) { if (n !== st.n) return; st.A = M; show(); } }, wrap[n]);
    });
    function vis() { [3, 4].forEach(function (n) { wrap[n].style.display = n === st.n ? '' : 'none'; }); }
    var selBy = ui.select({ label: 'Khai triển theo', value: 'row', options: [['row', 'Dòng'], ['col', 'Cột']], onChange: function (v) { st.by = v; st.t = 0; show(); } });
    var selI = ui.select({ label: 'Số thứ tự dòng / cột', value: '1', options: [['0', '1'], ['1', '2'], ['2', '3'], ['3', '4']], onChange: function (v) { st.idx = Math.min(+v, st.n - 1); st.t = 0; show(); } });
    function fill() { selI.options[3].hidden = selI.options[3].disabled = st.n === 3; selI.value = String(st.idx); }
    var row = ui.row();
    ui.button(row, '◀ Số hạng trước', function () { st.t = (st.t + st.n - 1) % st.n; show(); }, 'btn secondary');
    ui.button(row, 'Số hạng sau ▶', function () { st.t = (st.t + 1) % st.n; show(); }, 'btn');
    ui.button(row, 'Chọn chỗ nhiều số 0', function () {
      var best = -1;
      ['row', 'col'].forEach(function (by) { for (var k = 0; k < st.n; k++) { var z = 0; for (var j = 0; j < st.n; j++) if (LA.isZero(by === 'row' ? st.A[k][j] : st.A[j][k])) z++; if (z > best) { best = z; st.by = by; st.idx = k; } } });
      selBy.value = st.by; selI.value = String(st.idx); st.t = 0; show();
    }, 'btn secondary');
    var out = ui.readout([['z', 'Số hạng phải tính'], ['d', 'det A']]);
    var box = CH08.stage(ui);
    function pos(k) { return st.by === 'row' ? [st.idx, k] : [k, st.idx]; }
    function show() {
      var n = st.n, p = pos(st.t), i = p[0], j = p[1], terms = [], total = LA.fr(0), nz = 0;
      for (var k = 0; k < n; k++) {
        var q = pos(k), a = st.A[q[0]][q[1]], sg = (q[0] + q[1]) % 2 ? -1 : 1, M = LA.det(LA.minor(st.A, q[0], q[1]));
        var v = LA.mul(LA.mul(sg, a), M); total = LA.add(total, v); if (!LA.isZero(a)) nz++;
        terms.push({ sg: sg, a: a, M: M, v: v });
      }
      out('z', nz + ' / ' + n); out('d', CH08.str(total));
      var T = terms[st.t], signs = st.A.map(function (r, a) { return r.map(function (_, b) { return (a + b) % 2 ? '−' : '+'; }); });
      var signHtml = '<table class="c8-mat">' + signs.map(function (r, a) { return '<tr>' + r.map(function (s, b) { return '<td class="' + (a === i && b === j ? 'or' : (st.by === 'row' ? a === st.idx : b === st.idx) ? 'hi' : '') + '">' + s + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      var html = '<p>Ma trận $A$: bỏ dòng ' + (i + 1) + ' và cột ' + (j + 1) + ' &nbsp;|&nbsp; bảng dấu</p><div class="c8-wrap">' +
        CH08.mat(st.A, function (a, b) { return a === i && b === j ? 'or' : a === i || b === j ? 'off' : 'gr'; }) + '</div> &nbsp; <div class="c8-wrap">' + signHtml + '</div>';
      html += '<p>$' + (T.sg < 0 ? '-' : '+') + '\\; a_{' + (i + 1) + (j + 1) + '}\\det A_{' + (i + 1) + (j + 1) + '} = ' + (T.sg < 0 ? '-' : '') + CH08.par(T.a) + '\\cdot\\det' + LA.texM(LA.minor(st.A, i, j)).replace('\\left[', '\\left[').trim() + ' = ' + LA.texN(T.v) + '$</p>';
      html += '<p>Cộng cả ' + n + ' số hạng theo ' + (st.by === 'row' ? 'dòng ' : 'cột ') + (st.idx + 1) + ':</p><p>$\\det A = ' + terms.map(function (t, k) { return (k ? ' + ' : '') + CH08.par(t.v); }).join('') + ' = ' + LA.texN(total) + '$</p>';
      LA.render(box, html);
    }
    fill(); vis(); show();
    el.__debug = function () { return { n: st.n, by: st.by, idx: st.idx, det: LA.num(LA.det(st.A)) }; };
  });
})();
