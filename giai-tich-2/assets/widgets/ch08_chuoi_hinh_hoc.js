/* ch08_chuoi_hinh_hoc — f(x) = A/(1 − q·xᵐ) = Σ A·qⁿ·xᵐⁿ: công bội, miền hội tụ, tổng riêng. */
(function () {
  'use strict';
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 4 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  GeoWidget.register('ch08_chuoi_hinh_hoc', function (ui, el) {
    var st = { A: 1, q: 1, m: 1, N: 5, x: 0.5 };
    function f(x) { return st.A / (1 - st.q * Math.pow(x, st.m)); }
    function S(x, N) { var s = 0, r = st.q * Math.pow(x, st.m), t = st.A; for (var n = 0; n <= N; n++) { s += t; t *= r; } return s; }
    function Rad() { return st.q === 0 ? Infinity : Math.pow(1 / Math.abs(st.q), 1 / st.m); }
    var grp = ui.group('Hàm f(x) = A / (1 − q·xᵐ) (nhập số)');
    var nA = ui.number({ label: 'A (số hạng đầu)', value: st.A, min: -5, max: 5, step: 0.5, onChange: function (v) { st.A = v; upd(); } }, grp);
    var nq = ui.number({ label: 'q (hệ số)', value: st.q, min: -4, max: 4, step: 0.1, onChange: function (v) { st.q = v; upd(); } }, grp);
    var sm = ui.select({ label: 'Mũ m của x', value: String(st.m), options: [['1', 'm = 1'], ['2', 'm = 2'], ['3', 'm = 3']], onChange: function (v) { st.m = +v; upd(); } });
    var sN = ui.slider({ label: 'Số số hạng (bậc N)', min: 0, max: 25, step: 1, value: st.N, decimals: 0, onInput: function (v) { st.N = Math.round(v); upd(); } });
    var sX = ui.slider({ label: 'Điểm x (điểm cam)', min: -3, max: 3, step: 0.02, value: st.x, decimals: 2, onInput: function (v) { st.x = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.A = 1; st.q = 1; st.m = 1; st.N = 5; st.x = 0.5; nA.value = 1; nq.value = 1; sm.value = '1'; sN.set(5); sX.set(0.5); upd(); }, 'btn secondary');
    var out = ui.readout([['r', 'Công bội r = q·xᵐ'], ['R', 'Bán kính hội tụ R'], ['st', 'Trạng thái tại x'], ['sn', 'Tổng riêng Sₙ(x)'], ['fx', 'f(x) = A/(1 − r)'], ['err', 'Chênh lệch |f − Sₙ|']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 6, 4, -6], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm A/(1 - q x^m) và tổng riêng của chuỗi hình học' });
    var gX = null;
    function refresh() {
      var r = st.q * Math.pow(st.x, st.m), R = Rad();
      out('r', F(r, 4)); out('R', R === Infinity ? '∞' : F(R, 4)); out('st', Math.abs(r) < 1 ? 'Hội tụ (|r| < 1)' : 'Phân kì (|r| ≥ 1)');
      out('sn', F(S(st.x, st.N), 5)); out('fx', F(f(st.x), 5)); out('err', Math.abs(r) < 1 ? F(Math.abs(f(st.x) - S(st.x, st.N)), 6) : '—');
    }
    function upd() { if (B && B.board) { if (gX) gX.moveTo([st.x, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [f], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return S(x, st.N); }], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      board.create('segment', [[function () { return -Math.min(Rad(), 40); }, 0], [function () { return Math.min(Rad(), 40); }, 0]], { strokeColor: C.green, strokeWidth: 7, strokeOpacity: 0.55, highlight: false, fixed: true });
      board.create('segment', [[function () { return st.x; }, function () { return f(st.x); }], [function () { return st.x; }, function () { return S(st.x, st.N); }]], { strokeColor: C.red, strokeWidth: 3, highlight: false, fixed: true });
      gX = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [4, 14] } });
      gX.on('drag', function () { st.x = Math.max(-3, Math.min(3, gX.X())); sX.set(st.x); board.update(); refresh(); });
      gX.on('up', upd);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, R: Rad(), S: S(st.x, st.N), f: f(st.x) }; };
  });
})();
