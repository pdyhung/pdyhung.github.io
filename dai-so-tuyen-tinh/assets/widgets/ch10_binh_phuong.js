/* ch10_binh_phuong.js — Hệ 3 phương trình 2 ẩn vô nghiệm: tìm điểm làm tổng bình phương sai số nhỏ nhất. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var tup = function (v) { return '(' + v.map(f).join('; ') + ')'; };
  var dot = function (a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); };
  GeoWidget.register('ch10_binh_phuong', function (ui, el) {
    var DEF = [[1, 1, 3], [1, -1, 1], [1, 2, 6]];
    var st = { M: LA.mat(DEF), x: 0, y: 0 }, inp = {};
    var mi = LA.matrixInput(ui, { label: 'Ma trận mở rộng $[A \\mid \\vec b]$', value: DEF, bar: 2, onChange: function (M) { st.M = M; redraw(); } });
    var g = ui.group('Điểm thử (x; y)');
    ['x', 'y'].forEach(function (k) { inp[k] = ui.number({ label: k, value: st[k], min: -10, max: 10, step: 0.1, onChange: function (v) { st[k] = v; redraw(); } }, g); });
    ui.button(ui.row(), 'Đưa điểm tới nghiệm tốt nhất', function () { var s = best(); if (!s) return; st.x = s[0]; st.y = s[1]; inp.x.value = +s[0].toFixed(3); inp.y.value = +s[1].toFixed(3); redraw(); }, 'btn secondary');
    var out = ui.readout([['r', 'Phần dư b − Ax'], ['e', '‖b − Ax‖² tại điểm thử'], ['s', 'Nghiệm bình phương tối thiểu'], ['m', 'Giá trị nhỏ nhất'], ['o', 'Aᵀ(b − Ax)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 6, 7, -2], axis: true, grid: true, aria: 'Ba đường thẳng và điểm thử' });
    var panel = LA.panel(ui);
    function parts() { return { A: st.M.map(function (r) { return r.slice(0, 2); }), b: st.M.map(function (r) { return r[2]; }) }; }
    function best() { var p = parts(); return LA.rank(p.A) < 2 ? null : LA.num(LA.lsq(p.A, p.b)); }
    function sq(A, b, x) { var r = LA.num(LA.vsub(b, LA.mv(A, x))); return { r: r, e: dot(r, r) }; }
    function info() {
      var p = parts(), now = sq(p.A, p.b, [st.x, st.y]), s = best();
      out('r', tup(now.r)); out('e', f(now.e));
      var An = LA.num(p.A);
      out('o', tup([0, 1].map(function (j) { return dot(An.map(function (r) { return r[j]; }), now.r); })));
      if (!s) { out('s', 'các cột của A phụ thuộc: có vô số nghiệm'); out('m', '—'); panel('Hãy chọn hai cột độc lập tuyến tính.'); return; }
      var ex = LA.lsq(p.A, p.b), At = LA.T(p.A);
      out('s', tup(s)); out('m', f(sq(p.A, p.b, ex).e));
      panel('$$A^TA\\,\\hat x = A^T\\vec b:\\quad ' + LA.texM(LA.mm(At, p.A)) + '\\hat x = ' + LA.texV(LA.mv(At, p.b)) + ',\\quad \\hat x = ' + LA.texV(ex) + '$$');
    }
    function redraw() { if (B) B.build(draw); else info(); }
    function draw(board, C) {
      info();
      var cols = [C.blue, C.orange, C.green];
      LA.num(st.M).forEach(function (r, i) {
        var a = r[0], b = r[1], c = r[2], q = a * a + b * b; if (q < 1e-9) return;
        var p0 = [a * c / q, b * c / q];
        var h1 = board.create('point', p0, { visible: false, withLabel: false }), h2 = board.create('point', [p0[0] - b, p0[1] + a], { visible: false, withLabel: false });
        board.create('line', [h1, h2], { strokeColor: cols[i], strokeWidth: 2.5, fixed: true, highlight: false });
      });
      var s = best();
      if (s) board.create('point', s, { name: 'x̂', size: 4, face: 'diamond', color: C.red, fixed: true, label: { offset: [8, -12] } });
      var P = board.create('point', [st.x, st.y], { name: 'x', size: 5, color: C.purple });
      P.on('drag', function () { st.x = Math.round(P.X() * 10) / 10; st.y = Math.round(P.Y() * 10) / 10; P.setPosition(JXG.COORDS_BY_USER, [st.x, st.y]); inp.x.value = st.x; inp.y.value = st.y; info(); });
    }
    redraw();
    el.__debug = function () { return st; };
  });
})();
