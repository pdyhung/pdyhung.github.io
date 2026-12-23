/* ch08_khu_nghich_dao.js — Khử Gauss–Jordan trên [A | I] từng bước, kèm ma trận sơ cấp của mỗi bước. */
(function () {
  'use strict';
  var PRE = { 2: [[2, 1], [5, 3]], 3: [[1, 0, 1], [2, 1, 0], [0, 1, -1]] };
  GeoWidget.register('ch08_khu_nghich_dao', function (ui, el) {
    var st = { n: 3, A: LA.mat(PRE[3]), i: 0 }, res;
    ui.select({ label: 'Cỡ ma trận', value: '3', options: [['2', '2 × 2'], ['3', '3 × 3']], onChange: function (v) { st.n = +v; st.A = mi[st.n].get(); vis(); load(); } });
    var wrap = {}, mi = {};
    [2, 3].forEach(function (n) {
      wrap[n] = document.createElement('div'); ui.side.appendChild(wrap[n]);
      mi[n] = LA.matrixInput(ui, { label: 'Ma trận $A$ (' + n + ' × ' + n + ')', value: PRE[n], onChange: function (M) { st.A = M; load(); } }, wrap[n]);
    });
    function vis() { [2, 3].forEach(function (n) { wrap[n].style.display = n === st.n ? '' : 'none'; }); }
    var row = ui.row();
    ui.button(row, '⏮ Đầu', function () { go(0); }, 'btn secondary');
    ui.button(row, '◀ Lùi', function () { go(st.i - 1); }, 'btn secondary');
    ui.button(row, 'Bước sau ▶', function () { go(st.i + 1); }, 'btn');
    ui.button(row, 'Cuối ⏭', function () { go(res.steps.length); }, 'btn secondary');
    var out = ui.readout([['s', 'Bước'], ['k', 'Kết luận']]);
    var box = CH08.stage(ui);
    function load() { res = LA.rref(LA.augment(st.A, LA.I(st.n)), { cols: st.n }); st.i = 0; show(); }
    function go(i) { st.i = Math.max(0, Math.min(res.steps.length, i)); show(); }
    function right(M) { return M.map(function (r) { return r.slice(st.n); }); }
    function show() {
      var n = st.n, total = res.steps.length, done = st.i === total, ok = res.pivots.length === n;
      var cur = st.i ? res.steps[st.i - 1] : null, M = cur ? cur.M : LA.augment(st.A, LA.I(n));
      out('s', st.i + ' / ' + total);
      out('k', !done ? 'đang khử…' : ok ? 'A khả nghịch: nửa phải là A⁻¹' : 'A không khả nghịch (hạng ' + res.pivots.length + ' < ' + n + ')');
      var html = '<p>' + (cur ? 'Vừa làm: $' + cur.op + '$' : 'Ghép $I_' + n + '$ vào bên phải $A$') + '</p>' +
        '<div class="c8-wrap">' + CH08.mat(M, function (i, j) { return cur && cur.rows.indexOf(i) >= 0 ? 'hi' : done && ok && j >= n ? 'gr' : ''; }, n) + '</div>';
      if (cur) {
        var prev = st.i > 1 ? res.steps[st.i - 2].M : LA.augment(st.A, LA.I(n));
        var E = LA.mm(right(cur.M), LA.inv(right(prev)));
        html += '<p>Ma trận sơ cấp của bước này (nhân vào bên trái):</p><p>$E_{' + st.i + '} = ' + LA.texM(E) + '$</p>';
      }
      if (!done) html += '<p>Phép tiếp theo: $' + res.steps[st.i].op + '$</p>';
      else if (ok) html += '<p>Nửa trái đã là $I_' + n + '$, vậy</p><p>$A^{-1} = ' + LA.texM(right(M)) + '$</p>';
      else html += '<p>Nửa trái không thể thành $I_' + n + '$ (thiếu trụ), nên $A$ không có nghịch đảo.</p>';
      LA.render(box, html);
    }
    vis(); load();
    el.__debug = function () { return { i: st.i, total: res.steps.length, rank: res.pivots.length, inv: res.pivots.length === st.n ? LA.num(right(res.R)) : null }; };
  });
})();
