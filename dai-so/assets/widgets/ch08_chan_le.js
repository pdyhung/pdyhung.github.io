(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var FN = {
    a: ['x⁴ − 2x²', function (x) { return x * x * x * x - 2 * x * x; }],
    b: ['x³ − 3x', function (x) { return x * x * x - 3 * x; }],
    c: ['x² + x', function (x) { return x * x + x; }],
    d: ['|x| − 2', function (x) { return Math.abs(x) - 2; }],
    e: ['2x²/(x² + 1)', function (x) { return 2 * x * x / (x * x + 1); }],
    g: ['10x/(x² + 1)', function (x) { return 10 * x / (x * x + 1); }],
    s: ['3·sin(πx/2)', function (x) { return 3 * Math.sin(Math.PI * x / 2); }],
    w: ['x − ⌊x⌋ (phần lẻ)', function (x) { return x - Math.floor(x); }]
  };
  var near = function (a, b) { return Math.abs(a - b) < 1e-9 * (1 + Math.abs(a) + Math.abs(b)); };
  function classify(F) {
    var ev = true, od = true;
    for (var x = 0.3; x < 6; x += 0.45) { if (!near(F(x), F(-x))) ev = false; if (!near(F(x), -F(-x))) od = false; }
    return ev ? 'hàm số chẵn' : od ? 'hàm số lẻ' : 'không chẵn, không lẻ';
  }
  function period(F) {
    for (var p = 0.25; p <= 8; p += 0.25) {
      var ok = true;
      for (var x = -3.3; x < 3.5; x += 0.37) if (!near(F(x + p), F(x))) { ok = false; break; }
      if (ok) return p;
    }
    return 0;
  }
  function endb(F, s) {
    var v1 = F(s * 1000.3), v2 = F(s * 10000.7);
    if (Math.abs(v2) > 1e3 && Math.abs(v2) > 2 * Math.abs(v1)) return v2 > 0 ? 'tiến tới +∞' : 'tiến tới −∞';
    if (Math.abs(v1 - v2) < 0.01) return 'tiến tới ' + f(Math.round(v2 * 100) / 100);
    return 'dao động, không tiến tới một giá trị';
  }
  GeoWidget.register('ch08_chan_le', function (ui, el) {
    var st = { e: 'b', x: 1.5 };
    ui.select({ label: 'Hàm số f', value: st.e, options: Object.keys(FN).map(function (k) { return [k, 'f(x) = ' + FN[k][0]]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm P có hoành độ x', min: -5, max: 5, step: 0.1, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'b'; st.x = 1.5; sx.set(1.5); el.querySelector('select').value = 'b'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['v', 'f(x) và f(−x)'], ['neg', '−f(x)'], ['cl', 'Phân loại'], ['per', 'Chu kỳ'], ['up', 'Khi x → +∞'], ['dn', 'Khi x → −∞']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 8, 6, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số, điểm P và các điểm đối xứng qua trục tung và gốc tọa độ' });
    var F = function (x) { return FN[st.e][1](x); };
    function refresh() {
      out('v', f(F(st.x)) + ' và ' + f(F(-st.x)));
      out('neg', f(-F(st.x)));
      out('cl', classify(F) + (near(F(st.x), F(-st.x)) ? ' · tại x này f(−x) = f(x)' : near(F(st.x), -F(-st.x)) ? ' · tại x này f(−x) = −f(x)' : ' · tại x này f(−x) khác cả f(x) lẫn −f(x)'));
      var p = period(F);
      out('per', p ? 'tuần hoàn, chu kỳ ' + f(p) : 'không tuần hoàn');
      out('up', endb(F, 1)); out('dn', endb(F, -1));
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return fin(F(x)); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var y = F(st.x), y2 = F(-st.x);
      board.create('point', [st.x, y], { name: '', size: 5, color: C.blue, fixed: true });
      board.create('text', [st.x + 0.2, y + 0.5, 'P'], { color: C.blue, fixed: true });
      board.create('point', [-st.x, y2], { name: '', size: 4, color: C.green, fixed: true });
      board.create('text', [-st.x + 0.2, y2 + 0.5, '(−x; f(−x))'], { color: C.green, fixed: true });
      board.create('point', [-st.x, -y], { name: '', size: 4, color: C.red, fixed: true });
      board.create('text', [-st.x + 0.2, -y + 0.5, '(−x; −f(x))'], { color: C.red, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
