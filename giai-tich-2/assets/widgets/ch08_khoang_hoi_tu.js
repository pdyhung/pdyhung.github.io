/* ch08_khoang_hoi_tu — chuỗi lũy thừa Σ cₙ(x − c)ⁿ: bán kính, khoảng hội tụ, tổng riêng trong/ngoài khoảng. */
(function () {
  'use strict';
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 4 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  var SER = {
    geo: { t: 'Σ uⁿ (n ≥ 0)', c: function () { return 1; }, n0: 0, R: 1, ep: [false, false], sum: function (u) { return 1 / (1 - u); } },
    harm: { t: 'Σ uⁿ/n (n ≥ 1)', c: function (n) { return 1 / n; }, n0: 1, R: 1, ep: [true, false], sum: function (u) { return -Math.log(1 - u); } },
    sq: { t: 'Σ uⁿ/n² (n ≥ 1)', c: function (n) { return 1 / (n * n); }, n0: 1, R: 1, ep: [true, true], sum: null },
    two: { t: 'Σ uⁿ/(n·2ⁿ) (n ≥ 1)', c: function (n) { return 1 / (n * Math.pow(2, n)); }, n0: 1, R: 2, ep: [true, false], sum: function (u) { return -Math.log(1 - u / 2); } },
    fac: { t: 'Σ uⁿ/n! (n ≥ 0)', c: function (n) { return 1 / fact(n); }, n0: 0, R: Infinity, ep: null, sum: Math.exp },
    bad: { t: 'Σ n!·uⁿ (n ≥ 0)', c: fact, n0: 0, R: 0, ep: null, sum: null }
  };
  var IV = { geo: ['(', ')'], harm: ['[', ')'], sq: ['[', ']'], two: ['[', ')'] };
  GeoWidget.register('ch08_khoang_hoi_tu', function (ui, el) {
    var st = { k: 'geo', c: 0, x: 0.5, N: 6 };
    var cur = function () { return SER[st.k]; };
    function S(x, N) { var s = 0, u = x - st.c, pw = Math.pow(u, cur().n0), n0 = cur().n0; for (var n = n0; n <= N; n++) { s += cur().c(n) * pw; pw *= u; } return s; }
    function status() {
      var s = cur(), u = Math.abs(st.x - st.c), R = s.R;
      if (u < 1e-12) return 'Hội tụ (x = tâm)';
      if (R === Infinity) return 'Hội tụ tuyệt đối (R = ∞)';
      if (R === 0) return 'Phân kì (R = 0)';
      if (Math.abs(u - R) < 1e-9) return (st.x > st.c ? s.ep[1] : s.ep[0]) ? 'Hội tụ tại đầu mút' : 'Phân kì tại đầu mút';
      return u < R ? 'Hội tụ tuyệt đối (trong khoảng)' : 'Phân kì (ngoài khoảng)';
    }
    var sel = ui.select({ label: 'Chuỗi lũy thừa (u = x − c)', value: st.k, options: Object.keys(SER).map(function (k) { return [k, SER[k].t]; }), onChange: function (v) { st.k = v; upd(); } });
    var grp = ui.group('Tâm, điểm x và số số hạng (nhập số)');
    var nc = ui.number({ label: 'Tâm c', value: st.c, min: -4, max: 4, step: 0.1, onChange: function (v) { st.c = v; upd(); } }, grp);
    var nx = ui.number({ label: 'Điểm x', value: st.x, min: -7, max: 7, step: 0.05, onChange: function (v) { st.x = v; sx.set(v); upd(); } }, grp);
    var sx = ui.slider({ label: 'Kéo điểm x', min: -7, max: 7, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = v; nx.value = +v.toFixed(3); upd(); } });
    var sN = ui.slider({ label: 'Số số hạng (bậc N)', min: 1, max: 30, step: 1, value: st.N, decimals: 0, onInput: function (v) { st.N = Math.round(v); upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = 'geo'; sel.value = 'geo'; st.c = 0; st.x = 0.5; st.N = 6; nc.value = 0; nx.value = 0.5; sx.set(0.5); sN.set(6); upd(); }, 'btn secondary');
    var out = ui.readout([['R', 'Bán kính hội tụ R'], ['iv', 'Khoảng hội tụ'], ['u', '|x − c| / R'], ['st', 'Kết luận tại x'], ['sn', 'Tổng riêng Sₙ(x)'], ['sum', 'Tổng thật S(x)'], ['err', 'Chênh lệch |S − Sₙ|']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị tổng riêng của chuỗi lũy thừa và khoảng hội tụ trên trục hoành' });
    var gX = null;
    function refresh() {
      var s = cur(), R = s.R;
      out('R', R === Infinity ? '∞' : F(R, 3)); out('iv', R === Infinity ? '(−∞; +∞)' : R === 0 ? '{' + F(st.c, 2) + '}' : IV[st.k][0] + F(st.c - R, 3) + '; ' + F(st.c + R, 3) + IV[st.k][1]);
      out('u', R === Infinity ? '0' : R === 0 ? '∞' : F(Math.abs(st.x - st.c) / R, 4)); out('st', status());
      var sn = S(st.x, st.N); out('sn', F(sn, 5));
      var inside = R === Infinity || Math.abs(st.x - st.c) < R - 1e-9 || (Math.abs(Math.abs(st.x - st.c) - R) < 1e-9 && s.ep && (st.x > st.c ? s.ep[1] : s.ep[0]));
      var tot = s.sum && Math.abs(st.x - st.c) < (R === Infinity ? 1e9 : R) - 1e-9 ? s.sum(st.x - st.c) : (s.sum && R === Infinity ? s.sum(st.x - st.c) : null);
      out('sum', tot == null ? (inside ? 'không có công thức gọn' : '—') : F(tot, 5));
      out('err', tot == null ? '—' : F(Math.abs(tot - sn), 5));
    }
    function upd() { if (B && B.board) { if (gX) gX.moveTo([st.x, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { var s = cur(); if (!s.sum) return NaN; var u = x - st.c; return (s.R === Infinity || Math.abs(u) < s.R) ? s.sum(u) : NaN; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return S(x, st.N); }], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true });
      board.create('segment', [[function () { var R = cur().R; return st.c - Math.min(R, 40); }, 0], [function () { var R = cur().R; return st.c + Math.min(R, 40); }, 0]], { strokeColor: C.green, strokeWidth: 7, highlight: false, fixed: true, strokeOpacity: 0.55 });
      board.create('point', [function () { return st.c; }, 0], { size: 4, color: C.purple, name: 'c', fixed: true, highlight: false, label: { offset: [-4, -18] } });
      board.create('segment', [[function () { return st.x; }, 0], [function () { return st.x; }, function () { return S(st.x, st.N); }]], { strokeColor: C.red, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      gX = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [4, 14] } });
      gX.on('drag', function () { st.x = Math.max(-7, Math.min(7, gX.X())); nx.value = +st.x.toFixed(3); sx.set(st.x); board.update(); refresh(); });
      gX.on('up', upd);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, status: status(), S: S(st.x, st.N) }; };
  });
})();
