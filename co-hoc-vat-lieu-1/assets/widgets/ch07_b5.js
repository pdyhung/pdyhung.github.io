/* ch07_b5.js — Trượt thuần túy: kéo góc phân tố để đổi γ; so biến dạng đường chéo tính theo hình học và theo Hooke. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch07_b5', function (ui, el) {
    var dau = { t: 60, E: 200, nu: 0.3 }, st = Object.assign({}, dau), sl = {}, B, tay;
    function so(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('t', 'Ứng suất tiếp τ', -100, 100, 1, 'MPa'); so('E', 'Môđun E', 30, 210, 1, 'GPa'); so('nu', 'Hệ số Poisson ν', 0, 0.5, 0.01, '', 2);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['G', 'G = E/2(1+ν) (GPa)'], ['g', 'γ = τ/G (µε)'], ['hh', 'ε chéo, hình học γ/2 (µε)'], ['hk', 'ε chéo, Hooke τ(1+ν)/E (µε)'], ['e2', 'ε chéo còn lại (µε)']]);
    B = GeoWidget.board2d(ui, { bbox: CH07.fit(ui, [-5.4, 4.3, 5.4, -3.9], 8.2 / 10.8, 560), ratio: 8.2 / 10.8, maxH: 560, aria: 'Phân tố trượt thuần túy và hai đường chéo', hint: 'Kéo chấm đỏ sang ngang để đổi τ' });
    var P = CO.panel(ui), A = 1.9;
    function tinh() { var G = st.E * 1000 / (2 * (1 + st.nu)), g = st.t / G; return { G: G, g: g, hh: g / 2, hk: st.t * (1 + st.nu) / (st.E * 1000) }; }
    /* góc trượt vẽ phóng đại: 100 MPa trên thép ≈ 0,4 rad trên hình */
    function ve_g() { return Math.max(-0.45, Math.min(0.45, tinh().g * 300)); }
    function q(x, y) { var h = ve_g() / 2; return [x * A + h * y * A, y * A + h * x * A]; }
    function mut() { return q(1, 1); }
    function dong() { if (tay) tay.moveTo(mut()); }
    function ve() {
      var r = tinh();
      out('G', CO.s(r.G / 1000, 2)); out('g', CO.s(r.g * 1e6, 1)); out('hh', CO.s(r.hh * 1e6, 1)); out('hk', CO.s(r.hk * 1e6, 1)); out('e2', CO.s(-r.hk * 1e6, 1));
      P('$$\\varepsilon_{45^\\circ} = \\dfrac{\\gamma}{2} = \\dfrac{\\tau}{2G} = ' + CO.n(r.hh * 1e6, 1) + '\\,\\mu\\varepsilon$$$$\\varepsilon_{45^\\circ} = \\dfrac{\\tau(1+\\nu)}{E} = ' + CO.n(r.hk * 1e6, 1) + '\\,\\mu\\varepsilon$$');
      dong(); B && B.board && B.board.update();
    }
    function draw(board, C) {
      var vuong = [[-A, -A], [A, -A], [A, A], [-A, A], [-A, -A]];
      CO.draw(board, [vuong], { color: C.muted, width: 1.2, dash: 2 });
      CO.draw(board, function () { return [[q(-1, -1), q(1, -1), q(1, 1), q(-1, 1), q(-1, -1)]]; }, { color: C.text, width: 2, fill: C.fillBlue, opacity: 0.3 });
      CO.draw(board, function () { return [[q(-1, -1), q(1, 1)]]; }, { color: C.green, width: 2.6 });
      CO.draw(board, function () { return [[q(-1, 1), q(1, -1)]]; }, { color: C.purple, width: 2.6 });
      CO.draw(board, function () {
        if (!st.t) return []; var s = st.t > 0 ? 1 : -1, d = A + 0.6, l = 1.3 * s, L = [];
        [[[-l, d], [l, d]], [[l, -d], [-l, -d]], [[d, -l], [d, l]], [[-d, l], [-d, -l]]].forEach(function (m) { L.push(m); L = L.concat(CO.shape.head(m[1], CO.sub(m[1], m[0]), 0.34)); });
        return L;
      }, { color: C.orange, width: 3 });
      CO.text(board, [0, A + 1.15], 'τ', C.orange, { fontSize: 17 }); CO.text(board, [A + 1.1, 0], 'τ', C.orange, { fontSize: 17 });
      CO.text(board, [-5, 4], function () { return (st.t > 0 ? 'chéo xanh dãn, chéo tím co' : st.t < 0 ? 'chéo xanh co, chéo tím dãn' : 'chưa có ứng suất') + ' (vẽ phóng đại)'; }, C.muted, { fontSize: 13, anchorX: 'left' });
      tay = board.create('point', mut(), { name: '', size: 6, color: C.red });
      tay.on('drag', function () {
        var g = 2 * (tay.X() / A - 1), r = tinh();
        st.t = Math.max(-100, Math.min(100, Math.round(g / 300 * r.G))); sl.t.set(st.t); dong(); ve();
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
