/* ch08_b3.js — Thanh đàn dẻo lý tưởng: kéo đầu thanh, ghi đường P–δ, dỡ tải còn dư. */
(function () {
  'use strict';
  GeoWidget.register('ch08_b3', function (ui, el) {
    var dau = { d: 0, A: 500, sy: 250, L: 2, E: 200 }, st = Object.assign({ dp: 0, ls: [[0, 0]] }, dau), sl = {}, B, tay;
    var dmax = 10, XW = 5.8, YH = 2.6;
    function chay() { return st.sy * st.L / st.E; }                     // δ chảy, mm (MPa·m/GPa = mm)
    function luc() { return st.E * 1000 * (st.d - st.dp) / (st.L * 1000) * st.A / 1000; }
    function toi(d) {                                                    // đi tới độ giãn d, cập nhật phần dẻo
      var dy = chay(), a = st.d; st.d = d;
      var goc = null;
      if (d - st.dp > dy) { goc = st.dp + dy; st.dp = d - dy; } else if (d - st.dp < -dy) { goc = st.dp - dy; st.dp = d + dy; }
      if (goc != null && (goc - a) * (d - goc) > 0) st.ls.push([goc, (d > a ? 1 : -1) * st.sy * st.A / 1000]);
      st.ls.push([d, luc()]); if (st.ls.length > 600) st.ls.splice(1, st.ls.length - 600);
    }
    function lam_lai() { var d = st.d; st.d = 0; st.dp = 0; st.ls = [[0, 0]]; toi(d); }
    sl.d = ui.slider({ label: 'Độ giãn δ của đầu thanh', min: -dmax, max: dmax, step: 0.1, value: 0, decimals: 1, unit: 'mm', onInput: function (v) { toi(v); dong(); ve(); } });
    function so(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec || 0, unit: dv, onInput: function (v) { st[k] = v; lam_lai(); ve(); } }); }
    so('A', 'Diện tích A', 100, 1000, 50, 'mm²'); so('sy', 'Giới hạn chảy σ_ch', 150, 400, 10, 'MPa'); so('L', 'Chiều dài L', 1, 4, 0.5, 'm', 1);
    var hang = ui.row();
    ui.button(hang, 'Dỡ tải (P = 0)', function () { toi(Math.round(st.dp * 1000) / 1000); sl.d.set(st.d); dong(); ve(); }, 'btn secondary');
    ui.button(hang, '↺ Đặt lại', function () { st = Object.assign({ dp: 0, ls: [[0, 0]] }, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['tt', 'Trạng thái'], ['P', 'Lực P'], ['s', 'Ứng suất σ'], ['e', 'Biến dạng ε'], ['du', 'Độ giãn dư'], ['Pc', 'Tải chảy P_ch'], ['dc', 'Độ giãn lúc chảy δ_ch']]);
    B = GeoWidget.board2d(ui, { bbox: [-7.4, 5.6, 7.4, -4.6], ratio: 10.2 / 14.8, keepAspect: false, aria: 'Thanh đàn dẻo và đồ thị lực – độ giãn', hint: 'Kéo chấm đỏ ở đầu thanh' });
    var P = CO.panel(ui);
    var cuoi = function () { return 0.8 + st.d * 0.24; };
    function dong() { if (tay) tay.moveTo([cuoi(), 4]); }
    function ve() {
      var p = luc(), s = p * 1000 / st.A, chayRoi = Math.abs(Math.abs(s) - st.sy) < 1e-6;
      out('tt', chayRoi ? (p > 0 ? 'đang chảy (kéo)' : 'đang chảy (nén)') : 'đàn hồi'); out('P', CO.s(p, 1) + ' kN'); out('s', CO.s(s, 1) + ' MPa');
      out('e', CO.s(st.d / st.L, 2) + ' ‰'); out('du', CO.s(st.dp, 2) + ' mm'); out('Pc', CO.s(st.sy * st.A / 1000, 1) + ' kN'); out('dc', CO.s(chay(), 2) + ' mm');
      P('$$\\delta = \\delta_{dư} + \\dfrac{PL}{EA} = ' + CO.n(st.dp, 2) + ' + ' + CO.p(st.d - st.dp, 2) + ' = ' + CO.n(st.d, 2) + '\\ \\text{mm}$$');
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.fixed([-5, 4], 0.9, 0), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { var x = cuoi(); return [[[-5, 4.45], [x, 4.45], [x, 3.55], [-5, 3.55], [-5, 4.45]]]; }, { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, [[[0.8, 3.2], [0.8, 4.7]]], { color: C.muted, width: 1, dash: 2 });
      CO.force(board, function () { return [cuoi() + 0.1, 4]; }, function () { var p = luc(); return [Math.abs(p) < 0.5 ? 0 : (p > 0 ? 1 : -1) * (0.6 + Math.abs(p) / 250), 0]; }, C.blue, {});
      CO.text(board, function () { return [cuoi() + 0.3, 4.75]; }, function () { return 'P = ' + CO.s(luc(), 1) + ' kN'; }, C.blue, { anchorX: 'left' });
      CO.text(board, [-5, 5.1], function () { return 'thanh dài ' + CO.s(st.L, 1) + ' m (chuyển vị vẽ phóng đại)'; }, C.muted, { fontSize: 12, anchorX: 'left' });
      /* đồ thị P – δ, gốc (0; −0,6) */
      var y0 = -0.6, Pm = function () { return st.sy * st.A / 1000 * 1.15; };
      var X = function (d) { return d / dmax * XW; }, Y = function (p) { return y0 + p / Pm() * YH; };
      CO.draw(board, [[[-6.4, y0], [6.6, y0]], [[0, y0 - 3], [0, y0 + 3.2]]], { color: C.muted, width: 1.5 });
      [-10, -5, 5, 10].forEach(function (v) { CO.draw(board, [[[X(v), y0 - 0.12], [X(v), y0 + 0.12]]], { color: C.muted, width: 1.5 }); CO.text(board, [X(v), y0 - 0.4], CO.s(v, 0), C.muted, { fontSize: 12 }); });
      CO.draw(board, function () { var y = Y(st.sy * st.A / 1000), z = Y(-st.sy * st.A / 1000); return [[[-6.2, y], [6.2, y]], [[-6.2, z], [6.2, z]]]; }, { color: C.red, width: 1, dash: 2 });
      CO.text(board, function () { return [-6.2, Y(st.sy * st.A / 1000) + 0.35]; }, 'tải chảy', C.red, { fontSize: 13, anchorX: 'left' });
      CO.text(board, function () { return [-6.2, Y(-st.sy * st.A / 1000) - 0.35]; }, 'chảy nén', C.red, { fontSize: 13, anchorX: 'left' });
      CO.draw(board, function () { return [st.ls.map(function (q) { return [X(q[0]), Y(q[1])]; })]; }, { color: C.blue, width: 3 });
      CO.draw(board, function () { return CO.shape.circle([X(st.d), Y(luc())], 0.16); }, { color: C.orange, fill: C.orange, opacity: 1 });
      CO.text(board, [6.8, y0 + 0.4], 'δ (mm)', C.text, { anchorX: 'right' }); CO.text(board, [0.3, y0 + 3.3], 'P', C.text, { anchorX: 'left' });
      tay = board.create('point', [cuoi(), 4], { name: '', size: 6, color: C.red });
      tay.on('drag', function () { var d = Math.max(-dmax, Math.min(dmax, Math.round((tay.X() - 0.8) / 0.24 * 10) / 10)); toi(d); sl.d.set(d); dong(); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
