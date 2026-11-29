(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var sgn = function (v) { return (v < 0 ? '− ' : '+ ') + f(Math.abs(v)); };
  GeoWidget.register('ch16_tap_xac_dinh', function (ui, el) {
    var D0 = { t: 'sq', p: 2, q: -4, b: 2 };
    var st = { t: 'sq', p: 2, q: -4, b: 2 };
    ui.select({ label: 'Hàm số', value: st.t, options: [['sq', 'y = √(px + q)'], ['cb', 'y = ∛(px + q)'], ['q2', 'y = √(x² − q)']], onChange: function (v) { st.t = v; B.build(draw); } });
    var mk = function (label, key, mn, mx, stp) { return ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: 1, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    var sl = [mk('p (chỉ dùng cho hai hàm đầu; p ≠ 0)', 'p', -4, 4, 0.5), mk('q', 'q', -9, 9, 1), mk('b (đường y = b)', 'b', -3, 4, 0.5)];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D0) st[k] = D0[k]; sl[0].set(2); sl[1].set(-4); sl[2].set(2); el.querySelector('select').value = 'sq'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['fx', 'Hàm số'], ['dk', 'Điều kiện xác định'], ['tx', 'Tập xác định'], ['pt', 'Phương trình f(x) = b'], ['ns', 'Nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 7, 10, -7], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm căn thức và tập xác định trên trục Ox' });
    function fn(x) {
      var p = st.p || 0.5;
      if (st.t === 'sq') return Math.sqrt(p * x + st.q);
      if (st.t === 'cb') return Math.cbrt(p * x + st.q);
      return Math.sqrt(x * x - st.q);
    }
    function domain() {
      var p = st.p || 0.5, I = 60;
      if (st.t === 'cb') return { iv: [[-I, I]], txt: 'ℝ (mọi số thực)', dk: 'không có điều kiện (căn bậc ba xác định với mọi số)' };
      if (st.t === 'sq') {
        var x0 = -st.q / p;
        return p > 0 ? { iv: [[x0, I]], txt: '[' + f(x0) + '; +∞)', dk: f(p) + 'x ' + sgn(st.q) + ' ≥ 0 ⇔ x ≥ ' + f(x0) }
          : { iv: [[-I, x0]], txt: '(−∞; ' + f(x0) + ']', dk: f(p) + 'x ' + sgn(st.q) + ' ≥ 0 ⇔ x ≤ ' + f(x0) };
      }
      if (st.q <= 0) return { iv: [[-I, I]], txt: 'ℝ', dk: 'x² ' + sgn(-st.q) + ' ≥ 0 luôn đúng' };
      var r = Math.sqrt(st.q);
      return { iv: [[-I, -r], [r, I]], txt: '(−∞; −' + f(r) + '] ∪ [' + f(r) + '; +∞)', dk: 'x² ≥ ' + f(st.q) + ' ⇔ |x| ≥ ' + f(r) };
    }
    function solutions() {
      var p = st.p || 0.5, b = st.b, q = st.q;
      if (st.t === 'sq') return b < 0 ? [] : [(b * b - q) / p];
      if (st.t === 'cb') return [(b * b * b - q) / p];
      if (b < 0) return [];
      var v = b * b + q;
      if (v < 0) return [];
      if (v === 0) return [0];
      return [-Math.sqrt(v), Math.sqrt(v)];
    }
    function refresh() {
      var d = domain(), p = st.p || 0.5, s = solutions();
      var name = st.t === 'sq' ? '√(' + f(p) + 'x ' + sgn(st.q) + ')' : st.t === 'cb' ? '∛(' + f(p) + 'x ' + sgn(st.q) + ')' : '√(x² ' + sgn(-st.q) + ')';
      out('fx', 'y = ' + name + (st.p === 0 && st.t !== 'q2' ? ' (p = 0 được thay bằng 0,5)' : ''));
      out('dk', d.dk); out('tx', d.txt);
      out('pt', name + ' = ' + f(st.b));
      out('ns', s.length ? s.map(function (x) { return 'x = ' + f(x); }).join(' ; ') : 'vô nghiệm (căn bậc hai không âm nhưng b < 0, hoặc không có x thỏa)');
    }
    function draw(board, C) {
      var d = domain();
      board.create('functiongraph', [fn], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.b], [1, st.b]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      d.iv.forEach(function (s) {
        board.create('segment', [[Math.max(s[0], -10), 0], [Math.min(s[1], 10), 0]], { strokeColor: C.green, strokeWidth: 7, fixed: true, highlight: false, opacity: 0.6, point1: { visible: false }, point2: { visible: false } });
      });
      solutions().forEach(function (x) {
        board.create('point', [x, st.b], { name: '', size: 5, color: C.red, fixed: true });
      });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
