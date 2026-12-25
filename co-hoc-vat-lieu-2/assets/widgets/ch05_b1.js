/* ch05_b1.js — Xoay phân tố trên mặt trục đang xoắn: vòng tròn Mohr và kiểu phá hoại theo vật liệu. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  var VAT = { thep: { ten: 'Thép mềm', keo: 420, truot: 320 }, gang: { ten: 'Gang', keo: 180, truot: 240 }, go: { ten: 'Gỗ (thớ dọc)', keo: 80, truot: 8 } };
  GeoWidget.register('ch05_b1', function (ui, el) {
    var dau = { T: 600, D: 40, th: 30, vl: 'gang' }, st = Object.assign({}, dau), B;
    var sT = ui.slider({ label: 'Mômen xoắn T', min: 0, max: 2500, step: 5, value: st.T, decimals: 0, unit: 'N·m', onInput: function (v) { st.T = v; ve(); } });
    var sD = ui.slider({ label: 'Đường kính D', min: 10, max: 60, step: 1, value: st.D, decimals: 0, unit: 'mm', onInput: function (v) { st.D = v; ve(); } });
    var sth = ui.slider({ label: 'Góc θ của pháp tuyến', min: -90, max: 90, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; ve(); } });
    var sel = ui.select({ label: 'Vật liệu (độ bền minh họa)', value: st.vl, options: Object.keys(VAT).map(function (k) { return [k, VAT[k].ten + ': kéo ' + VAT[k].keo + ', trượt ' + VAT[k].truot + ' MPa']; }), onChange: function (v) { st.vl = v; ve(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, dau); sT.set(st.T); sD.set(st.D); sth.set(st.th); sel.value = st.vl; ve(); }, 'btn secondary');
    var out = ui.readout([['t', 'τ ở mặt ngoài'], ['n', 'Trên mặt θ: σ ; τ'], ['c', 'σ1 ; σ2'], ['h', 'Mômen làm hỏng'], ['k', 'Tình trạng']]);
    var tau = function () { return XO.tau(st.T * 1000, st.D / 2, XO.J(st.D)); };
    var hong = function () { var m = VAT[st.vl]; return Math.min(m.keo, m.truot) * XO.W(st.D) / 1000; };
    var S0 = function () { return { x: 0, y: 0, xy: -tau() }; };
    B = GeoWidget.board2d(ui, { bbox: [-6.8, 4.6, 7.8, -5.9], ratio: 0.8, maxH: 560, aria: 'Phân tố, vòng tròn Mohr và trục bị xoắn', hint: 'Đổi θ để xoay phân tố; tăng T cho tới khi trục hỏng' });
    function ve() {
      var t = tau(), r = VL.rot(S0(), st.th), th = hong(), m = VAT[st.vl], vo = st.T >= th - 1e-9;
      out('t', CO.s(t, 1) + ' MPa');
      out('n', CH05.s(r.x, 1) + ' ; ' + CH05.s(r.xy, 1) + ' MPa');
      out('c', t > 0.05 ? '+' + CO.s(t, 1) + ' ; −' + CO.s(t, 1) + ' MPa' : '0 ; 0 MPa');
      out('h', CO.s(th, 0) + ' N·m (' + (m.keo < m.truot ? 'do kéo' : 'do trượt') + ')');
      out('k', !vo ? 'Chưa hỏng' : st.vl === 'gang' ? 'Gãy theo mặt xoắn ốc 45°' : st.vl === 'thep' ? 'Chảy dẻo, đứt theo mặt ngang' : 'Tách dọc thớ');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var c = [-3.3, 1.5], a = 0.95, oc = [3.9, 1.5], R = 2;
      var G = function () { return VL.shape.phanTo(c, a, st.th, S0(), { L: 0.9 }); };
      CO.draw(board, [[c, [c[0] + 2.2, c[1]]]], { color: C.muted, width: 1.2, dash: 2 });
      CO.draw(board, function () { return G().box; }, { color: C.text, width: 2, fill: C.muted, opacity: 0.15 });
      CO.draw(board, function () { return G().sig; }, { color: C.blue, width: 2.8 });
      CO.draw(board, function () { return G().tau; }, { color: C.orange, width: 2.8 });
      CO.draw(board, function () { var u = st.th * D, p = [c[0] + 0.8 * Math.cos(u), c[1] + 0.8 * Math.sin(u)]; return [[c, p]].concat(CO.shape.head(p, [Math.cos(u), Math.sin(u)], 0.18)); }, { color: C.green, width: 2 });
      CO.text(board, [c[0], 4.25], function () { return 'θ = ' + CH05.s(st.th) + '°'; }, C.green, { fontSize: 15 });
      /* Mohr: trục τ dương hướng xuống */
      CO.draw(board, function () { return [[[oc[0] - 2.7, oc[1]], [oc[0] + 2.8, oc[1]]], [[oc[0], oc[1] + 2.6], [oc[0], oc[1] - 2.6]]]; }, { color: C.muted, width: 1.2 });
      CO.text(board, [oc[0] + 3.05, oc[1]], 'σ', C.muted); CO.text(board, [oc[0] + 0.25, oc[1] - 2.65], 'τ', C.muted);
      var ko = function () { return tau() > 1e-9 ? R : 0; };
      CO.draw(board, function () { return [CH05.tron(oc, ko())]; }, { color: C.blue, width: 2.2 });
      var N = function () { return [oc[0] - ko() * Math.sin(2 * st.th * D), oc[1] + ko() * Math.cos(2 * st.th * D)]; };
      CO.draw(board, function () { return [[oc, N()]]; }, { color: C.red, width: 2.4 });
      CO.draw(board, function () { return [CH05.tron(N(), 0.12, 24)]; }, { color: C.red, width: 2, fill: C.red, opacity: 1 });
      CO.draw(board, [CH05.tron([oc[0], oc[1] + R], 0.07, 16)], { color: C.orange, width: 2, fill: C.orange, opacity: 1 });
      CO.text(board, [oc[0] - 0.4, oc[1] + R + 0.32], 'X', C.orange);
      CO.text(board, [oc[0] + R + 0.15, oc[1] - 0.35], 'σ₁', C.green, { anchorX: 'left' });
      CO.text(board, [oc[0] - R - 0.15, oc[1] - 0.35], 'σ₂', C.green, { anchorX: 'right' });
      CO.text(board, function () { var p = N(), dx = p[0] - oc[0], dy = p[1] - oc[1], l = Math.hypot(dx, dy) || 1; return [p[0] + 0.42 * dx / l, p[1] + 0.42 * dy / l]; }, 'N', C.red, { fontSize: 15 });
      /* Trục */
      var y = -3.4, rt = 0.85, x0 = -4.8, x1 = 5.4, q = { y: y };
      var vo = function () { return st.T >= hong() - 1e-9; };
      var g = XO.shape.tru(x0, x1, rt, q);
      CO.draw(board, g.vien, { color: C.text, width: 1.8 }); CO.draw(board, g.khuat, { color: C.muted, width: 1, dash: 2 });
      var vet = function () {
        if (st.vl === 'gang') return XO.shape.sinh(-1.4, -1.4 + 2 * Math.PI * rt, rt, -90, function (x) { return -(x + 1.4) / rt / D; }, q);
        if (st.vl === 'go') return XO.shape.sinh(-3.2, 3.6, rt, 0, null, q);
        return XO.shape.vong(0.3, rt, q);
      };
      CO.draw(board, function () { return vo() ? [] : vet(); }, { color: C.muted, width: 2, dash: 2 });
      CO.draw(board, function () { return vo() ? vet() : []; }, { color: C.red, width: 4.5 });
      CO.draw(board, function () { return st.T > 0 ? XO.shape.mm(x0 - 0.45, rt + 0.25, -1, q).concat(XO.shape.mm(x1 + 0.45, rt + 0.25, 1, q)) : []; }, { color: C.purple, width: 3 });
      CO.text(board, [x1 + 0.6, y + rt + 0.75], 'T', C.purple, { fontSize: 15 });
      CO.text(board, [0.3, -4.7], function () { return vo() ? 'Đã hỏng' : 'Đường hỏng dự kiến'; }, C.muted, { fontSize: 13 });
    }
    B.build(draw); ve(); CH05.giuKhung(ui, B, [-6.8, 4.6, 7.8, -5.9]);
    el.__debug = function () { return st; };
  });
})();
