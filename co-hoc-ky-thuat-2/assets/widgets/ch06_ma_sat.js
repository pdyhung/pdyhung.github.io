/* ch06_ma_sat.js — Thùng trên sàn: lực đẩy P, ma sát và đồ thị F_ms theo P. */
(function () {
  'use strict';
  var D = Math.PI / 180, kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch06_ma_sat', function (ui, el) {
    var dau = { m: 80, ms: 0.35, mk: 0.28, P: 200 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('m', 'Khối lượng thùng m', 10, 100, 1, 'kg'); truot('ms', 'Hệ số ma sát tĩnh μs', 0.1, 0.8, 0.01, '', 2); truot('mk', 'Hệ số ma sát động μk (≤ μs)', 0.05, 0.8, 0.01, '', 2); truot('P', 'Lực đẩy P', 0, 800, 1, 'N');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['N', 'Phản lực N'], ['max', 'Trần μs·N'], ['F', 'Lực ma sát F_ms'], ['s', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-6.8, 6, 6.8, -7], aria: 'Thùng bị đẩy và đồ thị lực ma sát' }); P = CO.panel(ui);
    function R() {
      var mk = Math.min(st.mk, st.ms), N = st.m * CO.g, max = st.ms * N, k = mk * N, F, tt;
      if (st.P < max - 0.5) { F = st.P; tt = 0; } else if (st.P <= max + 0.5) { F = st.P; tt = 1; } else { F = k; tt = 2; }
      return { N: N, max: max, k: k, F: F, tt: tt, mk: mk };
    }
    var TEN = ['Đứng yên', 'Sắp trượt', 'Đang trượt'];
    function ve() {
      var r = R();
      out('N', CO.s(r.N, 1) + ' N'); out('max', CO.s(r.max, 1) + ' N'); out('F', CO.s(r.F, 1) + ' N'); out('s', TEN[r.tt] + (st.mk > st.ms ? ' (đã giảm μk xuống bằng μs)' : ''));
      P('$$N = mg = ' + CO.n(r.N, 1) + '\\text{ N},\\quad \\mu_sN = ' + CO.n(r.max, 1) + '\\text{ N}$$' +
        (r.tt < 2 ? '$$F_{ms} = P = ' + CO.n(r.F, 1) + '\\text{ N}$$' : '$$F_{ms} = \\mu_kN = ' + CO.n(r.k, 1) + '\\text{ N} < P$$'));
      B && B.board.update();
    }
    var gx = function (p) { return -4.4 + p / 800 * 9; }, gy = function (f) { return -4.2 + f / 800 * 5.3; };
    function draw(board, C) {
      var x0 = function () { return R().tt === 2 ? 0.7 : 0; };
      CO.draw(board, CO.shape.ground(-5.4, 5.4, 2, 0.22), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { return CO.shape.rect([x0(), 2.9], 2.4, 1.8); }, { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.text(board, function () { return [x0(), 3.35]; }, function () { return CO.s(st.m, 0) + ' kg'; }, C.text);
      CO.force(board, function () { return [x0() - 1.2, 2.9]; }, function () { return [st.P, 0]; }, C.blue, { scale: 3.4 / 800, into: true, off: 0.35, label: function () { return 'P'; } });
      CO.force(board, function () { return [x0(), 1.7]; }, function () { return [-R().F, 0]; }, C.orange, { scale: 3.4 / 800, off: 0.6, label: 'F_{ms}' });
      CO.force(board, function () { return [x0() + 0.35, 2]; }, function () { return [0, R().N]; }, C.orange, { scale: 2 / 1000, into: true, off: 0.3, label: 'N' });
      CO.force(board, function () { return [x0(), 2.9]; }, [0, -0.75], C.blue, { scale: 1, off: 0.01, label: '' });
      CO.text(board, function () { return [x0() + 0.35, 2.45]; }, 'W', C.blue);
      CO.text(board, [0, 5.4], function () { return TEN[R().tt]; }, C.green, { fontSize: 17 });
      CO.draw(board, [[[-4.4, -4.2], [5, -4.2]], [[-4.4, -4.2], [-4.4, 1.2]]], { color: C.muted, width: 1.5 });
      CO.text(board, [5.3, -4.2], 'P', C.muted); CO.text(board, [-3.8, 1.2], 'F_{ms}', C.muted);
      CO.draw(board, function () { var r = R(); return [[[gx(0), gy(0)], [gx(r.max), gy(r.max)], [gx(r.max), gy(r.k)], [gx(800), gy(r.k)]]]; }, { color: C.orange, width: 3 });
      CO.draw(board, function () { var r = R(); return [[[gx(0), gy(r.max)], [gx(r.max), gy(r.max)]], [[gx(r.max), gy(0)], [gx(r.max), gy(r.k)]]]; }, { color: C.muted, width: 1, dash: 2 });
      CO.text(board, function () { return [-5.2, gy(R().max)]; }, 'μs·N', C.muted);
      CO.text(board, function () { return [gx(R().max), -4.7]; }, function () { return CO.s(R().max, 0) + ' N'; }, C.muted);
      var dot = board.create('point', [function () { return gx(st.P); }, function () { return gy(R().F); }], { name: '', size: 5, color: C.blue, fixed: true, highlight: false, withLabel: false });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
