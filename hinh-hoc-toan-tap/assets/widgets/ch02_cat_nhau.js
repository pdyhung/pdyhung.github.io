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

  GeoWidget.register('ch02_cat_nhau', function (ui, el) {
    var O = [0, 0], st = { th: 65, ph: 10 };
    var P, s1, s2;
    s1 = ui.slider({ label: 'Góc giữa hai đường thẳng (∠1)', min: 5, max: 175, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = Math.round(v); move(); refresh(); } });
    s2 = ui.slider({ label: 'Xoay cả hình', min: 0, max: 179, step: 1, value: st.ph, decimals: 0, unit: '°', onInput: function (v) { st.ph = Math.round(v); move(); refresh(); } });
    var row = ui.row();
    [30, 60, 90, 120].forEach(function (v) { ui.button(row, v + '°', function () { st.th = v; s1.set(v); move(); refresh(); }, 'chip'); });
    ui.button(row, '↺ Đặt lại', function () { st.th = 65; st.ph = 10; s1.set(65); s2.set(10); move(); refresh(); }, 'btn secondary');
    var out = ui.readout([['g1', '∠1'], ['g2', '∠2'], ['g3', '∠3'], ['g4', '∠4'], ['dd', 'Đối đỉnh: ∠1 = ∠3 và ∠2 = ∠4?'], ['kb', 'Kề bù: ∠1 + ∠2']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: false, grid: false, aria: 'Hai đường thẳng cắt nhau tạo bốn góc' });
    function at(a, r) { return [O[0] + r * Math.cos(rad(a)), O[1] + r * Math.sin(rad(a))]; }
    function move() { if (P) P.moveTo(at(st.ph + st.th, 5.5)); }
    function refresh() {
      out('g1', f(st.th) + '°'); out('g2', f(180 - st.th) + '°'); out('g3', f(st.th) + '°'); out('g4', f(180 - st.th) + '°');
      out('dd', 'Có: ' + f(st.th) + '° = ' + f(st.th) + '° và ' + f(180 - st.th) + '° = ' + f(180 - st.th) + '°');
      out('kb', f(st.th) + '° + ' + f(180 - st.th) + '° = 180°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var q = [[0, 1], [1, 2], [2, 3], [3, 4]];
      var cols = [[C.blue, C.fillBlue], [C.orange, C.fillOrange], [C.blue, C.fillBlue], [C.orange, C.fillOrange]];
      var ray = function (k) { return st.ph + (k === 0 ? 0 : k === 1 ? st.th : k === 2 ? 180 : 180 + st.th); };
      q.forEach(function (_, i) {
        var get = function () { var a0 = ray(i), a1 = ray((i + 1) % 4); if (a1 < a0) a1 += 360; return [O, a0, a1, 1.2 + (i % 2) * 0.5]; };
        wedge(board, get, cols[i][0], cols[i][1]);
        var big = function () { var g = get(); return [g[0], g[1], g[2], 1.6]; };
        board.create('text', [function () { var g = get(), m = rad((g[1] + g[2]) / 2); return 2.8 * Math.cos(m); }, function () { var g = get(), m = rad((g[1] + g[2]) / 2); return 2.8 * Math.sin(m); }, function () { var g = get(); return '∠' + (i + 1) + ' = ' + f(g[2] - g[1]) + '°'; }], { anchorX: 'middle', anchorY: 'middle', fontSize: 13, strokeColor: C.text, fixed: true, highlight: false });
      });
      board.create('line', [O, [function () { return at(st.ph, 1)[0]; }, function () { return at(st.ph, 1)[1]; }]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false, name: 'd₁', withLabel: false });
      board.create('line', [O, [function () { return at(st.ph + st.th, 1)[0]; }, function () { return at(st.ph + st.th, 1)[1]; }]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      board.create('point', O, { name: 'O', size: 4, color: C.text, fixed: true });
      P = board.create('point', at(st.ph + st.th, 5.5), { name: 'kéo', size: 6, color: C.purple });
      P.on('drag', function () {
        var a = Math.atan2(P.Y() - O[1], P.X() - O[0]) * 180 / Math.PI - st.ph;
        a = ((a % 360) + 360) % 360; if (a > 180) a -= 180;
        st.th = Math.min(175, Math.max(5, Math.round(a))); s1.set(st.th); move(); refresh();
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
