(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var f3 = function (x) { return GeoWidget.fmt(x, 3); };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var T = function (board, C, x, y, s, ax) { return board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, highlight: false }); };

  GeoWidget.register('ch07_hinh_thang', function (ui, el) {
    var D = { a: 8, c: 4, h: 3, o: 1 };
    var st = { a: D.a, c: D.c, h: D.h, o: D.o, t: 0, play: false }, last = 0;
    var sa = ui.slider({ label: 'Đáy lớn a', min: 2, max: 8, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; refresh(); } });
    var sc = ui.slider({ label: 'Đáy nhỏ c', min: 1, max: 8, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = v; refresh(); } });
    var sh = ui.slider({ label: 'Chiều cao h', min: 1, max: 6, step: 1, value: st.h, decimals: 0, onInput: function (v) { st.h = v; refresh(); } });
    var so = ui.slider({ label: 'Độ lệch đáy trên', min: 0, max: 3, step: 0.5, value: st.o, decimals: 1, onInput: function (v) { st.o = v; refresh(); } });
    var stt = ui.slider({ label: 'Xoay bản sao (0 → 1)', min: 0, max: 1, step: 0.01, value: 0, decimals: 2, onInput: function (v) { st.t = v; st.play = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { if (st.t >= 1) { st.t = 0; stt.set(0); } st.play = true; last = 0; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.c = D.c; st.h = D.h; st.o = D.o; st.t = 0; st.play = false; sa.set(D.a); sc.set(D.c); sh.set(D.h); so.set(D.o); stt.set(0); refresh(); }, 'btn secondary');
    var out = ui.readout([['sum', 'Tổng hai đáy a + c'], ['par', 'Hình bình hành ghép: đáy (a + c), cao h'], ['Sp', 'Diện tích hình bình hành'], ['S', 'Diện tích hình thang (a + c) · h : 2']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 8, 20, -2], axis: false, grid: true, aria: 'Hình thang và bản sao xoay ghép thành hình bình hành' });
    ui.loop(function (ts) {
      if (!st.play) { last = 0; return; }
      if (!last) last = ts;
      st.t = Math.min(1, st.t + (ts - last) / 3000); last = ts;
      if (st.t >= 1) st.play = false;
      stt.set(st.t); refresh();
    });
    function refresh() {
      out('sum', f(st.a + st.c));
      out('par', f(st.a + st.c) + ' × ' + f(st.h));
      out('Sp', f((st.a + st.c) * st.h));
      out('S', f((st.a + st.c) * st.h) + ' : 2 = ' + f((st.a + st.c) * st.h / 2));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var V = function () { return [[0, 0], [st.a, 0], [st.o + st.c, st.h], [st.o, st.h]]; };
      var M = function () { var v = V(); return [(v[1][0] + v[2][0]) / 2, (v[1][1] + v[2][1]) / 2]; };
      var rot = function (p, i) {
        var m = M(), ang = Math.PI * st.t, dx = p[0] - m[0], dy = p[1] - m[1];
        return i === 0 ? m[0] + dx * Math.cos(ang) - dy * Math.sin(ang) : m[1] + dx * Math.sin(ang) + dy * Math.cos(ang);
      };
      var op = { highlight: false, fixed: true, vertices: { visible: false } };
      var pts = [0, 1, 2, 3].map(function (k) { return [function () { return rot(V()[k], 0); }, function () { return rot(V()[k], 1); }]; });
      board.create('polygon', pts, Object.assign({ fillColor: C.fillOrange, fillOpacity: 0.8, borders: { strokeColor: C.orange, strokeWidth: 2.5 } }, op));
      board.create('polygon', [0, 1, 2, 3].map(function (k) { return [function () { return V()[k][0]; }, function () { return V()[k][1]; }]; }), Object.assign({ fillColor: C.fillBlue, fillOpacity: 0.9, borders: { strokeColor: C.blue, strokeWidth: 2.5 } }, op));
      board.create('segment', [[function () { return st.o; }, 0], [function () { return st.o; }, function () { return st.h; }]], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      T(board, C, function () { return st.a / 2; }, -0.8, function () { return 'đáy lớn a = ' + f(st.a); });
      T(board, C, function () { return st.o + st.c / 2; }, function () { return st.h + 0.7; }, function () { return 'đáy nhỏ c = ' + f(st.c); });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
