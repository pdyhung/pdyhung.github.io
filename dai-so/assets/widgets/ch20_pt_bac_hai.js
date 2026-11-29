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
  GeoWidget.register('ch20_pt_bac_hai', function (ui, el) {
    var D = { a: 1, b: 2, c: 5 }, st = { a: D.a, b: D.b, c: D.c };
    var s1 = ui.slider({ label: 'Hệ số a (khác 0)', min: -3, max: 3, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; upd(); } });
    var s2 = ui.slider({ label: 'Hệ số b', min: -8, max: 8, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; upd(); } });
    var s3 = ui.slider({ label: 'Hệ số c', min: -8, max: 8, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.c = D.c; s1.set(D.a); s2.set(D.b); s3.set(D.c); upd(); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['dl', 'Δ = b² − 4ac'], ['loai', 'Loại nghiệm'], ['x1', 'x₁'], ['x2', 'x₂'], ['tong', 'x₁ + x₂  so với  −b : a'], ['tich', 'x₁·x₂  so với  c : a']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Nghiệm của phương trình bậc hai trong mặt phẳng phức' });
    function roots() {
      var a = st.a, b = st.b, c = st.c, dl = b * b - 4 * a * c;
      if (a === 0) return null;
      if (dl >= 0) { var s = Math.sqrt(dl); return { dl: dl, r: [[(-b + s) / (2 * a), 0], [(-b - s) / (2 * a), 0]] }; }
      var s2 = Math.sqrt(-dl) / (2 * Math.abs(a)); return { dl: dl, r: [[-b / (2 * a), s2], [-b / (2 * a), -s2]] };
    }
    function term(k, v, x) { return (v === 0 ? '' : (v < 0 ? ' − ' : ' + ') + (Math.abs(v) === 1 && k !== '' ? '' : f(Math.abs(v))) + k); }
    function refresh() {
      var R = roots();
      if (!R) { ['pt', 'dl', 'loai', 'x1', 'x2', 'tong', 'tich'].forEach(function (k) { out(k, k === 'pt' ? 'a = 0: không phải phương trình bậc hai' : '—'); }); return; }
      var p = (st.a === 1 ? '' : st.a === -1 ? '−' : f(st.a)) + 'x²' + term('x', st.b) + term('', st.c) + ' = 0';
      out('pt', p.replace(/^ \+ /, '')); out('dl', f(R.dl));
      out('loai', R.dl > 0 ? 'hai nghiệm thực phân biệt' : R.dl === 0 ? 'nghiệm kép (thực)' : 'hai nghiệm phức liên hợp (không thực)');
      out('x1', cs(R.r[0][0], R.r[0][1])); out('x2', cs(R.r[1][0], R.r[1][1]));
      out('tong', cs(R.r[0][0] + R.r[1][0], R.r[0][1] + R.r[1][1]) + '  và  ' + f(-st.b / st.a));
      var pr = [R.r[0][0] * R.r[1][0] - R.r[0][1] * R.r[1][1], R.r[0][0] * R.r[1][1] + R.r[0][1] * R.r[1][0]];
      out('tich', cs(pr[0], pr[1]) + '  và  ' + f(st.c / st.a));
    }
    function upd() { B.build(draw); }
    function draw(board, C) {
      var R = roots();
      if (R) {
        vec(board, R.r[0][0], R.r[0][1], C.blue, 'x₁', 2);
        if (R.dl !== 0) vec(board, R.r[1][0], R.r[1][1], C.orange, 'x₂', 2);
        if (R.dl < 0) seg(board, R.r[0], R.r[1], C.muted);
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
