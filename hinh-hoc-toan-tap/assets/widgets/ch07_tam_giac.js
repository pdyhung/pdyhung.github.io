(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var f3 = function (x) { return GeoWidget.fmt(x, 3); };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var T = function (board, C, x, y, s, ax) { return board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, highlight: false }); };

  GeoWidget.register('ch07_tam_giac', function (ui, el) {
    var D = { A: [0, 0], B: [6, 0], C: [2, 4] };
    var st = { A: D.A.slice(), B: D.B.slice(), C: D.C.slice(), base: 'AB' }, P = {}, ins = {};
    var g = ui.group('Tọa độ ba đỉnh (nhập số hoặc kéo điểm)');
    ['A', 'B', 'C'].forEach(function (k) {
      ins[k] = [0, 1].map(function (j) {
        return ui.number({ label: (j ? 'Tung độ ' : 'Hoành độ ') + k, value: st[k][j], min: -3, max: 10, step: 1, onChange: function (v) {
          st[k][j] = cl(v, -3, 10); if (P[k]) P[k].moveTo(st[k]); refresh();
        } }, g);
      });
    });
    ui.select({ label: 'Chọn cạnh đáy', value: st.base, options: [['AB', 'Đáy AB (cao từ C)'], ['BC', 'Đáy BC (cao từ A)'], ['CA', 'Đáy CA (cao từ B)']], onChange: function (v) { st.base = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.A = D.A.slice(); st.B = D.B.slice(); st.C = D.C.slice(); ['A', 'B', 'C'].forEach(function (k) { P[k].moveTo(st[k]); }); refresh(); }, 'btn secondary');
    var out = ui.readout([['base', 'Đáy'], ['hgt', 'Chiều cao tương ứng'], ['S', 'Diện tích ½ · đáy · cao'], ['S2', 'Kiểm tra bằng tọa độ'], ['all', 'Ba đường cao']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.5, 10.5, 12.5, -3.5], axis: true, grid: true, aria: 'Tam giác ABC, đáy và đường cao' });
    var d = function (p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); };
    function trio() {
      var m = { AB: ['A', 'B', 'C'], BC: ['B', 'C', 'A'], CA: ['C', 'A', 'B'] }[st.base];
      return [st[m[0]], st[m[1]], st[m[2]]];
    }
    function geo(p, q, r) {
      var u = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(u[0], u[1]);
      if (L < 1e-9) return { L: 0, h: 0, H: p.slice() };
      var t = ((r[0] - p[0]) * u[0] + (r[1] - p[1]) * u[1]) / (L * L);
      var H = [p[0] + t * u[0], p[1] + t * u[1]];
      return { L: L, h: d(r, H), H: H };
    }
    function refresh() {
      ['A', 'B', 'C'].forEach(function (k) { ins[k][0].value = st[k][0]; ins[k][1].value = st[k][1]; });
      var T3 = trio(), G = geo(T3[0], T3[1], T3[2]);
      out('base', f(G.L));
      out('hgt', f(G.h));
      out('S', f(G.L / 2) + ' · ' + f(G.h) + ' = ' + f(G.L * G.h / 2));
      var A = st.A, Bb = st.B, Cc = st.C;
      out('S2', f(Math.abs((Bb[0] - A[0]) * (Cc[1] - A[1]) - (Cc[0] - A[0]) * (Bb[1] - A[1])) / 2));
      var gAB = geo(A, Bb, Cc), gBC = geo(Bb, Cc, A), gCA = geo(Cc, A, Bb);
      out('all', f(gAB.h) + '; ' + f(gBC.h) + '; ' + f(gCA.h) + ' (từ C, A, B)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('polygon', [function () { return st.A; }, function () { return st.B; }, function () { return st.C; }], { fillColor: C.fillBlue, fillOpacity: 0.9, borders: { strokeColor: C.blue, strokeWidth: 2.5 }, vertices: { visible: false }, highlight: false, fixed: true });
      var cols = { A: C.blue, B: C.blue, C: C.orange };
      ['A', 'B', 'C'].forEach(function (k) {
        P[k] = board.create('point', [function () { return st[k][0]; }, function () { return st[k][1]; }], { name: k, size: 5, color: cols[k], snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[k].on('drag', function () { st[k] = [cl(Math.round(P[k].X() * 2) / 2, -3, 10), cl(Math.round(P[k].Y() * 2) / 2, -3, 10)]; refresh(); });
      });
      board.create('segment', [function () { var t = trio(); return t[0]; }, function () { var t = trio(); return t[1]; }], { strokeColor: C.orange, strokeWidth: 5, highlight: false, fixed: true });
      var Hp = board.create('point', [function () { var t = trio(); return geo(t[0], t[1], t[2]).H[0]; }, function () { var t = trio(); return geo(t[0], t[1], t[2]).H[1]; }], { name: 'H', size: 3, color: C.green, fixed: true, highlight: false });
      board.create('segment', [function () { return trio()[2]; }, Hp], { strokeColor: C.green, strokeWidth: 2.5, dash: 2, highlight: false, fixed: true });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
