/* ch08_b4.js — Đòn cứng chốt tại A treo hai thanh: chia lực theo độ cứng, chảy, tải giới hạn dẻo (dùng CH08.giai). */
(function () {
  'use strict';
  GeoWidget.register('ch08_b4', function (ui, el) {
    var dau = { P: 60, x1: 1, x2: 2, A1: 400, A2: 600, E1: 200, E2: 70 }, st = Object.assign({}, dau), sl = {}, B, tP;
    var XP = 3, L = 1500, S1 = 250, S2 = 276;
    function so(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec || 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('P', 'Tải P (đầu đòn, x = 3 m)', 0, 180, 1, 'kN'); so('x1', 'Vị trí thanh thép x₁', 0.4, 1.4, 0.1, 'm', 1); so('x2', 'Vị trí thanh nhôm x₂', 1.6, 3, 0.1, 'm', 1);
    so('A1', 'Diện tích thép A₁', 100, 1000, 50, 'mm²'); so('A2', 'Diện tích nhôm A₂', 100, 1500, 50, 'mm²'); so('E1', 'Môđun E₁', 50, 210, 1, 'GPa'); so('E2', 'Môđun E₂', 50, 210, 1, 'GPa');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['N1', 'Lực thép N₁'], ['N2', 'Lực nhôm N₂'], ['s1', 'Ứng suất thép σ₁'], ['s2', 'Ứng suất nhôm σ₂'], ['d', 'Chuyển vị đầu đòn'], ['Pc', 'Tải bắt đầu chảy'], ['Pg', 'Tải giới hạn dẻo']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.6, 4.4, 9.4, -3], ratio: 7.4 / 11, keepAspect: false, aria: 'Đòn cứng treo hai thanh', hint: 'Kéo chấm cam để đổi tải P' });
    var P = CO.panel(ui);
    function tinh(p) {
      p = p == null ? st.P : p;
      var k1 = st.E1 * st.A1 * 1000 / L, k2 = st.E2 * st.A2 * 1000 / L, a = st.x1 * 1000, b = st.x2 * 1000, N1 = S1 * st.A1, N2 = S2 * st.A2;
      var g = CH08.giai([{ k: k1, x: a, Ny: N1 }, { k: k2, x: b, Ny: N2 }], p * 1000 * XP * 1000);
      var S = k1 * a * a + k2 * b * b, P1 = N1 * S / (k1 * a * XP * 1000) / 1000, P2 = N2 * S / (k2 * b * XP * 1000) / 1000, Pg = (N1 * st.x1 + N2 * st.x2) / XP / 1000;
      var sap = g.sap || p >= Pg - 1e-9;
      return { N1: g.N[0] / 1000, N2: g.N[1] / 1000, chay: g.chay, sap: sap, dP: sap ? null : g.q * XP * 1000, q: sap ? null : g.q, Pc: Math.min(P1, P2), Pg: Pg };
    }
    var X = function (x) { return x * 2.4; };
    var ha = function (x) { var r = tinh(); return r.q == null ? Math.min(1.3, x / XP * 1.3) : Math.min(1.3, r.q * x * 1000 * 0.12); };
    function dong() { if (tP) tP.moveTo([X(XP), -ha(XP) - 0.25 - st.P / 100]); }
    function ve() {
      var r = tinh();
      out('N1', CO.s(r.N1, 1) + ' kN' + (r.chay[0] ? ' (chảy)' : '')); out('N2', CO.s(r.N2, 1) + ' kN' + (r.chay[1] ? ' (chảy)' : ''));
      out('s1', CO.s(r.N1 * 1000 / st.A1, 1) + ' MPa'); out('s2', CO.s(r.N2 * 1000 / st.A2, 1) + ' MPa');
      out('d', r.sap ? 'hệ đã chảy dẻo hoàn toàn' : CO.s(r.dP, 2) + ' mm'); out('Pc', CO.s(r.Pc, 1) + ' kN'); out('Pg', CO.s(r.Pg, 1) + ' kN');
      P(r.sap ? '<p style="text-align:center">P đã đạt tải giới hạn: cả hai thanh chảy, hệ không đứng được với tải lớn hơn.</p>' : '$$N_1x_1 + N_2x_2 = ' + CO.n(r.N1 * st.x1 + r.N2 * st.x2, 1) + ' = P\\cdot 3$$');
      dong(); B && B.board && B.board.update();
    }
    function draw(board, C) {
      var mauT = [C.blue, C.purple];
      CO.draw(board, CO.shape.pin([0, -0.15], 0.6), { color: C.muted, width: 1.5 });
      [0, 1].forEach(function (i) {
        var x = function () { return X(i ? st.x2 : st.x1); }, yx = function () { return i ? st.x2 : st.x1; };
        CO.draw(board, function () { return tinh().chay[i] ? [] : [[[x(), 2.8], [x(), -ha(yx())]]]; }, { color: mauT[i], width: 5 });
        CO.draw(board, function () { return tinh().chay[i] ? [[[x(), 2.8], [x(), -ha(yx())]]] : []; }, { color: C.red, width: 6 });
        CO.draw(board, function () { return CO.shape.fixed([x(), 2.8], 0.45, 270); }, { color: C.muted, width: 1.3 });
        CO.text(board, function () { return [x() - 0.15, 3.35 + 0.1]; }, function () { return (i ? 'nhôm ' : 'thép ') + CO.s(i ? tinh().N2 : tinh().N1, 1) + ' kN'; }, mauT[i], { fontSize: 13 });
      });
      CO.draw(board, [[[0, 0], [X(3), 0]]], { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return [[[0, 0], [X(3), -ha(3)]]]; }, { color: C.text, width: 7 });
      CO.force(board, function () { return [X(3), -ha(3) - 0.15]; }, function () { return [0, st.P ? -(0.1 + st.P / 100) : 0]; }, C.orange, {});
      CO.text(board, function () { return [X(3) - 0.25, -ha(3) - 0.3 - st.P / 100]; }, function () { return 'P = ' + CO.s(st.P, 0) + ' kN'; }, C.orange, { anchorX: 'right' });
      CO.text(board, [-0.45, 0.25], 'A', C.text, { fontSize: 16 });
      tP = board.create('point', [X(XP), -ha(XP) - 0.25 - st.P / 100], { name: '', size: 6, color: C.orange });
      tP.on('drag', function () { var v = st.P, i; for (i = 0; i < 6; i++) v = Math.max(0, Math.min(180, (-tP.Y() - ha(3) - 0.25) * 100)); st.P = Math.round(v); sl.P.set(st.P); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
