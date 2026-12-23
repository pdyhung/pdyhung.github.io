/* ch04_hai_duong.js — Biến đổi dòng trên hệ hai ẩn: hai đường thẳng thay đổi, giao điểm đứng yên. */
(function () {
  'use strict';
  function fmtVN(x, d) { var k = Math.pow(10, d); var v = Math.round(x * k) / k || 0; return String(v).replace('.', ',').replace('-', '−'); }
  var START = [[1, 1, 5], [2, -1, 1]];
  function eq(row) {
    var a = row[0], b = row[1], s = '';
    function term(k, name) {
      if (LA.isZero(k)) return;
      var v = LA.num(k), m = Math.abs(v) === 1 ? '' : LA.texN(v < 0 ? LA.neg(k) : k);
      s += (s ? (v < 0 ? ' - ' : ' + ') : (v < 0 ? '-' : '')) + m + name;
    }
    term(a, 'x'); term(b, 'y');
    return (s || '0') + ' = ' + LA.texN(row[2]);
  }
  GeoWidget.register('ch04_hai_duong', function (ui, el) {
    var st = { start: LA.mat(START), M: LA.mat(START), hist: [], ops: [] };
    var mi = LA.matrixInput(ui, { label: 'Ma trận mở rộng ban đầu', value: START, bar: 2, onChange: function (M) { st.start = M; reset(); } });
    var sel = ui.select({ label: 'Phép biến đổi dòng', value: 'a21', options: [['a21', 'd₂ → d₂ + c·d₁'], ['a12', 'd₁ → d₁ + c·d₂'], ['s1', 'd₁ → c·d₁'], ['s2', 'd₂ → c·d₂'], ['v1', 'd₁ → d₁ : c (chia)'], ['v2', 'd₂ → d₂ : c (chia)'], ['sw', 'Đổi chỗ d₁ và d₂']], onChange: function () {} });
    var cIn = ui.number({ label: 'Hệ số c', value: -2, min: -20, max: 20, step: 'any', onChange: function () {} });
    var row = ui.row();
    ui.button(row, 'Áp dụng', apply, 'btn');
    ui.button(row, 'Hoàn tác', function () { if (!st.hist.length) return; st.M = st.hist.pop(); st.ops.pop(); msg = ''; show(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.start = LA.mat(START); mi.set(st.start); reset(); }, 'btn secondary');
    var out = ui.readout([['n', 'Số phép đã làm'], ['g', 'Nghiệm chung'], ['m', 'Ghi chú']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 8, 9, -6], axis: true, grid: true, aria: 'Hai đường thẳng ứng với hai phương trình' });
    var P = LA.panel(ui), msg = '';
    function reset() { st.M = LA.mat(st.start); st.hist = []; st.ops = []; msg = ''; show(); }
    function apply() {
      var k = sel.value, raw = String(cIn.value).replace(',', '.'), c, M = LA.mat(st.M), op;
      if (k === 'sw') { M = [M[1], M[0]]; op = 'd_1 \\leftrightarrow d_2'; }
      else {
        if (raw === '' || !isFinite(+raw)) { msg = 'hãy nhập hệ số c'; show(); return; }
        c = LA.fr(+raw);
        var ct = LA.texN(c);
        if (k === 'v1' || k === 'v2') {
          if (LA.isZero(c)) { msg = 'không được chia cho 0'; show(); return; }
          var j = k === 'v1' ? 0 : 1; M[j] = LA.vscale(LA.div(1, c), M[j]); op = 'd_' + (j + 1) + ' \\to d_' + (j + 1) + ' : (' + ct + ')';
        } else if (k === 's1' || k === 's2') {
          if (LA.isZero(c)) { msg = 'không được nhân một dòng với 0 (mất phương trình)'; show(); return; }
          var i = k === 's1' ? 0 : 1; M[i] = LA.vscale(c, M[i]); op = 'd_' + (i + 1) + ' \\to (' + ct + ')\\,d_' + (i + 1);
        } else {
          var t = k === 'a21' ? 1 : 0, o = 1 - t; M[t] = LA.vadd(M[t], LA.vscale(c, M[o]));
          op = 'd_' + (t + 1) + ' \\to d_' + (t + 1) + ' + (' + ct + ')\\,d_' + (o + 1);
        }
      }
      if (M.some(function (r) { return r.some(function (x) { return Math.abs(LA.num(x)) > 10000 || x.d > 10000; }); })) { msg = 'số quá lớn, hãy đặt lại'; show(); return; }
      st.hist.push(st.M); st.M = M; st.ops.push(op); msg = ''; show();
    }
    function solText() {
      var A = st.M.map(function (r) { return r.slice(0, 2); }), s = LA.solve(A, st.M.map(function (r) { return r[2]; }));
      if (s.type === 'unique') return { text: '(' + fmtVN(LA.num(s.x[0]), 2) + '; ' + fmtVN(LA.num(s.x[1]), 2) + ')', p: LA.num(s.x) };
      return { text: s.type === 'none' ? 'vô nghiệm' : 'vô số nghiệm', p: null };
    }
    function draw(board, C) {
      function line(r, color, o) {
        var a = LA.num(r[0]), b = LA.num(r[1]), c = LA.num(r[2]);
        if (!a && !b) return;
        board.create('line', [-c, a, b], Object.assign({ strokeColor: color, highlightStrokeColor: color, strokeWidth: 3, fixed: true }, o || {}));
      }
      line(st.start[0], C.blue, { dash: 2, strokeOpacity: 0.35, strokeWidth: 2 });
      line(st.start[1], C.orange, { dash: 2, strokeOpacity: 0.35, strokeWidth: 2 });
      line(st.M[0], C.blue); line(st.M[1], C.orange);
      var s = solText();
      if (s.p) board.create('point', s.p, { name: '', size: 5, color: C.green, fixed: true, withLabel: false });
    }
    function show() {
      out('n', String(st.ops.length)); out('g', solText().text); out('m', msg || (st.ops.length ? 'nét đứt là hai đường thẳng ban đầu' : 'chọn phép biến đổi rồi bấm Áp dụng'));
      P('$$' + LA.texM(st.M, { bar: 2 }) + '$$<p style="text-align:center">$\\color{#3b82f6}' + eq(st.M[0]) + '$ &nbsp;&nbsp; $\\color{#e8590c}' + eq(st.M[1]) + '$' +
        (st.ops.length ? '<br>Các phép đã làm: ' + st.ops.map(function (o) { return '$' + o + '$'; }).join(', ') : '') + '</p>');
      if (B) B.build(draw);
    }
    show();
    el.__debug = function () { return st; };
  });
})();
