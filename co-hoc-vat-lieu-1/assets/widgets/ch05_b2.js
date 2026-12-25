/* ch05_b2.js — Dựng vòng tròn Mohr theo từng bước; kéo X, Y; các trạng thái đặc biệt. */
(function () {
  'use strict';
  GeoWidget.register('ch05_b2', function (ui, el) {
    var dau = { x: 90, y: 30, xy: 40, b: 4, vn: false }, st = Object.assign({}, dau), B, pX, pY, v, giu = false;
    var dong = CH05.truot(ui, st, function () { ve(); });
    var sb = ui.select({ label: 'Bước dựng', value: String(st.b), options: [['1', '1. Chấm hai điểm X, Y'], ['2', '2. Nối XY, tìm tâm C'], ['3', '3. Vẽ vòng tròn'], ['4', '4. Đọc σ₁, σ₂, τ max']], onChange: function (a) { st.b = +a; ve(); } });
    var row = ui.row('Trạng thái đặc biệt');
    [['Kéo đơn', 80, 0, 0], ['Nén đơn', 0, -80, 0], ['Trượt thuần túy', 0, 0, 50], ['Đều hai phương', 60, 60, 0]].forEach(function (q) {
      ui.button(row, q[0], function () { st.x = q[1]; st.y = q[2]; st.xy = q[3]; dong(); ve(); }, 'chip');
    });
    var cb = ui.checkbox('Đánh trục kiểu nhiều sách Việt Nam (τ dương hướng lên)', st.vn, function (a) { st.vn = a; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); cb.checked = false; sb.value = '4'; dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['X', 'Điểm X (σ; τ)'], ['Y', 'Điểm Y (σ; τ)'], ['C', 'Tâm C: σtb'], ['R', 'Bán kính R'], ['s', 'σ1 ; σ2']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 8.1, 6.2, -5], ratio: 1.08, maxH: 660, aria: 'Dựng vòng tròn Mohr', hint: 'Kéo điểm X hoặc Y trên vòng tròn' });
    function ve() {
      var p = VL.chinh(st), g = st.vn ? -1 : 1;
      if (!giu) v = CH05.view(st, 4.6, 2.9);
      out('X', '(' + CH05.s(st.x) + ' ; ' + CH05.s(g * st.xy) + ')');
      out('Y', '(' + CH05.s(st.y) + ' ; ' + CH05.s(-g * st.xy) + ')');
      out('C', st.b > 1 ? CH05.s(p.C) + ' MPa' : '?');
      out('R', st.b > 2 ? CH05.s(p.R) + ' MPa' : '?');
      out('s', st.b > 3 ? CH05.s(p.s1) + ' ; ' + CH05.s(p.s2) + ' MPa' : '?');
      if (B && B.board) { pX.dong(); pY.dong(); B.board.update(); }
    }
    function draw(board, C) {
      v = CH05.view(st, 4.6, 2.9);
      CH05.phanTo(board, C, [0, 5.5], 0.95, function () { return 0; }, function () { return st; });
      CO.text(board, [-4.3, 7.6], 'Phân tố', C.muted, { fontSize: 14, anchorX: 'left' });
      var m = CH05.mohr(board, C, { cy: 0, hh: 2.9, s: function () { return st; }, v: function () { return v; }, len: function () { return st.vn; },
        noi: function () { return st.b > 1; }, tam: function () { return st.b > 1; }, tron: function () { return st.b > 2; }, chinh: function () { return st.b > 3; }, tmax: function () { return st.b > 3; } });
      var keo = function (laX) {
        return function (x, y) {
          giu = true;
          var sig = Math.round(CH05.kep(m.sig(x), -100, 100)), t = Math.round(CH05.kep(m.tau(y), -60, 60));
          if (laX) { st.x = sig; st.xy = t; } else { st.y = sig; st.xy = -t; }
          dong(); ve();
        };
      };
      var tha = function () { giu = false; ve(); };
      pX = CH05.diem(board, C.orange, function () { return [m.X(st.x), m.Y(st.xy)]; }, keo(true), tha);
      pY = CH05.diem(board, C.orange, function () { return [m.X(st.y), m.Y(-st.xy)]; }, keo(false), tha);
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
