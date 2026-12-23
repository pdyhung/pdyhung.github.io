/* ch01_vecto_2d.js — Vectơ trong mặt phẳng: kéo gốc A (tịnh tiến, thành phần không đổi) hoặc ngọn B (đổi vectơ).
   Khuôn chung cho widget 2D của sách: trạng thái ở st → hình đọc st qua hàm → kéo điểm hay gõ số đều sửa st rồi refresh(). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 1); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }

  GeoWidget.register('ch01_vecto_2d', function (ui, el) {
    var st = { ax: 2, ay: -4, vx: 3, vy: 2, copy: true };
    var inp = {};
    var gv = ui.group('Vectơ v'), ga = ui.group('Điểm gốc A');
    function num(key, label, parent, m) {
      inp[key] = ui.number({ label: label, value: st[key], min: -m, max: m, step: 0.1, onChange: function (v) { st[key] = v; B.build(draw); } }, parent);
    }
    num('vx', 'Thành phần 1 (ngang)', gv, 12); num('vy', 'Thành phần 2 (dọc)', gv, 12);
    num('ax', 'Hoành độ A', ga, 8); num('ay', 'Tung độ A', ga, 6);
    ui.checkbox('Vẽ thêm bản sao có gốc tại O', st.copy, function (v) { st.copy = v; B.build(draw); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.ax = 2; st.ay = -4; st.vx = 3; st.vy = 2; B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['v', 'Vectơ v (thành phần)'], ['A', 'Gốc A'], ['B', 'Ngọn B = A + v'], ['O', 'Ngọn của bản sao gốc O']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: true, aria: 'Vectơ v từ A đến B và bản sao có gốc tại O' });

    function refresh() {
      Object.keys(inp).forEach(function (k) { if (document.activeElement !== inp[k]) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); } });
      out('v', pair(st.vx, st.vy)); out('A', pair(st.ax, st.ay));
      out('B', pair(st.ax + st.vx, st.ay + st.vy)); out('O', pair(st.vx, st.vy));
    }
    function draw(board, C) {
      function hid(fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false }); }
      function leg(p, q, color) { board.create('segment', [p, q], { strokeColor: color, highlightStrokeColor: color, strokeWidth: 2, dash: 2, fixed: true }); }
      var bx = function () { return st.ax + st.vx; }, by = function () { return st.ay + st.vy; };
      var A = board.create('point', [st.ax, st.ay], { name: 'A', size: 5, color: C.muted, label: { offset: [-18, -12] } });
      var P = board.create('point', [bx(), by()], { name: 'B', size: 5, color: C.blue, label: { offset: [10, 10] } });
      var H = hid(bx, function () { return st.ay; });
      leg(A, H, C.muted); leg(H, P, C.muted);
      board.create('text', [function () { return st.ax + st.vx / 2; }, function () { return st.ay + (st.vy >= 0 ? -0.4 : 0.4); }, function () { return st.vx ? f(st.vx) : ''; }], { anchorX: 'middle', color: C.muted, fixed: true });
      board.create('text', [function () { return bx() + (st.vx >= 0 ? 0.2 : -0.2); }, function () { return st.ay + st.vy / 2; }, function () { return st.vy ? f(st.vy) : ''; }], { anchorX: st.vx >= 0 ? 'left' : 'right', color: C.muted, fixed: true });
      LA.arrow(board, A, P, C.blue);
      if (st.copy) {
        LA.arrow(board, hid(0, 0), hid(function () { return st.vx; }, function () { return st.vy; }), C.blue, { strokeOpacity: 0.45, dash: 2 });
      }
      A.on('drag', function () { st.ax = r1(A.X()); st.ay = r1(A.Y()); A.setPosition(JXG.COORDS_BY_USER, [st.ax, st.ay]); P.setPosition(JXG.COORDS_BY_USER, [bx(), by()]); board.update(); refresh(); });
      P.on('drag', function () { st.vx = r1(P.X() - st.ax); st.vy = r1(P.Y() - st.ay); P.setPosition(JXG.COORDS_BY_USER, [bx(), by()]); board.update(); refresh(); });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
