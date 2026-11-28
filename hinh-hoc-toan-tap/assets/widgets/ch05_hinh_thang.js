(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var r5 = function (x) { return Math.round(x * 2) / 2; };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  GeoWidget.register('ch05_hinh_thang', function (ui, el) {
    var D0 = { a: 8, c: 4, h: 4, d: 2 }, X0 = -5, Y0 = -3;
    var st = { a: D0.a, c: D0.c, h: D0.h, d: D0.d, mid: true };
    var P = {};
    var pts = function () {
      return { A: [X0, Y0], B: [X0 + st.a, Y0], D: [X0 + st.d, Y0 + st.h], C: [X0 + st.d + st.c, Y0 + st.h] };
    };
    var sa = ui.slider({ label: 'Đáy lớn AB = a', min: 2, max: 9, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; sync(); } });
    var sc = ui.slider({ label: 'Đáy nhỏ CD = c', min: 1, max: 6, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { st.c = v; sync(); } });
    var sh = ui.slider({ label: 'Chiều cao h', min: 1, max: 7, step: 0.5, value: st.h, decimals: 1, onInput: function (v) { st.h = v; sync(); } });
    var sd = ui.slider({ label: 'Độ lệch của D so với A', min: -2, max: 5, step: 0.5, value: st.d, decimals: 1, onInput: function (v) { st.d = v; sync(); } });
    var row = ui.row();
    ui.checkbox('Hiện đường trung bình MN', true, function (v) { st.mid = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, 'Hình thang cân', function () { st.d = (st.a - st.c) / 2; if (st.d < -2 || st.d > 5) st.d = 2; sd.set(st.d); sync(); }, 'chip');
    ui.button(row2, '↺ Đặt lại', function () { st.a = D0.a; st.c = D0.c; st.h = D0.h; st.d = D0.d; sa.set(st.a); sc.set(st.c); sh.set(st.h); sd.set(st.d); sync(); }, 'btn secondary');
    var out = ui.readout([['ab', 'Hai đáy AB và CD'], ['mn', 'Đường trung bình MN'], ['avg', '(AB + CD) : 2'], ['legs', 'Hai cạnh bên AD và BC'], ['S', 'Chiều cao h'], ['kind', 'Loại hình']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Hình thang ABCD với đường trung bình MN' });
    function sync() {
      var p = pts();
      if (P.B) { P.B.moveTo(p.B); P.D.moveTo(p.D); P.C.moveTo(p.C); }
      refresh();
    }
    function refresh() {
      var AD = Math.hypot(st.d, st.h), BC = Math.hypot(st.d + st.c - st.a, st.h);
      var par = Math.abs(st.a - st.c) < 1e-9, iso = Math.abs(AD - BC) < 1e-9 && !par;
      var mn = (st.a + st.c) / 2;
      out('ab', f(st.a) + ' và ' + f(st.c));
      out('mn', f(mn)); out('avg', f((st.a + st.c) / 2));
      out('legs', f(AD) + ' và ' + f(BC));
      out('S', f(st.h));
      out('kind', par ? 'Hình bình hành (hai đáy bằng nhau)' : iso ? 'Hình thang cân' : (Math.abs(st.d) < 1e-9 || Math.abs(st.d + st.c - st.a) < 1e-9) ? 'Hình thang vuông' : 'Hình thang thường');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var p = pts();
      P.A = board.create('point', p.A, { name: 'A', size: 4, color: C.blue, fixed: true });
      P.B = board.create('point', p.B, { name: 'B', size: 5, color: C.blue });
      P.D = board.create('point', p.D, { name: 'D', size: 5, color: C.blue });
      P.C = board.create('point', p.C, { name: 'C', size: 5, color: C.blue });
      P.B.on('drag', function () { st.a = cl(r5(P.B.X() - X0), 2, 9); sa.set(st.a); sync(); });
      P.D.on('drag', function () { st.d = cl(r5(P.D.X() - X0), -2, 5); st.h = cl(r5(P.D.Y() - Y0), 1, 7); sd.set(st.d); sh.set(st.h); sync(); });
      P.C.on('drag', function () { st.c = cl(r5(P.C.X() - X0 - st.d), 1, 6); sc.set(st.c); sync(); });
      board.create('polygon', [P.A, P.B, P.C, P.D], { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2.5 }, vertices: { visible: false } });
      if (st.mid) {
        var M = board.create('point', [function () { return (P.A.X() + P.D.X()) / 2; }, function () { return (P.A.Y() + P.D.Y()) / 2; }], { name: 'M', size: 3, color: C.orange, fixed: true });
        var N = board.create('point', [function () { return (P.B.X() + P.C.X()) / 2; }, function () { return (P.B.Y() + P.C.Y()) / 2; }], { name: 'N', size: 3, color: C.orange, fixed: true });
        board.create('segment', [M, N], { strokeColor: C.orange, strokeWidth: 3 });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
