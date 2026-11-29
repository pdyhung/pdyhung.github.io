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

  var OPS = [['<', 'a·x + b < c'], ['<=', 'a·x + b ≤ c'], ['>', 'a·x + b > c'], ['>=', 'a·x + b ≥ c']];
  GeoWidget.register('ch02_truc_so', function (ui, el) {
    var D = { op: '<', a: 2, b: 3, c: 11, x: 0 };
    var st = { op: D.op, a: D.a, b: D.b, c: D.c, x: D.x };
    ui.select({ label: 'Dấu bất phương trình', value: st.op, options: OPS, onChange: function (v) { st.op = v; refresh(); } });
    var sa = ui.slider({ label: 'a (hệ số của x)', min: -6, max: 6, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; refresh(); } });
    var sb = ui.slider({ label: 'b', min: -12, max: 12, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; refresh(); } });
    var sc = ui.slider({ label: 'c', min: -12, max: 12, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = v; refresh(); } });
    var sx = ui.slider({ label: 'Thử x =', min: -12, max: 12, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.op = D.op; st.a = D.a; st.b = D.b; st.c = D.c; st.x = D.x; sa.set(D.a); sb.set(D.b); sc.set(D.c); sx.set(D.x); ui.side.querySelector('select').value = D.op; refresh(); }, 'btn secondary');
    var out = ui.readout([['bpt', 'Bất phương trình'], ['b1', 'Sau khi chuyển b'], ['b2', 'Nghiệm'], ['fl', 'Đổi chiều?'], ['t', 'Thử x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-13, 2, 13, -1.5], axis: false, grid: false, keepAspect: false, ratio: 0.3, maxH: 260, hint: 'Vùng tô đậm là tập nghiệm; vòng rỗng nghĩa là không lấy đầu mút', aria: 'Tập nghiệm bất phương trình trên trục số' });
    function sg(k) { return k < 0 ? ' − ' + f(-k) : ' + ' + f(k); }
    function res() {
      if (st.a === 0) { var ok = rel(st.op, st.b, st.c); return { kind: ok ? 'all' : 'none' }; }
      var op2 = st.a < 0 ? flip(st.op) : st.op;
      return { kind: 'int', op: op2, p: (st.c - st.b) / st.a, flipped: st.a < 0 };
    }
    function refresh() {
      var r = res(), v = st.a * st.x + st.b, ok = rel(st.op, v, st.c);
      out('bpt', f(st.a) + 'x' + sg(st.b) + ' ' + sym(st.op) + ' ' + f(st.c));
      out('b1', f(st.a) + 'x ' + sym(st.op) + ' ' + f(st.c - st.b));
      if (r.kind === 'int') { out('b2', 'x ' + sym(r.op) + ' ' + f(r.p)); out('fl', r.flipped ? 'có (chia cho số âm)' : 'không'); }
      else { out('b2', r.kind === 'all' ? 'mọi số thực' : 'không có nghiệm'); out('fl', '—'); }
      out('t', 'a·x + b = ' + f(v) + ' → ' + (ok ? 'đúng, x là nghiệm' : 'sai, x không là nghiệm'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      C.dark = C.dark;
      drawLine(board, C);
      var r = res();
      if (r.kind === 'all') board.create('segment', [[NEG, 0], [POS, 0]], { strokeColor: C.blue, strokeWidth: 9, fixed: true, highlight: false });
      else if (r.kind === 'int') {
        var right = r.op === '>' || r.op === '>=';
        var p = Math.max(NEG, Math.min(POS, r.p));
        board.create('segment', [[p, 0], [right ? POS : NEG, 0]], { strokeColor: C.blue, strokeWidth: 9, fixed: true, highlight: false });
        if (r.p >= NEG && r.p <= POS) ep(board, C, r.p, r.op === '<=' || r.op === '>=', 0, C.blue);
      }
      var tx = board.create('point', [function () { return st.x; }, 0], { name: '', size: 6, color: C.orange, fixed: false, showInfobox: false });
      tx.on('drag', function () { st.x = Math.max(NEG, Math.min(POS, Math.round(tx.X() * 2) / 2)); tx.moveTo([st.x, 0]); sx.set(st.x); refresh(); });
      board.create('text', [function () { return st.x; }, 0.7, function () { return 'x = ' + f(st.x); }], { color: C.orange, anchorX: 'middle', fixed: true, fontSize: 13 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
