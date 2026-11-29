(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var LIM = 12.8;
  var OPS = [['<', '|x − p| < r'], ['<=', '|x − p| ≤ r'], ['>', '|x − p| > r'], ['>=', '|x − p| ≥ r']];
  function sym(op) { return op === '<' ? '<' : op === '<=' ? '≤' : op === '>' ? '>' : '≥'; }
  function rel(op, v, r) { return op === '<' ? v < r : op === '<=' ? v <= r : op === '>' ? v > r : v >= r; }
  /* tập nghiệm: danh sách [lo, hi, đóngLo, đóngHi] */
  function solve(op, p, r) {
    var I = Infinity;
    if (op === '<') return r > 0 ? [[p - r, p + r, false, false]] : [];
    if (op === '<=') return r >= 0 ? [[p - r, p + r, true, true]] : [];
    if (op === '>') return r < 0 ? [[-I, I, false, false]] : r === 0 ? [[-I, p, false, false], [p, I, false, false]] : [[-I, p - r, false, false], [p + r, I, false, false]];
    return r <= 0 ? [[-I, I, false, false]] : [[-I, p - r, false, true], [p + r, I, true, false]];
  }
  function bound(x) { return !isFinite(x) ? (x < 0 ? '−∞' : '+∞') : f(x); }
  function iv(s) { return (s[2] ? '[' : '(') + bound(s[0]) + '; ' + bound(s[1]) + (s[3] ? ']' : ')'); }
  GeoWidget.register('ch09_bpt', function (ui, el) {
    var D = { op: '<', p: 2, r: 3, x: 0 };
    var st = { op: D.op, p: D.p, r: D.r, x: D.x };
    var sel = ui.select({ label: 'Dấu bất phương trình', value: st.op, options: OPS, onChange: function (v) { st.op = v; refresh(); } });
    var sp = ui.slider({ label: 'p (tâm)', min: -6, max: 6, step: 0.5, value: st.p, decimals: 1, onInput: function (v) { st.p = v; refresh(); } });
    var sr = ui.slider({ label: 'r (bán kính)', min: -2, max: 6, step: 0.5, value: st.r, decimals: 1, onInput: function (v) { st.r = v; refresh(); } });
    var sx = ui.slider({ label: 'Thử x =', min: -12, max: 12, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.op = D.op; st.p = D.p; st.r = D.r; st.x = D.x; sp.set(D.p); sr.set(D.r); sx.set(D.x); var s = ui.side.querySelector('select'); if (s) s.value = D.op; refresh(); }, 'btn secondary');
    var out = ui.readout([['bpt', 'Bất phương trình'], ['kc', 'Ý nghĩa khoảng cách'], ['kep', 'Bỏ dấu giá trị tuyệt đối'], ['ns', 'Tập nghiệm'], ['t', 'Thử x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-13, 2, 13, -1.5], axis: false, grid: false, keepAspect: false, ratio: 0.3, maxH: 260, hint: 'Vùng tô đậm là tập nghiệm; vòng rỗng nghĩa là không lấy đầu mút', aria: 'Tập nghiệm của bất phương trình giá trị tuyệt đối trên trục số' });
    function refresh() {
      var S = solve(st.op, st.p, st.r), d = Math.abs(st.x - st.p), ok = rel(st.op, d, st.r);
      var pm = st.p === 0 ? 'x' : 'x ' + (st.p < 0 ? '+ ' + f(-st.p) : '− ' + f(st.p));
      out('bpt', '|' + pm + '| ' + sym(st.op) + ' ' + f(st.r));
      out('kc', 'khoảng cách từ x đến ' + f(st.p) + ' ' + ({ '<': 'nhỏ hơn', '<=': 'không vượt quá', '>': 'lớn hơn', '>=': 'không nhỏ hơn' })[st.op] + ' ' + f(st.r));
      var kep;
      if (st.op === '<' || st.op === '<=') kep = (st.r < 0 || (st.r === 0 && st.op === '<')) ? 'vế phải không dương hợp lệ: vô nghiệm' : f(st.p - st.r) + ' ' + sym(st.op) + ' x ' + sym(st.op) + ' ' + f(st.p + st.r);
      else kep = (st.r < 0 || (st.r === 0 && st.op === '>=')) ? 'vế phải âm (hoặc 0 với ≥): đúng với mọi x' : st.r === 0 ? 'x ≠ ' + f(st.p) : 'x ' + sym(st.op) + ' ' + f(st.p + st.r) + ' hoặc x ' + (st.op === '>' ? '<' : '≤') + ' ' + f(st.p - st.r);
      out('kep', kep);
      out('ns', S.length === 0 ? 'vô nghiệm (∅)' : (S.length === 1 && S[0][0] === S[0][1]) ? '{' + f(S[0][0]) + '}' : S.map(iv).join(' ∪ '));
      out('t', 'x = ' + f(st.x) + ': |x − p| = ' + f(d) + (ok ? ' ' + sym(st.op) + ' ' : ' không ' + sym(st.op) + ' ') + f(st.r) + (ok ? ' → là nghiệm' : ' → không là nghiệm'));
      if (B.board) B.build(draw);
    }
    function draw(board, C) {
      var S = solve(st.op, st.p, st.r);
      board.create('line', [[-LIM - 0.2, 0], [LIM + 0.2, 0]], { straightFirst: false, straightLast: false, strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      for (var i = -12; i <= 12; i++) {
        board.create('segment', [[i, -0.12], [i, 0.12]], { strokeColor: C.muted, strokeWidth: 1.5, fixed: true, highlight: false });
        if (i % 2 === 0) board.create('text', [i, -0.45, String(i)], { color: C.text, anchorX: 'middle', fixed: true, fontSize: 12, highlight: false });
      }
      var bg = C.dark ? '#0d1117' : '#ffffff';
      S.forEach(function (s) {
        var lo = Math.max(s[0], -LIM), hi = Math.min(s[1], LIM);
        if (hi >= lo) board.create('segment', [[lo, 0], [hi, 0]], { strokeColor: C.blue, strokeWidth: 8, fixed: true, highlight: false, lastArrow: false });
        [[s[0], s[2]], [s[1], s[3]]].forEach(function (e) {
          if (isFinite(e[0]) && Math.abs(e[0]) <= LIM) {
            board.create('point', [e[0], 0], { name: '', size: 5, strokeColor: C.blue, fillColor: e[1] ? C.blue : bg, fixed: true, highlight: false, showInfobox: false });
            board.create('text', [e[0], 0.55, f(e[0])], { color: C.blue, anchorX: 'middle', fixed: true, fontSize: 12 });
          }
        });
      });
      board.create('point', [st.p, 1.2], { name: '', size: 4, face: 'diamond', color: C.orange, fixed: true, highlight: false });
      board.create('text', [st.p, 1.55, 'p = ' + f(st.p)], { color: C.orange, anchorX: 'middle', fixed: true, fontSize: 12 });
      var ok = rel(st.op, Math.abs(st.x - st.p), st.r);
      board.create('point', [st.x, 0], { name: '', size: 4, face: ok ? 'o' : 'x', color: ok ? C.green : C.red, fixed: true, highlight: false });
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
