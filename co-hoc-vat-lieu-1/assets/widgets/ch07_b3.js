/* ch07_b3.js — Từ ba số đọc của hoa 45°/60° đến vòng tròn Mohr biến dạng và phương chính; xoay cả hoa. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch07_b3', function (ui, el) {
    var dau = { loai: '45', ea: 420, eb: -60, ec: -180, be: 0 }, st = Object.assign({}, dau), sl = {}, B, tay;
    var sel = document.createElement('div'); ui.side.appendChild(sel);
    var chips = ui.row('Loại hoa');
    ui.button(chips, 'Hoa 45°', function () { st.loai = '45'; ve(); }, 'chip');
    ui.button(chips, 'Hoa 60°', function () { st.loai = '60'; ve(); }, 'chip');
    function so(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('ea', 'Số đọc εa', -1000, 1000, 10, 'µε'); so('eb', 'Số đọc εb', -1000, 1000, 10, 'µε'); so('ec', 'Số đọc εc', -1000, 1000, 10, 'µε'); so('be', 'Góc β của cảm biến a so với trục x', -90, 90, 1, '°');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['loai', 'Đang dùng'], ['e', 'εx ; εy ; γxy (µε)'], ['p', 'ε1 ; ε2 (µε)'], ['g', 'γmax (µε)'], ['th', 'Phương ε1 so với trục x'], ['tha', 'Phương ε1 so với cảm biến a']]);
    B = GeoWidget.board2d(ui, { bbox: CH07.fit(ui, [-7, 4.6, 7, -4.6], 9.2 / 14), ratio: 9.2 / 14, aria: 'Hoa điện trở và vòng tròn Mohr cho biến dạng', hint: 'Kéo chấm đỏ để xoay cả hoa điện trở' });
    var P = CO.panel(ui);
    function goc() { return st.loai === '45' ? [0, 45, 90] : [0, 60, 120]; }
    function tinh() {
      var e = VL.hoa(goc().map(function (a) { return a + st.be; }), [st.ea, st.eb, st.ec]), p = VL.chinhE(e);
      return { e: e, p: p };
    }
    var O = [-3.6, -0.3], R = 2.7;
    function mut() { return [O[0] + R * Math.cos(st.be * D), O[1] + R * Math.sin(st.be * D)]; }
    function dong() { if (tay) tay.moveTo(mut()); }
    function ve() {
      var r = tinh(), e = r.e, p = r.p, tron = p.R < 1e-9;
      out('loai', 'hoa ' + st.loai + '°'); out('e', CO.s(e.x, 0) + ' ; ' + CO.s(e.y, 0) + ' ; ' + CO.s(e.g, 0));
      out('p', CO.s(p.e1, 1) + ' ; ' + CO.s(p.e2, 1)); out('g', CO.s(p.gmax, 1));
      out('th', tron ? 'mọi phương' : CO.s(p.t1, 1) + '°'); out('tha', tron ? 'mọi phương' : CO.s(VL.chuan(p.t1 - st.be), 1) + '°');
      P('$$\\varepsilon_{1,2} = ' + CO.n(p.C, 1) + ' \\pm ' + CO.n(p.R, 1) + '\\;(\\mu\\varepsilon)$$');
      B && B.board && B.board.update();
    }
    function mohr() {
      var r = tinh(), p = r.p, lo = Math.min(0, p.C - p.R), hi = Math.max(0, p.C + p.R), k = Math.min(5 / Math.max(hi - lo, 1), 2.6 / Math.max(p.R, 1)), x0 = 3.3 - k * (lo + hi) / 2;
      return { k: k, p: p, e: r.e, X: function (v) { return x0 + k * v; }, Y: function (g2) { return O[1] - k * g2; }, x0: x0 };
    }
    function draw(board, C) {
      var mau = [C.orange, C.green, C.purple];
      [0, 1, 2].forEach(function (i) {
        var a = function () { return goc()[i] + st.be; }, cam = function () { var g = a() * D; return CH07.cam([O[0] + 1.35 * Math.cos(g), O[1] + 1.35 * Math.sin(g)], a(), 0.95, 0.45); };
        CO.draw(board, function () { return cam().de; }, { color: mau[i], width: 1, fill: mau[i], opacity: 0.18 });
        CO.draw(board, function () { return cam().luoi; }, { color: mau[i], width: 1.8 });
        CO.text(board, function () { var g = a() * D; return [O[0] + 2.2 * Math.cos(g), O[1] + 2.2 * Math.sin(g)]; }, 'abc'.charAt(i), mau[i], { fontSize: 15, cssStyle: 'font-weight:700' });
      });
      [['t1', 'ε1'], ['t2', 'ε2']].forEach(function (q) {
        var u = function () { var g = tinh().p[q[0]] * D; return [Math.cos(g), Math.sin(g)]; };
        CO.draw(board, function () { if (tinh().p.R < 1e-9) return []; var v = u(); return [[[O[0] - 3 * v[0], O[1] - 3 * v[1]], [O[0] + 3 * v[0], O[1] + 3 * v[1]]]]; }, { color: C.green, width: 1.6, dash: 2 });
        CO.text(board, function () { var v = u(), s = v[1] < 0 ? -1 : 1; return [O[0] + 3.3 * s * v[0], O[1] + 3.3 * s * v[1]]; }, q[1], C.green, { fontSize: 14 });
      });
      CO.draw(board, function () { var m = mohr(), x = m.X(0); return [[[0.2, O[1]], [6.6, O[1]]], [[x, O[1] - 3], [x, O[1] + 3]]]; }, { color: C.muted, width: 1.2 });
      CO.text(board, [6.75, O[1] + 0.3], 'ε', C.muted); CO.text(board, function () { return [mohr().X(0) + 0.45, O[1] - 3.1]; }, 'γ/2', C.muted);
      CO.draw(board, function () { var m = mohr(); return CO.shape.circle([m.X(m.p.C), O[1]], m.k * m.p.R); }, { color: C.blue, width: 2.4 });
      CO.draw(board, function () { var m = mohr(); return [[[m.X(m.e.x), m.Y(m.e.g / 2)], [m.X(m.e.y), m.Y(-m.e.g / 2)]]]; }, { color: C.orange, width: 2 });
      var dot = function (f, color, lb, dy) {
        board.create('point', [function () { return f()[0]; }, function () { return f()[1]; }], { name: '', size: 3, color: color, fixed: true, highlight: false });
        CO.text(board, function () { var q = f(), m = mohr(), cx = m.X(m.p.C); return [q[0] + (q[0] >= cx - 1e-9 ? 0.35 : -0.35), q[1] + (dy != null ? dy : q[1] >= O[1] ? 0.35 : -0.35)]; }, lb, color, { fontSize: 14 });
      };
      dot(function () { var m = mohr(); return [m.X(m.e.x), m.Y(m.e.g / 2)]; }, C.orange, 'X');
      dot(function () { var m = mohr(); return [m.X(m.e.y), m.Y(-m.e.g / 2)]; }, C.orange, 'Y');
      dot(function () { var m = mohr(); return [m.X(m.p.e1), O[1]]; }, C.green, 'ε1', -0.3);
      dot(function () { var m = mohr(); return [m.X(m.p.e2), O[1]]; }, C.green, 'ε2', -0.3);
      tay = board.create('point', mut(), { name: '', size: 6, color: C.red });
      tay.on('drag', function () { var a = Math.atan2(tay.Y() - O[1], tay.X() - O[0]) / D; st.be = Math.round(Math.max(-90, Math.min(90, a))); sl.be.set(st.be); dong(); ve(); });
      CO.text(board, [O[0], 4.2], 'mặt kết cấu', C.muted, { fontSize: 13 }); CO.text(board, [3.4, 4.2], 'vòng tròn Mohr', C.muted, { fontSize: 13 });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
