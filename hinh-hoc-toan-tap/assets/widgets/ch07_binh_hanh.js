(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var f3 = function (x) { return GeoWidget.fmt(x, 3); };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var T = function (board, C, x, y, s, ax) { return board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: 14, color: C.text, fixed: true, highlight: false }); };

  GeoWidget.register('ch07_binh_hanh', function (ui, el) {
    var D = { a: 6, h: 4, s: 2 };
    var st = { a: D.a, h: D.h, s: D.s, t: 0, play: false };
    var last = 0;
    var sa = ui.slider({ label: 'Đáy a', min: 2, max: 8, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; if (st.s > v) { st.s = v; ss.set(v); } refresh(); } });
    var sh = ui.slider({ label: 'Chiều cao h', min: 1, max: 6, step: 1, value: st.h, decimals: 0, onInput: function (v) { st.h = v; refresh(); } });
    var ss = ui.slider({ label: 'Độ nghiêng s', min: 0, max: 4, step: 0.5, value: st.s, decimals: 1, onInput: function (v) { st.s = Math.min(v, st.a); if (st.s !== v) ss.set(st.s); refresh(); } });
    var stt = ui.slider({ label: 'Cắt – ghép (0 → 1)', min: 0, max: 1, step: 0.01, value: 0, decimals: 2, onInput: function (v) { st.t = v; st.play = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { if (st.t >= 1) { st.t = 0; stt.set(0); } st.play = true; last = 0; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.h = D.h; st.s = D.s; st.t = 0; st.play = false; sa.set(D.a); sh.set(D.h); ss.set(D.s); stt.set(0); refresh(); }, 'btn secondary');
    var out = ui.readout([['S', 'Diện tích hình bình hành'], ['rect', 'Hình chữ nhật sau khi ghép (a × h)'], ['side', 'Cạnh bên'], ['P', 'Chu vi']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 7.5, 13, -2.5], axis: false, grid: true, aria: 'Cắt hình bình hành và ghép thành hình chữ nhật' });
    ui.loop(function (ts) {
      if (!st.play) { last = 0; return; }
      if (!last) last = ts;
      st.t = Math.min(1, st.t + (ts - last) / 3000); last = ts;
      if (st.t >= 1) st.play = false;
      stt.set(st.t); refresh();
    });
    function refresh() {
      var side = Math.hypot(st.s, st.h);
      out('S', f(st.a) + ' · ' + f(st.h) + ' = ' + f(st.a * st.h));
      out('rect', f(st.a) + ' × ' + f(st.h) + ' = ' + f(st.a * st.h));
      out('side', f(side));
      out('P', f(2 * (st.a + side)));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var X = function (k) { return function () { return k(); }; };
      var a = function () { return st.a; }, h = function () { return st.h; }, s = function () { return st.s; };
      var as = function () { return st.a + st.s; }, ts = function () { return st.t * st.a; };
      board.create('polygon', [[s, 0], [a, 0], [as, h], [s, h]], { fillColor: C.fillBlue, fillOpacity: 0.9, borders: { strokeColor: C.blue, strokeWidth: 2.5 }, vertices: { visible: false }, highlight: false, fixed: true });
      board.create('polygon', [[function () { return ts(); }, 0], [function () { return st.s + ts(); }, 0], [function () { return st.s + ts(); }, h]], { fillColor: C.fillOrange, fillOpacity: 0.95, borders: { strokeColor: C.orange, strokeWidth: 2.5 }, vertices: { visible: false }, highlight: false, fixed: true });
      board.create('polygon', [[0, 0], [a, 0], [as, h], [s, h]], { fillColor: 'none', fillOpacity: 0, borders: { strokeColor: C.muted, strokeWidth: 1.5, dash: 2 }, vertices: { visible: false }, highlight: false, fixed: true });
      board.create('segment', [[s, 0], [s, h]], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      T(board, C, function () { return st.a / 2; }, -0.8, function () { return 'đáy a = ' + f(st.a); });
      T(board, C, function () { return st.s - 0.3; }, function () { return st.h / 2; }, function () { return 'h = ' + f(st.h); }, 'right');
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
