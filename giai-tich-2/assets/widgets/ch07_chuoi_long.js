/* ch07_chuoi_long — chuỗi lồng (tổng riêng rút gọn được) và tiêu chuẩn số hạng thứ n: so sánh aₙ với Sₙ. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var NMAX = 40;
  var SETS = {
    t1: { t: 'Σ 1/(n(n+1))', a: function (n) { return 1 / (n * (n + 1)); }, L: 1, y: [-0.15, 1.3], f: 'Sₙ = 1 − 1/(n+1)', lim: '0' },
    t2: { t: 'Σ 1/(n(n+2))', a: function (n) { return 1 / (n * (n + 2)); }, L: 0.75, y: [-0.15, 1], f: 'Sₙ = 3/4 − ½(1/(n+1) + 1/(n+2))', lim: '0' },
    t3: { t: 'Σ ln(1 + 1/n)', a: function (n) { return Math.log(1 + 1 / n); }, L: null, y: [-0.4, 4.2], f: 'Sₙ = ln(n+1)', lim: '0 (nhưng chuỗi phân kỳ)' },
    t4: { t: 'Σ (√(n+1) − √n)', a: function (n) { return Math.sqrt(n + 1) - Math.sqrt(n); }, L: null, y: [-0.5, 6], f: 'Sₙ = √(n+1) − 1', lim: '0 (nhưng chuỗi phân kỳ)' },
    t5: { t: 'Σ n/(n+1)', a: function (n) { return n / (n + 1); }, L: null, y: [-3, 42], f: 'Sₙ = n − (1/2 + … + 1/(n+1))', lim: '1 ≠ 0' }
  };
  GeoWidget.register('ch07_chuoi_long', function (ui, el) {
    var st = { k: 't1', n: 8 };
    var cur = function () { return SETS[st.k]; };
    var S = [0], A = [0], pS = [], pA = [];
    function calc() { var a = cur().a; S = [0]; A = [0]; for (var k = 1; k <= NMAX; k++) { A[k] = a(k); S[k] = S[k - 1] + A[k]; } }
    calc();
    var sel = ui.select({ label: 'Chuỗi', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].t]; }), onChange: function (x) { st.k = x; calc(); fit(); B.build(draw); refresh(); } });
    var sN = ui.slider({ label: 'Số số hạng n', min: 1, max: NMAX, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); upd(); } });
    var row = ui.row();
    ui.button(row, '− 1', function () { st.n = Math.max(1, st.n - 1); sN.set(st.n); upd(); }, 'chip');
    ui.button(row, '+ 1', function () { st.n = Math.min(NMAX, st.n + 1); sN.set(st.n); upd(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.n = 8; sN.set(st.n); upd(); }, 'btn secondary');
    var out = ui.readout([['a', 'Số hạng aₙ'], ['s', 'Tổng riêng Sₙ'], ['f', 'Công thức rút gọn'], ['lim', 'lim aₙ'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, cur().y[1], NMAX + 1.5, cur().y[0]], axis: true, grid: true, keepAspect: false, aria: 'Tổng riêng và số hạng của các chuỗi lồng, so với giới hạn của số hạng' });
    function fit() { if (B && B.board) B.board.setBoundingBox([-1.5, cur().y[1], NMAX + 1.5, cur().y[0]], false); }
    function refresh() { var s = cur(), n = st.n; out('a', F(A[n], 6)); out('s', F(S[n], 6)); out('f', s.f); out('lim', s.lim); out('kl', s.L != null ? 'hội tụ, tổng = ' + F(s.L, 4) : (st.k === 't5' ? 'phân kỳ theo tiêu chuẩn số hạng thứ n' : 'phân kỳ (Sₙ không bị chặn)')); }
    function upd() { for (var k = 1; k <= NMAX; k++) { if (pS[k]) pS[k].setAttribute({ visible: k <= st.n }); if (pA[k]) pA[k].setAttribute({ visible: k <= st.n }); } if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      var s = cur(), y0 = s.y[0], y1 = s.y[1], h = y1 - y0;
      if (s.L != null) {
        board.create('line', [[0, s.L], [1, s.L]], { strokeColor: C.green, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
        board.create('text', [NMAX * 0.55, s.L + h * 0.04, 'tổng = ' + F(s.L, 4)], { strokeColor: C.green, fixed: true, fontSize: 14 });
      }
      pS = []; pA = [];
      for (var k = 1; k <= NMAX; k++) {
        pA[k] = board.create('point', [k, A[k]], { size: 2, fillColor: C.orange, strokeColor: C.orange, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
        pS[k] = board.create('point', [k, S[k]], { size: 3, fillColor: C.blue, strokeColor: C.blue, withLabel: false, fixed: true, highlight: false, visible: k <= st.n });
      }
      board.create('point', [function () { return st.n; }, function () { return S[st.n]; }], { size: 6, fillColor: C.red, strokeColor: C.red, withLabel: false, fixed: true, highlight: false });
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, S: S[st.n], a: A[st.n] }; };
  });
})();
