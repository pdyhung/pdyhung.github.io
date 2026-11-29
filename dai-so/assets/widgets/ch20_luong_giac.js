(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function cl(v) { v = Math.round(v * 1e6) / 1e6; return v || 0; }
  function cs(a, b) {
    a = cl(a); b = cl(b);
    if (b === 0) return f(a);
    var bs = (Math.abs(b) === 1 ? '' : f(Math.abs(b))) + 'i';
    if (a === 0) return (b < 0 ? '−' : '') + bs;
    return f(a) + (b < 0 ? ' − ' : ' + ') + bs;
  }
  function vec(board, x, y, col, lab, w) {
    if (x === 0 && y === 0) return;
    board.create('arrow', [[0, 0], [x, y]], { strokeColor: col, strokeWidth: w || 3, highlight: false, fixed: true });
    board.create('point', [x, y], { name: '', size: 3, color: col, fixed: true, highlight: false });
    if (lab) board.create('text', [x + 0.25, y + 0.25, lab], { strokeColor: col, fontSize: 14, fixed: true, highlight: false });
  }
  function seg(board, p, q, col, dash) {
    board.create('segment', [p, q], { strokeColor: col, strokeWidth: 1.5, dash: dash === undefined ? 2 : dash, highlight: false, fixed: true, straightFirst: false, straightLast: false });
  }
  var RD = Math.PI / 180;
  function nd(g) { g = g % 360; return g < 0 ? g + 360 : g; }
  GeoWidget.register('ch20_luong_giac', function (ui, el) {
    var D = { r1: 2, p1: 30, r2: 1.5, p2: 60, n: 3 }, st = { r1: D.r1, p1: D.p1, r2: D.r2, p2: D.p2, n: D.n };
    var s1 = ui.slider({ label: 'z₁: môđun r₁', min: 0.5, max: 3, step: 0.5, value: st.r1, decimals: 1, onInput: function (v) { st.r1 = v; upd(); } });
    var s2 = ui.slider({ label: 'z₁: argument φ₁', min: 0, max: 360, step: 15, value: st.p1, decimals: 0, unit: '°', onInput: function (v) { st.p1 = v; upd(); } });
    var s3 = ui.slider({ label: 'z₂: môđun r₂', min: 0.5, max: 3, step: 0.5, value: st.r2, decimals: 1, onInput: function (v) { st.r2 = v; upd(); } });
    var s4 = ui.slider({ label: 'z₂: argument φ₂', min: 0, max: 360, step: 15, value: st.p2, decimals: 0, unit: '°', onInput: function (v) { st.p2 = v; upd(); } });
    var s5 = ui.slider({ label: 'Số mũ n (z₁ⁿ)', min: 1, max: 6, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.r1 = D.r1; st.p1 = D.p1; st.r2 = D.r2; st.p2 = D.p2; st.n = D.n; s1.set(D.r1); s2.set(D.p1); s3.set(D.r2); s4.set(D.p2); s5.set(D.n); upd(); }, 'btn secondary');
    var out = ui.readout([['z1', 'z₁ = r₁(cos φ₁ + i sin φ₁)'], ['z2', 'z₂ = r₂(cos φ₂ + i sin φ₂)'], ['tp', 'Tích: môđun r₁r₂, argument φ₁ + φ₂'], ['tr', 'Tích z₁z₂ dạng a + bi'], ['qp', 'Thương: môđun r₁ : r₂, argument φ₁ − φ₂'], ['qr', 'Thương z₁ : z₂ dạng a + bi'], ['pw', 'z₁ⁿ: môđun r₁ⁿ, argument nφ₁'], ['pr', 'z₁ⁿ dạng a + bi']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Nhân, chia và lũy thừa số phức dạng lượng giác' });
    function P(r, g) { return [r * Math.cos(g * RD), r * Math.sin(g * RD)]; }
    function refresh() {
      var z1 = P(st.r1, st.p1), z2 = P(st.r2, st.p2), t = P(st.r1 * st.r2, st.p1 + st.p2), q = P(st.r1 / st.r2, st.p1 - st.p2), w = P(Math.pow(st.r1, st.n), st.n * st.p1);
      out('z1', cs(z1[0], z1[1]) + '  (r = ' + f(st.r1) + ', φ = ' + f(st.p1) + '°)'); out('z2', cs(z2[0], z2[1]) + '  (r = ' + f(st.r2) + ', φ = ' + f(st.p2) + '°)');
      out('tp', f(st.r1 * st.r2) + ' và ' + f(nd(st.p1 + st.p2)) + '°'); out('tr', cs(t[0], t[1]));
      out('qp', f(st.r1 / st.r2) + ' và ' + f(nd(st.p1 - st.p2)) + '°'); out('qr', cs(q[0], q[1]));
      out('pw', f(Math.pow(st.r1, st.n)) + ' và ' + f(nd(st.n * st.p1)) + '°'); out('pr', cs(w[0], w[1]));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      board.create('circle', [[0, 0], 1], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      var z1 = P(st.r1, st.p1), z2 = P(st.r2, st.p2), t = P(st.r1 * st.r2, st.p1 + st.p2), q = P(st.r1 / st.r2, st.p1 - st.p2), w = P(Math.pow(st.r1, st.n), st.n * st.p1);
      vec(board, z1[0], z1[1], C.blue, 'z₁', 3); vec(board, z2[0], z2[1], C.orange, 'z₂', 3);
      vec(board, t[0], t[1], C.green, 'z₁z₂', 2); vec(board, q[0], q[1], C.purple, 'z₁ : z₂', 2);
      board.create('point', [w[0], w[1]], { name: '', size: 4, color: C.red, fixed: true, highlight: false });
      board.create('text', [w[0] + 0.25, w[1] - 0.6, 'z₁^' + st.n], { strokeColor: C.red, fontSize: 13, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
