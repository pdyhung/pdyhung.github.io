(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var PI = Math.PI;
  GeoWidget.register('ch18_duong_tron', function (ui, el) {
    var st = { deg: 50 };
    var sd = ui.slider({ label: 'Góc θ (độ)', min: -360, max: 720, step: 1, value: st.deg, decimals: 0, unit: '°', onInput: function (v) { set(v, 'deg'); } });
    var grp = ui.group('Hoặc nhập số radian');
    var nr = ui.number({ label: 'θ (rad)', value: +(st.deg * PI / 180).toFixed(4), min: -6.2832, max: 12.5664, step: 0.01, onChange: function (v) { set(v * 180 / PI, 'rad'); } }, grp);
    var row = ui.row();
    [['30°', 30], ['45°', 45], ['60°', 60], ['90°', 90], ['180°', 180], ['270°', 270]].forEach(function (a) { ui.button(row, a[1] + '°', function () { set(a[1], 'btn'); }, 'chip'); });
    var out = ui.readout([['deg', 'Góc (độ)'], ['rad', 'Góc (radian)'], ['pi', 'Dạng bội của π'], ['q', 'Góc phần tư'], ['cos', 'cos θ (hoành độ P)'], ['sin', 'sin θ (tung độ P)'], ['tan', 'tan θ'], ['pt', 'Điểm P (cos θ; sin θ)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 1.8, 2, -1.8], axis: true, grid: true, aria: 'Đường tròn lượng giác' });
    var P = null;
    function frac(deg) {
      var k = deg / 180, best = null;
      [1, 2, 3, 4, 6].forEach(function (d) { var n = Math.round(k * d); if (!best && Math.abs(n / d - k) < 1e-9) best = [n, d]; });
      if (!best) return f(k, 3) + 'π';
      var n = best[0], d = best[1];
      if (n === 0) return '0';
      var s = (n < 0 ? '−' : '') + (Math.abs(n) === 1 ? '' : Math.abs(n)) + 'π';
      return d === 1 ? s : s + '/' + d;
    }
    function quad(deg) {
      var a = ((deg % 360) + 360) % 360;
      if (a % 90 === 0) return 'trên trục (' + ['Ox dương', 'Oy dương', 'Ox âm', 'Oy âm'][a / 90] + ')';
      return 'góc phần tư thứ ' + ['I', 'II', 'III', 'IV'][Math.floor(a / 90)];
    }
    function refresh() {
      var r = st.deg * PI / 180, c = Math.cos(r), s = Math.sin(r);
      if (Math.abs(c) < 1e-12) c = 0;
      out('deg', f(st.deg, 2) + '°'); out('rad', f(r, 4) + ' rad'); out('pi', frac(st.deg)); out('q', quad(st.deg));
      out('cos', f(c)); out('sin', f(s)); out('tan', c === 0 ? 'không xác định' : f(s / c));
      out('pt', '(' + f(c) + '; ' + f(s) + ')');
      if (document.activeElement !== nr) nr.value = +r.toFixed(4);
      if (B && B.board) B.board.update();
    }
    function set(d, src) {
      st.deg = Math.max(-360, Math.min(720, d));
      sd.set(st.deg);
      if (P && src !== 'drag') P.moveTo([Math.cos(st.deg * PI / 180), Math.sin(st.deg * PI / 180)]);
      refresh();
    }
    function draw(board, C) {
      var rad = function () { return st.deg * PI / 180; };
      board.create('circle', [[0, 0], 1], { strokeColor: C.text, strokeWidth: 2, fillColor: 'none', highlight: false, fixed: true });
      var O = board.create('point', [0, 0], { name: '', size: 2, fixed: true, color: C.muted });
      P = board.create('point', [Math.cos(rad()), Math.sin(rad())], { name: 'P', size: 6, color: C.orange, label: { offset: [8, 8] } });
      var H = board.create('point', [function () { return Math.cos(rad()); }, 0], { name: '', size: 3, fixed: true, color: C.blue });
      var T = board.create('point', [1, function () { var c = Math.cos(rad()); return Math.abs(c) < 1e-9 ? 0 : Math.sin(rad()) / c; }], { name: '', size: 3, fixed: true, color: C.green, visible: function () { return Math.abs(Math.cos(rad())) > 1e-9 && Math.abs(Math.sin(rad()) / Math.cos(rad())) < 1.75; } });
      board.create('line', [[1, -3], [1, 3]], { straightFirst: true, straightLast: true, strokeColor: C.green, strokeWidth: 1, dash: 2, highlight: false });
      board.create('segment', [O, H], { strokeColor: C.blue, strokeWidth: 4, highlight: false });
      board.create('segment', [H, P], { strokeColor: C.orange, strokeWidth: 4, highlight: false });
      board.create('segment', [O, P], { strokeColor: C.text, strokeWidth: 2, highlight: false });
      board.create('segment', [[1, 0], T], { strokeColor: C.green, strokeWidth: 3, highlight: false, visible: function () { return T.visible(); } });
      board.create('curve', [function (t) { return 0.28 * Math.cos(t); }, function (t) { return 0.28 * Math.sin(t); }, 0, rad], { strokeColor: C.purple, strokeWidth: 3, highlight: false });
      board.create('text', [-1.9, 1.6, function () { return 'θ = ' + f(st.deg, 1) + '° = ' + frac(st.deg) + ' rad'; }], { color: C.text, fixed: true });
      board.create('text', [-1.9, 1.35, function () { return 'cos θ = ' + f(Math.cos(rad())) + ',  sin θ = ' + f(Math.sin(rad())); }], { color: C.text, fixed: true });
      P.on('drag', function () {
        var a = Math.atan2(P.Y(), P.X()) * 180 / PI, base = Math.round((st.deg - a) / 360) * 360 + a;
        set(base, 'drag');
        P.moveTo([Math.cos(base * PI / 180), Math.sin(base * PI / 180)]);
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
