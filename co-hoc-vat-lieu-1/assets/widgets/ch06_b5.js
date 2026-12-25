/* ch06_b5.js — Vòng tròn Mohr cho biến dạng: kéo điểm X, xoay phân tố θ. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch06_b5', function (ui, el) {
    var dau = { x: 700, y: 100, g: 800, th: 20 }, st = Object.assign({}, dau), B, tX, tT, W = window.CH06, o = {};
    var f = GeoWidget.fmt;
    var sth = ui.slider({ label: 'Góc θ của phân tố', min: -90, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; ve(); } });
    var g = ui.group('Biến dạng (×10⁻⁶)');
    [['x', 'εx'], ['y', 'εy'], ['g', 'γxy']].forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: -2000, max: 2000, step: 10, onChange: function (v) { st[q[0]] = v; if (B) B.build(draw); ve(); } }, g); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sth.set(st.th); dong(); if (B) { B.resetView(); B.build(draw); } ve(); }, 'btn secondary');
    function dong() { Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); }
    var out = ui.readout([['C', 'Tâm C'], ['R', 'Bán kính R'], ['p', 'ε1; ε2'], ['tp', 'θp1'], ['gm', 'γmax = 2R'], ['X', 'Điểm X′ (εx′; γ′/2)']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-4.4, 3.6, 4.4, -6.7], 1.12), ratio: 1.12, aria: 'Vòng tròn Mohr biến dạng và phân tố', hint: 'Kéo X (cam) hoặc X′ (đỏ)' });
    var tl = 1;                                                     // đơn vị biến dạng ứng với một đơn vị hình
    var SX = function (e) { return e / tl; }, SY = function (h) { return -h / tl; };
    function ve() {
      var p = VL.chinhE(st), r = VL.rotE(st, st.th);
      out('C', f(p.C, 1)); out('R', f(p.R, 1)); out('p', f(p.e1, 0) + '; ' + f(p.e2, 0)); out('tp', p.R < 1e-9 ? 'mọi hướng' : f(p.t1, 1) + '°');
      out('gm', f(p.gmax, 0) + ' ×10⁻⁶'); out('X', '(' + f(r.x, 0) + '; ' + f(r.g / 2, 0) + ')');
      if (B && B.board) { tX.dong(); tT.dong(); B.board.update(); }
    }
    function draw(board, C) {
      var p0 = VL.chinhE(st), xa = Math.min(p0.e2, 0), xb = Math.max(p0.e1, 0), mid = (xa + xb) / 2;
      tl = Math.max((xb - xa) / 6.4, p0.R / 2.4, 10);
      var ox = -SX(mid);                                           // tung trục γ
      var X = function (e) { return ox + SX(e); };
      CO.draw(board, [[[-4.1, 0], [4.0, 0]]].concat(CO.shape.head([4.0, 0], [1, 0], 0.2)), { color: C.muted, width: 1.3 });
      CO.draw(board, [[[ox, 2.9], [ox, -2.9]]].concat(CO.shape.head([ox, -2.9], [0, -1], 0.2)), { color: C.muted, width: 1.3 });
      CO.text(board, [4.15, 0.35], 'ε', C.muted); CO.text(board, [ox + 0.45, -2.9], 'γ/2', C.muted);
      var cir = function () { var p = VL.chinhE(st); return CO.shape.circle([X(p.C), 0], SX(p.R)); };
      CO.draw(board, cir, { color: C.blue, width: 2.5 });
      CO.draw(board, function () { return [[[X(st.x), SY(st.g / 2)], [X(st.y), SY(-st.g / 2)]]]; }, { color: C.orange, width: 2 });
      var q = function () { return VL.rotE(st, st.th); };
      CO.draw(board, function () { var r = q(), p = VL.chinhE(st); return [[[X(p.C), 0], [X(r.x), SY(r.g / 2)]]]; }, { color: C.red, width: 2, dash: 2 });
      [['e1', 'ε1'], ['e2', 'ε2']].forEach(function (k, i) {
        board.create('point', [function () { return X(VL.chinhE(st)[k[0]]); }, 0], { size: 4, color: C.green, name: '', fixed: true, highlight: false });
        CO.text(board, function () { return [X(VL.chinhE(st)[k[0]]) + (i ? -0.3 : 0.3), 0.35]; }, k[1], C.green, { fontSize: 14 });
      });
      CO.text(board, function () { return [X(st.x) + 0.3, SY(st.g / 2) + (st.g >= 0 ? -0.3 : 0.3)]; }, 'X', C.orange, { fontSize: 15 });
      board.create('point', [function () { return X(st.y); }, function () { return SY(-st.g / 2); }], { size: 4, color: C.orange, name: '', fixed: true, highlight: false });
      CO.text(board, function () { return [X(st.y) - 0.3, SY(-st.g / 2) + (st.g >= 0 ? 0.3 : -0.3)]; }, 'Y', C.orange, { fontSize: 15 });
      /* phân tố biến dạng phía dưới */
      var a = 0.95, c = [0, -4.3];
      var P = function (u, v, def) {
        var r = q(), p = VL.chinhE(st), k = def ? 0.22 / Math.max(Math.abs(p.e1), Math.abs(p.e2), p.R, 1) : 0, x = u * a * (1 + k * r.x) + k * r.g / 2 * v * a, y = v * a * (1 + k * r.y) + k * r.g / 2 * u * a, t = st.th * D;
        return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)];
      };
      var vien = function (d) { return function () { return [[P(-1, -1, d), P(1, -1, d), P(1, 1, d), P(-1, 1, d), P(-1, -1, d)]]; }; };
      CO.draw(board, vien(false), { color: C.muted, width: 1.4, dash: 2 });
      CO.draw(board, vien(true), { color: C.blue, fill: C.blue, opacity: 0.14, width: 2.2 });
      CO.text(board, [-3, -4.3], 'phân tố θ', C.muted, { fontSize: 13 });
      tX = W.keo(board, C.orange, function () { return [X(st.x), SY(st.g / 2)]; }, function (x, y) {
        st.x = Math.round(W.kep((x - ox) * tl, -2000, 2000) / 10) * 10; st.g = Math.round(W.kep(-y * tl * 2, -2000, 2000) / 10) * 10; dong(); ve();
      });
      tT = W.keo(board, C.red, function () { var r = q(); return [X(r.x), SY(r.g / 2)]; }, function (x, y) {
        var p = VL.chinhE(st); if (p.R < 1e-9) return;
        var a2 = Math.atan2(-y, x - X(p.C)) - Math.atan2(st.g / 2, st.x - p.C);
        st.th = Math.round(W.chuan(-a2 / D / 2) * 2) / 2; sth.set(st.th); ve();
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
