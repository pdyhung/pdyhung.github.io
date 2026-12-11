/* ch08_lagrange — sai số Lagrange: dải ± R(t) quanh đa thức Taylor, so với sai số thật. */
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

  GeoWidget.register('ch08_lagrange', function (ui, el) {
    var st = { k: 'exp', n: 2, a: 0, x: 1 };
    var cur = function () { return FN[st.k]; };
    function coef(k) { return cur().d(k, st.a) / fact(k); }
    function P(x) { var s = 0, u = x - st.a, pw = 1; for (var k = 0; k <= st.n; k++) { s += coef(k) * pw; pw *= u; } return s; }
    function Mmax(t) { var lo = Math.min(st.a, t), hi = Math.max(st.a, t), m = 0; for (var i = 0; i <= 60; i++) { var z = lo + (hi - lo) * i / 60; m = Math.max(m, Math.abs(cur().d(st.n + 1, z))); } return m; }
    function Rb(t) { return Mmax(t) * Math.pow(Math.abs(t - st.a), st.n + 1) / fact(st.n + 1); }
    function clampA(v) { return Math.max(cur().lo, Math.min(cur().hi, v)); }
    function clampX(v) { return Math.max(cur().xlo, Math.min(cur().xhi, v)); }
    var opts = selOpts().filter(function (o) { return o[0] !== 'geo' && o[0] !== 'cos'; });
    var sel = ui.select({ label: 'Hàm số', value: st.k, options: opts, onChange: function (v) { st.k = v; st.a = clampA(0); st.x = clampX(st.a + 1); sync(); upd(); } });
    var sN = ui.slider({ label: 'Bậc n', min: 0, max: 10, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); upd(); } });
    var sA = ui.slider({ label: 'Tâm a (điểm xanh lá)', min: -3, max: 3, step: 0.05, value: st.a, decimals: 2, onInput: function (v) { st.a = clampA(v); upd(); } });
    var sX = ui.slider({ label: 'Điểm x (điểm cam)', min: -5, max: 5, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = clampX(v); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = 'exp'; sel.value = 'exp'; st.n = 2; st.a = 0; st.x = 1; sync(); upd(); }, 'btn secondary');
    var out = ui.readout([['M', 'M = max |f⁽ⁿ⁺¹⁾| giữa a và x'], ['R', 'Cận Lagrange M·|x − a|ⁿ⁺¹/(n+1)!'], ['err', 'Sai số thật |f(x) − Pₙ(x)|'], ['ok', 'Cận có đúng không?'], ['pn', 'Pₙ(x)'], ['fx', 'f(x)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 5, 6, -5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số, đa thức Taylor và dải sai số Lagrange' });
    var gA = null, gX = null;
    function sync() { sN.set(st.n); sA.set(st.a); sX.set(st.x); }
    function refresh() {
      var f = cur().f(st.x), p = P(st.x), e = Math.abs(f - p), R = Rb(st.x);
      out('M', F(Mmax(st.x), 5)); out('R', F(R, 6)); out('err', F(e, 6)); out('ok', e <= R + 1e-12 ? 'Đúng: sai số ≤ cận' : 'Sai (kiểm tra lại)');
      out('pn', F(p, 6)); out('fx', F(f, 6));
    }
    function upd() { if (B && B.board) { if (gA) gA.moveTo([st.a, 0]); if (gX) gX.moveTo([st.x, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return P(x) + Rb(x); }], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return P(x) - Rb(x); }], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return cur().f(x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return P(x); }], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      board.create('segment', [[function () { return st.x; }, function () { return P(st.x) - Rb(st.x); }], [function () { return st.x; }, function () { return P(st.x) + Rb(st.x); }]], { strokeColor: C.green, strokeWidth: 4, highlight: false, fixed: true });
      board.create('segment', [[function () { return st.x; }, function () { return cur().f(st.x); }], [function () { return st.x; }, function () { return P(st.x); }]], { strokeColor: C.red, strokeWidth: 3, highlight: false, fixed: true });
      var xa = board.defaultAxes.x;
      gA = board.create('glider', [st.a, 0, xa], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -18] } });
      gX = board.create('glider', [st.x, 0, xa], { name: 'x', size: 5, color: C.orange, label: { offset: [4, 14] } });
      gA.on('drag', function () { st.a = clampA(gA.X()); st.x = clampX(st.x); sync(); board.update(); refresh(); });
      gX.on('drag', function () { st.x = clampX(gX.X()); sync(); board.update(); refresh(); });
      gA.on('up', upd); gX.on('up', upd);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, R: Rb(st.x), err: Math.abs(cur().f(st.x) - P(st.x)) }; };
  });
})();
