/* ch02_b3 — Vỏ bình nở ra; hai cảm biến; p ↔ số đọc. */
(function () {
  'use strict';
  var D = Math.PI / 180, E = 200000;
  GeoWidget.register('ch02_b3', function (ui, el) {
    var dau = { p: 1.5, D: 500, t: 5, E: 200, nu: 0.3, phi: 90 }, st = Object.assign({}, dau), B, s = {};
    function so(x, d) { return CO.s(x, d == null ? 2 : d); }
    function he() { return st.D * (2 - st.nu) / (4 * st.t * st.E * 1000); }   /* εv = he()·p */
    s.p = ui.slider({ label: 'Áp suất dư p', min: 0, max: 8, step: 0.001, value: st.p, decimals: 3, unit: 'MPa', onInput: function (v) { st.p = v; ve(); } });
    var soDoc = ui.number({ label: 'Hoặc gõ số đọc εv (με) → p', min: 0, max: 5000, value: 0, onChange: function (v) { st.p = v * 1e-6 / he(); s.p.set(st.p); ve(); } });
    s.D = ui.slider({ label: 'Đường kính D', min: 100, max: 2000, step: 10, value: st.D, unit: 'mm', onInput: function (v) { st.D = v; ve(); } });
    s.t = ui.slider({ label: 'Chiều dày t', min: 2, max: 40, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; ve(); } });
    s.E = ui.slider({ label: 'Môđun đàn hồi E', min: 60, max: 210, step: 1, value: st.E, unit: 'GPa', onInput: function (v) { st.E = v; ve(); } });
    s.nu = ui.slider({ label: 'Hệ số Poisson ν', min: 0, max: 0.45, step: 0.01, value: st.nu, decimals: 2, onInput: function (v) { st.nu = v; ve(); } });
    s.phi = ui.slider({ label: 'Góc dán φ so với trục', min: 0, max: 90, step: 1, value: st.phi, unit: '°', onInput: function (v) { st.phi = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(s).forEach(function (k) { s[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['p', 'p (MPa)'], ['sv', 'σv ; σd (MPa)'], ['ev', 'εv (με)'], ['ed', 'εd (με)'], ['ef', 'Cảm biến góc φ (με)'], ['dD', 'ΔD (mm)'], ['eV', 'ΔV/V (×10⁻⁶)']]);
    B = GeoWidget.board2d(ui, { bbox: [-5.6, 3.4, 6, -3.4], ratio: 0.7, aria: 'Bình nở phóng đại và hai cảm biến', hint: 'Nét đứt: chưa có áp. Độ nở được phóng đại' });
    function tinh() {
      var q = XO.bienDangTru(st.p, st.D, st.t, st.E * 1000, st.nu), b = XO.binhTru(st.p, st.D, st.t), c = Math.cos(st.phi * D), k = Math.sin(st.phi * D);
      return { q: q, b: b, ef: q.ed * c * c + q.ev * k * k };
    }
    function ve() {
      var r = tinh();
      out('p', so(st.p, 3)); out('sv', so(r.b.sv, 1) + ' ; ' + so(r.b.sd, 1)); out('ev', so(r.q.ev * 1e6, 1)); out('ed', so(r.q.ed * 1e6, 1));
      out('ef', so(r.ef * 1e6, 1)); out('dD', so(r.q.dD, 3)); out('eV', so(r.q.eV * 1e6, 0));
      if (document.activeElement !== soDoc) soDoc.value = +(r.q.ev * 1e6).toFixed(1);
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, XO.shape.capsule([0, 0], 5, 1.5), { color: C.muted, width: 1.5, dash: 2 });
      var kich = function () { var r = tinh(); return { R: 1.5 + Math.min(0.9, r.q.ev * 700), L: 5 + Math.min(1.2, r.q.ed * 1400) }; };
      CO.draw(board, function () { var k = kich(); return XO.shape.capsule([0, 0], k.L, k.R); }, { color: C.blue, fill: C.blue, opacity: 0.08, width: 2.5 });
      /* cảm biến dán góc φ */
      CO.draw(board, function () {
        var a = st.phi * D, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], h = 0.6, w = 0.18, P = function (i, j) { return [i * h * u[0] + j * w * n[0], i * h * u[1] + j * w * n[1]]; };
        return [[P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), P(-1, -1)], [P(-0.85, 0), P(0.85, 0)]];
      }, { color: C.orange, fill: C.orange, opacity: 0.35, width: 2 });
      CO.draw(board, [[[-4.4, 0], [-1.2, 0]], [[1.2, 0], [4.4, 0]]], { color: C.muted, width: 1, dash: 2 });
      CO.text(board, [0, -0.95], function () { return 'cảm biến: ' + so(tinh().ef * 1e6, 0) + ' με'; }, C.orange, { fontSize: 14 });
      CO.text(board, [0, 2.95], function () { return 'εv = ' + so(tinh().q.ev * 1e6, 0) + ' με  (nở đường kính)'; }, C.green, { fontSize: 14 });
      CO.text(board, [0, -2.85], function () { return 'εd = ' + so(tinh().q.ed * 1e6, 0) + ' με  (dài thêm)'; }, C.blue, { fontSize: 14 });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return Object.assign({}, st, tinh()); };
  });
})();
