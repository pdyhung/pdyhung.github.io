(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function sg(v) { return v < 0 ? ' − ' + f(-v) : ' + ' + f(v); }
  function form(a, h, k) {
    if (a === 0) return 'y = ' + f(k);
    var s = (a === 1 ? '' : a === -1 ? '−' : f(a)) + '|x' + (h ? sg(-h) : '') + '|';
    if (k) s += sg(k);
    return 'y = ' + s;
  }
  GeoWidget.register('ch09_do_thi', function (ui, el) {
    var D = { a: 1, h: 0, k: 0, x: 2 };
    var st = { a: D.a, h: D.h, k: D.k, x: D.x };
    var sa = ui.slider({ label: 'a (co giãn, lật)', min: -4, max: 4, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; upd(); } });
    var sh = ui.slider({ label: 'h (tịnh tiến ngang)', min: -8, max: 8, step: 0.5, value: st.h, decimals: 1, onInput: function (v) { st.h = v; upd(); } });
    var sk = ui.slider({ label: 'k (tịnh tiến dọc)', min: -8, max: 8, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; upd(); } });
    var sx = ui.slider({ label: 'Thử x =', min: -10, max: 10, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; upd(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.h = D.h; st.k = D.k; st.x = D.x; sa.set(D.a); sh.set(D.h); sk.set(D.k); sx.set(D.x); upd(); }, 'btn secondary');
    var out = ui.readout([['pt', 'Hàm số'], ['dinh', 'Đỉnh (h; k)'], ['truc', 'Trục đối xứng'], ['mo', 'Hình dạng'], ['oy', 'Giao với trục Oy'], ['ox', 'Giao với trục Ox'], ['tx', 'Giá trị tại x thử'], ['tab', 'Bảng giá trị quanh đỉnh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Đồ thị hàm số y = a|x − h| + k' });
    var V = null;
    function y(x) { return st.a * Math.abs(x - st.h) + st.k; }
    function refresh() {
      var a = st.a, h = st.h, k = st.k;
      out('pt', form(a, h, k));
      out('dinh', a === 0 ? 'không có (hàm hằng)' : '(' + f(h) + '; ' + f(k) + ')');
      out('truc', a === 0 ? '—' : 'x = ' + f(h));
      out('mo', a === 0 ? 'đường nằm ngang y = ' + f(k) : (a > 0 ? 'mở lên' : 'mở xuống (lật qua trục ngang)') + (Math.abs(a) > 1 ? ', hẹp hơn y = |x|' : Math.abs(a) < 1 ? ', rộng hơn y = |x|' : ', cùng độ rộng với y = |x|'));
      out('oy', '(0; ' + f(y(0)) + ')');
      if (a === 0) out('ox', k === 0 ? 'trùng trục Ox' : 'không cắt');
      else { var d = -k / a; out('ox', d < 0 ? 'không cắt' : d === 0 ? '(' + f(h) + '; 0)' : '(' + f(h - d) + '; 0) và (' + f(h + d) + '; 0)'); }
      out('tx', 'y(' + f(st.x) + ') = ' + f(y(st.x)));
      var t = []; for (var i = -2; i <= 2; i++) t.push('(' + f(h + i) + '; ' + f(y(h + i)) + ')');
      out('tab', t.join(' '));
    }
    function upd() { if (V) V.moveTo([st.h, st.k]); B.build(draw); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return Math.abs(x); }, -10, 10], { strokeColor: C.muted, strokeWidth: 2, dash: 2, highlight: false });
      board.create('functiongraph', [y, -10, 10], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      V = board.create('point', [st.h, st.k], { name: '', size: 6, color: C.orange, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      V.on('drag', function () {
        var h = Math.max(-8, Math.min(8, Math.round(V.X() * 2) / 2)), k = Math.max(-8, Math.min(8, Math.round(V.Y() * 2) / 2));
        st.h = h; st.k = k; sh.set(h); sk.set(k); refresh();
        board.update();
      });
      board.create('text', [function () { return V.X() + 0.3; }, function () { return V.Y() + 0.6; }, function () { return 'Đỉnh (' + f(V.X()) + '; ' + f(V.Y()) + ')'; }], { color: C.orange, fixed: true });
      board.create('point', [st.x, y(st.x)], { name: '', size: 4, color: C.green, fixed: true, highlight: false });
      board.create('text', [st.x + 0.3, y(st.x) - 0.8, 'x = ' + f(st.x) + ', y = ' + f(y(st.x))], { color: C.green, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
