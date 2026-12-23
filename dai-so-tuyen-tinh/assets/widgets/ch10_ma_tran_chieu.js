/* ch10_ma_tran_chieu.js — Ma trận P chiếu vuông góc lên đường thẳng span(a; b) trong R². */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var tup = function (v) { return '(' + v.map(f).join('; ') + ')'; };
  var dot = function (a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); };
  GeoWidget.register('ch10_ma_tran_chieu', function (ui, el) {
    var st = { a: 2, b: 1, x: 1, y: 3, sq: true }, inp = {};
    var g1 = ui.group('Vectơ chỉ phương của V'), g2 = ui.group('Vectơ x');
    function num(k, label, parent) { inp[k] = ui.number({ label: label, value: st[k], min: -8, max: 8, step: 0.5, onChange: function (v) { st[k] = v; redraw(); } }, parent); }
    num('a', 'a', g1); num('b', 'b', g1); num('x', 'x₁', g2); num('y', 'x₂', g2);
    ui.checkbox('Vẽ ảnh của cả một lưới điểm', st.sq, function (v) { st.sq = v; redraw(); });
    var out = ui.readout([['px', 'Px (hình chiếu)'], ['ppx', 'P(Px)'], ['q', '(I − P)x'], ['dot', 'Px · (I − P)x'], ['tr', 'Vết của P, định thức của P']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 4.5, 5, -4.5], axis: true, grid: true, aria: 'Chiếu vuông góc lên một đường thẳng' });
    var panel = LA.panel(ui);
    function P() { var q = st.a * st.a + st.b * st.b; return q < 1e-9 ? null : LA.projMatrix([[st.a], [st.b]]); }
    function info() {
      var M = P();
      if (!M) { ['px', 'ppx', 'q', 'dot', 'tr'].forEach(function (k) { out(k, '—'); }); panel('Vectơ chỉ phương phải khác vectơ không.'); return; }
      var x = [st.x, st.y], px = LA.mv(M, x), ppx = LA.mv(M, px), q = LA.vsub(x, px);
      out('px', tup(LA.num(px))); out('ppx', tup(LA.num(ppx))); out('q', tup(LA.num(q))); out('dot', f(LA.num(LA.dot(px, q))));
      out('tr', f(LA.num(LA.add(M[0][0], M[1][1]))) + ' và ' + f(LA.num(LA.det(M))));
      panel('$$P = ' + LA.texM(M) + ',\\qquad I - P = ' + LA.texM(LA.madd(LA.I(2), LA.mscale(-1, M))) + ',\\qquad P^2 = ' + LA.texM(LA.mm(M, M)) + '$$');
    }
    function redraw() { if (B) B.build(draw); else info(); }
    function draw(board, C) {
      info();
      var M = P(); if (!M) return; M = LA.num(M);
      var im = function (p) { return [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]]; };
      function hid(fx) { return board.create('point', fx, { visible: false, withLabel: false }); }
      board.create('line', [hid([0, 0]), hid([st.a, st.b])], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
      if (st.sq) {
        for (var i = -3; i <= 3; i += 1.5) for (var j = -3; j <= 3; j += 1.5) {
          var p = [i, j], q = im(p);
          board.create('segment', [p, q], { strokeColor: C.muted, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
          board.create('point', p, { size: 2, color: C.muted, withLabel: false, fixed: true, highlight: false });
          board.create('point', q, { size: 2, color: C.blue, withLabel: false, fixed: true, highlight: false });
        }
      }
      var X = board.create('point', [st.x, st.y], { name: 'x', size: 5, color: C.purple });
      var Q = hid([function () { return im([st.x, st.y])[0]; }, function () { return im([st.x, st.y])[1]; }]);
      var O = hid([0, 0]);
      LA.arrow(board, O, X, C.purple);
      LA.arrow(board, O, Q, C.green, { strokeWidth: 4 });
      LA.arrow(board, Q, X, C.red);
      board.create('text', [function () { return Q.X() + 0.15; }, function () { return Q.Y() - 0.35; }, 'Px'], { color: C.green, fixed: true, fontSize: 16 });
      X.on('drag', function () {
        st.x = Math.round(X.X() * 2) / 2; st.y = Math.round(X.Y() * 2) / 2; X.setPosition(JXG.COORDS_BY_USER, [st.x, st.y]);
        inp.x.value = st.x; inp.y.value = st.y; board.update(); info();
      });
    }
    redraw();
    el.__debug = function () { return st; };
  });
})();
