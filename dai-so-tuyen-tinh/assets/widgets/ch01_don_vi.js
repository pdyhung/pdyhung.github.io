/* ch01_don_vi.js — Độ dài và vectơ đơn vị: v = x·î + y·ĵ, û = v/‖v‖ nằm trên đường tròn đơn vị, w = d·û có độ dài d. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }

  GeoWidget.register('ch01_don_vi', function (ui, el) {
    var st = { x: 3, y: 2, d: 2, showD: false };
    var g = ui.group('Vectơ v'), inp = {};
    ['x', 'y'].forEach(function (k, i) {
      inp[k] = ui.number({ label: 'Thành phần ' + (i + 1), value: st[k], min: -8, max: 8, step: 0.1, onChange: function (v) { st[k] = v; B.build(draw); } }, g);
    });
    var sd = ui.slider({ label: 'Độ dài d muốn có', min: 0, max: 5, step: 0.1, value: st.d, decimals: 1, onInput: function (v) { st.d = v; if (B) B.board.update(); refresh(); } });
    ui.checkbox('Vẽ vectơ d·û (cùng hướng v, độ dài d)', st.showD, function (v) { st.showD = v; B.build(draw); });
    var row = ui.row('Vectơ mẫu');
    [[3, 4], [-4, 3], [1, 1], [0, -3]].forEach(function (v) { ui.button(row, pair(v), function () { st.x = v[0]; st.y = v[1]; B.build(draw); }, 'chip'); });
    var out = ui.readout([['len', 'Độ dài ‖v‖'], ['u', 'Vectơ đơn vị û'], ['ulen', 'Độ dài ‖û‖'], ['ang', 'Góc hướng'], ['w', 'Vectơ d·û']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.6, 4.8, 5.6, -4.2], axis: true, grid: true, aria: 'Vectơ v, vectơ đơn vị cùng hướng và đường tròn đơn vị' });
    var P = LA.panel(ui);

    function len() { return Math.hypot(st.x, st.y); }
    function unit() { var n = len(); return n ? [st.x / n, st.y / n] : [0, 0]; }
    function refresh() {
      ['x', 'y'].forEach(function (k) { if (document.activeElement !== inp[k]) { inp[k].value = st[k]; inp[k].classList.remove('invalid'); } });
      var n = len(), u = unit();
      out('len', f(n));
      if (!n) {
        ['u', 'ulen', 'ang', 'w'].forEach(function (k) { out(k, 'không xác định'); });
        P('$\\vec v = \\vec 0$ có độ dài $0$ và không có hướng, nên không chuẩn hóa được.'); return;
      }
      out('u', pair(u)); out('ulen', f(Math.hypot(u[0], u[1])));
      out('ang', GeoWidget.fmt((Math.atan2(st.y, st.x) * 180 / Math.PI + 360) % 360, 1) + '°');
      out('w', pair([st.d * u[0], st.d * u[1]]));
      var sq = LA.num(LA.dot([st.x, st.y], [st.x, st.y])), par = function (t) { return t < 0 ? '(' + LA.texN(t, 1) + ')' : LA.texN(t, 1); };
      P('$$\\lVert \\vec v \\rVert = \\sqrt{' + par(st.x) + '^2 + ' + par(st.y) + '^2} = \\sqrt{' + LA.texN(sq, 2) + '} \\approx ' + LA.texN(n, 3) + ', \\quad \\hat u = \\frac{\\vec v}{\\lVert \\vec v \\rVert} \\approx ' + LA.texV(u, 3) + '$$');
    }
    function draw(board, C) {
      function hid(fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false }); }
      function txt(fx, fy, s, color) { board.create('text', [fx, fy, s], { color: color, fixed: true, anchorX: 'middle' }); }
      var O = hid(0, 0), X = function () { return st.x; }, Y = function () { return st.y; };
      board.create('circle', [O, 1], { strokeColor: C.muted, highlightStrokeColor: C.muted, strokeWidth: 2, dash: 2, fixed: true });
      LA.arrow(board, O, hid(X, 0), C.blue, { strokeWidth: 2, dash: 2 });
      LA.arrow(board, hid(X, 0), hid(X, Y), C.orange, { strokeWidth: 2, dash: 2 });
      txt(function () { return st.x / 2; }, function () { return st.y >= 0 ? -0.35 : 0.35; }, function () { return st.x ? GeoWidget.fmt(st.x, 1) + 'î' : ''; }, C.blue);
      txt(function () { return st.x + (st.x >= 0 ? 0.5 : -0.5) * (Math.abs(st.x) > 4.5 ? -1 : 1); }, function () { return st.y / 2; }, function () { return st.y ? GeoWidget.fmt(st.y, 1) + 'ĵ' : ''; }, C.orange);
      var V = board.create('point', [st.x, st.y], { name: 'v', size: 5, color: C.purple, label: { offset: [10, 12], strokeColor: C.purple } });
      LA.arrow(board, O, V, C.purple);
      if (st.showD) LA.arrow(board, O, hid(function () { return st.d * unit()[0]; }, function () { return st.d * unit()[1]; }), C.red, { strokeWidth: 8, strokeOpacity: 0.4 });
      LA.arrow(board, O, hid(function () { return unit()[0]; }, function () { return unit()[1]; }), C.green, { strokeWidth: 5 });
      txt(function () { var u = unit(); return u[0] * 1.4 - u[1] * 0.4; }, function () { var u = unit(); return u[1] * 1.4 + u[0] * 0.4; }, function () { return len() ? 'û' : ''; }, C.green);
      V.on('drag', function () { st.x = r1(V.X()); st.y = r1(V.Y()); V.setPosition(JXG.COORDS_BY_USER, [st.x, st.y]); board.update(); refresh(); });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
