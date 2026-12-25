/* ch08_b7.js — Hoa điện trở 0/45/90 → biến dạng → ứng suất (Hooke) → vòng tròn Mohr → hệ số an toàn. */
(function () {
  'use strict';
  GeoWidget.register('ch08_b7', function (ui, el) {
    var dau = { a: 600, b: 150, c: -200, E: 200, nu: 0.3, sy: 250 }, st = Object.assign({}, dau), sl = {}, B, tay = [];
    function so(k, label, x, y, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: x, max: y, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('a', 'Số đọc ε₀', -800, 800, 10, 'µε'); so('b', 'Số đọc ε₄₅', -800, 800, 10, 'µε'); so('c', 'Số đọc ε₉₀', -800, 800, 10, 'µε');
    so('E', 'Môđun E', 30, 210, 1, 'GPa'); so('nu', 'Hệ số Poisson ν', 0, 0.45, 0.01, '', 2); so('sy', 'Giới hạn chảy σ_ch', 150, 450, 10, 'MPa');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['g', 'γ_xy'], ['sx', 'σ_x ; σ_y'], ['t', 'τ_xy'], ['p', 'σ₁ ; σ₂'], ['tm', 'τ lớn nhất tuyệt đối'], ['n', 'Hệ số an toàn n']]);
    var hep = (ui.stage.clientWidth || 600) < 500;                      // màn hẹp: vòng Mohr xếp dưới ba cột số đọc
    B = GeoWidget.board2d(ui, { bbox: hep ? [-4.6, 4.8, 4.6, -10.4] : [-8.4, 4.8, 8.4, -5], ratio: hep ? 15.2 / 9.2 : 9.8 / 16.8, maxH: 600, aria: 'Ba số đọc và vòng tròn Mohr', hint: 'Kéo ba chấm cam lên xuống' });
    var P = CO.panel(ui);
    function tinh() {
      var e = VL.hoa([0, 45, 90], [st.a * 1e-6, st.b * 1e-6, st.c * 1e-6]), s = VL.ungSuatPhang(st.E * 1000, st.nu, e), p = VL.chinh(s);
      var sm = Math.max(Math.abs(p.s1), Math.abs(p.s2)), n1 = sm > 1e-6 ? st.sy / sm : null, n2 = p.tabs > 1e-6 ? 0.58 * st.sy / p.tabs : null;
      return { g: e.g * 1e6, s: s, p: p, n: n1 == null ? null : Math.min(n1, n2) };
    }
    var xs = hep ? [-2.4, 0, 2.4] : [-7, -5.4, -3.8], K = ['a', 'b', 'c'], Y = function (v) { return v / 800 * 3.4; };
    function dong() { tay.forEach(function (t, i) { t.moveTo([xs[i], Y(st[K[i]])]); }); }
    function ve() {
      var r = tinh();
      out('g', CO.s(r.g, 0) + ' µε'); out('sx', CO.s(r.s.x, 1) + ' ; ' + CO.s(r.s.y, 1) + ' MPa'); out('t', CO.s(r.s.xy, 1) + ' MPa');
      out('p', CO.s(r.p.s1, 1) + ' ; ' + CO.s(r.p.s2, 1) + ' MPa'); out('tm', CO.s(r.p.tabs, 1) + ' MPa'); out('n', r.n == null ? 'chưa có ứng suất' : CO.s(r.n, 2) + (r.n < 1 ? ' — đã vượt giới hạn' : ''));
      P('$$\\sigma_x = \\dfrac{E}{1-\\nu^2}(\\varepsilon_x + \\nu\\varepsilon_y) = ' + CO.n(r.s.x, 1) + '\\ \\text{MPa}$$<p style="text-align:center">n lấy nhỏ hơn trong σ<sub>ch</sub>/|σ|<sub>max</sub> và 0,58σ<sub>ch</sub>/τ<sub>max</sub> (chảy cắt lấy gần đúng 0,58σ<sub>ch</sub>).</p>');
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      tay = [];
      CO.draw(board, [[[xs[0] - 0.9, 0], [xs[2] + 0.9, 0]]], { color: C.muted, width: 1.5 });
      xs.forEach(function (x, i) {
        CO.draw(board, [[[x, -3.4], [x, 3.4]]], { color: C.muted, width: 1, dash: 2 });
        CO.draw(board, function () { var y = Y(st[K[i]]); return [[[x - 0.3, 0], [x + 0.3, 0], [x + 0.3, y], [x - 0.3, y], [x - 0.3, 0]]]; }, { color: C.orange, fill: C.fillOrange, opacity: 0.6 });
        CO.text(board, [x, -4], ['ε₀', 'ε₄₅', 'ε₉₀'][i], C.text, { fontSize: 14 });
        CO.text(board, [x, 4.2], function () { return CO.s(st[K[i]], 0); }, C.orange, { fontSize: 13 });
      });
      /* vòng tròn Mohr: tâm khung (3; 0), tỉ lệ theo ứng suất lớn nhất; τ dương hướng xuống */
      var k = function () { var r = tinh(); return (hep ? 2.4 : 2.9) / Math.max(50, Math.abs(r.p.s1), Math.abs(r.p.s2), r.p.R); }, O = hep ? -0.6 : 2.4, Oy = hep ? -7.4 : 0, dx = hep ? -3 : 0;
      var q = function (s, t) { return [O + s * k(), Oy - t * k()]; };
      CO.draw(board, [[[-1.8 + dx, Oy], [hep ? 4.4 : 7, Oy]], [[O, Oy - (hep ? 2.4 : 4)], [O, Oy + (hep ? 2.6 : 4)]]], { color: C.muted, width: 1.5 });
      CO.draw(board, function () { var r = tinh(); return CO.shape.circle(q(r.p.C, 0), r.p.R * k()); }, { color: C.blue, width: 2.5, fill: C.fillBlue, opacity: 0.25 });
      CO.draw(board, function () { var r = tinh(); return [[q(r.s.x, r.s.xy), q(r.s.y, -r.s.xy)]]; }, { color: C.orange, width: 2 });
      [['s1', 'σ₁'], ['s2', 'σ₂']].forEach(function (w, i) {
        CO.draw(board, function () { return CO.shape.circle(q(tinh().p[w[0]], 0), 0.13); }, { color: C.green, fill: C.green, opacity: 1 });
        CO.text(board, function () { var p = q(tinh().p[w[0]], 0); return [p[0] + (i ? -0.15 : 0.15), Oy + 0.45]; }, function () { return w[1] + ' = ' + CO.s(tinh().p[w[0]], 0); }, C.green, { anchorX: i ? 'right' : 'left', fontSize: 13 });
      });
      CO.text(board, [hep ? 4.3 : 7, Oy - 0.45], 'σ', C.text, {}); CO.text(board, [O + 0.3, Oy - (hep ? 2.3 : 4)], 'τ', C.text, {});
      CO.text(board, hep ? [-2.8, -5] : [O, 4.3], function () { var r = tinh(); return r.n == null ? 'n: chưa có ứng suất' : 'n = ' + CO.s(r.n, 2); }, C.text, { fontSize: 18 });
      xs.forEach(function (x, i) {
        var t = board.create('point', [x, Y(st[K[i]])], { name: '', size: 6, color: C.orange });
        t.on('drag', function () { st[K[i]] = Math.max(-800, Math.min(800, Math.round(t.Y() / 3.4 * 80) * 10)); sl[K[i]].set(st[K[i]]); dong(); ve(); });
        tay.push(t);
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
