/* ch03_goicaosu.js — Gối cao su chịu lực ngang: τ = V/A, γ = τ/G, δ = γh. */
(function () {
  'use strict';
  GeoWidget.register('ch03_goicaosu', function (ui, el) {
    var dau = { V: 12, a: 200, b: 300, h: 40, G: 0.9 }, st = Object.assign({}, dau), B, Q;
    var sV = ui.slider({ label: 'Lực ngang V (âm: đẩy sang trái)', min: -40, max: 40, step: 0.5, value: st.V, decimals: 1, unit: 'kN', onInput: function (v) { st.V = v; ve(); } });
    var sG = ui.slider({ label: 'Môđun trượt G', min: 0.5, max: 2, step: 0.05, value: st.G, decimals: 2, unit: 'MPa', onInput: function (v) { st.G = v; ve(); } });
    var g = ui.group('Kích thước lớp cao su (mm)');
    function num(k, label, lo, hi) { return ui.number({ label: label, value: st[k], min: lo, max: hi, step: 5, onChange: function (v) { st[k] = v; ve(); } }, g); }
    var I = { a: num('a', 'Cạnh a (theo phương lực)', 50, 1000), b: num('b', 'Cạnh b', 50, 1000), h: num('h', 'Chiều dày h', 10, 200) };
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sV.set(st.V); sG.set(st.G); Object.keys(I).forEach(function (k) { I[k].value = st[k]; I[k].classList.remove('invalid'); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['A', 'Diện tích A'], ['t', 'Ứng suất tiếp τ'], ['g', 'Biến dạng góc γ'], ['d', 'Chuyển vị ngang δ'], ['k', 'Độ cứng ngang GA/h'], ['n', 'Nhận xét']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo điểm tô màu để đổi hình', keepAspect: false, bbox: [-8, 7.5, 8, -3], aria: 'Gối cao su bị trượt' });
    var P = CO.panel(ui);
    function tt() { var A = st.a * st.b, tau = st.V * 1000 / A, ga = tau / st.G; return { A: A, tau: tau, ga: ga, d: ga * st.h }; }
    var H = 3.5;
    function W() { return Math.max(3, Math.min(9, H * st.a / st.h)); }
    function lech() { return H * Math.max(-1.2, Math.min(1.2, tt().ga)); }
    function ve() {
      var t = tt();
      out('A', CO.s(t.A, 0) + ' mm²'); out('t', CO.s(t.tau, 3) + ' MPa'); out('g', CO.s(t.ga, 4) + ' rad = ' + CO.s(t.ga * 180 / Math.PI, 2) + '°');
      out('d', CO.s(t.d, 2) + ' mm'); out('k', CO.s(st.G * t.A / st.h / 1000, 2) + ' kN/mm');
      out('n', Math.abs(t.ga) > 0.7 ? 'γ quá lớn: nên tăng diện tích hoặc đổi cao su' : Math.abs(t.ga) > 0.35 ? 'γ khá lớn: δ ≈ γh chỉ gần đúng' : 'γ nhỏ, công thức tốt');
      P('$$\\gamma = \\frac{V}{GA} = \\frac{' + CO.n(st.V * 1000, 0) + '}{' + CO.n(st.G, 2) + '\\cdot ' + CO.n(t.A, 0) + '} = ' + CO.n(t.ga, 4) + '$$$$\\delta = \\gamma h = ' + CO.n(t.d, 2) + '\\ \\text{mm}$$');
      Q && Q.setPositionDirectly(JXG.COORDS_BY_USER, [lech(), H + 0.3]);
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { var w = W() / 2; return CO.shape.ground(-w - 1, w + 1, -0.6, 0.35); }, { color: C.muted });
      CO.draw(board, function () { var w = W() / 2; return [[[-w, -0.6], [w, -0.6], [w, 0], [-w, 0], [-w, -0.6]]]; }, { color: C.text, fill: C.muted, opacity: 0.55 });
      CO.draw(board, function () { var w = W() / 2; return [[[-w, 0], [w, 0], [w, H], [-w, H], [-w, 0]]]; }, { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { var w = W() / 2, d = lech(); return [[[-w, 0], [w, 0], [w + d, H], [-w + d, H], [-w, 0]]]; }, { color: C.orange, width: 2.5, fill: C.orange, opacity: 0.18 });
      CO.draw(board, function () { var w = W() / 2, d = lech(); return [[[-w + d, H], [w + d, H], [w + d, H + 0.6], [-w + d, H + 0.6], [-w + d, H]]]; }, { color: C.text, fill: C.muted, opacity: 0.55 });
      CO.draw(board, function () {
        if (!st.V) return []; var w = W() / 2, d = lech(), s = st.V > 0 ? 1 : -1, x = d + s * w, a = [x, H + 0.3], b = [x + s * 1.8, H + 0.3];
        return [[a, b]].concat(CO.shape.head(b, [s, 0], 0.45));
      }, { color: C.blue, width: 4 });
      CO.text(board, function () { var s = st.V >= 0 ? 1 : -1; return [lech() + s * (W() / 2 + 1.1), H + 0.95]; }, function () { return st.V ? 'V' : ''; }, C.blue, { fontSize: 17 });
      CO.draw(board, function () { var w = W() / 2, d = lech(), y = H + 1.3; return Math.abs(d) < 0.05 ? [] : [[[-w, y], [-w + d, y]], [[-w, H], [-w, y + 0.2]], [[-w + d, H + 0.6], [-w + d, y + 0.2]]].concat(CO.shape.head([-w + d, y], [Math.sign(d), 0], Math.min(0.3, Math.abs(d)))); }, { color: C.red, width: 1.6 });
      CO.text(board, function () { return [-W() / 2 + lech() / 2, H + 2]; }, function () { return 'δ = ' + CO.s(tt().d, 2) + ' mm'; }, C.red);
      CO.draw(board, function () { var w = W() / 2, a = Math.atan(lech() / H) * 180 / Math.PI; return Math.abs(a) < 1 ? [] : CO.shape.arc([-w, 0], 1.5, 90 - a, 90); }, { color: C.green, width: 2 });
      CO.text(board, function () { var w = W() / 2; return [-w + 1.3, 1.3]; }, function () { return 'γ = ' + CO.s(tt().ga, 3); }, C.green, { anchorX: 'left' });
      CO.text(board, [0, -1.6], function () { return 'a = ' + CO.s(st.a, 0) + ' mm,  h = ' + CO.s(st.h, 0) + ' mm'; }, C.muted);
      Q = board.create('point', [lech(), H + 0.3], { name: '', size: 6, color: C.red, showInfobox: false });
      Q.on('drag', function () { var ga = Math.max(-1.2, Math.min(1.2, Q.X() / H)); st.V = Math.round(Math.max(-40, Math.min(40, ga * st.G * st.a * st.b / 1000)) * 2) / 2; sV.set(st.V); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
