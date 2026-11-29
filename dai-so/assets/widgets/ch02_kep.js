(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var NEG = -12, POS = 12;
  function drawLine(board, C) {
    board.create('line', [[-13, 0], [13, 0]], { straightFirst: false, straightLast: false, strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
    for (var i = -12; i <= 12; i++) {
      board.create('segment', [[i, -0.12], [i, 0.12]], { strokeColor: C.muted, strokeWidth: 1.5, fixed: true, highlight: false });
      if (i % 2 === 0) board.create('text', [i, -0.4, String(i)], { color: C.text, anchorX: 'middle', fixed: true, fontSize: 12, highlight: false });
    }
  }
  function ep(board, C, x, closed, y, col) {
    board.create('point', [x, y], { name: '', size: 5, strokeColor: col, fillColor: closed ? col : (C.dark ? '#0d1117' : '#ffffff'), fixed: true, highlight: false, showInfobox: false });
  }
  function rel(op, x, p) { return op === '<' ? x < p : op === '<=' ? x <= p : op === '>' ? x > p : x >= p; }
  function sym(op) { return op === '<' ? '<' : op === '<=' ? '≤' : op === '>' ? '>' : '≥'; }
  function flip(op) { return op === '<' ? '>' : op === '<=' ? '>=' : op === '>' ? '<' : '<='; }

  var INF = 1e9;
  function iv(op, p) { return (op === '<' || op === '<=') ? { lo: -INF, hi: p, loC: false, hiC: op === '<=' } : { lo: p, hi: INF, loC: op === '>=', hiC: false }; }
  function empty(a) { return a.lo > a.hi || (a.lo === a.hi && !(a.loC && a.hiC)); }
  function inter(a, b) {
    var r = { lo: a.lo, hi: a.hi, loC: a.loC, hiC: a.hiC };
    if (b.lo > r.lo) { r.lo = b.lo; r.loC = b.loC; } else if (b.lo === r.lo) r.loC = r.loC && b.loC;
    if (b.hi < r.hi) { r.hi = b.hi; r.hiC = b.hiC; } else if (b.hi === r.hi) r.hiC = r.hiC && b.hiC;
    return empty(r) ? [] : [r];
  }
  function union(a, b) {
    if (b.lo < a.lo || (b.lo === a.lo && b.loC && !a.loC)) { var t = a; a = b; b = t; }
    if (a.hi > b.lo || (a.hi === b.lo && (a.hiC || b.loC))) {
      var hi = Math.max(a.hi, b.hi), hiC = a.hi === b.hi ? (a.hiC || b.hiC) : (a.hi > b.hi ? a.hiC : b.hiC);
      return [{ lo: a.lo, loC: a.loC, hi: hi, hiC: hiC }];
    }
    return [a, b];
  }
  function txt(list) {
    if (!list.length) return '∅ (vô nghiệm)';
    if (list.length === 1 && list[0].lo === -INF && list[0].hi === INF) return 'ℝ (mọi số thực)';
    return list.map(function (a) {
      return (a.lo === -INF ? '(−∞' : (a.loC ? '[' : '(') + f(a.lo)) + '; ' + (a.hi === INF ? '+∞)' : f(a.hi) + (a.hiC ? ']' : ')'));
    }).join(' ∪ ');
  }
  function inList(list, x) { return list.some(function (a) { return (x > a.lo || (x === a.lo && a.loC)) && (x < a.hi || (x === a.hi && a.hiC)); }); }
  GeoWidget.register('ch02_kep', function (ui, el) {
    var D = { o1: '>', p: -2, o2: '<=', q: 5, mode: 'and', x: 0 };
    var st = { o1: D.o1, p: D.p, o2: D.o2, q: D.q, mode: D.mode, x: D.x };
    var OPS = [['<', '<'], ['<=', '≤'], ['>', '>'], ['>=', '≥']];
    var sels = [];
    sels.push(ui.select({ label: 'Điều kiện 1: x ... p', value: st.o1, options: OPS, onChange: function (v) { st.o1 = v; refresh(); } }));
    var sp = ui.slider({ label: 'p', min: -10, max: 10, step: 1, value: st.p, decimals: 0, onInput: function (v) { st.p = v; refresh(); } });
    sels.push(ui.select({ label: 'Điều kiện 2: x ... q', value: st.o2, options: OPS, onChange: function (v) { st.o2 = v; refresh(); } }));
    var sq = ui.slider({ label: 'q', min: -10, max: 10, step: 1, value: st.q, decimals: 0, onInput: function (v) { st.q = v; refresh(); } });
    sels.push(ui.select({ label: 'Nối hai điều kiện bằng', value: st.mode, options: [['and', 'VÀ (giao: cả hai cùng đúng)'], ['or', 'HOẶC (hợp: ít nhất một đúng)']], onChange: function (v) { st.mode = v; refresh(); } }));
    var sx = ui.slider({ label: 'Thử x =', min: -12, max: 12, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.o1 = D.o1; st.o2 = D.o2; st.mode = D.mode; st.p = D.p; st.q = D.q; st.x = D.x; sels[0].value = D.o1; sels[1].value = D.o2; sels[2].value = D.mode; sp.set(D.p); sq.set(D.q); sx.set(D.x); refresh(); }, 'btn secondary');
    var out = ui.readout([['c', 'Hệ điều kiện'], ['s1', 'Nghiệm của điều kiện 1'], ['s2', 'Nghiệm của điều kiện 2'], ['sol', 'Tập nghiệm chung'], ['t', 'Thử x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-13, 2.6, 13, -2.4], axis: false, grid: false, keepAspect: false, ratio: 0.32, maxH: 270, hint: 'Xanh dương: điều kiện 1 · Cam: điều kiện 2 · Xanh lá: tập nghiệm chung', aria: 'Bất phương trình kép trên trục số' });
    function sol() { var a = iv(st.o1, st.p), b = iv(st.o2, st.q); return st.mode === 'and' ? inter(a, b) : (empty(a) ? [b] : (empty(b) ? [a] : union(a, b))); }
    function refresh() {
      var a = iv(st.o1, st.p), b = iv(st.o2, st.q), s = sol(), ok = inList(s, st.x);
      out('c', 'x ' + sym(st.o1) + ' ' + f(st.p) + (st.mode === 'and' ? ' VÀ ' : ' HOẶC ') + 'x ' + sym(st.o2) + ' ' + f(st.q));
      out('s1', txt([a])); out('s2', txt([b])); out('sol', txt(s));
      out('t', 'x = ' + f(st.x) + (ok ? ': thuộc tập nghiệm' : ': không thuộc tập nghiệm'));
      if (B && B.board) B.board.update();
    }
    function band(board, a, y, col, w) {
      if (empty(a)) return;
      var lo = Math.max(NEG, a.lo), hi = Math.min(POS, a.hi);
      if (lo < hi) board.create('segment', [[lo, y], [hi, y]], { strokeColor: col, strokeWidth: w, fixed: true, highlight: false });
      if (a.lo > NEG - 1 && a.lo !== -INF) ep(board, board.__C, a.lo, a.loC, y, col);
      if (a.hi < POS + 1 && a.hi !== INF) ep(board, board.__C, a.hi, a.hiC, y, col);
    }
    function draw(board, C) {
      board.__C = C;
      drawLine(board, C);
      var a = iv(st.o1, st.p), b = iv(st.o2, st.q);
      band(board, a, 1.5, C.blue, 5); band(board, b, 1.0, C.orange, 5);
      sol().forEach(function (s) { band(board, s, 0, C.green, 9); });
      var tx = board.create('point', [function () { return st.x; }, -1.0], { name: '', size: 6, color: C.purple, fixed: false, showInfobox: false });
      tx.on('drag', function () { st.x = Math.max(NEG, Math.min(POS, Math.round(tx.X() * 2) / 2)); tx.moveTo([st.x, -1.0]); sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
