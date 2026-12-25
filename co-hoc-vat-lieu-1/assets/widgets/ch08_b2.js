/* ch08_b2.js — Giá đỡ gắn tường: đổi góc giằng, tải, cỡ thanh và chốt → nội lực, hệ số an toàn, khối lượng thép giằng. */
(function () {
  'use strict';
  var D = Math.PI / 180, L = 5, DK = [8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32, 36, 40], CH = [10, 12, 16, 20, 24, 30];
  GeoWidget.register('ch08_b2', function (ui, el) {
    var dau = { P: 24, th: 30, d: 25, dc: 24, sy: 240, ty: 140, ny: 2 }, st = Object.assign({}, dau), sl = {}, B, tA;
    function so(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec || 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('P', 'Tải P', 0, 60, 1, 'kN'); so('th', 'Góc giằng θ', 15, 60, 1, '°'); so('ny', 'Hệ số yêu cầu [n]', 1, 4, 0.1, '', 1);
    var sels = {};
    function chon(k, label, ds) { ui.select({ label: label, value: st[k], options: ds.map(function (d) { return [d, d + ' mm']; }), onChange: function (v) { st[k] = +v; ve(); } }); var a = el.querySelectorAll('select'); sels[k] = a[a.length - 1]; }
    chon('d', 'Đường kính thanh giằng', DK); chon('dc', 'Đường kính chốt (cắt 2 mặt)', CH);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); ['P', 'th', 'ny'].forEach(function (k) { sl[k].set(st[k]); }); sels.d.value = st.d; sels.dc.value = st.dc; B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['Nt', 'Lực kéo giằng AC'], ['Nc', 'Lực nén chống BC'], ['s', 'Ứng suất giằng σ'], ['nt', 'n của giằng'], ['tau', 'Ứng suất chốt τ'], ['nc', 'n của chốt'], ['yeu', 'Chi tiết yếu nhất'], ['m', 'Khối lượng giằng']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.8, 9.6, 7.8, -2.6], ratio: 12.2 / 9.6, aria: 'Giá đỡ gắn tường', hint: 'Kéo chấm A lên xuống' });
    var P = CO.panel(ui);
    function tinh() {
      var Nt = st.P / Math.sin(st.th * D), Nc = st.P / Math.tan(st.th * D), A = Math.PI * st.d * st.d / 4, s = Nt * 1000 / A, tau = Nt * 1000 / (2 * Math.PI * st.dc * st.dc / 4);
      return { Nt: Nt, Nc: Nc, s: s, tau: tau, nt: st.P ? st.sy / s : null, nc: st.P ? st.ty / tau : null, m: A * 2000 / Math.cos(st.th * D) * 7850e-9 };
    }
    var h = function () { return L * Math.tan(st.th * D); };
    function dong() { if (tA) tA.moveTo([0, h()]); }
    function ve() {
      var r = tinh(), tot = function (n) { return n == null ? '—' : CO.s(n, 2) + (n >= st.ny - 1e-9 ? ' — đạt' : ' — chưa đạt'); };
      out('Nt', CO.s(r.Nt, 1) + ' kN'); out('Nc', CO.s(r.Nc, 1) + ' kN'); out('s', CO.s(r.s, 1) + ' MPa'); out('nt', tot(r.nt)); out('tau', CO.s(r.tau, 1) + ' MPa'); out('nc', tot(r.nc));
      out('yeu', st.P ? (r.nt < r.nc ? 'thanh giằng' : 'chốt') : '—'); out('m', CO.s(r.m, 2) + ' kg');
      var dm = Math.sqrt(4 * r.Nt * 1000 * st.ny / st.sy / Math.PI), dcm = Math.sqrt(2 * r.Nt * 1000 * st.ny / st.ty / Math.PI);
      P('$$N_{AC} = \\dfrac{P}{\\sin\\theta} = ' + CO.n(r.Nt, 1) + '\\ \\text{kN}$$$$d \\ge ' + CO.n(dm, 1) + '\\ \\text{mm}, \\quad d_c \\ge ' + CO.n(dcm, 1) + '\\ \\text{mm}$$<p style="text-align:center">Thép giằng σ<sub>ch</sub> = 240 MPa, chốt τ<sub>ch</sub> = 140 MPa.</p>');
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, (function () { var L2 = [[[0, -1], [0, 9.2]]], y; for (y = -1; y < 9; y += 0.45) L2.push([[-0.35, y], [0, y + 0.35]]); return L2; })(), { color: C.muted, width: 1.4 });
      var mau = function (yeu) { var r = tinh(), n = yeu ? r.nt : r.nc; return n != null && n < st.ny - 1e-9; };
      CO.draw(board, function () { return mau(true) ? [] : [[[0, h()], [L, 0]]]; }, { color: C.orange, width: 6 });
      CO.draw(board, function () { return mau(true) ? [[[0, h()], [L, 0]]] : []; }, { color: C.red, width: 6 });
      CO.draw(board, [[[0, 0], [L, 0]]], { color: C.text, width: 8 });
      CO.draw(board, function () { return mau(false) ? [] : CO.shape.circle([L, 0], 0.22); }, { color: C.text, fill: C.muted, opacity: 0.8 });
      CO.draw(board, function () { return mau(false) ? CO.shape.circle([L, 0], 0.32) : []; }, { color: C.red, fill: C.red, opacity: 0.9 });
      CO.draw(board, function () { return CO.shape.arc([L, 0], 1.3, 180 - st.th, 180); }, { color: C.muted, width: 1.4 });
      CO.force(board, [L, -0.25], function () { return [0, st.P ? -(0.5 + st.P / 50) : 0]; }, C.blue, {});
      CO.text(board, [L + 0.3, -1.1], function () { return 'P = ' + CO.s(st.P, 0) + ' kN'; }, C.blue, { anchorX: 'left' });
      CO.text(board, [L - 1.9, 0.35], function () { return CO.s(st.th, 0) + '°'; }, C.muted, {});
      CO.text(board, [L / 2, -0.55], function () { return 'BC: nén ' + CO.s(tinh().Nc, 1) + ' kN'; }, C.text, {});
      CO.text(board, function () { return [L / 2 + 0.25, h() / 2 + 0.3]; }, function () { return 'AC: kéo ' + CO.s(tinh().Nt, 1) + ' kN'; }, C.orange, { anchorX: 'left' });
      CO.text(board, [-0.7, -0.1], 'B', C.text, { fontSize: 16 }); CO.text(board, [L + 0.55, 0.2], 'C', C.text, { fontSize: 16 }); CO.text(board, function () { return [-0.8, h()]; }, 'A', C.text, { fontSize: 16 });
      tA = board.create('point', [0, h()], { name: '', size: 6, color: C.red });
      tA.on('drag', function () { st.th = Math.max(15, Math.min(60, Math.round(Math.atan2(tA.Y(), L) / D))); sl.th.set(st.th); dong(); ve(); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
