(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch14_hai_diem', function (ui, el) {
    var D = { x1: 0, y1: 3, x2: 3, y2: 24 };
    var st = { x1: D.x1, y1: D.y1, x2: D.x2, y2: D.y2 };
    var g1 = ui.group('Điểm A (x₁; y₁)');
    var i1 = [ui.number({ label: 'x₁ =', value: st.x1, min: -4, max: 8, step: 1, onChange: function (v) { st.x1 = Math.round(v); sync(); } }, g1), ui.number({ label: 'y₁ =', value: st.y1, min: 0.5, max: 60, step: 0.5, onChange: function (v) { st.y1 = v > 0 ? v : 1; sync(); } }, g1)];
    var g2 = ui.group('Điểm B (x₂; y₂)');
    var i2 = [ui.number({ label: 'x₂ =', value: st.x2, min: -4, max: 8, step: 1, onChange: function (v) { st.x2 = Math.round(v); sync(); } }, g2), ui.number({ label: 'y₂ =', value: st.y2, min: 0.5, max: 60, step: 0.5, onChange: function (v) { st.y2 = v > 0 ? v : 1; sync(); } }, g2)];
    var row = ui.row(); ui.button(row, '↺ Đặt lại', function () { st.x1 = D.x1; st.y1 = D.y1; st.x2 = D.x2; st.y2 = D.y2; sync(); }, 'btn secondary');
    var out = ui.readout([['b', 'Tỉ số chung b'], ['a', 'Giá trị ban đầu a = y tại x = 0'], ['ct', 'Hàm số y = a·bˣ'], ['kind', 'Loại'], ['chk', 'Kiểm tra qua A và B']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 60, 9, -6], axis: true, grid: true, keepAspect: false, aria: 'Hàm số mũ đi qua hai điểm A và B' });
    function sync() { i1[0].value = st.x1; i1[1].value = st.y1; i2[0].value = st.x2; i2[1].value = st.y2; B.build(draw); }
    function par() { var dx = st.x2 - st.x1; if (dx === 0) return null; var b = Math.pow(st.y2 / st.y1, 1 / dx); return { b: b, a: st.y1 / Math.pow(b, st.x1) }; }
    function refresh() {
      var q = par();
      if (!q) { out('b', '—'); out('a', '—'); out('ct', 'x₁ = x₂: chưa xác định'); out('kind', '—'); out('chk', '—'); return; }
      out('b', f(q.b, 4) + ' = (y₂/y₁)^(1/(x₂−x₁))'); out('a', f(q.a, 4));
      out('ct', 'y = ' + f(q.a, 3) + ' · ' + f(q.b, 3) + '^x');
      out('kind', q.b > 1 ? 'tăng trưởng mũ (tăng ' + f((q.b - 1) * 100, 1) + '% mỗi đơn vị x)' : q.b < 1 ? 'suy giảm mũ (giảm ' + f((1 - q.b) * 100, 1) + '% mỗi đơn vị x)' : 'hàm hằng');
      out('chk', f(q.a * Math.pow(q.b, st.x1), 2) + ' ; ' + f(q.a * Math.pow(q.b, st.x2), 2));
    }
    function draw(board, C) {
      var q = par();
      if (q) board.create('functiongraph', [function (x) { var r = par(); return r ? r.a * Math.pow(r.b, x) : 0; }, -4, 9], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var A = board.create('point', [st.x1, st.y1], { name: 'A', size: 5, color: C.green, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      var Bp = board.create('point', [st.x2, st.y2], { name: 'B', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      function dr() { st.x1 = Math.round(A.X()); st.y1 = Math.max(1, Math.round(A.Y())); st.x2 = Math.round(Bp.X()); st.y2 = Math.max(1, Math.round(Bp.Y())); i1[0].value = st.x1; i1[1].value = st.y1; i2[0].value = st.x2; i2[1].value = st.y2; refresh(); }
      A.on('drag', dr); Bp.on('drag', dr);
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
