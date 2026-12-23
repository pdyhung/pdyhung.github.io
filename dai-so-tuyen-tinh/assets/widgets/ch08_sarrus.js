/* ch08_sarrus.js — Quy tắc Sarrus: chép lại hai cột đầu, tô từng đường chéo. */
(function () {
  'use strict';
  GeoWidget.register('ch08_sarrus', function (ui, el) {
    var st = { A: LA.mat([[2, 1, 3], [0, -1, 2], [4, 1, 1]]), k: 0 };
    LA.matrixInput(ui, { label: 'Ma trận $A$', value: LA.num(st.A), onChange: function (M) { st.A = M; show(); } });
    var row = ui.row();
    ui.button(row, '◀ Lùi', function () { st.k = Math.max(0, st.k - 1); show(); }, 'btn secondary');
    ui.button(row, 'Đường chéo tiếp ▶', function () { st.k = Math.min(6, st.k + 1); show(); }, 'btn');
    ui.button(row, 'Tất cả', function () { st.k = 6; show(); }, 'btn secondary');
    var out = ui.readout([['p', 'Tổng 3 tích xuôi'], ['m', 'Tổng 3 tích ngược'], ['d', 'det A']]);
    var box = CH08.stage(ui);
    function cells(t) { return [0, 1, 2].map(function (i) { return [i, t < 3 ? t + i : (t - 3) + 2 - i]; }); }
    function prod(t) { return cells(t).reduce(function (p, c) { return LA.mul(p, st.A[c[0]][c[1] % 3]); }, LA.fr(1)); }
    function show() {
      var ext = st.A.map(function (r) { return r.concat([r[0], r[1]]); });
      var cur = st.k ? st.k - 1 : -1, on = cur >= 0 ? cells(cur) : [];
      var p = LA.fr(0), m = LA.fr(0), list = [];
      for (var t = 0; t < st.k; t++) {
        var v = prod(t); if (t < 3) p = LA.add(p, v); else m = LA.add(m, v);
        list.push('<li>' + (t < 3 ? 'Xuôi (+): ' : 'Ngược (−): ') + '$' + cells(t).map(function (c) { return CH08.par(st.A[c[0]][c[1] % 3]); }).join('\\cdot ') + ' = ' + LA.texN(v) + '$</li>');
      }
      out('p', st.k ? CH08.str(p) : '…'); out('m', st.k > 3 ? CH08.str(m) : '…'); out('d', st.k === 6 ? CH08.str(LA.sub(p, m)) : '…');
      var html = '<p>Hai cột đầu được chép sang bên phải (chữ nghiêng).</p><div class="c8-wrap">' + CH08.mat(ext, function (i, j) {
        var hit = on.some(function (c) { return c[0] === i && c[1] === j; });
        return hit ? (cur < 3 ? 'hi' : 'or') : j >= 3 ? 'ghost' : '';
      }, 3) + '</div>';
      html += st.k ? '<ul style="display:inline-block;text-align:left">' + list.join('') + '</ul>' : '<p>Bấm “Đường chéo tiếp” để tính từng tích.</p>';
      if (st.k === 6) html += '<p>$\\det A = ' + LA.texN(p) + ' - ' + CH08.par(m) + ' = ' + LA.texN(LA.sub(p, m)) + '$</p>';
      LA.render(box, html);
    }
    show();
    el.__debug = function () { return { k: st.k, det: LA.num(LA.det(st.A)) }; };
  });
})();
