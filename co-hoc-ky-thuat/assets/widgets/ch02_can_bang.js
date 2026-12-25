/* ch02_can_bang.js — Chiếc vòng chịu F1, F2 (cho trước) và F3 (người học chỉnh). Hợp lực bằng 0 thì đa giác lực khép kín. 1 ô = 40 N. */
(function () {
  'use strict';
  var TL = 40, MAX = 300, r0 = Math.round, r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch02_can_bang', function (ui, el) {
    var dau = function () { return [[200, 30], [150, 150], [120, 300]]; }, st = { f: dau(), dg: true }, B, P, inp = [];
    var v = function (i) { return CO.polar(st.f[i][0], st.f[i][1]); }, R = function () { return CO.add(v(0), v(1), v(2)); };
    [0, 1, 2].forEach(function (i) {
      var g = ui.group(['Lực F₁ (đã biết)', 'Lực F₂ (đã biết)', 'Lực F₃ (cần tìm)'][i]);
      inp.push([ui.number({ label: 'Độ lớn (N)', value: st.f[i][0], min: 0, max: i === 2 ? 600 : MAX, step: 1, onChange: function (x) { st.f[i][0] = x; lai(); } }, g),
        ui.number({ label: 'Góc θ (độ)', value: st.f[i][1], min: 0, max: 360, step: 1, onChange: function (x) { st.f[i][1] = x; lai(); } }, g)]);
    });
    ui.checkbox('Hiện đa giác lực (nét đứt)', true, function (b) { st.dg = b; lai(); });
    var row = ui.row();
    ui.button(row, 'Cân bằng giúp tôi', function () { var u = CO.mul(-1, CO.add(v(0), v(1))), l = CO.len(u); st.f[2] = [r1(l), l ? r1(CO.dir(u)) : 0]; lai(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.f = dau(); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['x', 'Tổng Fx'], ['y', 'Tổng Fy'], ['R', 'Hợp lực'], ['k', 'Kết luận']]);
    B = GeoWidget.board2d(ui, { bbox: [-8, 6.5, 8, -6.5], grid: true, aria: 'Ba lực tác dụng lên chiếc vòng' }); P = CO.panel(ui);
    function so() {
      inp.forEach(function (q, i) { [0, 1].forEach(function (j) { if (document.activeElement !== q[j]) { q[j].value = r1(st.f[i][j]); q[j].classList.remove('invalid'); } }); });
      var q = R(), l = CO.len(q), ok = l <= 2;
      out('x', CO.s(q[0], 1) + ' N'); out('y', CO.s(q[1], 1) + ' N'); out('R', CO.s(l, 1) + ' N'); out('k', ok ? '✔ Cân bằng' : '✘ Chưa cân bằng');
      var tong = function (j) { return [0, 1, 2].map(function (i) { return CO.p(v(i)[j], 1); }).join(' + '); };
      P('$$\\sum F_x = ' + tong(0) + ' = ' + CO.n(q[0], 1) + '$$$$\\sum F_y = ' + tong(1) + ' = ' + CO.n(q[1], 1) + '$$' + (ok ? '$$\\sum \\vec F \\approx \\vec 0$$' : ''));
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      var s = 1 / TL, O = [0, 0];
      CO.draw(board, CO.shape.circle(O, 0.4), { color: C.text, width: 3, layer: 3 });
      if (st.dg) {
        CO.force(board, function () { return CO.mul(s, v(0)); }, function () { return v(1); }, C.blue, { scale: s, dash: 2, width: 2 });
        CO.force(board, function () { return CO.mul(s, CO.add(v(0), v(1))); }, function () { return v(2); }, C.green, { scale: s, dash: 2, width: 2 });
      }
      [0, 1, 2].forEach(function (i) {
        var mau = i === 2 ? C.green : C.blue;
        CO.force(board, O, function () { return v(i); }, mau, { scale: s, label: 'F' + '₁₂₃'[i], off: 0.6 });
        if (i < 2) return;
        var p = board.create('point', CO.mul(s, v(i)), { name: '', size: 8, color: mau, fillOpacity: 0.35, withLabel: false });
        p.on('drag', function () {
          var u = [p.X() / s, p.Y() / s], t = CO.mul(-1, CO.add(v(0), v(1)));
          if (CO.len(CO.sub(u, t)) < 8) u = t;                                                  // hít vào vị trí cân bằng
          var l = Math.min(420, CO.len(u)); st.f[2] = [r1(l), l ? r1(CO.dir(u)) : 0]; p.setPosition(JXG.COORDS_BY_USER, CO.mul(s, v(2))); board.update(); so();
        });
      });
      CO.force(board, O, function () { return CO.len(R()) > 2 ? R() : [0, 0]; }, C.red, { scale: s, width: 5, label: 'ΣF', off: 0.7 });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
