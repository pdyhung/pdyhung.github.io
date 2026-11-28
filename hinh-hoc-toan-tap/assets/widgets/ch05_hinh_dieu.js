(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var r5 = function (x) { return Math.round(x * 2) / 2; };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  GeoWidget.register('ch05_hinh_dieu', function (ui, el) {
    var D0 = { p: 4, q: 2, m: 3 };
    var st = { p: D0.p, q: D0.q, m: D0.m };
    var P = {};
    var pts = function () { return { A: [0, st.p], C: [0, -st.q], B: [-st.m, 0], D: [st.m, 0] }; };
    var sp = ui.slider({ label: 'OA (từ giao điểm lên đỉnh A)', min: 1, max: 6, step: 0.5, value: st.p, decimals: 1, onInput: function (v) { st.p = v; sync(); } });
    var sq = ui.slider({ label: 'OC (từ giao điểm xuống đỉnh C)', min: 1, max: 6, step: 0.5, value: st.q, decimals: 1, onInput: function (v) { st.q = v; sync(); } });
    var sm = ui.slider({ label: 'OB = OD', min: 1, max: 6, step: 0.5, value: st.m, decimals: 1, onInput: function (v) { st.m = v; sync(); } });
    var row = ui.row();
    ui.button(row, 'Hình thoi (OA = OC)', function () { st.q = st.p; sq.set(st.q); sync(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.p = D0.p; st.q = D0.q; st.m = D0.m; sp.set(st.p); sq.set(st.q); sm.set(st.m); sync(); }, 'btn secondary');
    var out = ui.readout([['ab', 'AB và AD'], ['cb', 'CB và CD'], ['ac', 'Đường chéo AC'], ['bd', 'Đường chéo BD'], ['gB', 'Góc B và góc D'], ['S', 'AC · BD : 2'], ['kind', 'Loại hình']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Hình diều ABCD với trục đối xứng AC' });
    function sync() {
      var p = pts();
      if (P.A) { P.A.moveTo(p.A); P.C.moveTo(p.C); P.B.moveTo(p.B); P.D.moveTo(p.D); }
      refresh();
    }
    function ang(p, q, r) {
      var u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]];
      return Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), u[0] * v[0] + u[1] * v[1]) * 180 / Math.PI;
    }
    function refresh() {
      var p = pts(), AB = Math.hypot(st.m, st.p), CB = Math.hypot(st.m, st.q), eq = Math.abs(st.p - st.q) < 1e-9;
      out('ab', f(AB) + ' và ' + f(AB));
      out('cb', f(CB) + ' và ' + f(CB));
      out('ac', f(st.p + st.q)); out('bd', f(2 * st.m));
      out('gB', f(ang(p.A, p.B, p.C)) + '° và ' + f(ang(p.A, p.D, p.C)) + '°');
      out('S', f((st.p + st.q) * 2 * st.m / 2));
      out('kind', eq ? 'Hình thoi (một hình diều đặc biệt)' : 'Hình diều');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var p = pts();
      P.A = board.create('point', p.A, { name: 'A', size: 5, color: C.blue });
      P.C = board.create('point', p.C, { name: 'C', size: 5, color: C.blue });
      P.B = board.create('point', p.B, { name: 'B', size: 5, color: C.blue });
      P.D = board.create('point', p.D, { name: 'D', size: 5, color: C.blue });
      P.A.on('drag', function () { st.p = cl(r5(P.A.Y()), 1, 6); sp.set(st.p); sync(); });
      P.C.on('drag', function () { st.q = cl(r5(-P.C.Y()), 1, 6); sq.set(st.q); sync(); });
      P.B.on('drag', function () { st.m = cl(r5(-P.B.X()), 1, 6); sm.set(st.m); sync(); });
      P.D.on('drag', function () { st.m = cl(r5(P.D.X()), 1, 6); sm.set(st.m); sync(); });
      board.create('polygon', [P.A, P.B, P.C, P.D], { fillColor: C.fillPurple, fillOpacity: 1, borders: { strokeColor: C.purple, strokeWidth: 2.5 }, vertices: { visible: false } });
      board.create('segment', [P.A, P.C], { strokeColor: C.orange, dash: 2, strokeWidth: 2 });
      board.create('segment', [P.B, P.D], { strokeColor: C.green, dash: 2, strokeWidth: 2 });
      board.create('point', [0, 0], { name: 'O', size: 3, color: C.red, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
