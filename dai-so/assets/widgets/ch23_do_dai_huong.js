(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var D2R = Math.PI / 180;
  function deg(x, y) { var a = Math.atan2(y, x) / D2R; if (a < 0) a += 360; return Math.abs(a - 360) < 1e-9 ? 0 : a; }
  function vtxt(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }
  function pt(board, fx, fy) { return board.create('point', [fx, fy], { visible: false, fixed: true, name: '' }); }
  function arrow(board, p, q, col, w, dash) { return board.create('segment', [p, q], { strokeColor: col, strokeWidth: w || 3, lastArrow: { type: 2, size: 6 }, highlight: false, fixed: true, dash: dash || 0 }); }
  function label(board, fx, fy, ft, col) { return board.create('text', [fx, fy, ft], { color: col, fixed: true, fontSize: 14 }); }

  function quad(x, y) { if (x === 0 && y === 0) return '—'; if (Math.abs(y) < 1e-9) return x > 0 ? 'trên tia Ox' : 'trên tia đối của Ox'; if (Math.abs(x) < 1e-9) return y > 0 ? 'trên tia Oy' : 'trên tia đối của Oy'; return x > 0 ? (y > 0 ? 'góc phần tư I' : 'góc phần tư IV') : (y > 0 ? 'góc phần tư II' : 'góc phần tư III'); }
  GeoWidget.register('ch23_do_dai_huong', function (ui, el) {
    var D = { r: 8, t: 30 };
    var st = { r: D.r, t: D.t };
    var sr = ui.slider({ label: 'Độ dài |v|', min: 0, max: 10, step: 0.5, value: st.r, decimals: 1, onInput: function (v) { st.r = v; refresh(); } });
    var sa = ui.slider({ label: 'Góc hướng θ', min: 0, max: 360, step: 5, value: st.t, decimals: 0, unit: '°', onInput: function (v) { st.t = v; refresh(); } });
    var g = ui.group('Hoặc nhập tọa độ (x; y)');
    var ix = ui.number({ label: 'x =', value: 0, min: -10, max: 10, step: 0.5, onChange: function (v) { fromXY(v, st.r * Math.sin(st.t * D2R)); } }, g);
    var iy = ui.number({ label: 'y =', value: 0, min: -10, max: 10, step: 0.5, onChange: function (v) { fromXY(st.r * Math.cos(st.t * D2R), v); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.r = D.r; st.t = D.t; sr.set(st.r); sa.set(st.t); refresh(); }, 'btn secondary');
    var out = ui.readout([['x', 'x = |v|·cosθ'], ['y', 'y = |v|·sinθ'], ['len', '|v| tính lại = √(x² + y²)'], ['ang', 'θ tính lại'], ['unit', 'Vectơ đơn vị cùng hướng'], ['quad', 'Vị trí']]);
    var B = GeoWidget.board2d(ui, { bbox: [-12, 12, 12, -12], axis: true, grid: true, aria: 'Vectơ cho bởi độ dài và góc hướng' });
    function fromXY(x, y) {
      var r = Math.hypot(x, y);
      st.r = Math.min(10, Math.round(r * 100) / 100);
      if (r > 1e-9) st.t = Math.round(deg(x, y) * 100) / 100;
      sr.set(st.r); sa.set(st.t); refresh();
    }
    function refresh() {
      var x = st.r * Math.cos(st.t * D2R), y = st.r * Math.sin(st.t * D2R);
      if (Math.abs(x) < 1e-9) x = 0; if (Math.abs(y) < 1e-9) y = 0;
      ix.value = f(x).replace(',', '.'); iy.value = f(y).replace(',', '.');
      out('x', f(x)); out('y', f(y));
      out('len', f(Math.hypot(x, y)));
      out('ang', st.r === 0 ? 'không xác định' : f(deg(x, y)) + '°');
      out('unit', st.r === 0 ? 'không có' : vtxt(x / st.r, y / st.r) + '  (cosθ; sinθ)');
      out('quad', quad(x, y));
      if (B) B.build(draw);
    }
    function draw(board, C) {
      var O = pt(board, 0, 0);
      var X = st.r * Math.cos(st.t * D2R), Y = st.r * Math.sin(st.t * D2R);
      var P = pt(board, X, Y), Kx = pt(board, X, 0), E = pt(board, Math.cos(st.t * D2R), Math.sin(st.t * D2R));
      board.create('segment', [O, Kx], { strokeColor: C.green, strokeWidth: 3, highlight: false, fixed: true });
      board.create('segment', [Kx, P], { strokeColor: C.red, strokeWidth: 3, highlight: false, fixed: true });
      board.create('circle', [O, 1], { strokeColor: C.muted, strokeWidth: 1, dash: 2, highlight: false, fixed: true, fillColor: 'none' });
      board.create('curve', [function (t) { return 2 * Math.cos(t); }, function (t) { return 2 * Math.sin(t); }, 0, st.t * D2R], { strokeColor: C.purple, strokeWidth: 2, highlight: false, fixed: true });
      arrow(board, O, P, C.blue, 4);
      if (st.r > 0) arrow(board, O, E, C.orange, 3);
      label(board, X / 2 - 0.3, -0.9, 'x = ' + f(X), C.green);
      label(board, X + 0.3, Y / 2, 'y = ' + f(Y), C.red);
      label(board, 2.3, 0.4, 'θ = ' + f(st.t) + '°', C.purple);
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
