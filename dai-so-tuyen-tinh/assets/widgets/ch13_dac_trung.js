/* ch13_dac_trung.js — Đồ thị p(λ) = det(λI − A) của ma trận 2×2 nhập được. */
(function () {
  'use strict';
  var A0 = [[2, 1], [1, 2]];
  GeoWidget.register('ch13_dac_trung', function (ui, el) {
    var C3 = CH13, st = { A: A0.map(function (r) { return r.slice(); }), l: 0 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); refit(); } });
    var sl = ui.slider({ label: 'Thử một giá trị λ', min: -10, max: 10, step: 0.1, value: st.l, decimals: 1, onInput: function (v) { st.l = v; update(); if (B) B.board.update(); } });
    var row = ui.row();
    [['[[2,1],[1,2]]', A0], ['Phép quay 90°', [[0, -1], [1, 0]]], ['Trượt', [[1, 1], [0, 1]]]].forEach(function (o, i) {
      ui.button(row, i ? o[0] : 'Đặt lại', function () { st.A = o[1].map(function (r) { return r.slice(); }); st.l = 0; sl.set(0); mi.set(st.A); refit(); }, 'chip');
    });
    var out = ui.readout([['tr', 'Vết tr A'], ['det', 'det A'], ['D', 'Δ = tr² − 4 det'], ['r', 'Trị riêng thực'], ['p', 'p(λ) tại λ đang thử']]);
    function frame() {
      var c = C3.charPoly(st.A), tr = -c[1], d = c[2], D = tr * tr - 4 * d, m = tr / 2;
      var w = Math.max(4, Math.sqrt(Math.abs(D)) / 2 + 2), ymin = Math.min(0, -D / 4), top = Math.max(0, -D / 4) + w * w * 0.8, h = top - ymin;
      return [m - w, top, m + w, ymin - h * 0.45];
    }
    var B = GeoWidget.board2d(ui, { bbox: frame(), axis: true, grid: false, keepAspect: false, aria: 'Đồ thị đa thức đặc trưng theo λ' });
    var P = LA.panel(ui);
    function p(x) { return C3.polyAt(C3.charPoly(st.A), x); }
    function update() {
      var c = C3.charPoly(st.A), tr = -c[1], d = c[2], D = tr * tr - 4 * d, rs = C3.roots(c);
      out('tr', C3.f(tr)); out('det', C3.f(d)); out('D', C3.f(D));
      out('r', rs.length ? rs.map(function (r) { return 'λ = ' + C3.f(r.l) + (r.m > 1 ? ' (kép)' : ''); }).join(', ') : 'không có');
      out('p', 'p(' + C3.f(st.l) + ') = ' + C3.f(p(st.l)));
      var M = C3.shift(st.A, st.l);
      P('$$p(\\lambda) = \\lambda^2 ' + term(-tr, '\\lambda') + ' ' + term(d, '') + '$$$$\\lambda = ' + C3.tex(st.l) + ':\\quad \\det(\\lambda I - A) = \\det' + C3.matTex(M) + ' = ' + C3.tex(C3.det(M)) + '$$');
    }
    function term(k, x) {
      if (Math.abs(k) < 1e-9) return '';
      var a = Math.abs(k); return (k < 0 ? '- ' : '+ ') + (x && Math.abs(a - 1) < 1e-9 ? '' : C3.tex(a)) + x;
    }
    function draw(board, C) {
      board.create('functiongraph', [p], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[2] - (b[2] - b[0]) * 0.04; }, function () { var b = board.getBoundingBox(); return (b[1] - b[3]) * 0.05; }, 'λ'], { fontSize: 16, strokeColor: C.muted, anchorX: 'right', fixed: true });
      C3.roots(C3.charPoly(st.A)).forEach(function (r) {
        board.create('point', [r.l, 0], { name: 'λ = ' + C3.f(r.l), size: 5, color: C.green, fixed: true, label: { offset: [-18, -16], strokeColor: C.green } });
      });
      var q = board.create('point', [function () { return st.l; }, function () { return p(st.l); }], { name: '', size: 5, color: C.orange, fixed: true });
      board.create('segment', [[function () { return st.l; }, 0], q], { strokeColor: C.orange, dash: 2, strokeWidth: 2, highlight: false });
    }
    function refit() { update(); if (B) { B.board.setBoundingBox(frame(), false); B.build(draw); } }
    update(); if (B) B.build(draw);
    el.__debug = function () { return st; };
  });
})();
