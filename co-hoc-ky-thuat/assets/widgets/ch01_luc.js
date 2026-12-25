/* ch01_luc.js — Một lực trên một vật: kéo điểm đặt A (luôn nằm trên vật) và ngọn mũi tên; đọc độ lớn, góc, dạng i, j. 1 ô = 50 N. */
(function () {
  'use strict';
  var TL = 50, MAX = 300, VAT = [-3, 1, -1, 1];                                    // N mỗi ô; lực lớn nhất; vật: x từ -3 tới 1, y từ -1 tới 1
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); }, r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch01_luc', function (ui, el) {
    var dau = function () { return { A: [1, 1], F: [200, 150], duong: true }; }, st = dau(), B, P, o = {};
    var g1 = ui.group('Lực'), g2 = ui.group('Điểm đặt A (ô)');
    var nF = function () { return CO.len(st.F); }, goc = function () { return nF() ? CO.dir(st.F) : 0; };
    o.F = ui.number({ label: 'Độ lớn F (N)', value: 250, min: 0, max: MAX, step: 1, onChange: function (v) { st.F = CO.polar(v, st.goc || 0); lai(); } }, g1);
    o.t = ui.number({ label: 'Góc θ (độ)', value: 36.9, min: 0, max: 360, step: 1, onChange: function (v) { st.goc = v; st.F = CO.polar(nF(), v); lai(); } }, g1);
    o.x = ui.number({ label: 'x', value: 1, min: VAT[0], max: VAT[1], step: 0.1, onChange: function (v) { st.A[0] = v; lai(); } }, g2);
    o.y = ui.number({ label: 'y', value: 1, min: VAT[2], max: VAT[3], step: 0.1, onChange: function (v) { st.A[1] = v; lai(); } }, g2);
    var cb = ui.checkbox('Hiện đường tác dụng', true, function (b) { st.duong = b; lai(); }), row = ui.row();
    ui.button(row, '⇄ Đảo chiều', function () { st.F = CO.mul(-1, st.F); lai(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = dau(); cb.checked = true; B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['A', 'Điểm đặt'], ['F', 'Độ lớn'], ['t', 'Góc θ từ trục x dương'], ['h', 'Chiều']]);
    B = GeoWidget.board2d(ui, { bbox: [-10, 7.4, 10, -7.4], grid: true, aria: 'Mũi tên lực đặt trên một vật' }); P = CO.panel(ui);
    function so() {
      if (nF() > 1e-9) st.goc = goc();
      [['F', nF()], ['t', st.goc || 0], ['x', st.A[0]], ['y', st.A[1]]].forEach(function (q) { if (document.activeElement !== o[q[0]]) { o[q[0]].value = r1(q[1]); o[q[0]].classList.remove('invalid'); } });
      var F = st.F.map(r1), h = [F[0] > 0 ? 'sang phải' : F[0] < 0 ? 'sang trái' : '', F[1] > 0 ? 'lên' : F[1] < 0 ? 'xuống' : ''].filter(Boolean).join(', ');
      out('A', '(' + CO.s(st.A[0], 1) + '; ' + CO.s(st.A[1], 1) + ')'); out('F', CO.s(nF(), 1) + ' N'); out('t', nF() > 1e-9 ? CO.s(goc(), 1) + '°' : '—'); out('h', h || '—');
      P('$$\\vec F = ' + CO.vec(F, 1) + '\\ \\text{(N)}, \\qquad F = \\sqrt{' + CO.p(F[0], 1) + '^2 + ' + CO.p(F[1], 1) + '^2} \\approx ' + CO.n(nF(), 1) + '\\text{ N}$$');
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      CO.draw(board, CO.shape.rect([(VAT[0] + VAT[1]) / 2, 0], VAT[1] - VAT[0], 2), { color: C.text, fill: C.muted, opacity: 0.2, layer: 2 });
      var ngon = function () { return CO.add(st.A, CO.mul(1 / TL, st.F)); };
      if (st.duong) CO.draw(board, function () { var e = CO.unit(st.F); return nF() < 1e-9 ? [] : [[CO.add(st.A, CO.mul(-25, e)), CO.add(st.A, CO.mul(25, e))]]; }, { color: C.muted, dash: 2, width: 1.5 });
      CO.draw(board, function () { return nF() < 1e-9 ? [] : [[st.A, [st.A[0] + 2, st.A[1]]]].concat(CO.shape.arc(st.A, 1, 0, goc())); }, { color: C.muted, width: 1.5 });
      CO.force(board, function () { return st.A; }, function () { return st.F; }, C.blue, { scale: 1 / TL, label: function () { return CO.s(nF(), 0) + ' N'; }, off: 1.35 });
      var a = board.create('point', st.A.slice(), { name: '', size: 6, color: C.text, withLabel: false }), b = board.create('point', ngon(), { name: '', size: 7, color: C.blue, fillOpacity: 0.35, withLabel: false });
      CO.text(board, function () { return [st.A[0] - 0.45, st.A[1] - 0.45]; }, 'A', C.text);
      a.on('drag', function () { st.A = [r1(cl(a.X(), VAT[0], VAT[1])), r1(cl(a.Y(), VAT[2], VAT[3]))]; a.setPosition(JXG.COORDS_BY_USER, st.A); b.setPosition(JXG.COORDS_BY_USER, ngon()); board.update(); so(); });
      b.on('drag', function () { var v = CO.sub([r1(b.X()), r1(b.Y())], st.A), l = CO.len(v); if (l > MAX / TL) v = CO.mul(MAX / TL / l, v); st.F = CO.mul(TL, v); b.setPosition(JXG.COORDS_BY_USER, ngon()); board.update(); so(); });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
