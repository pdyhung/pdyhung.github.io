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

  GeoWidget.register('ch02_ve_goc', function (ui, el) {
    var O = [0, -3], R = 6.4, st = { n: 40, side: 'phai', bis: false, sup: false };
    var sl;
    var dir = function () { return st.side === 'phai' ? st.n : 180 - st.n; };
    sl = ui.slider({ label: 'Số đo cần vẽ', min: 0, max: 180, step: 1, value: st.n, decimals: 0, unit: '°', onInput: function (v) { st.n = Math.round(v); refresh(); } });
    ui.select({ label: 'Đặt vạch 0 ở', value: st.side, options: [['phai', 'tia gốc hướng sang phải'], ['trai', 'tia gốc hướng sang trái']], onChange: function (v) { st.side = v; if (B.board) B.build(draw); refresh(); } });
    ui.checkbox('Hiện tia phân giác', st.bis, function (v) { st.bis = v; if (B.board) B.build(draw); refresh(); });
    ui.checkbox('Hiện góc kề bù', st.sup, function (v) { st.sup = v; if (B.board) B.build(draw); refresh(); });
    var row = ui.row();
    [40, 65, 125, 150].forEach(function (v) { ui.button(row, v + '°', function () { st.n = v; sl.set(v); refresh(); }, 'chip'); });
    ui.button(row, '↺ Đặt lại', function () { st.n = 40; st.side = 'phai'; sl.set(40); refresh(); }, 'btn secondary');
    var out = ui.readout([['n', 'Góc vừa vẽ'], ['read', 'Vạch đọc trên thang đang dùng'], ['other', 'Số ở thang còn lại (180° − góc)'], ['half', 'Nửa góc (tia phân giác)'], ['bu', 'Góc kề bù']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: false, grid: false, aria: 'Vẽ góc có số đo cho trước bằng thước đo góc' });
    function at(a, r) { return [O[0] + r * Math.cos(rad(a)), O[1] + r * Math.sin(rad(a))]; }
    function refresh() {
      out('n', f(st.n) + '°'); out('read', f(st.n) + '°'); out('other', f(180 - st.n) + '°');
      out('half', f(st.n / 2) + '°'); out('bu', f(180 - st.n) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var sgn = st.side === 'phai' ? 1 : -1;
      board.create('curve', [function (t) { return O[0] + R * Math.cos(Math.PI * t); }, function (t) { return O[1] + R * Math.sin(Math.PI * t); }, 0, 1], { strokeColor: C.muted, strokeWidth: 2, fillColor: C.fillBlue, fillOpacity: 0.18, highlight: false });
      board.create('segment', [[O[0] - R, O[1]], [O[0] + R, O[1]]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      for (var d = 0; d <= 180; d += 10) {
        var big = d % 30 === 0, ang = st.side === 'phai' ? d : 180 - d;
        board.create('segment', [at(ang, R), at(ang, R - (big ? 0.55 : 0.3))], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
        if (big) board.create('text', [at(ang, R + 0.5)[0], at(ang, R + 0.5)[1], String(d)], { anchorX: 'middle', anchorY: 'middle', fontSize: 12, strokeColor: C.text, fixed: true });
      }
      var base = st.side === 'phai' ? 0 : 180;
      var get = function () { var a = dir(); return [O, Math.min(base, a), Math.max(base, a), 2.2]; };
      wedge(board, get, C.orange, C.fillOrange);
      label(board, get, C, function () { return f(st.n) + '°'; });
      board.create('segment', [O, at(base, R + 0.2)], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [O, [function () { return at(dir(), R + 0.2)[0]; }, function () { return at(dir(), R + 0.2)[1]; }]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      if (st.bis) board.create('segment', [O, [function () { return at(base + sgn * st.n / 2, R)[0]; }, function () { return at(base + sgn * st.n / 2, R)[1]; }]], { strokeColor: C.green, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      if (st.sup) { var g2 = function () { var a = dir(), b = st.side === 'phai' ? 180 : 0; return [O, Math.min(a, b), Math.max(a, b), 1.4]; }; wedge(board, g2, C.green, C.fillGreen); label(board, g2, C, function () { return f(180 - st.n) + '°'; }); }
      board.create('point', O, { name: 'O', size: 4, color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
