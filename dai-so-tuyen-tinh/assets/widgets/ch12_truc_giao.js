/* ch12_truc_giao.js — Biến đổi x → Mx trong mặt phẳng: ma trận trực giao giữ độ dài và góc, ma trận thường thì không. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(Math.abs(x) < 0.005 ? 0 : x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function len(v) { return Math.hypot(v[0], v[1]); }
  function ang(a, b) {
    var n = len(a) * len(b); if (!n) return null;
    return Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / n))) * 180 / Math.PI;
  }
  var SHAPE = [[0, 0], [1, 0], [1, 0.4], [0.4, 0.4], [0.4, 0.9], [0.9, 0.9], [0.9, 1.3], [0.4, 1.3], [0.4, 2], [0, 2]];

  GeoWidget.register('ch12_truc_giao', function (ui, el) {
    var st = { mode: 'rot', t: 60, M: [[1, 1], [0, 1]], a: [3, 1], b: [1, 2] };
    function matrix() {
      var t = st.t * Math.PI / 180;
      if (st.mode === 'rot') return [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]];
      if (st.mode === 'ref') return [[Math.cos(2 * t), Math.sin(2 * t)], [Math.sin(2 * t), -Math.cos(2 * t)]];
      return st.M;
    }
    function ap(v) { var M = matrix(); return [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]]; }
    var sel = ui.select({ label: 'Loại ma trận', value: st.mode, options: [['rot', 'Quay góc θ'], ['ref', 'Đối xứng qua đường thẳng góc θ'], ['free', 'Tự nhập ma trận']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var sl = ui.slider({ label: 'Góc θ (độ)', min: -180, max: 180, step: 1, value: st.t, decimals: 0, onInput: function (v) { st.t = v; if (B) B.board.update(); refresh(); } });
    var mi = LA.matrixInput(ui, { label: 'Ma trận $M$', value: st.M, onChange: function (M) { st.M = LA.num(M); B.build(draw); } });
    var mbox = ui.side.querySelector('.la-mat').parentNode;
    var inp = [];
    ['a', 'b'].forEach(function (key) {
      var g = ui.group('Vectơ ' + key + (key === 'a' ? ' (xanh dương)' : ' (cam)'));
      [0, 1].forEach(function (i) { inp.push([key, i, ui.number({ label: 'Thành phần ' + (i + 1), value: st[key][i], min: -4, max: 4, step: 0.5, onChange: function (v) { st[key][i] = v; B.build(draw); } }, g)]); });
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.mode = 'rot'; st.t = 60; st.M = [[1, 1], [0, 1]]; st.a = [3, 1]; st.b = [1, 2]; sel.value = 'rot'; sl.set(60); mi.set(st.M); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['a', '‖a‖ → ‖Ma‖'], ['b', '‖b‖ → ‖Mb‖'], ['g', 'Góc (a, b) → góc (Ma, Mb)'], ['d', 'det M'], ['k', 'M trực giao?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 5.4, 6, -3.8], axis: true, grid: true, aria: 'Hai vectơ và chữ F trước và sau biến đổi' });
    var P = LA.panel(ui);

    function refresh() {
      inp.forEach(function (q) { if (document.activeElement !== q[2]) { q[2].value = st[q[0]][q[1]]; q[2].classList.remove('invalid'); } });
      sl.input.closest('.ctl').style.display = st.mode === 'free' ? 'none' : '';
      mbox.style.display = st.mode === 'free' ? '' : 'none';
      var M = matrix(), A = ap(st.a), Bv = ap(st.b);
      var G = [[0, 0], [0, 0]];
      for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) G[i][j] = Math.round((M[0][i] * M[0][j] + M[1][i] * M[1][j]) * 1e6) / 1e6;
      var ok = Math.abs(G[0][0] - 1) < 1e-4 && Math.abs(G[1][1] - 1) < 1e-4 && Math.abs(G[0][1]) < 1e-4;
      var g0 = ang(st.a, st.b), g1 = ang(A, Bv);
      out('a', f(len(st.a)) + ' → ' + f(len(A))); out('b', f(len(st.b)) + ' → ' + f(len(Bv)));
      out('g', (g0 == null ? '—' : f(g0) + '°') + ' → ' + (g1 == null ? '—' : f(g1) + '°'));
      out('d', f(M[0][0] * M[1][1] - M[0][1] * M[1][0])); out('k', ok ? 'Có' : 'Không');
      var d = st.mode === 'free' ? undefined : 2;
      var show = M.map(function (r) { return r.map(function (v) { return Math.round(v * 100) / 100; }); });
      P('$$M ' + (st.mode === 'free' ? '=' : '\\approx') + ' ' + LA.texM(show, { dec: d }) + ',\\qquad M^TM = ' + LA.texM(G) + '$$');
    }
    function draw(board, C) {
      function pt(fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
      function lbl(fn, s, color) { board.create('text', [function () { var v = fn(), n = len(v) || 1; return v[0] * (1 + 0.45 / n); }, function () { var v = fn(), n = len(v) || 1; return v[1] * (1 + 0.45 / n); }, s], { color: color, fixed: true, anchorX: 'middle', fontSize: 15 }); }
      var O = pt(function () { return [0, 0]; });
      board.create('polygon', SHAPE.map(function (q) { return pt(function () { return q; }); }), { fillColor: C.muted, fillOpacity: 0.18, borders: { strokeColor: C.muted, strokeWidth: 1, dash: 2, highlight: false }, vertices: { visible: false }, highlight: false, withLabel: false, fixed: true });
      board.create('polygon', SHAPE.map(function (q) { return pt(function () { return ap(q); }); }), { fillColor: C.purple, fillOpacity: 0.3, borders: { strokeColor: C.purple, strokeWidth: 1.5, highlight: false }, vertices: { visible: false }, highlight: false, withLabel: false, fixed: true });
      ['a', 'b'].forEach(function (key) {
        var col = key === 'a' ? C.blue : C.orange;
        var p = board.create('point', st[key].slice(), { name: '', size: 4, color: col, withLabel: false });
        p.on('drag', function () { st[key] = [r1(p.X()), r1(p.Y())]; p.setPosition(JXG.COORDS_BY_USER, st[key]); board.update(); refresh(); });
        LA.arrow(board, O, p, col, { strokeWidth: 2, dash: 2 });
        var img = function () { return ap(st[key]); };
        LA.arrow(board, O, pt(img), col, { strokeWidth: 4 });
        lbl(function () { return st[key]; }, key, col); lbl(img, 'M' + key, col);
      });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
