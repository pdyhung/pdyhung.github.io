/* ch05_parabol.js — cáp chịu tải đều theo phương ngang. L nhịp, f độ võng giữa nhịp (từ dây cung), h chênh cao hai trụ. kN, m. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  GeoWidget.register('ch05_parabol', function (ui, el) {
    var dau = { L: 60, f: 6, w: 2.5, h: 0 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('L', 'Nhịp L', 20, 80, 1, 'm'); truot('f', 'Độ võng f (giữa nhịp)', 1, 12, 0.5, 'm'); truot('w', 'Tải đều w', 0.5, 8, 0.1, 'kN/m'); truot('h', 'Trụ B cao hơn trụ A: h', -8, 8, 0.5, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['H', 'H = T nhỏ nhất'], ['TA', 'Lực căng tại A'], ['TB', 'Lực căng tại B'], ['V', 'Lực đứng A / B'], ['x', 'Điểm thấp nhất']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 24, 83, -54], aria: 'Cáp parabol của cầu treo' }); P = CO.panel(ui);
    function R() {
      var H = st.w * st.L * st.L / (8 * st.f), sA = (st.h - 4 * st.f) / st.L, sB = (st.h + 4 * st.f) / st.L, x = st.L / 2 - st.h * st.L / (8 * st.f);
      return { H: H, VA: -H * sA, VB: H * sB, TA: H * Math.hypot(1, sA), TB: H * Math.hypot(1, sB), x: x };
    }
    var x0 = function () { return (80 - st.L) / 2; };
    var y = function (x) { return st.h * x / st.L - 4 * st.f * x * (st.L - x) / (st.L * st.L); };
    var pt = function (x) { return [x0() + x, y(x)]; };
    var day = function () { var r = R(), x = kep(r.x, 0, st.L); return y(x); };
    function ve() {
      var r = R(), trong = r.x >= -1e-9 && r.x <= st.L + 1e-9;
      out('H', CO.s(r.H, 1) + ' kN'); out('TA', CO.s(r.TA, 1) + ' kN'); out('TB', CO.s(r.TB, 1) + ' kN'); out('V', CO.s(r.VA, 1) + ' / ' + CO.s(r.VB, 1) + ' kN');
      out('x', trong ? 'cách A ' + CO.s(r.x, 1) + ' m' : 'ngoài nhịp (dây dốc một chiều)');
      P('$$H = \\frac{wL^2}{8f} = ' + CO.n(r.H, 1) + '\\text{ kN}$$$$T_B = \\sqrt{H^2 + B_y^2} = ' + CO.n(r.TB, 1) + '\\text{ kN}$$' + (trong ? '' : 'Trụ thấp đang bị cáp kéo <b>lên</b>, và lực căng nhỏ nhất lớn hơn H.'));
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { return CO.shape.fixed(pt(0), 2.6, 0).concat(CO.shape.fixed(pt(st.L), 2.6, 180)); }, { color: C.muted });
      CO.draw(board, function () { return [[pt(0), pt(st.L)]]; }, { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { var L = [], d = day() - 4, i; for (i = 1; i < 12; i++) { var q = pt(st.L * i / 12); L.push([q, [q[0], d]]); } return L; }, { color: C.muted, width: 1.2 });
      CO.draw(board, function () { var d = day() - 4; return [[[x0(), d], [x0() + st.L, d]]]; }, { color: C.text, width: 4 });
      CO.draw(board, function () { var d = day() - 4, L = [[[x0(), d], [x0() + st.L, d]]], i; for (i = 0; i <= 10; i++) { var x = x0() + st.L * i / 10; L.push([[x, d], [x, d - 4]]); L = L.concat(CO.shape.head([x, d - 4], [0, -1], 1.6)); } return L; }, { color: C.blue, width: 1.2 });
      CO.draw(board, function () { var a = [], i; for (i = 0; i <= 60; i++) a.push(pt(st.L * i / 60)); return [a]; }, { color: C.text, width: 3 });
      CO.draw(board, function () { var m = st.L / 2; return [[pt(m), [x0() + m, st.h / 2]]]; }, { color: C.purple, width: 1.5, dash: 2 });
      CO.text(board, function () { return [x0() + st.L / 2 + 1.5, st.h / 2 - st.f / 2 + 0.5]; }, function () { return 'f = ' + CO.s(st.f, 1) + ' m'; }, C.purple, { anchorX: 'left' });
      CO.text(board, function () { return [40, day() - 11]; }, function () { return 'w = ' + CO.s(st.w, 1) + ' kN/m, L = ' + CO.s(st.L, 0) + ' m'; }, C.blue);
      CO.text(board, function () { return [x0() + 1.5, 3]; }, 'A', C.text); CO.text(board, function () { return [x0() + st.L - 1.5, st.h + 3]; }, 'B', C.text);
    }
    B.build(draw); ve();
    el.__debug = function () { return Object.assign(R(), st); };
  });
})();
