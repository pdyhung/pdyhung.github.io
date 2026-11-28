(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch01_truc_so', function (ui, el) {
    var D = { a: -3, b: 5, c: 1 };
    var st = { a: D.a, b: D.b, c: D.c };
    var G = {}, S = {};
    ['a', 'b', 'c'].forEach(function (k) {
      S[k] = ui.slider({ label: 'Tọa độ điểm ' + k.toUpperCase(), min: -10, max: 10, step: 0.1, value: st[k], decimals: 1,
        onInput: function (v) { st[k] = v; if (G[k]) G[k].moveTo([v, 0]); refresh(); } });
    });
    var row = ui.row();
    ui.button(row, 'Đặt C vào trung điểm', function () { st.c = r1((st.a + st.b) / 2); S.c.set(st.c); if (G.c) G.c.moveTo([st.c, 0]); refresh(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { ['a', 'b', 'c'].forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['AB', 'AB = |b − a|'], ['M', 'Trung điểm M của AB'], ['AC', 'AC'], ['CB', 'CB'], ['sum', 'AC + CB'], ['btw', 'C nằm giữa A và B?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-11, 3, 11, -3], axis: false, grid: false, aria: 'Ba điểm A, B, C trên trục số' });
    function refresh() {
      var ab = Math.abs(st.b - st.a), ac = Math.abs(st.c - st.a), cb = Math.abs(st.b - st.c);
      out('AB', f(ab)); out('M', f((st.a + st.b) / 2)); out('AC', f(ac)); out('CB', f(cb)); out('sum', f(ac + cb));
      var btw = st.c >= Math.min(st.a, st.b) - 1e-9 && st.c <= Math.max(st.a, st.b) + 1e-9;
      out('btw', btw ? 'Có: AC + CB = AB' : 'Không: AC + CB > AB');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var ax = board.create('axis', [[0, 0], [1, 0]], { strokeColor: C.muted, ticks: { strokeColor: C.muted, majorHeight: 12, minorHeight: 6, label: { color: C.text } } });
      ['a', 'b', 'c'].forEach(function (k) {
        G[k] = board.create('glider', [st[k], 0, ax], { name: k.toUpperCase(), size: 5, color: k === 'c' ? C.orange : C.blue, label: { offset: [-4, 18] } });
        G[k].on('drag', function () { var v = Math.max(-10, Math.min(10, r1(G[k].X()))); st[k] = v; S[k].set(v); refresh(); });
      });
      board.create('segment', [G.a, G.b], { strokeColor: C.blue, strokeWidth: 6, highlight: false });
      board.create('point', [function () { return (G.a.X() + G.b.X()) / 2; }, 0], { name: 'M', size: 3, color: C.green, fixed: true, label: { offset: [-4, -16] } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
