/* ch02_kiem_tra.js — Kiểm tra độc lập tuyến tính: giải c₁v₁ + … + cₖvₖ = 0 bằng khử từng bước. */
(function () {
  'use strict';
  var PRE = {
    a: [[1, 2, 1], [2, 1, 1], [1, 1, 2]],
    b: [[1, 2, 4], [2, 1, 5], [1, 1, 3]],
    c: [[1, 0], [2, 1], [-1, 3]],
    d: [[1, 2, 0, 1], [0, 1, 1, 2], [1, 3, 2, 0]]
  };
  GeoWidget.register('ch02_kiem_tra', function (ui, el) {
    var st = { M: LA.mat(PRE.a), i: 0 }, steps = [], info = null;
    var sel = ui.select({ label: 'Ví dụ mẫu (mỗi cột là một vectơ)', value: 'a', options: [['a', '3 vectơ trong R³ (I)'], ['b', '3 vectơ trong R³ (II)'], ['c', '2 vectơ trong R³'], ['d', '4 vectơ trong R³'], ['tu', 'Tự nhập']], onChange: function (k) { if (PRE[k]) { st.M = LA.mat(PRE[k]); build(); } } });
    var holder = document.createElement('div'); ui.side.appendChild(holder);
    var mi = null;
    function inputs() {
      holder.innerHTML = '';
      mi = LA.matrixInput(ui, { label: 'Ma trận $[\\vec v_1 \\ \\dots\\ \\vec v_k]$', value: st.M, onChange: function (M) { st.M = M; sel.value = 'tu'; build(true); } }, holder);
    }
    var row = ui.row();
    ui.button(row, '◀ Bước trước', function () { if (st.i > 0) { st.i--; show(); } }, 'btn secondary');
    ui.button(row, 'Bước sau ▶', function () { if (st.i < steps.length) { st.i++; show(); } }, 'btn');
    ui.button(row, 'Đến cuối', function () { st.i = steps.length; show(); }, 'btn secondary');
    var out = ui.readout([['s', 'Bước'], ['p', 'Số cột trụ / số vectơ'], ['k', 'Kết luận']]);
    ui.stage.style.height = 'auto'; ui.stage.style.padding = '14px'; ui.stage.style.overflowX = 'auto';
    var view = document.createElement('div'); ui.stage.appendChild(view);

    function build(keep) {
      var e = LA.rref(st.M); steps = e.steps; st.i = 0;
      info = { piv: e.pivots, R: e.R, n: st.M[0].length, basis: LA.nullBasis(st.M) };
      if (!keep) inputs();
      show();
    }
    function show() {
      var done = st.i === steps.length, M = st.i ? steps[st.i - 1].M : st.M;
      var zero = M.map(function () { return [0]; });
      var aug = M.map(function (r, i) { return r.concat(zero[i]); });
      var html = '<p>' + (st.i ? 'Sau phép biến đổi $' + steps[st.i - 1].op + '$:' : 'Hệ $A\\vec c = \\vec 0$ viết thành ma trận mở rộng:') + '</p>' +
        '$$' + LA.texM(aug, { bar: info.n }) + '$$';
      var dep = info.piv.length < info.n;
      if (done) {
        if (!dep) html += '<p>Cột nào cũng có trụ: hệ chỉ có nghiệm $\\vec c = \\vec 0$.</p>';
        else {
          var c = info.basis[0], names = c.map(function (_, i) { return '\\vec v_{' + (i + 1) + '}'; });
          html += '<p>Có biến tự do. Chẳng hạn $\\vec c = ' + LA.texV(c) + '$, tức là</p>$$' + LA.texComb(c, names) + ' = \\vec 0$$';
        }
      } else html += '<p>Bấm <b>Bước sau</b> để khử tiếp.</p>';
      LA.render(view, html);
      out('s', st.i + ' / ' + steps.length);
      out('p', done ? info.piv.length + ' / ' + info.n : '…');
      out('k', done ? (dep ? 'Phụ thuộc tuyến tính' : 'Độc lập tuyến tính') : '…');
    }
    build();
    el.__debug = function () { return { i: st.i, n: steps.length, rank: info.piv.length }; };
  });
})();
