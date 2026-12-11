/* ch07_hinh_hoc — chuỗi hình học a + ar + ar² + …: nhập hoặc kéo số hạng đầu a và công bội r, xem các tổng riêng. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var NMAX = 30;
  GeoWidget.register('ch07_hinh_hoc', function (ui, el) {
    var st = { a: 1, r: 0.5, n: 6 };
    var term = function (k) { return st.a * Math.pow(st.r, k - 1); };
    var Sk = function (k) { return Math.abs(st.r - 1) < 1e-12 ? st.a * k : st.a * (1 - Math.pow(st.r, k)) / (1 - st.r); };
    var conv = function () { return Math.abs(st.r) < 1; };
    var L = function () { return st.a / (1 - st.r); };
    var pS = [], line = null, cur = null;
    var grp = ui.group('Số hạng đầu a và công bội r (nhập số hoặc kéo thanh trượt)');
    var sA = ui.slider({ label: 'Số hạng đầu a', min: -5, max: 5, step: 0.1, value: st.a, decimals: 1, onInput: function (x) { st.a = x; upd(true); } });
    var sR = ui.slider({ label: 'Công bội r', min: -1.3, max: 1.3, step: 0.01, value: st.r, decimals: 2, onInput: function (x) { st.r = x; upd(true); } });
    var sN = ui.slider({ label: 'Số số hạng n', min: 1, max: NMAX, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); upd(false); } });
    var row = ui.row();
    ui.button(row, 'r = ½', function () { st.r = 0.5; sR.set(0.5); upd(true); }, 'chip');
    ui.button(row, 'r = −⅔', function () { st.r = -2 / 3; sR.set(st.r); upd(true); }, 'chip');
    ui.button(row, 'r = 1,1', function () { st.r = 1.1; sR.set(1.1); upd(true); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.a = 1; st.r = 0.5; st.n = 6; sA.set(1); sR.set(0.5); sN.set(6); upd(true); }, 'btn secondary');
    var out = ui.readout([['an', 'Số hạng aₙ = a·rⁿ⁻¹'], ['sn', 'Tổng riêng Sₙ'], ['L', 'Tổng chuỗi a/(1 − r)'], ['e', 'Sai số |tổng − Sₙ|'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 2, NMAX + 1.5, -0.3], axis: true, grid: true, keepAspect: false, aria: 'Các tổng riêng của chuỗi hình học và đường ngang tại tổng' });
    function fit() {
      var lo = 0, hi = 0, k, v;
      for (k = 1; k <= NMAX; k++) { v = Sk(k); lo = Math.min(lo, v); hi = Math.max(hi, v); }
      if (conv()) { lo = Math.min(lo, L()); hi = Math.max(hi, L()); }
      var pad = Math.max(0.3, (hi - lo) * 0.12);
      if (B && B.board) B.board.setBoundingBox([-1.5, hi + pad, NMAX + 1.5, lo - pad], false);
    }
    function refresh() {
      var n = st.n;
      out('an', F(term(n), 6)); out('sn', F(Sk(n), 6));
      out('L', conv() ? F(L(), 6) : 'không có (|r| ≥ 1)');
      out('e', conv() ? F(Math.abs(L() - Sk(n)), 6) : '—');
      out('kl', conv() ? 'hội tụ (|r| = ' + F(Math.abs(st.r), 2) + ' < 1)' : 'phân kỳ (|r| = ' + F(Math.abs(st.r), 2) + ' ≥ 1)');
    }
    function upd(refit) {
      if (refit) fit();
      if (B && B.board) {
        for (var k = 1; k <= NMAX; k++) if (pS[k]) { pS[k].setAttribute({ visible: k <= st.n }); pS[k].moveTo([k, Sk(k)]); }
        if (line) line.setAttribute({ visible: conv() });
        B.board.update();
      }
      refresh();
    }
    function draw(board, C) {
      pS = [];
      line = board.create('line', [[0, function () { return L(); }], [1, function () { return L(); }]], { strokeColor: C.green, strokeWidth: 2, dash: 2, fixed: true, highlight: false, visible: conv() });
      for (var k = 1; k <= NMAX; k++) pS[k] = board.create('point', [k, Sk(k)], { size: 3, fillColor: C.blue, strokeColor: C.blue, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
      board.create('point', [function () { return st.n; }, function () { return Sk(st.n); }], { size: 6, fillColor: C.red, strokeColor: C.red, withLabel: false, fixed: true, highlight: false });
      board.create('point', [function () { return st.n; }, function () { return term(st.n); }], { size: 4, fillColor: C.orange, strokeColor: C.orange, withLabel: false, fixed: true, highlight: false });
      board.create('text', [function () { return NMAX * 0.5; }, function () { return conv() ? L() : 0; }, function () { return conv() ? 'tổng = ' + F(L(), 4) : ''; }], { strokeColor: C.green, fixed: true, fontSize: 14, anchorY: 'bottom' });
    }
    B.build(draw); fit(); upd(false);
    el.__debug = function () { return { st: st, S: Sk(st.n), L: conv() ? L() : null }; };
  });
})();
