/* ch04_b3.js — Tìm mặt chính: xoay tới khi τ = 0, σ đạt cực trị. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch04_b3', function (ui, el) {
    var dau = { x: 90, y: 30, xy: 40, th: 0, an: false }, st = Object.assign({}, dau), B, tay, keo;
    var sth = ui.slider({ label: 'Góc θ', min: -90, max: 90, step: 0.1, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; ve(); } });
    var dong = CH04.truotUS(ui, st, function () { ve(); });
    var row = ui.row('Nhảy tới');
    ui.button(row, 'θp₁', function () { set(VL.chinh(st).t1); }, 'chip');
    ui.button(row, 'θp₂', function () { set(VL.chinh(st).t2); }, 'chip');
    var cb = ui.checkbox('Ẩn đáp án để tự tìm', st.an, function (v) { st.an = v; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); cb.checked = false; sth.set(0); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['now', 'Tại θ: σx′ ; τx′y′'], ['tan', 'tan 2θp'], ['t', 'Hai góc mặt chính'], ['s', 'σ1 ; σ2'], ['cr', 'Trung bình ; R']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-6, 5, 6, -6.6], 1, 600), ratio: 1, maxH: 600, aria: 'Tìm mặt chính', hint: 'Kéo chấm xanh lá hoặc chấm đỏ' });
    function set(v) { st.th = v; sth.set(v); ve(); }
    function ve() {
      var r = VL.rot(st, st.th), p = VL.chinh(st), d = st.x - st.y;
      out('now', CH04.s(r.x) + ' ; ' + CH04.s(r.xy) + ' MPa' + (Math.abs(r.xy) < 0.3 && p.R > 0.05 ? '  ✔ mặt chính' : ''));
      var an = st.an;
      out('tan', an ? '?' : Math.abs(d) < 1e-9 ? (Math.abs(st.xy) < 1e-9 ? 'không xác định' : '2θp = ±90°') : CH04.s(2 * st.xy / d, 3));
      out('t', an ? '?' : p.R < 1e-9 ? 'mọi mặt đều là mặt chính' : CH04.s(p.t1) + '° ; ' + CH04.s(p.t2) + '°');
      out('s', an ? '?' : CH04.s(p.s1) + ' ; ' + CH04.s(p.s2) + ' MPa');
      out('cr', CH04.s(p.C) + ' ; ' + CH04.s(p.R) + ' MPa');
      if (B && B.board) { tay.dong(); keo(); B.board.update(); }
    }
    function draw(board, C) {
      var c = [0, 1.9], a = 1.1;
      CO.draw(board, [[[0, 1.9], [3.2, 1.9]]], { color: C.muted, width: 1.3, dash: 2 });
      CH04.phanTo(board, C, c, a, function () { return st.th; }, function () { return st; });
      CO.text(board, [-4.4, 4.5], function () { return 'θ = ' + CH04.s(st.th) + '°'; }, C.green, { fontSize: 16, anchorX: 'left' });
      var g = CH04.doThi(board, C, [-4.3, 4.3, -3.5, 1.6], function () { return st; }, { th: function () { return st.th; } });
      CO.draw(board, function () {
        if (st.an) return [];
        var p = VL.chinh(st); if (p.R < 1e-9) return [];
        return [p.t1, p.t2].map(function (t) { return [[g.X(t), -5.2], [g.X(t), -1.8]]; });
      }, { color: C.green, width: 1.8, dash: 2 });
      tay = CH04.tayNam(board, C, c, a * Math.SQRT2, function () { return st.th + 45; }, function (v) { set(CH04.chuan(v - 45)); });
      var y = -5.95, q = board.create('point', [g.X(st.th), y], { size: 5, color: C.red, name: '', showInfobox: false });
      q.on('drag', function () { set(Math.round(CH04.kep(g.th(q.X()), -90, 90) * 10) / 10); });
      keo = function () { q.setPositionDirectly(JXG.COORDS_BY_USER, [g.X(st.th), y]); };
      keo();
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
