(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch01_chia_0', function (ui, el) {
    var st = { a: 1, x: 0.5 };
    var sa = ui.slider({ label: 'Số bị chia a', min: 0, max: 3, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Số chia x', min: -2, max: 2, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'x = 0,1', function () { st.x = 0.1; sx.set(0.1); refresh(); }, 'chip');
    ui.button(row, 'x = −0,1', function () { st.x = -0.1; sx.set(-0.1); refresh(); }, 'chip');
    ui.button(row, 'x = 0', function () { st.x = 0; sx.set(0); refresh(); }, 'chip');
    var out = ui.readout([['q', 'a : x'], ['ck', 'Kiểm tra (thương)·x = a'], ['kl', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2.2, 12, 2.2, -12], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị a chia x' });
    function refresh() {
      if (st.x === 0) {
        out('q', 'không xác định');
        out('ck', st.a === 0 ? 'mọi số q đều có q·0 = 0 → không xác định được một thương' : 'không có q nào để q·0 = ' + st.a);
        out('kl', st.a === 0 ? '0 : 0 là dạng vô định' : st.a + ' : 0 không xác định');
      } else {
        out('q', f(st.a / st.x)); out('ck', f(st.a / st.x) + '·' + f(st.x) + ' = ' + f(st.a));
        out('kl', st.a === 0 ? '0 : x = 0 với mọi x ≠ 0' : Math.abs(st.x) < 0.2 ? 'x càng gần 0, thương càng lớn (dương hoặc âm)' : 'phép chia bình thường');
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      if (st.a !== 0) {
        board.create('functiongraph', [function (x) { return st.a / x; }, 0.005, 2.3], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('functiongraph', [function (x) { return st.a / x; }, -2.3, -0.005], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      } else board.create('functiongraph', [function () { return 0; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [function () { return st.x; }, function () { return st.x === 0 ? 0 : Math.max(-11.5, Math.min(11.5, st.a / st.x)); }],
        { name: 'Q', size: 5, color: C.orange, fixed: true, visible: function () { return st.x !== 0; } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
