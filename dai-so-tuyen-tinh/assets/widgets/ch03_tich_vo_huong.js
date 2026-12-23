/* ch03_tich_vo_huong.js — a·b, độ dài và hình chiếu của b lên đường thẳng chứa a. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch03_tich_vo_huong', function (ui, el) {
    var st = { ax: 4, ay: 1, bx: 2, by: 3 }, inp = {};
    var ga = ui.group('Vectơ a'), gb = ui.group('Vectơ b');
    [['ax', 'a₁', ga], ['ay', 'a₂', ga], ['bx', 'b₁', gb], ['by', 'b₂', gb]].forEach(function (q) {
      inp[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: -6, max: 6, step: 0.1, onChange: function (v) { st[q[0]] = v; B.build(draw); } }, q[2]);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.ax = 4; st.ay = 1; st.bx = 2; st.by = 3; B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['d', 'a · b'], ['na', 'Độ dài ‖a‖'], ['nb', 'Độ dài ‖b‖'], ['pr', 'Hình chiếu có dấu của b lên a'], ['s', 'Dấu của a · b cho biết']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Hai vectơ a, b và hình chiếu của b lên a' });
    var P = LA.panel(ui);
    function vals() {
      var d = st.ax * st.bx + st.ay * st.by, na = Math.hypot(st.ax, st.ay), nb = Math.hypot(st.bx, st.by);
      return { d: d, na: na, nb: nb, pr: na ? d / na : 0 };
    }
    function refresh() {
      Object.keys(inp).forEach(function (k) { if (document.activeElement !== inp[k]) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); } });
      var v = vals(), d = Math.round(v.d * 1000) / 1000;
      out('d', f(d)); out('na', f(v.na)); out('nb', f(v.nb)); out('pr', f(v.pr));
      out('s', !v.na || !v.nb ? 'có vectơ không' : d > 0 ? 'góc nhọn (cùng phía)' : d < 0 ? 'góc tù (ngược phía)' : 'vuông góc');
      var t = function (x) { var s = f(x).replace('−', '-').replace(',', '{,}'); return x < 0 ? '(' + s + ')' : s; };
      P('$$\\vec a\\cdot\\vec b = ' + t(st.ax) + '\\cdot ' + t(st.bx) + ' + ' + t(st.ay) + '\\cdot ' + t(st.by) + ' = ' + f(d).replace('−', '-').replace(',', '{,}') + '$$');
    }
    function draw(board, C) {
      function hid(x, y) { return board.create('point', [x, y], { visible: false, withLabel: false }); }
      var O = hid(0, 0);
      var A = board.create('point', [st.ax, st.ay], { name: 'a', size: 5, color: C.blue });
      var Bp = board.create('point', [st.bx, st.by], { name: 'b', size: 5, color: C.orange });
      var k = function () { var q = st.ax * st.ax + st.ay * st.ay; return q ? (st.ax * st.bx + st.ay * st.by) / q : 0; };
      var H = hid(function () { return k() * st.ax; }, function () { return k() * st.ay; });
      board.create('line', [O, hid(function () { return st.ax || (st.ay ? 0 : 1); }, function () { return st.ay; })], { strokeColor: C.muted, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
      LA.arrow(board, O, A, C.blue); LA.arrow(board, O, Bp, C.orange);
      board.create('segment', [Bp, H], { strokeColor: C.muted, strokeWidth: 1.5, dash: 3, fixed: true });
      board.create('segment', [O, H], { strokeColor: C.green, highlightStrokeColor: C.green, strokeWidth: 7, strokeOpacity: 0.5, fixed: true });
      [[A, 'ax', 'ay'], [Bp, 'bx', 'by']].forEach(function (q) {
        q[0].on('drag', function () { st[q[1]] = r1(q[0].X()); st[q[2]] = r1(q[0].Y()); q[0].setPosition(JXG.COORDS_BY_USER, [st[q[1]], st[q[2]]]); board.update(); refresh(); });
      });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
