/* ch07_dan_dau — chuỗi đan dấu: Sₙ dao động hai bên tổng; tổng nằm giữa Sₙ và Sₙ₊₁, sai số ≤ aₙ₊₁. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var NMAX = 30;
  var SETS = {
    h: { t: 'Σ (−1)ⁿ⁺¹/n', b: function (n) { return 1 / n; }, L: Math.log(2), y: [-0.1, 1.15], Ln: 'ln 2' },
    q: { t: 'Σ (−1)ⁿ⁺¹/n²', b: function (n) { return 1 / (n * n); }, L: PI * PI / 12, y: [-0.1, 1.15], Ln: 'π²/12' },
    f: { t: 'Σ (−1)ⁿ⁺¹/n!', b: function (n) { var p = 1; for (var k = 2; k <= n; k++) p *= k; return 1 / p; }, L: 1 - Math.exp(-1), y: [-0.1, 1.15], Ln: '1 − 1/e' },
    o: { t: 'Σ (−1)ⁿ⁺¹/(2n−1)', b: function (n) { return 1 / (2 * n - 1); }, L: PI / 4, y: [-0.1, 1.15], Ln: 'π/4' }
  };
  GeoWidget.register('ch07_dan_dau', function (ui, el) {
    var st = { k: 'h', n: 6, eps: 0.05 };
    var cur = function () { return SETS[st.k]; };
    var S = [0], B1 = [0], pts = [];
    function calc() { var b = cur().b; S = [0]; B1 = [0]; for (var k = 1; k <= NMAX + 1; k++) { B1[k] = b(k); S[k] = S[k - 1] + (k % 2 ? 1 : -1) * B1[k]; } }
    calc();
    var sel = ui.select({ label: 'Chuỗi đan dấu', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].t]; }), onChange: function (x) { st.k = x; calc(); B.build(draw); refresh(); } });
    var sN = ui.slider({ label: 'Số số hạng n', min: 1, max: NMAX, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); upd(); } });
    var grp = ui.group('Sai số cho phép ε (nhập số)');
    var nE = ui.number({ label: 'ε', value: st.eps, min: 0.000001, max: 1, step: 0.001, onChange: function (x) { st.eps = Math.max(1e-6, x); refresh(); } }, grp);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = 6; st.eps = 0.05; sN.set(6); nE.value = 0.05; upd(); }, 'btn secondary');
    var out = ui.readout([['sn', 'Sₙ'], ['sn1', 'Sₙ₊₁'], ['bound', 'Chặn sai số aₙ₊₁'], ['real', 'Sai số thật |tổng − Sₙ|'], ['L', 'Tổng chuỗi'], ['need', 'n nhỏ nhất để aₙ₊₁ < ε']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 1.15, NMAX + 1.5, -0.1], axis: true, grid: true, keepAspect: false, aria: 'Tổng riêng của chuỗi đan dấu dao động hai bên tổng' });
    function need() { for (var n = 1; n <= NMAX; n++) if (B1[n + 1] < st.eps) return n; return null; }
    function refresh() {
      var s = cur(), n = st.n, nd = need();
      out('sn', F(S[n], 6)); out('sn1', F(S[n + 1], 6)); out('bound', F(B1[n + 1], 6));
      out('real', F(Math.abs(s.L - S[n]), 6)); out('L', F(s.L, 6) + ' (= ' + s.Ln + ')');
      out('need', nd == null ? 'lớn hơn ' + NMAX + ' (thu nhỏ ε hoặc đổi chuỗi)' : String(nd));
    }
    function upd() { for (var k = 1; k <= NMAX; k++) if (pts[k]) pts[k].setAttribute({ visible: k <= st.n }); if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      var s = cur();
      board.create('line', [[0, s.L], [1, s.L]], { strokeColor: C.green, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('text', [NMAX * 0.6, s.L + 0.05, 'tổng = ' + F(s.L, 4)], { strokeColor: C.green, fixed: true, fontSize: 14 });
      var band = board.create('curve', [[], []], { strokeWidth: 0, fillColor: C.orange, fillOpacity: 0.3, highlight: false, fixed: true });
      band.updateDataArray = function () { var a = S[st.n], b = S[st.n + 1]; this.dataX = [0, NMAX + 1, NMAX + 1, 0, 0]; this.dataY = [a, a, b, b, a]; };
      var path = board.create('curve', [[], []], { strokeColor: C.blue, strokeWidth: 1.2, dash: 1, highlight: false, fixed: true });
      path.updateDataArray = function () { var X = [], Y = []; for (var k = 1; k <= st.n; k++) { X.push(k); Y.push(S[k]); } this.dataX = X; this.dataY = Y; };
      pts = [];
      for (var k = 1; k <= NMAX; k++) pts[k] = board.create('point', [k, S[k]], { size: 3, fillColor: C.blue, strokeColor: C.blue, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
      board.create('point', [function () { return st.n; }, function () { return S[st.n]; }], { size: 6, fillColor: C.red, strokeColor: C.red, withLabel: false, fixed: true, highlight: false });
      board.create('point', [function () { return st.n + 1; }, function () { return S[st.n + 1]; }], { size: 5, face: 'cross', fillColor: C.orange, strokeColor: C.orange, withLabel: false, fixed: true, highlight: false });
      board.create('text', [NMAX * 0.35, 1.08, 'dải cam: từ Sₙ đến Sₙ₊₁ luôn chứa tổng'], { strokeColor: C.orange, fixed: true, fontSize: 14 });
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, S: S[st.n], L: cur().L }; };
  });
})();
