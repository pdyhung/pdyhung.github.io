/* ch08_maclaurin — tổng riêng của chuỗi Maclaurin của eˣ, sin x, cos x: số hạng, sai số, đồ thị. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 4 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  var FN = {
    exp: { t: 'f(x) = eˣ', f: Math.exp, d: function (k, a) { return Math.exp(a); }, lo: -4, hi: 4, xlo: -6, xhi: 6 },
    sin: { t: 'f(x) = sin x', f: Math.sin, d: function (k, a) { return Math.sin(a + k * PI / 2); }, lo: -4, hi: 4, xlo: -6, xhi: 6 },
    cos: { t: 'f(x) = cos x', f: Math.cos, d: function (k, a) { return Math.cos(a + k * PI / 2); }, lo: -4, hi: 4, xlo: -6, xhi: 6 },
    ln: { t: 'f(x) = ln(1 + x)', f: function (x) { return Math.log(1 + x); }, d: function (k, a) { return k === 0 ? Math.log(1 + a) : (k % 2 ? 1 : -1) * fact(k - 1) / Math.pow(1 + a, k); }, lo: -0.9, hi: 3, xlo: -0.95, xhi: 6 },
    geo: { t: 'f(x) = 1/(1 − x)', f: function (x) { return 1 / (1 - x); }, d: function (k, a) { return fact(k) / Math.pow(1 - a, k); }, lo: -3, hi: 0.9, xlo: -5, xhi: 5 }
  };
  function selOpts() { return Object.keys(FN).map(function (k) { return [k, FN[k].t]; }); }

  var MS = {
    exp: { t: 'eˣ = Σ xⁿ/n!', f: Math.exp, term: function (k, x) { return Math.pow(x, k) / fact(k); } },
    sin: { t: 'sin x = Σ (−1)ⁿ x²ⁿ⁺¹/(2n+1)!', f: Math.sin, term: function (k, x) { return (k % 2 ? -1 : 1) * Math.pow(x, 2 * k + 1) / fact(2 * k + 1); } },
    cos: { t: 'cos x = Σ (−1)ⁿ x²ⁿ/(2n)!', f: Math.cos, term: function (k, x) { return (k % 2 ? -1 : 1) * Math.pow(x, 2 * k) / fact(2 * k); } }
  };
  GeoWidget.register('ch08_maclaurin', function (ui, el) {
    var st = { k: 'exp', N: 4, x: 1 };
    var cur = function () { return MS[st.k]; };
    function S(x, N) { var s = 0; for (var k = 0; k < N; k++) s += cur().term(k, x); return s; }
    function need(x) { var f = cur().f(x); for (var N = 1; N <= 60; N++) if (Math.abs(f - S(x, N)) < 1e-6) return N; return '> 60'; }
    var sel = ui.select({ label: 'Chuỗi Maclaurin', value: st.k, options: Object.keys(MS).map(function (k) { return [k, MS[k].t]; }), onChange: function (v) { st.k = v; upd(); } });
    var sN = ui.slider({ label: 'Số hạng N (khác 0)', min: 1, max: 12, step: 1, value: st.N, decimals: 0, onInput: function (v) { st.N = Math.round(v); upd(); } });
    var sX = ui.slider({ label: 'Điểm x (điểm cam)', min: -8, max: 8, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = 'exp'; sel.value = 'exp'; st.N = 4; st.x = 1; sN.set(4); sX.set(1); upd(); }, 'btn secondary');
    var out = ui.readout([['tm', 'Ba số hạng đầu tại x'], ['last', 'Số hạng cuối'], ['sn', 'Tổng riêng Sₙ(x)'], ['fx', 'Giá trị đúng f(x)'], ['err', 'Sai số |f(x) − Sₙ(x)|'], ['need', 'Số hạng cần để sai số < 10⁻⁶']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 5, 8, -5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và tổng riêng của chuỗi Maclaurin' });
    var gX = null;
    function refresh() {
      var t = []; for (var k = 0; k < Math.min(3, st.N); k++) t.push(F(cur().term(k, st.x), 5));
      out('tm', t.join('; ')); out('last', F(cur().term(st.N - 1, st.x), 6));
      out('sn', F(S(st.x, st.N), 6)); out('fx', F(cur().f(st.x), 6)); out('err', F(Math.abs(cur().f(st.x) - S(st.x, st.N)), 6)); out('need', String(need(st.x)));
    }
    function upd() { if (B && B.board) { if (gX) gX.moveTo([st.x, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return cur().f(x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return S(x, st.N); }], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      board.create('segment', [[function () { return st.x; }, function () { return cur().f(st.x); }], [function () { return st.x; }, function () { return S(st.x, st.N); }]], { strokeColor: C.red, strokeWidth: 3, highlight: false, fixed: true });
      gX = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [4, 14] } });
      gX.on('drag', function () { st.x = Math.max(-8, Math.min(8, gX.X())); sX.set(st.x); board.update(); refresh(); });
      gX.on('up', upd);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, S: S(st.x, st.N), f: cur().f(st.x) }; };
  });
})();
