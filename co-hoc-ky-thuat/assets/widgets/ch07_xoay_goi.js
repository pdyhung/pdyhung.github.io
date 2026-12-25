
/* ch07_xoay_goi.js — Dầm 4 m, gối cố định A, gối di động B có mặt lăn nghiêng góc beta. kN, m. */
(function () {
  'use strict';
  var L = 4;
  GeoWidget.register('ch07_xoay_goi', function (ui, el) {
    var dau = { b: 30, P: 10, a: 1 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: k === 'b' ? 0 : 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('b', 'Góc nghiêng mặt lăn β', 0, 90, 1, 'độ'); truot('P', 'Tải P', 0, 15, 0.5, 'kN'); truot('a', 'Vị trí tải (từ A)', 0.2, 4, 0.1, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['d', 'Cánh tay đòn của R_B quanh A'], ['R', 'Phản lực R_B'], ['x', 'Phản lực A_x'], ['y', 'Phản lực A_y'], ['s', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-2.2, 3.4, 6, -3], aria: 'Dầm có gối nghiêng xoay được' }); P = CO.panel(ui);
    var u = function () { return CO.polar(1, 90 + st.b); }, d = function () { var v = L * Math.cos(st.b * Math.PI / 180); return Math.abs(v) < 1e-6 ? 0 : v; };
    function so() { var c = d(); if (!c) return null; var R = st.P * st.a / c, q = CO.mul(R, u()); return { R: R, Ax: -q[0], Ay: st.P - q[1] }; }
    function ve() {
      var r = so(), c = d();
      out('d', CO.s(c, 2) + ' m'); out('R', r ? CO.s(r.R, 2) + ' kN' : 'không tồn tại'); out('x', r ? CO.s(r.Ax, 2) + ' kN' : '—'); out('y', r ? CO.s(r.Ay, 2) + ' kN' : '—');
      out('s', !r ? 'MẤT ỔN ĐỊNH: ba lực đồng quy tại A' : st.b > 75 ? 'Gần đồng quy: phản lực rất lớn' : 'Tĩnh định, ổn định');
      P(r ? '$$\\sum M_A = 0:$$$$R_B \\cdot ' + CO.n(c, 2) + ' = ' + CO.n(st.P, 1) + ' \\cdot ' + CO.n(st.a, 1) + '$$$$R_B = ' + CO.n(r.R, 2) + '\\text{ kN}$$' : '$$\\sum M_A = 0:\\ R_B \\cdot 0 = ' + CO.n(st.P * st.a, 1) + '\\quad \\text{(vô nghiệm)}$$');
      B && B.board.update();
    }
    var cat = function (v) { var l = CO.len(v); return l * 0.16 > 2.2 ? CO.mul(2.2 / 0.16 / l, v) : v; };
    function draw(board, C) {
      CO.draw(board, CO.shape.bar([0, 0], [L, 0], 0.16), { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, CO.shape.pin([0, -0.08], 0.45), { color: C.muted });
      CO.draw(board, function () { return CO.shape.roller(CO.add([L, 0], CO.mul(-0.09, u())), 0.55, st.b); }, { color: C.muted });
      CO.draw(board, function () { var v = u(); return [[CO.sub([L, 0], CO.mul(6, v)), CO.add([L, 0], CO.mul(6, v))]]; }, { color: C.orange, dash: 2, width: 1.3 });
      CO.force(board, function () { return [st.a, 0.1]; }, function () { return [0, -st.P]; }, C.blue, { scale: 0.13, into: true, label: function () { return CO.s(st.P, 1) + ' kN'; }, off: 0.25 });
      CO.force(board, [L, 0], function () { var r = so(); return r ? cat(CO.mul(r.R, u())) : [0, 0]; }, C.orange, { scale: 0.16, into: true, label: 'R_B', off: 0.3 });
      CO.force(board, [0, 0], function () { var r = so(); return r ? cat([r.Ax, 0]) : [0, 0]; }, C.orange, { scale: 0.16, into: true, label: 'A_x', off: 0.3 });
      CO.force(board, [0, -0.1], function () { var r = so(); return r ? cat([0, r.Ay]) : [0, 0]; }, C.orange, { scale: 0.16, into: true, label: 'A_y', off: 0.25 });
      CO.text(board, [-0.2, 0.35], 'A', C.text); CO.text(board, [L + 0.25, 0.35], 'B', C.text);
      var goc = function () { return CO.add([L, 0], CO.mul(1.4, u())); };
      var p = board.create('point', goc(), { name: '', size: 7, color: C.orange, fillOpacity: 0.4, withLabel: false });
      p.on('drag', function () { var a = Math.atan2(p.Y(), p.X() - L) * 180 / Math.PI - 90; st.b = Math.round(Math.max(0, Math.min(90, a < -90 ? 90 : a))); p.setPosition(JXG.COORDS_BY_USER, goc()); sl.b.set(st.b); ve(); });
      board.on('update', function () { var q = goc(); if (Math.abs(p.X() - q[0]) + Math.abs(p.Y() - q[1]) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, q); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
