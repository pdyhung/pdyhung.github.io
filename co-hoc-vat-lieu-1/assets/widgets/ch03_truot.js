/* ch03_truot.js — Trượt thuần túy: cân bằng mômen của phân tố, ứng suất tiếp đối ứng. */
(function () {
  'use strict';
  GeoWidget.register('ch03_truot', function (ui, el) {
    var dau = { tau: 50, dx: 4, dy: 6, t: 2, ngang: true, goc: 0 }, st = Object.assign({}, dau), B, Q;
    var sT = ui.slider({ label: 'Ứng suất tiếp τ (âm: đổi chiều)', min: -80, max: 80, step: 1, value: st.tau, decimals: 0, unit: 'MPa', onInput: function (v) { st.tau = v; st.goc = 0; ve(); } });
    var g = ui.group('Kích thước phân tố (mm)');
    function num(k, label) { return ui.number({ label: label, value: st[k], min: 0.5, max: 20, step: 0.5, onChange: function (v) { st[k] = v; st.goc = 0; ve(); } }, g); }
    var I = { dx: num('dx', 'Cạnh dx'), dy: num('dy', 'Cạnh dy'), t: num('t', 'Bề dày t') };
    var cb = ui.checkbox('Có cặp τ trên mặt trên và mặt dưới', true, function (v) { st.ngang = v; st.goc = 0; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sT.set(st.tau); Object.keys(I).forEach(function (k) { I[k].value = st[k]; }); (cb.input || cb).checked = true; B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['V', 'Lực trên mỗi mặt đứng'], ['H', 'Lực trên mỗi mặt ngang'], ['M1', 'Ngẫu lực cặp mặt đứng'], ['M2', 'Ngẫu lực cặp mặt ngang'], ['S', 'Tổng mômen'], ['k', 'Kết quả']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo điểm tô màu để đổi hình', bbox: [-8, 7, 8, -7], aria: 'Phân tố chịu trượt' });
    var P = CO.panel(ui);
    function size() { var m = Math.max(st.dx, st.dy); return [3.6 * st.dx / m, 3.6 * st.dy / m]; }
    function rot(p) { var a = st.goc * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
    function mt(a, b) { return [[a, b]].concat(CO.shape.head(b, CO.sub(b, a), 0.45)).map(function (l) { return l.map(rot); }); }
    function ve() {
      var V = st.tau * st.dy * st.t, H = st.tau * st.dx * st.t, M1 = V * st.dx, M2 = st.ngang ? -H * st.dy : 0, S = M1 + M2;
      out('V', CO.s(Math.abs(V), 1) + ' N'); out('H', st.ngang ? CO.s(Math.abs(H), 1) + ' N' : 'đã bỏ');
      out('M1', CO.s(M1, 1) + ' N·mm'); out('M2', CO.s(M2, 1) + ' N·mm'); out('S', CO.s(S, 1) + ' N·mm');
      out('k', Math.abs(S) < 1e-6 ? 'cân bằng' : 'phân tố quay ' + (S > 0 ? 'ngược chiều kim đồng hồ' : 'thuận chiều kim đồng hồ'));
      P(st.ngang ? '$$(\\tau\\,dy\\,t)\\,dx - (\\tau\\,dx\\,t)\\,dy = 0$$' : '$$\\sum M = \\tau\\,dx\\,dy\\,t = ' + CO.n(S, 1) + '\\ \\text{N}\\cdot\\text{mm} \\ne 0$$');
      var z = size(); Q && Q.setPositionDirectly(JXG.COORDS_BY_USER, rot([z[0] / 2 + 0.55, st.tau / 80 * z[1] / 2]));
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { var z = size(), w = z[0] / 2, h = z[1] / 2; return [[[-w, -h], [w, -h], [w, h], [-w, h], [-w, -h]].map(rot)]; }, { color: C.text, width: 2.5, fill: C.muted, opacity: 0.12 });
      CO.draw(board, function () {
        var z = size(), w = z[0] / 2 + 0.55, h = z[1] / 2, k = 0.8 * h * (st.tau >= 0 ? 1 : -1);
        if (!st.tau) return [];
        return mt([w, -k], [w, k]).concat(mt([-w, k], [-w, -k]));
      }, { color: C.orange, width: 4 });
      CO.draw(board, function () {
        var z = size(), w = z[0] / 2, h = z[1] / 2 + 0.55, k = 0.8 * w * (st.tau >= 0 ? 1 : -1);
        if (!st.tau || !st.ngang) return [];
        return mt([-k, h], [k, h]).concat(mt([k, -h], [-k, -h]));
      }, { color: C.purple, width: 4 });
      CO.text(board, function () { var z = size(); return [z[0] / 2 + 1.35, -0.2]; }, function () { return 'τ = ' + CO.s(Math.abs(st.tau), 0) + ' MPa'; }, C.orange, { anchorX: 'left', fontSize: 15 });
      CO.text(board, function () { var z = size(); return [0, z[1] / 2 + 1.35]; }, function () { return st.ngang ? 'τ' : ''; }, C.purple, { fontSize: 17 });
      CO.draw(board, [[[-7, -3.6], [-5.8, -3.6]], [[-7, -3.6], [-7, -2.4]]], { color: C.muted });
      CO.text(board, [-5.4, -3.6], 'x', C.muted); CO.text(board, [-7, -2], 'y', C.muted);
      CO.text(board, function () { return [0, -size()[1] / 2 - 1.4]; }, function () { return 'dx = ' + CO.s(st.dx, 1) + ', dy = ' + CO.s(st.dy, 1); }, C.muted, { fontSize: 12 });
      Q = board.create('point', rot([size()[0] / 2 + 0.55, st.tau / 80 * size()[1] / 2]), { name: '', size: 5, color: C.red, showInfobox: false });
      Q.on('drag', function () { var z = size(); st.tau = Math.round(Math.max(-80, Math.min(80, Q.Y() / (z[1] / 2) * 80))); st.goc = 0; sT.set(st.tau); ve(); });
    }
    B.build(draw); ve();
    var last = null;
    ui.loop(function () { var now = Date.now(), d = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; if (st.ngang || !st.tau) return; st.goc = (st.goc + d * st.tau * 0.8) % 360; var z = size(); Q.setPositionDirectly(JXG.COORDS_BY_USER, rot([z[0] / 2 + 0.55, st.tau / 80 * z[1] / 2])); B.board.update(); });
    el.__debug = function () { return st; };
  });
})();
