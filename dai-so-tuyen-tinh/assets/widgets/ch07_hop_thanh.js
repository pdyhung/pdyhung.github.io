/* ch07_hop_thanh.js — Hợp thành: biến đổi chữ F qua B rồi A (hoặc A rồi B), thanh t chạy từ 0 đến 2. */
(function () {
  'use strict';
  GeoWidget.register('ch07_hop_thanh', function (ui, el) {
    var H = window.CH07, st = { A: [[0, -1], [1, 0]], B: [[1, 1], [0, 1]], order: 'AB', t: 2, play: false };
    function mm(X, Y) { return LA.num(LA.mm(X, Y)); }
    function first() { return st.order === 'AB' ? st.B : st.A; }
    function second() { return st.order === 'AB' ? st.A : st.B; }
    function lerp(P, Q, s) { return P.map(function (r, i) { return r.map(function (a, j) { return a + s * (Q[i][j] - a); }); }); }
    function now() {
      var I = [[1, 0], [0, 1]];
      return st.t <= 1 ? lerp(I, first(), st.t) : lerp(first(), mm(second(), first()), st.t - 1);
    }
    LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); B.build(draw); } });
    LA.matrixInput(ui, { label: 'Ma trận $B$', value: st.B, onChange: function (M) { st.B = LA.num(M); B.build(draw); } });
    ui.select({ label: 'Thứ tự', value: st.order, options: [['AB', 'AB: làm B trước, A sau'], ['BA', 'BA: làm A trước, B sau']], onChange: function (v) { st.order = v; B.build(draw); } });
    var sl = ui.slider({ label: 'Tiến trình t', min: 0, max: 2, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { st.t = v; st.play = false; update(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { st.t = 0; st.play = true; }, 'btn secondary');
    var out = ui.readout([['s', 'Giai đoạn'], ['ab', 'AB (theo dòng)'], ['ba', 'BA (theo dòng)'], ['e', 'AB và BA']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 5, 6, -5], axis: true, grid: true, aria: 'Chữ F qua hai phép biến đổi liên tiếp' });
    var P = LA.panel(ui), shown = '';
    function refresh() {
      var AB = mm(st.A, st.B), BA = mm(st.B, st.A), f = st.order === 'AB' ? 'B' : 'A', s = st.order === 'AB' ? 'A' : 'B';
      out('s', st.t === 0 ? 'chưa biến đổi' : st.t < 1 ? 'đang làm ' + f : st.t === 1 ? 'xong ' + f : st.t < 2 ? 'đang làm ' + s : 'xong ' + st.order);
      out('ab', H.row(AB)); out('ba', H.row(BA)); out('e', JSON.stringify(AB) === JSON.stringify(BA) ? 'bằng nhau' : 'khác nhau');
      var M = st.order === 'AB' ? AB : BA;
      var tx = '$$' + st.order + ' = ' + H.tm(second()) + H.tm(first()) + ' = ' + H.tm(M) + '$$';
      if (tx !== shown) { shown = tx; P(tx); }
    }
    function update() { if (B) B.board.update(); refresh(); }
    function draw(board, C) {
      LA.grid2(board, now, C.green, { n: 4 });
      H.poly(board, H.F, function (p) { return p; }, C.muted, { fillOpacity: 0.08 });
      H.poly(board, H.F, function (p) { var M = now(); return [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]]; }, C.green);
      H.vec(board, function () { var M = now(); return [M[0][0], M[1][0]]; }, C.blue);
      H.vec(board, function () { var M = now(); return [M[0][1], M[1][1]]; }, C.orange);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    var last = null;
    ui.loop(function (ms) {
      var dt = last == null ? 0 : ms - last; last = ms;
      if (!st.play) return;
      if (dt > 1) dt /= 1000;
      st.t = Math.min(2, st.t + Math.min(dt, 0.05) * 0.6); if (st.t >= 2) st.play = false;
      sl.set(Math.round(st.t * 100) / 100); update();
    });
    el.__debug = function () { return st; };
  });
})();
