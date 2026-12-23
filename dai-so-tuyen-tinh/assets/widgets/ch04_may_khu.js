/* ch04_may_khu.js — Máy khử Gauss–Jordan từng bước trên ma trận mở rộng 3 × 4 nhập được. */
(function () {
  'use strict';
  function fmtVN(x, d) { var k = Math.pow(10, d); var v = Math.round(x * k) / k || 0; return String(v).replace('.', ',').replace('-', '−'); }
  var PRE = {
    mot: [[1, 1, 1, 6], [2, 3, 1, 11], [1, 2, 3, 14]],
    doi: [[0, 2, 1, 7], [1, 1, 1, 6], [2, 1, -1, 1]],
    vosonghiem: [[1, 2, -1, 3], [2, 4, 1, 9], [1, 2, 2, 6]],
    vonghiem: [[1, 1, 1, 2], [2, 2, 2, 5], [1, -1, 0, 1]]
  };
  var VAR = ['x', 'y', 'z'];
  GeoWidget.register('ch04_may_khu', function (ui, el) {
    var st = { M: LA.mat(PRE.mot), i: 0 }, res;
    var sel = ui.select({ label: 'Ví dụ mẫu', value: 'mot', options: [['mot', 'Một nghiệm'], ['doi', 'Phải đổi chỗ dòng'], ['vosonghiem', 'Vô số nghiệm'], ['vonghiem', 'Vô nghiệm'], ['tu', 'Tự nhập']], onChange: function (k) { if (PRE[k]) { st.M = LA.mat(PRE[k]); mi.set(st.M); load(); } } });
    var mi = LA.matrixInput(ui, { label: 'Ma trận mở rộng $[A\\,|\\,\\vec b]$', value: PRE.mot, bar: 3, onChange: function (M) { st.M = M; sel.value = 'tu'; load(); } });
    var row = ui.row();
    ui.button(row, '⏮ Đầu', function () { go(0); }, 'btn secondary');
    ui.button(row, '◀ Bước trước', function () { go(st.i - 1); }, 'btn secondary');
    ui.button(row, 'Bước sau ▶', function () { go(st.i + 1); }, 'btn');
    ui.button(row, 'Cuối ⏭', function () { go(res.steps.length); }, 'btn secondary');
    var out = ui.readout([['s', 'Bước'], ['p', 'Cột trụ (khi đã xong)'], ['k', 'Kết luận']]);
    ui.stage.style.height = 'auto'; ui.stage.style.padding = '16px 10px'; ui.stage.style.overflowX = 'auto';
    var box = document.createElement('div'); box.style.textAlign = 'center'; ui.stage.appendChild(box);
    function load() { res = LA.rref(st.M, { cols: 3 }); st.i = 0; show(); }
    function go(i) { st.i = Math.max(0, Math.min(res.steps.length, i)); show(); }
    function conclude() {
      var A = st.M.map(function (r) { return r.slice(0, 3); }), s = LA.solve(A, st.M.map(function (r) { return r[3]; }));
      if (s.type === 'none') return { text: 'hệ vô nghiệm', tex: 'Có dòng dạng $0 = c$ với $c \\neq 0$.' };
      if (s.type === 'unique') return { text: 'nghiệm duy nhất (' + s.x.map(function (x) { return fmtVN(LA.num(x), 3); }).join('; ') + ')', tex: s.x.map(function (x, j) { return '$' + VAR[j] + ' = ' + LA.texN(x) + '$'; }).join(', ') };
      var free = VAR.filter(function (_, j) { return s.rref.pivots.indexOf(j) < 0; });
      return { text: 'vô số nghiệm, biến tự do: ' + free.join(', '), tex: 'Biến tự do: $' + free.join(', ') + '$.' };
    }
    function show() {
      var n = res.steps.length, done = st.i === n;
      var cur = st.i ? res.steps[st.i - 1] : null, M = cur ? cur.M : st.M;
      var piv = done ? res.pivots.map(function (c, r) { return [r, c]; }) : [];
      var c = conclude();
      out('s', st.i + ' / ' + n);
      out('p', done ? (res.pivots.length ? res.pivots.map(function (j) { return j + 1; }).join(', ') : 'không có') : '…');
      out('k', done ? c.text : 'đang khử…');
      var html = '<p>' + (cur ? 'Vừa làm: $' + cur.op + '$' : 'Ma trận ban đầu') + '</p>$$\\def\\arraystretch{1.5}' + LA.texM(M, { bar: 3, hl: cur ? cur.rows : [], pivots: piv }) + '$$';
      if (done) html += '<p>Đã đến dạng bậc thang rút gọn (trụ tô cam). ' + c.tex + '</p>';
      else html += '<p>Phép tiếp theo: $' + res.steps[st.i].op + '$</p>';
      LA.render(box, html);
    }
    load();
    el.__debug = function () { return { i: st.i, n: res.steps.length, R: LA.num(res.R), pivots: res.pivots }; };
  });
})();
