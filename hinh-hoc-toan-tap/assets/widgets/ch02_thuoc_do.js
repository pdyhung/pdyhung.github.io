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

  GeoWidget.register('ch02_thuoc_do', function (ui, el) {
    var O = [0, -3], R = 6.4, st = { a: 20, b: 75 };
    var PA, PB, sa, sb;
    var kind = function (a) { return a === 0 ? 'góc không' : a < 90 ? 'góc nhọn' : a === 90 ? 'góc vuông' : a < 180 ? 'góc tù' : 'góc bẹt'; };
    sa = ui.slider({ label: 'Tia OA chỉ vạch', min: 0, max: 180, step: 1, value: st.a, decimals: 0, unit: '°', onInput: function (v) { st.a = Math.round(v); move(); refresh(); } });
    sb = ui.slider({ label: 'Tia OB chỉ vạch', min: 0, max: 180, step: 1, value: st.b, decimals: 0, unit: '°', onInput: function (v) { st.b = Math.round(v); move(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'OA về vạch 0', function () { st.a = 0; sa.set(0); move(); refresh(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.a = 20; st.b = 75; sa.set(20); sb.set(75); move(); refresh(); }, 'btn secondary');
    var out = ui.readout([['ra', 'Vạch của tia OA'], ['rb', 'Vạch của tia OB'], ['ang', 'Góc AOB = |vạch OB − vạch OA|'], ['k', 'Loại góc'], ['both', 'Cộng góc: ∠xOA + ∠AOB = ∠xOB']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: false, grid: false, aria: 'Thước đo góc và hai tia OA, OB' });
    function at(a, r) { return [O[0] + r * Math.cos(rad(a)), O[1] + r * Math.sin(rad(a))]; }
    function move() { if (PA) { PA.moveTo(at(st.a, 5)); PB.moveTo(at(st.b, 5)); } }
    function refresh() {
      var d = Math.abs(st.b - st.a), lo = Math.min(st.a, st.b);
      out('ra', f(st.a) + '°'); out('rb', f(st.b) + '°'); out('ang', f(d) + '°'); out('k', kind(d));
      out('both', f(lo) + '° + ' + f(d) + '° = ' + f(Math.max(st.a, st.b)) + '°');
      if (B && B.board) B.board.update();
    }
    function dragTo(P, key) {
      P.on('drag', function () {
        var dx = P.X() - O[0], dy = P.Y() - O[1], a = Math.atan2(dy, dx) * 180 / Math.PI;
        if (dy < 0) a = dx >= 0 ? 0 : 180;
        st[key] = Math.round(a); (key === 'a' ? sa : sb).set(st[key]); move(); refresh();
      });
    }
    function draw(board, C) {
      var arc = board.create('curve', [function (t) { return O[0] + R * Math.cos(Math.PI * t); }, function (t) { return O[1] + R * Math.sin(Math.PI * t); }, 0, 1], { strokeColor: C.muted, strokeWidth: 2, fillColor: C.fillBlue, fillOpacity: 0.18, highlight: false });
      board.create('segment', [[O[0] - R, O[1]], [O[0] + R, O[1]]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      for (var d = 0; d <= 180; d += 10) {
        var big = d % 30 === 0;
        board.create('segment', [at(d, R), at(d, R - (big ? 0.55 : 0.3))], { strokeColor: C.muted, strokeWidth: 1, fixed: true, highlight: false });
        if (big) board.create('text', [at(d, R + 0.5)[0], at(d, R + 0.5)[1], String(d)], { anchorX: 'middle', anchorY: 'middle', fontSize: 12, strokeColor: C.text, fixed: true });
      }
      var get = function () { var lo = Math.min(st.a, st.b), hi = Math.max(st.a, st.b); return [O, lo, hi, 2.2]; };
      wedge(board, get, C.orange, C.fillOrange);
      label(board, get, C, function () { return f(Math.abs(st.b - st.a)) + '°'; });
      board.create('segment', [O, [function () { return at(st.a, R + 0.2)[0]; }, function () { return at(st.a, R + 0.2)[1]; }]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [O, [function () { return at(st.b, R + 0.2)[0]; }, function () { return at(st.b, R + 0.2)[1]; }]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      board.create('point', O, { name: 'O', size: 4, color: C.text, fixed: true });
      PA = board.create('point', at(st.a, 5), { name: 'A', size: 6, color: C.blue });
      PB = board.create('point', at(st.b, 5), { name: 'B', size: 6, color: C.purple });
      dragTo(PA, 'a'); dragTo(PB, 'b');
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
