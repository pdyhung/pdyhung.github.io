/* ch03_dotai.js — Kéo tới ε1, dỡ tải, chất tải lại: biến dạng dư và giới hạn chảy mới. */
(function () {
  'use strict';
  GeoWidget.register('ch03_dotai', function (ui, el) {
    var MAU = { thep: ['Thép mềm', 200000, 0.06, 450, 250], nhom: ['Hợp kim nhôm', 69000, 0.03, 380, 276] };
    var dau = { m: 'thep', e1: 3, p: 0, L: 1000 }, st = Object.assign({}, dau), B, Q, R1;
    var mau = function () { return MAU[st.m]; }, f = function (e) { return VL.cong[st.m](e); };
    var sm = ui.select({ label: 'Vật liệu', value: st.m, options: Object.keys(MAU).map(function (k) { return [k, MAU[k][0]]; }), onChange: function (v) { st.m = v; st.e1 = Math.min(st.e1, MAU[v][2] * 100); S1.input.max = MAU[v][2] * 100; S1.set(st.e1); ve(); } });
    var S1 = ui.slider({ label: 'Kéo tới biến dạng ε₁', min: 0, max: 6, step: 0.01, value: st.e1, decimals: 2, unit: '%', onInput: function (v) { st.e1 = Math.min(v, mau()[2] * 100); ve(); } });
    var S2 = ui.slider({ label: 'Rồi giảm tải (0: chưa giảm; 100: dỡ hết)', min: 0, max: 100, step: 1, value: st.p, decimals: 0, unit: '%', onInput: function (v) { st.p = v; ve(); } });
    var g = ui.group('Thanh thử');
    var iL = ui.number({ label: 'Chiều dài ban đầu L₀ (mm)', value: st.L, min: 10, max: 20000, step: 10, onChange: function (v) { st.L = v; ve(); } }, g);
    var row = ui.row();
    ui.button(row, 'Dỡ hết tải', function () { st.p = 100; S2.set(100); ve(); }, 'btn');
    ui.button(row, 'Chất tải lại', function () { st.p = 0; S2.set(0); ve(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, dau); sm.value = st.m; S1.input.max = 6; S1.set(st.e1); S2.set(0); iL.value = st.L; B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s1', 'Ứng suất đã đạt σ₁'], ['dh', 'Biến dạng đàn hồi'], ['du', 'Biến dạng dư'], ['L', 'Chiều dài sau khi dỡ'], ['moi', 'Chảy khi chất lại'], ['nay', 'Đang ở']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo điểm tô màu để đổi hình', keepAspect: false, bbox: [-1.7, 11.4, 11.6, -3.2], aria: 'Dỡ tải và chất tải lại' });
    var E = function () { return mau()[1]; };
    var X = function (e) { return 10 * e / (mau()[2] * 1.05); }, Y = function (s) { return 9.6 * s / mau()[3]; };
    function tt() { var e1 = st.e1 / 100, s1 = f(e1), ep = Math.max(0, e1 - s1 / E()), s = s1 * (1 - st.p / 100); return { e1: e1, s1: s1, ep: ep, s: s, e: ep + s / E() }; }
    function ve() {
      var t = tt(), goc = mau()[4];
      out('s1', CO.s(t.s1, 1) + ' MPa'); out('dh', CO.s(t.s1 / E() * 100, 3) + '%');
      out('du', t.ep < 1e-6 ? '0 (còn đàn hồi)' : CO.s(t.ep * 100, 3) + '%');
      out('L', CO.s(st.L * (1 + t.ep), 2) + ' mm');
      out('moi', CO.s(Math.max(t.s1, goc), 0) + ' MPa (ban đầu ' + goc + ' MPa)');
      out('nay', 'σ = ' + CO.s(t.s, 0) + ' MPa, ε = ' + CO.s(t.e * 100, 3) + '%');
      Q && Q.setPositionDirectly(JXG.COORDS_BY_USER, [X(t.e1), Y(t.s1)]);
      R1 && R1.setPositionDirectly(JXG.COORDS_BY_USER, [X(t.e), Y(t.s)]);
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [11, 0]], [[0, 0], [0, 10.2]]], { color: C.text, width: 1.6 });
      CO.text(board, [5.5, -1.45], 'biến dạng ε (%)', C.muted, { fontSize: 13 });
      CO.text(board, [0.2, 10.8], 'σ (MPa)', C.muted, { fontSize: 13, anchorX: 'left' });
      CO.vach(board, 'x', 10, function () { return mau()[2] * 105; }, C.muted); CO.vach(board, 'y', 9.6, function () { return mau()[3]; }, C.muted);
      var cung = function (a, b) { var L = [], i; for (i = 0; i <= 200; i++) { var e = a + (b - a) * (a === 0 ? Math.pow(i / 200, 2) : i / 200); L.push([X(e), Y(f(e))]); } return L; };
      CO.draw(board, function () { return [cung(0, mau()[2])]; }, { color: C.muted, width: 2, dash: 2 });
      CO.draw(board, function () { return [cung(0, Math.max(1e-9, tt().e1))]; }, { color: C.blue, width: 3.5 });
      CO.draw(board, function () { var t = tt(); return [[[X(t.e1), Y(t.s1)], [X(t.ep), 0]]]; }, { color: C.orange, width: 3 });
      CO.draw(board, function () { var t = tt(); return t.ep > 1e-6 ? [[[0, 0.3], [X(t.ep), 0.3]]] : []; }, { color: C.red, width: 6 });
      CO.draw(board, function () { var t = tt(); return [[[X(t.ep), 0.3], [Math.max(X(t.e1), X(t.ep) + 0.12), 0.3]]]; }, { color: C.green, width: 6 });
      CO.draw(board, function () { var t = tt(); return [[[X(t.e1), 0], [X(t.e1), Y(t.s1)]]]; }, { color: C.muted, width: 1, dash: 2 });
      CO.text(board, [11, 1.1], 'vạch sát trục: đỏ = dư, xanh lá = đàn hồi', C.muted, { fontSize: 12, anchorX: 'right' });
      Q = board.create('point', [0, 0], { name: '1', size: 6, color: C.red, showInfobox: false, label: { offset: [-6, 14], color: C.red } });
      Q.on('drag', function () { var e = Math.max(0, Math.min(mau()[2], Q.X() / 10 * mau()[2] * 1.05)); st.e1 = Math.round(e * 10000) / 100; S1.set(st.e1); ve(); });
      R1 = board.create('point', [0, 0], { name: '', size: 4, color: C.green, fixed: true, showInfobox: false });
      var t0 = tt(); Q.setPositionDirectly(JXG.COORDS_BY_USER, [X(t0.e1), Y(t0.s1)]); R1.setPositionDirectly(JXG.COORDS_BY_USER, [X(t0.e), Y(t0.s)]);
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
