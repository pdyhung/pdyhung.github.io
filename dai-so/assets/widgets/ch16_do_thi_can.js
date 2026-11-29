(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var sgn = function (v) { return (v < 0 ? '− ' : '+ ') + f(Math.abs(v)); };
  GeoWidget.register('ch16_do_thi_can', function (ui, el) {
    var D0 = { t: 'sq', a: 1, h: 0, k: 0, s: 1 };
    var st = { t: 'sq', a: 1, h: 0, k: 0, s: 1 };
    ui.select({ label: 'Loại hàm gốc', value: st.t, options: [['sq', 'căn bậc hai: a√(s(x − h)) + k'], ['cb', 'căn bậc ba: a∛(s(x − h)) + k']], onChange: function (v) { st.t = v; B.build(draw); } });
    ui.select({ label: 'Hướng (s)', value: String(st.s), options: [['1', 's = 1: giữ nguyên hướng'], ['-1', 's = −1: lật qua trục Oy']], onChange: function (v) { st.s = Number(v); B.build(draw); } });
    var mk = function (label, key, mn, mx, stp) { return ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: 2, onInput: function (v) { st[key] = v; syncPt(); refresh(); } }); };
    var sa = mk('a (giãn dọc, đổi dấu = lật qua Ox)', 'a', -3, 3, 0.25), sh = mk('h (tịnh tiến ngang)', 'h', -6, 6, 0.5), sk = mk('k (tịnh tiến dọc)', 'k', -6, 6, 0.5);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D0) st[k] = D0[k]; sa.set(1); sh.set(0); sk.set(0); var s = el.querySelectorAll('select'); s[0].value = 'sq'; s[1].value = '1'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['eq', 'Hàm số'], ['v', 'Điểm bắt đầu / tâm'], ['tx', 'Tập xác định'], ['gt', 'Tập giá trị'], ['tc', 'Chiều biến thiên'], ['bg', 'Bảng giá trị']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 8, 10, -8], axis: true, grid: true, aria: 'Đồ thị hàm căn thức sau biến đổi' });
    var V = null;
    function g(x) {
      var u = st.s * (x - st.h);
      return st.a * (st.t === 'sq' ? Math.sqrt(u) : Math.cbrt(u)) + st.k;
    }
    function syncPt() { if (V) V.moveTo([st.h, st.k]); }
    function refresh() {
      var a = st.a, sq = st.t === 'sq', rt = sq ? '√' : '∛';
      out('eq', 'y = ' + f(a) + rt + '(' + (st.s < 0 ? '−(' : '') + 'x ' + sgn(-st.h).replace('+ ', '+ ') + (st.s < 0 ? ')' : '') + ') ' + sgn(st.k));
      out('v', '(' + f(st.h) + '; ' + f(st.k) + ')');
      out('tx', sq ? (st.s > 0 ? 'x ≥ ' + f(st.h) : 'x ≤ ' + f(st.h)) : 'ℝ');
      out('gt', a === 0 ? 'chỉ gồm giá trị y = ' + f(st.k) : sq ? (a > 0 ? 'y ≥ ' + f(st.k) : 'y ≤ ' + f(st.k)) : 'ℝ');
      var inc = (a * st.s) > 0 ? 'đồng biến' : 'nghịch biến';
      out('tc', a === 0 ? 'hàm hằng' : (sq ? inc + ' trên tập xác định' : inc + ' trên ℝ'));
      var xs = sq ? [0, 1, 4, 9] : [-8, -1, 0, 1, 8];
      out('bg', xs.map(function (d) { var x = st.h + st.s * d; return '(' + f(x) + '; ' + f(g(x)) + ')'; }).join('  '));
    }
    function draw(board, C) {
      var base = st.t === 'sq' ? Math.sqrt : Math.cbrt;
      board.create('functiongraph', [function (x) { return base(x); }], { strokeColor: C.muted, strokeWidth: 2, dash: 2, highlight: false });
      board.create('functiongraph', [g], { strokeColor: C.orange, strokeWidth: 3.5, highlight: false });
      V = board.create('point', [st.h, st.k], { name: '', size: 6, color: C.red, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      V.on('drag', function () {
        var h = Math.max(-6, Math.min(6, Math.round(V.X() * 2) / 2)), k = Math.max(-6, Math.min(6, Math.round(V.Y() * 2) / 2));
        st.h = h; st.k = k; sh.set(h); sk.set(k); V.moveTo([h, k]); refresh();
      });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
