(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function term(c, v, first) { if (Math.abs(c) < 1e-12) return ''; var s = c < 0 ? '−' : (first ? '' : '+'); var a = Math.abs(c); return (first ? s : ' ' + s + ' ') + (Math.abs(a - 1) < 1e-12 ? '' : f(a)) + v; }
  function eq(a, b, c) { var s = term(a, 'x', true) + term(b, 'y', !a); if (!s) s = '0'; return s + ' = ' + f(c); }

  var SYS = {
    s1: ['x + y = 5 ; x − y = 1', [1, 1, 5, 1, -1, 1]],
    s2: ['2x + y = 8 ; x + 3y = 9', [2, 1, 8, 1, 3, 9]],
    s3: ['7x − 5y = 25 ; 3x − 5y = 5', [7, -5, 25, 3, -5, 5]],
    s4: ['2x − y = 1 ; x + 2y = 2 (nghiệm không nguyên)', [2, -1, 1, 1, 2, 2]]
  };
  GeoWidget.register('ch05_kiem_tra_nghiem', function (ui, el) {
    var st = { k: 's1', x: 1, y: 1 };
    ui.select({ label: 'Hệ phương trình', value: st.k, options: Object.keys(SYS).map(function (k) { return [k, SYS[k][0]]; }), onChange: function (v) { st.k = v; B.build(draw); } });
    var sx = ui.slider({ label: 'x của điểm P', min: -8, max: 8, step: 0.1, value: st.x, decimals: 1, onInput: function (v) { st.x = r2(v); movP(); } });
    var sy = ui.slider({ label: 'y của điểm P', min: -8, max: 8, step: 0.1, value: st.y, decimals: 1, onInput: function (v) { st.y = r2(v); movP(); } });
    var row = ui.row();
    ui.button(row, 'Đặt P tại nghiệm', function () { var s = sol(); if (!s) return; st.x = r2(s[0]); st.y = r2(s[1]); sx.set(st.x); sy.set(st.y); movP(); }, 'btn secondary');
    var out = ui.readout([['e1', 'Phương trình (1)'], ['e2', 'Phương trình (2)'], ['kl', 'Kết luận'], ['ns', 'Nghiệm của hệ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Hai đường thẳng và điểm P' });
    var P = null;
    function co() { return SYS[st.k][1]; }
    function sol() { var c = co(), D = c[0] * c[4] - c[3] * c[1]; if (Math.abs(D) < 1e-12) return null; return [(c[2] * c[4] - c[5] * c[1]) / D, (c[0] * c[5] - c[3] * c[2]) / D]; }
    function movP() { if (P) P.moveTo([st.x, st.y]); refresh(); }
    function refresh() {
      var c = co(), l1 = c[0] * st.x + c[1] * st.y, l2 = c[3] * st.x + c[4] * st.y;
      var ok1 = Math.abs(l1 - c[2]) < 1e-6, ok2 = Math.abs(l2 - c[5]) < 1e-6, s = sol();
      out('e1', f(c[0]) + '·' + f(st.x) + ' + (' + f(c[1]) + ')·' + f(st.y) + ' = ' + f(l1) + (ok1 ? ' = ' : ' ≠ ') + f(c[2]) + (ok1 ? '  ✔' : '  ✘'));
      out('e2', f(c[3]) + '·' + f(st.x) + ' + (' + f(c[4]) + ')·' + f(st.y) + ' = ' + f(l2) + (ok2 ? ' = ' : ' ≠ ') + f(c[5]) + (ok2 ? '  ✔' : '  ✘'));
      out('kl', ok1 && ok2 ? 'P là nghiệm của hệ (thỏa cả hai)' : (ok1 || ok2 ? 'Chỉ thỏa một phương trình: không phải nghiệm của hệ' : 'Không thỏa phương trình nào'));
      out('ns', s ? '(' + f(s[0]) + '; ' + f(s[1]) + ')' : 'không có nghiệm duy nhất');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var c = co();
      board.create('line', [-c[2], c[0], c[1]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('line', [-c[5], c[3], c[4]], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      var s = sol();
      if (s) board.create('point', [s[0], s[1]], { name: '', size: 5, color: C.green, fillOpacity: 0.3, fixed: true, highlight: false });
      P = board.create('point', [st.x, st.y], { name: 'P', size: 5, color: C.purple });
      P.on('drag', function () { st.x = Math.max(-8, Math.min(8, Math.round(P.X() * 2) / 2)); st.y = Math.max(-8, Math.min(8, Math.round(P.Y() * 2) / 2)); P.moveTo([st.x, st.y]); sx.set(st.x); sy.set(st.y); refresh(); });
      board.create('text', [-7.5, 7, '(1) xanh dương, (2) cam; vòng xanh lá là giao điểm'], { color: C.muted, fixed: true });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
