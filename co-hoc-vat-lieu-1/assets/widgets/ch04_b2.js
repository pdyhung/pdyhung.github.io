/* ch04_b2.js — Phân tố xoay θ và đồ thị σx'(θ), τx'y'(θ). */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch04_b2', function (ui, el) {
    var dau = { x: 60, y: -30, xy: 40, th: 25 }, st = Object.assign({}, dau), B, tay, keo;
    var sth = ui.slider({ label: 'Góc θ', min: -90, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; ve(); } });
    var dong = CH04.truotUS(ui, st, function () { ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sth.set(st.th); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['sx', 'σx′ (mặt θ)'], ['sy', 'σy′ (mặt θ + 90°)'], ['t', 'τx′y′'], ['tong', 'σx′ + σy′'], ['goc', 'σx + σy']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-6, 5, 6, -6.6], 1, 600), ratio: 1, maxH: 600, aria: 'Phân tố xoay và đồ thị theo θ', hint: 'Kéo chấm xanh lá hoặc chấm đỏ' });
    function ve() {
      var r = VL.rot(st, st.th);
      out('sx', CH04.s(r.x) + ' MPa'); out('sy', CH04.s(r.y) + ' MPa'); out('t', CH04.s(r.xy) + ' MPa');
      out('tong', CH04.s(r.x + r.y) + ' MPa'); out('goc', CH04.s(st.x + st.y) + ' MPa');
      if (B && B.board) { tay.dong(); keo(); B.board.update(); }
    }
    function set(v) { st.th = v; sth.set(v); ve(); }
    function draw(board, C) {
      var c = [0, 1.9], a = 1.1;
      CO.draw(board, [[[0, 1.9], [3.2, 1.9]]], { color: C.muted, width: 1.3, dash: 2 });
      CH04.phanTo(board, C, c, a, function () { return st.th; }, function () { return st; });
      CO.draw(board, function () { return [[c, [c[0] + 1.75 * Math.cos(st.th * D), c[1] + 1.75 * Math.sin(st.th * D)]]]; }, { color: C.muted, width: 1.3, dash: 2 });
      CO.text(board, [-4, 4.5], function () { return 'θ = ' + CH04.s(st.th) + '°'; }, C.green, { fontSize: 16, anchorX: 'left' });
      var g = CH04.doThi(board, C, [-4, 4, -3.5, 1.6], function () { return st; }, { th: function () { return st.th; } });
      tay = CH04.tayNam(board, C, c, a * Math.SQRT2, function () { return st.th + 45; }, function (v) { set(CH04.chuan(v - 45)); });
      var y = -5.25, p = board.create('point', [g.X(st.th), y], { size: 5, color: C.red, name: '', showInfobox: false });
      p.on('drag', function () { set(Math.round(CH04.kep(g.th(p.X()), -90, 90) * 2) / 2); });
      keo = function () { p.setPositionDirectly(JXG.COORDS_BY_USER, [g.X(st.th), y]); };
      keo();
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
