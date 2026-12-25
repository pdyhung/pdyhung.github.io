/* ch08_b6.js — Đòn cứng hai thanh: tải P + nhiệt ΔT1, ΔT2. Tách phần do tải / do nhiệt / tổng (đàn dẻo: CH08.giai). */
(function () {
  'use strict';
  GeoWidget.register('ch08_b6', function (ui, el) {
    var dau = { P: 60, T1: 40, T2: 0 }, st = Object.assign({}, dau), sl = {}, B, tP;
    var L = 1500, A1 = 400, A2 = 600, k1 = 200000 * A1 / L, k2 = 70000 * A2 / L, N1y = 250 * A1, N2y = 276 * A2;
    function so(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('P', 'Tải P tại 3 m', 0, 160, 1, 'kN'); so('T1', 'ΔT thanh thép', -60, 150, 1, '°C'); so('T2', 'ΔT thanh nhôm', -60, 150, 1, '°C');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['p', 'Do riêng tải: N₁ ; N₂'], ['t', 'Do riêng nhiệt: N₁ ; N₂'], ['N', 'Thực tế: N₁ ; N₂'], ['s', 'Ứng suất σ₁ ; σ₂'], ['d', 'Chuyển vị đầu đòn'], ['cd', 'Cộng tác dụng']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.6, 4.4, 9.4, -3], ratio: 7.4 / 11, keepAspect: false, aria: 'Đòn cứng treo hai thanh, chịu tải và nhiệt', hint: 'Kéo chấm cam để đổi tải P' });
    var P = CO.panel(ui);
    function ds(t, chay) { return [{ k: k1, x: 1000, d0: t ? 12e-6 * st.T1 * L : 0, Ny: chay ? N1y : null }, { k: k2, x: 2000, d0: t ? 23e-6 * st.T2 * L : 0, Ny: chay ? N2y : null }]; }
    function tinh() {
      var M = st.P * 3e6, p = CH08.giai(ds(false), M), t = CH08.giai(ds(true), 0), r = CH08.giai(ds(true, true), M);
      return { p: p, t: t, r: r, ok: !r.chay[0] && !r.chay[1], q: r.sap ? null : r.q };
    }
    var X = function (x) { return x * 2.4; };
    var ha = function (x) { var q = tinh().q; return q == null ? x / 3 * 1.6 : Math.max(-0.9, Math.min(1.6, q * x * 1000 * 0.15)); };
    function dong() { if (tP) tP.moveTo([X(3), -ha(3) - 0.25 - st.P / 100]); }
    function kn(a) { return CO.s(a[0] / 1000, 1) + ' ; ' + CO.s(a[1] / 1000, 1) + ' kN'; }
    function ve() {
      var v = tinh(), r = v.r;
      out('p', kn(v.p.N)); out('t', kn(v.t.N)); out('N', kn(r.N)); out('s', CO.s(r.N[0] / A1, 1) + ' ; ' + CO.s(r.N[1] / A2, 1) + ' MPa');
      out('d', v.q == null ? 'đã chảy hoàn toàn' : CO.s(v.q * 3000, 2) + ' mm'); out('cd', v.ok ? 'dùng được (còn đàn hồi)' : 'KHÔNG dùng được: có thanh chảy');
      P(v.ok ? '$$N_1 = ' + CO.n(v.p.N[0] / 1000, 1) + ' + ' + CO.p(v.t.N[0] / 1000, 1) + ' = ' + CO.n(r.N[0] / 1000, 1) + '\\ \\text{kN}$$$$N_2 = ' + CO.n(v.p.N[1] / 1000, 1) + ' + ' + CO.p(v.t.N[1] / 1000, 1) + ' = ' + CO.n(r.N[1] / 1000, 1) + '\\ \\text{kN}$$'
        : '<p style="text-align:center">Thanh chảy giữ lực σ<sub>ch</sub>A, phải giải lại bằng cân bằng: không cộng được nữa.</p>');
      dong(); B && B.board && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.pin([0, -0.15], 0.6), { color: C.muted, width: 1.5 });
      [0, 1].forEach(function (i) {
        var x = i ? 2 : 1, mau = i ? C.purple : C.blue;
        CO.draw(board, function () { return tinh().r.chay[i] ? [] : [[[X(x), 2.8], [X(x), -ha(x)]]]; }, { color: mau, width: 5 });
        CO.draw(board, function () { return tinh().r.chay[i] ? [[[X(x), 2.8], [X(x), -ha(x)]]] : []; }, { color: C.red, width: 6 });
        CO.draw(board, CO.shape.fixed([X(x), 2.8], 0.45, 270), { color: C.muted, width: 1.3 });
        CO.text(board, [X(x), 3.85], function () { return (i ? 'nhôm ' : 'thép ') + CO.s(tinh().r.N[i] / 1000, 1) + ' kN'; }, mau, { fontSize: 13 });
        CO.text(board, [X(x) + 0.2, 1.7], function () { var T = i ? st.T2 : st.T1; return T ? (T > 0 ? '+' : '') + CO.s(T, 0) + ' °C' : ''; }, C.red, { anchorX: 'left', fontSize: 13 });
      });
      CO.draw(board, [[[0, 0], [X(3), 0]]], { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return [[[0, 0], [X(3), -ha(3)]]]; }, { color: C.text, width: 7 });
      CO.force(board, function () { return [X(3), -ha(3) - 0.15]; }, function () { return [0, st.P ? -(0.1 + st.P / 100) : 0]; }, C.orange, {});
      CO.text(board, function () { return [X(3) - 0.25, -ha(3) - 0.3 - st.P / 100]; }, function () { return 'P = ' + CO.s(st.P, 0) + ' kN'; }, C.orange, { anchorX: 'right' });
      CO.text(board, [-0.45, 0.25], 'A', C.text, { fontSize: 16 });
      tP = board.create('point', [X(3), -ha(3) - 0.25 - st.P / 100], { name: '', size: 6, color: C.orange });
      tP.on('drag', function () { var i, v = st.P; for (i = 0; i < 6; i++) { v = Math.max(0, Math.min(160, (-tP.Y() - ha(3) - 0.25) * 100)); } st.P = Math.round(v); sl.P.set(st.P); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
