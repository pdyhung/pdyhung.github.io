/* ch05_trong_tam.js — Cắt hình thành dải đứng, cộng mômen tĩnh từng dải và so với trọng tâm chính xác. */
(function () {
  'use strict';
  var r1 = function (x) { return Math.round(x * 10) / 10; }, r2 = function (x) { return Math.round(x * 100) / 100; };
  var put = function (i, v) { if (document.activeElement !== i) { i.value = v; i.classList.remove('invalid'); } };
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch05_trong_tam', function (ui, el) {
    var dau = function () { return { hinh: 'tg', b: 6, h: 4, n: 8 }; }, st = dau(), B, I = {};
    var tron = function () { return st.hinh === 'nd' || st.hinh === 'pt'; };
    var cao = function (x) {
      var b = st.b, h = st.h;
      if (st.hinh === 'cn') return h;
      if (st.hinh === 'tg') return h * (1 - x / b);
      if (st.hinh === 'pb') return h * x * x / (b * b);
      return Math.sqrt(Math.max(0, b * b - x * x));
    };
    var x0 = function () { return st.hinh === 'nd' ? -st.b : 0; };
    var dung = function () {
      var b = st.b, h = st.h, k = 4 * b / (3 * Math.PI);
      return { cn: [b * h, b / 2, h / 2], tg: [b * h / 2, b / 3, h / 3], nd: [Math.PI * b * b / 2, 0, k], pt: [Math.PI * b * b / 4, k, k], pb: [b * h / 3, 3 * b / 4, 3 * h / 10] }[st.hinh];
    };
    var daiCong = function () {
      var A = 0, Sx = 0, Sy = 0, a = x0(), dx = (st.b - a) / st.n;
      for (var i = 0; i < st.n; i++) { var x = a + (i + 0.5) * dx, y = cao(x), f = y * dx; A += f; Sx += x * f; Sy += y / 2 * f; }
      return [A, Sx / A, Sy / A];
    };
    I.hinh = ui.select({ label: 'Hình', value: st.hinh, options: [['tg', 'Tam giác vuông'], ['cn', 'Chữ nhật'], ['nd', 'Nửa đĩa'], ['pt', 'Một phần tư đĩa'], ['pb', 'Dưới parabol']], onChange: function (v) { st.hinh = v; I.h.disabled = tron(); lai(); } });
    var g = ui.group('Kích thước (m)');
    I.b = ui.number({ label: 'Đáy b (hoặc bán kính r)', value: st.b, min: 1, max: 6, step: 0.2, onChange: function (v) { st.b = kep(v, 1, 6); lai(); } }, g);
    I.h = ui.number({ label: 'Cao h', value: st.h, min: 1, max: 6, step: 0.2, onChange: function (v) { st.h = kep(v, 1, 6); lai(); } }, g);
    var sl = ui.slider({ label: 'Số dải', min: 2, max: 60, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); lai(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = dau(); I.hinh.value = st.hinh; I.h.disabled = false; sl.set(st.n); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích (dải / đúng)'], ['x', 'x̄ (dải / đúng)'], ['y', 'ȳ (dải / đúng)']]);
    B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -3.6], axis: true, grid: true, aria: 'Hình cắt dải và trọng tâm' });
    var P = CO.panel(ui);
    function so() {
      var d = dung(), s = daiCong();
      put(I.b, st.b); put(I.h, st.h);
      out('A', CO.s(s[0]) + ' / ' + CO.s(d[0]) + ' m²'); out('x', CO.s(s[1]) + ' / ' + CO.s(d[1]) + ' m'); out('y', CO.s(s[2]) + ' / ' + CO.s(d[2]) + ' m');
      P('$$\\bar x \\approx \\dfrac{\\sum x_i\\,\\Delta A_i}{\\sum \\Delta A_i} = ' + CO.n(s[1], 3) + ',\\quad \\bar y \\approx ' + CO.n(s[2], 3) + '$$');
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      CO.draw(board, function () { var L = [], a = x0(), dx = (st.b - a) / st.n; for (var i = 0; i < st.n; i++) { var y = cao(a + (i + 0.5) * dx), u = a + i * dx; L.push([[u, 0], [u, y], [u + dx, y], [u + dx, 0]]); } return L; }, { color: C.orange, width: 1 });
      CO.draw(board, function () { var p = [[x0(), 0]], a = x0(); for (var i = 0; i <= 80; i++) { var x = a + (st.b - a) * (tron() ? (1 - Math.cos(Math.PI * i / 80)) / 2 : i / 80); p.push([x, cao(x)]); } p.push([st.b, 0], [a, 0]); return [p]; }, { color: C.blue, width: 2.5 });
      var G = board.create('point', [function () { return dung()[1]; }, function () { return dung()[2]; }], { name: 'G', size: 5, color: C.green, fixed: true, label: { fontSize: 16, offset: [8, 8], color: C.green } });
      var Q = board.create('point', [function () { return daiCong()[1]; }, function () { return daiCong()[2]; }], { name: '', size: 5, face: 'x', color: C.red, fixed: true, withLabel: false });
      var keo = function () { return st.hinh === 'pb' || st.hinh === 'cn' ? [st.b, st.h] : st.hinh === 'tg' ? [st.b, 0] : [st.b, 0]; };
      var them = function (lay, gan) {
        var p = board.create('point', lay(), { name: '', size: 7, color: C.blue, fillOpacity: 0.5, withLabel: false });
        p.on('drag', function () { gan(p.X(), p.Y()); p.setPosition(JXG.COORDS_BY_USER, lay()); board.update(); so(); });
      };
      var tr = function (v) { return kep(Math.round(v * 5) / 5, 1, 6); };
      them(keo, function (x, y) { st.b = tr(x); if (st.hinh === 'pb' || st.hinh === 'cn') st.h = tr(y); });
      if (st.hinh === 'tg') them(function () { return [0, st.h]; }, function (x, y) { st.h = tr(y); });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
