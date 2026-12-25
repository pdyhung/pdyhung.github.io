/* ch06_b2.js — Lõi và ống lồng nhau qua tấm cứng, có khe hở góc δ: chia mômen và đường T–φ gãy khúc. */
(function () {
  'use strict';
  GeoWidget.register('ch06_b2', function (ui, el) {
    var dau = { d: 30, di: 48, Do: 60, G1: 80, G2: 80, L: 0.8, gap: 1.5, T: 1.2 }, st = Object.assign({}, dau), B, r, F = CH06.f, num = {};
    var sT = ui.slider({ label: 'Mômen xoắn T (kN·m)', min: 0, max: 4, step: 0.01, value: st.T, decimals: 2, onInput: function (v) { st.T = v; ve(); } });
    var sg = ui.slider({ label: 'Khe hở góc δ', min: 0, max: 5, step: 0.05, value: st.gap, decimals: 2, unit: '°', onInput: function (v) { st.gap = v; ve(); } });
    var g = ui.group('Kích thước và vật liệu');
    [['d', 'Lõi d (mm)', 5, 200], ['di', 'Ống d trong (mm)', 6, 300], ['Do', 'Ống D ngoài (mm)', 8, 320], ['G1', 'G lõi (GPa)', 1, 200], ['G2', 'G ống (GPa)', 1, 200], ['L', 'Chiều dài L (m)', 0.1, 10]].forEach(function (q) {
      num[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], onChange: function (v) {
        var o = Object.assign({}, st); o[q[0]] = v;
        if (!(o.d <= o.di && o.di < o.Do)) { num[q[0]].classList.add('invalid'); num[q[0]].title = 'Cần d ≤ d trong < D ngoài'; return; }
        st = o; ve(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sT.set(st.T); sg.set(st.gap); Object.keys(num).forEach(function (k) { num[k].value = st[k]; num[k].classList.remove('invalid'); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['tt', 'Trạng thái'], ['To', 'Mômen đóng khe T₀ (kN·m)'], ['phi', 'Góc xoắn φ'], ['T', 'T lõi ; T ống (kN·m)'], ['t', 'τ max lõi ; ống (MPa)'], ['ti', 'τ mặt trong ống (MPa)']]);
    function tinh() {
      var J1 = XO.J(st.d), J2 = XO.J(st.Do, st.di), k1 = st.G1 * 1000 * J1 / (st.L * 1000), k2 = st.G2 * 1000 * J2 / (st.L * 1000), dl = XO.rad(st.gap), T = st.T * 1e6, T0 = k1 * dl;
      var phi = T <= T0 ? T / k1 : dl + (T - T0) / (k1 + k2), T1 = k1 * phi, T2 = T - T1; if (Math.abs(T2) < 1e-6) T2 = 0;
      return { J1: J1, J2: J2, k1: k1, k2: k2, T0: T0, phi: phi, T1: T1, T2: T2, t1: T1 * st.d / 2 / J1, t2: T2 * st.Do / 2 / J2, ti: T2 * st.di / 2 / J2, dl: dl };
    }
    function ve() {
      r = tinh();
      out('tt', st.T * 1e6 <= r.T0 + 1e-6 ? 'chưa khép khe: chỉ lõi chịu' : 'đã khép khe: lõi và ống cùng chịu');
      out('To', F(r.T0 / 1e6, 3)); out('phi', F(XO.deg(r.phi), 3) + '°');
      out('T', F(r.T1 / 1e6, 3) + ' ; ' + F(r.T2 / 1e6, 3)); out('t', F(r.t1, 1) + ' ; ' + F(r.t2, 1)); out('ti', F(r.ti, 1));
      if (B && B.board) B.board.update();
    }
    var RS = 2.2, X0 = 0, W = 6.6, H = 3.9, Y0 = -5.2, CX = 3.3, CY = 3.3;
    function draw(board, C) {
      r = tinh();
      var R = function (d) { return RS * d / st.Do; };
      CO.draw(board, function () { return [CO.shape.circle([CX, CY], RS)[0]]; }, { color: C.text, width: 1.6, fill: C.orange, opacity: 0.22 });
      CO.draw(board, function () { return [CO.shape.circle([CX, CY], R(st.di))[0]]; }, { color: C.text, width: 1.4, fill: C.bg, opacity: 1, layer: 6 });
      CO.draw(board, function () { return [CO.shape.circle([CX, CY], R(st.d))[0]]; }, { color: C.text, width: 1.4, fill: C.blue, opacity: 0.3, layer: 7 });
      var k = function () { return 1.9 / Math.max(r.t1, r.t2, 1e-9); };
      CO.draw(board, function () { var a = R(st.d); return [[[CX, CY], [CX + a, CY + k() * r.t1], [CX + a, CY], [CX, CY]]]; }, { color: C.blue, width: 2.4, fill: C.blue, opacity: 0.25, layer: 8 });
      CO.draw(board, function () { var a = R(st.di); return r.T2 ? [[[CX + a, CY], [CX + a, CY + k() * r.ti], [CX + RS, CY + k() * r.t2], [CX + RS, CY], [CX + a, CY]]] : []; }, { color: C.orange, width: 2.4, fill: C.orange, opacity: 0.3, layer: 8 });
      CO.text(board, [CX, CY - 2.65], 'phân bố τ theo bán kính', C.muted, { fontSize: 13 });
      var Tm = function () { return Math.max(4, st.T) * 1e6; }, pm = function () { return Math.max(r.dl + Math.max(0, Tm() - r.T0) / (r.k1 + r.k2), Tm() <= r.T0 ? Tm() / r.k1 : 0) || 1; };
      var P = function (phi, T) { return [X0 + W * phi / pm(), Y0 + H * T / Tm()]; };
      CO.draw(board, [[[X0, Y0 + H + 0.3], [X0, Y0], [X0 + W + 0.3, Y0]]], { color: C.text, width: 1.6 });
      CO.text(board, [X0 - 0.1, Y0 + H + 0.65], 'T (kN·m)', C.purple, { fontSize: 13 });
      CO.text(board, [X0 + W + 0.1, Y0 - 0.95], 'φ (độ)', C.green, { fontSize: 13, anchorX: 'right' });
      CO.draw(board, function () {
        var T = Tm(), p = pm(); if (T <= r.T0) return [[P(0, 0), P(T / r.k1, T)]];
        return [[P(0, 0), P(r.dl, r.T0), P(p, T)]];
      }, { color: C.text, width: 3 });
      CO.draw(board, function () { return r.T0 > 0 && r.T0 < Tm() ? [[P(r.dl, 0), P(r.dl, r.T0), P(0, r.T0)]] : []; }, { color: C.muted, width: 1.2, dash: 2 });
      CO.text(board, function () { return [P(r.dl, 0)[0], Y0 - 0.35]; }, function () { return r.dl > 0 && r.T0 < Tm() ? 'δ = ' + F(st.gap) + '°' : ''; }, C.muted, { fontSize: 12 });
      CO.draw(board, function () { var q = P(r.phi, st.T * 1e6); return [CO.shape.circle(q, 0.13)[0]]; }, { color: C.red, fill: C.red, opacity: 1, width: 2 });
      CO.text(board, function () { var q = P(r.phi, st.T * 1e6); return [Math.min(q[0] + 0.2, X0 + W - 1), q[1] - 0.35]; }, function () { return '(' + F(XO.deg(r.phi)) + '°; ' + F(st.T) + ')'; }, C.red, { fontSize: 13, anchorX: 'left' });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.2, 6.2, 8.2, -6.4], 1.15, 640), ratio: 1.15, maxH: 640, aria: 'Mặt cắt lõi và ống, đồ thị mômen theo góc xoắn', hint: 'Dùng thanh trượt T và δ, hoặc nhập số' });
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
