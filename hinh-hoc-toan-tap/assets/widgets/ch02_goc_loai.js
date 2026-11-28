(function () {
  'use strict';
  var f = function (x) { var s = (Math.round(x * 10) / 10).toString().replace('.', ','); return s; };
  var rad = function (d) { return d * Math.PI / 180; };
  var norm = function (a) { return ((a % 360) + 360) % 360; };
  /* Hình quạt tô màu từ góc a0 đến a1 (độ), tâm o, bán kính r; get() trả về [o, a0, a1, r] */
  function wedge(board, get, color, fill) {
    var X = function (t) { var g = get(), o = g[0], r = g[3], a; if (t < 0.08) return o[0] + r * Math.cos(rad(g[1])) * t / 0.08; if (t > 0.92) return o[0] + r * Math.cos(rad(g[2])) * (1 - t) / 0.08; a = g[1] + (g[2] - g[1]) * (t - 0.08) / 0.84; return o[0] + r * Math.cos(rad(a)); };
    var Y = function (t) { var g = get(), o = g[0], r = g[3], a; if (t < 0.08) return o[1] + r * Math.sin(rad(g[1])) * t / 0.08; if (t > 0.92) return o[1] + r * Math.sin(rad(g[2])) * (1 - t) / 0.08; a = g[1] + (g[2] - g[1]) * (t - 0.08) / 0.84; return o[1] + r * Math.sin(rad(a)); };
    return board.create('curve', [X, Y, 0, 1], { strokeColor: color, strokeWidth: 2, fillColor: fill, fillOpacity: 0.45, highlight: false });
  }
  function label(board, get, C, txt) {
    return board.create('text', [function () { var g = get(), m = rad((g[1] + g[2]) / 2), r = g[3] + 0.7; return g[0][0] + r * Math.cos(m); }, function () { var g = get(), m = rad((g[1] + g[2]) / 2), r = g[3] + 0.7; return g[0][1] + r * Math.sin(m); }, txt], { anchorX: 'middle', anchorY: 'middle', fontSize: 14, strokeColor: C.text, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_goc_loai', function (ui, el) {
    var O = [-3, -2], R = 8, st = { a: 50 };
    var P, slider;
    var kind = function (a) { return a === 0 ? 'góc không' : a < 90 ? 'góc nhọn' : a === 90 ? 'góc vuông' : a < 180 ? 'góc tù' : 'góc bẹt'; };
    slider = ui.slider({ label: 'Số đo góc xOy', min: 0, max: 180, step: 1, value: st.a, decimals: 0, unit: '°', onInput: function (v) { st.a = Math.round(v); move(); refresh(); } });
    var row = ui.row();
    [30, 90, 120, 180].forEach(function (v) { ui.button(row, v + '°', function () { st.a = v; slider.set(v); move(); refresh(); }, 'chip'); });
    ui.button(row, '↺ Đặt lại', function () { st.a = 50; slider.set(50); move(); refresh(); }, 'btn secondary');
    var out = ui.readout([['a', 'Số đo góc'], ['k', 'Loại góc'], ['bu', 'Góc bù (180° − góc)'], ['phu', 'Góc phụ (90° − góc)'], ['frac', 'Phần của một vòng (số đo : 360°)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: false, grid: false, aria: 'Góc xOy có số đo thay đổi được' });
    function pos() { return [O[0] + 5 * Math.cos(rad(st.a)), O[1] + 5 * Math.sin(rad(st.a))]; }
    function move() { if (P) P.moveTo(pos()); }
    function refresh() {
      var a = st.a;
      out('a', f(a) + '°'); out('k', kind(a)); out('bu', f(180 - a) + '°');
      out('phu', a < 90 ? f(90 - a) + '°' : 'không có (góc ≥ 90°)');
      out('frac', f(a) + '/360 = ' + f(Math.round(a / 360 * 1000) / 10) + '%');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var get = function () { return [O, 0, st.a, 1.4]; };
      wedge(board, get, C.orange, C.fillOrange);
      board.create('segment', [O, [O[0] + R, O[1]]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [O, [function () { return O[0] + R * Math.cos(rad(st.a)); }, function () { return O[1] + R * Math.sin(rad(st.a)); }]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      board.create('point', O, { name: 'O', size: 4, color: C.text, fixed: true });
      board.create('text', [O[0] + R + 0.2, O[1] - 0.5, 'x'], { fixed: true, strokeColor: C.text });
      board.create('text', [function () { return O[0] + (R + 0.3) * Math.cos(rad(st.a)); }, function () { return O[1] + (R + 0.3) * Math.sin(rad(st.a)) + 0.3; }, 'y'], { fixed: true, strokeColor: C.text });
      label(board, get, C, function () { return f(st.a) + '°'; });
      if (st.a === 90) board.create('polygon', [O, [O[0] + 0.7, O[1]], [O[0] + 0.7, O[1] + 0.7], [O[0], O[1] + 0.7]], { fillColor: 'none', borders: { strokeColor: C.text, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
      P = board.create('point', pos(), { name: '', size: 6, color: C.purple, label: { visible: false } });
      P.on('drag', function () {
        var dx = P.X() - O[0], dy = P.Y() - O[1], a = Math.atan2(dy, dx) * 180 / Math.PI;
        if (dy < 0) a = dx >= 0 ? 0 : 180;
        st.a = Math.round(a); slider.set(st.a); move(); refresh();
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
