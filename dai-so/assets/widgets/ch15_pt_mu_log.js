(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_pt_mu_log', function (ui, el) {
    var D = { mode: 'exp', a: 3, b: 2, c: 50 }, st = { mode: 'exp', a: 3, b: 2, c: 50 }, N = {};
    var sel = ui.select({ label: 'Dạng phương trình', value: st.mode, options: [['exp', 'Mũ: a·b^x = c'], ['log', 'Lô-ga-rit: a·log_b x = c']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var g = ui.group('Tham số');
    function mk(key, label, mn, mx, stp) { N[key] = ui.number({ label: label, value: st[key], min: mn, max: mx, step: stp, onChange: function (v) { st[key] = v; B.build(draw); } }, g); }
    mk('a', 'a (a ≠ 0)', -20, 20, 1); mk('b', 'Cơ số b (b > 0, b ≠ 1)', 0.2, 20, 0.5); mk('c', 'c', -50, 200, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.mode = D.mode; sel.value = D.mode; ['a', 'b', 'c'].forEach(function (k) { st[k] = D[k]; N[k].value = D[k]; }); B.build(draw); }, 'btn secondary');
    ui.button(row, 'b = e', function () { st.b = Math.E; N.b.value = Math.E; B.build(draw); }, 'chip');
    ui.button(row, 'b = 10', function () { st.b = 10; N.b.value = 10; B.build(draw); }, 'chip');
    var out = ui.readout([['eq', 'Phương trình'], ['step', 'Bước 1'], ['sol', 'Nghiệm x'], ['chk', 'Thử lại'], ['tab', 'Bảng giá trị quanh nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 60, 10, -10], axis: true, grid: true, keepAspect: false, aria: 'Giao điểm của đồ thị hàm số mũ hoặc lô-ga-rit với đường ngang y = c' });
    function okb() { return st.b > 0 && Math.abs(st.b - 1) > 1e-9 && Math.abs(st.a) > 1e-9; }
    function lg(x) { return Math.log(x) / Math.log(st.b); }
    function F(x) { return st.mode === 'exp' ? st.a * Math.pow(st.b, x) : st.a * lg(x); }
    function sol() { if (!okb()) return NaN; return st.mode === 'exp' ? (st.c / st.a > 0 ? lg(st.c / st.a) : NaN) : Math.pow(st.b, st.c / st.a); }
    function refresh() {
      var x = sol(), e = st.mode === 'exp';
      out('eq', e ? f(st.a, 1) + '·' + f(st.b, 3) + '^x = ' + f(st.c, 1) : f(st.a, 1) + '·log_' + f(st.b, 3) + ' x = ' + f(st.c, 1));
      if (!okb()) { ['step', 'sol', 'chk', 'tab'].forEach(function (k) { out(k, 'cần b > 0, b ≠ 1, a ≠ 0'); }); return; }
      out('step', e ? 'b^x = c/a = ' + f(st.c / st.a, 4) : 'log_b x = c/a = ' + f(st.c / st.a, 4) + ' ⇒ x = b^(c/a)');
      if (isNaN(x)) { out('sol', 'vô nghiệm (c/a ≤ 0 không là giá trị của b^x)'); out('chk', '—'); out('tab', '—'); return; }
      out('sol', 'x = ' + f(x, 4)); out('chk', f(F(x), 4) + ' = c');
      out('tab', [-1, 0, 1].map(function (k) { var u = e ? x + k : Math.max(0.01, x * (1 + 0.25 * k)); return f(u, 2) + '→' + f(F(u), 2); }).join('; '));
    }
    function draw(board, C) {
      var x = sol(), top = Math.max(20, Math.abs(st.c) * 1.5);
      board.setBoundingBox([-4, top, 10, -top * 0.2], false);
      board.create('functiongraph', [F, st.mode === 'exp' ? -4 : 0.0001, 10], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.c], [1, st.c]], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      if (!isNaN(x)) { board.create('point', [x, st.c], { name: '', size: 6, color: C.red, fixed: true }); board.create('text', [x + 0.3, st.c + top * 0.04, 'x = ' + f(x, 3)], { color: C.red, fixed: true }); }
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
