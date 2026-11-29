(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? f(p) : f(p) + '/' + f(q); }
  GeoWidget.register('ch03_he_so_goc', function (ui, el) {
    var D = { x1: -2, y1: -1, x2: 2, y2: 3 };
    var st = { x1: D.x1, y1: D.y1, x2: D.x2, y2: D.y2 };
    var g1 = ui.group('Điểm A');
    var iA = [ui.number({ label: 'xA =', value: st.x1, min: -9, max: 9, step: 1, onChange: function (v) { st.x1 = Math.round(v); sync(); } }, g1),
              ui.number({ label: 'yA =', value: st.y1, min: -9, max: 9, step: 1, onChange: function (v) { st.y1 = Math.round(v); sync(); } }, g1)];
    var g2 = ui.group('Điểm B');
    var iB = [ui.number({ label: 'xB =', value: st.x2, min: -9, max: 9, step: 1, onChange: function (v) { st.x2 = Math.round(v); sync(); } }, g2),
              ui.number({ label: 'yB =', value: st.y2, min: -9, max: 9, step: 1, onChange: function (v) { st.y2 = Math.round(v); sync(); } }, g2)];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.x1 = D.x1; st.y1 = D.y1; st.x2 = D.x2; st.y2 = D.y2; sync(); }, 'btn secondary');
    var out = ui.readout([['dx', 'Chạy ngang Δx = xB − xA'], ['dy', 'Lên xuống Δy = yB − yA'], ['m', 'Hệ số góc m = Δy / Δx'], ['kind', 'Đường thẳng'], ['ox', 'Giao với trục Ox'], ['oy', 'Giao với trục Oy'], ['pt', 'Phương trình']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Đường thẳng qua hai điểm A và B' });
    var A = null, Bp = null;
    function sync() { iA[0].value = st.x1; iA[1].value = st.y1; iB[0].value = st.x2; iB[1].value = st.y2; B.build(draw); }
    function refresh() {
      var dx = st.x2 - st.x1, dy = st.y2 - st.y1;
      out('dx', f(dx)); out('dy', f(dy));
      if (dx === 0 && dy === 0) { out('m', '—'); out('kind', 'A trùng B: chưa xác định đường thẳng'); out('ox', '—'); out('oy', '—'); out('pt', '—'); return; }
      if (dx === 0) { out('m', 'không xác định (Δx = 0)'); out('kind', 'thẳng đứng'); out('ox', '(' + f(st.x1) + '; 0)'); out('oy', st.x1 === 0 ? 'trùng trục Oy' : 'không có'); out('pt', 'x = ' + f(st.x1)); return; }
      var m = dy / dx, b = st.y1 - m * st.x1;
      out('m', frac(dy, dx) + (dx !== 0 && gcd(dy, dx) !== Math.abs(dx) ? ' ≈ ' + f(m) : ''));
      out('kind', dy === 0 ? 'nằm ngang (m = 0)' : m > 0 ? 'dốc lên (m > 0)' : 'dốc xuống (m < 0)');
      out('ox', dy === 0 ? (st.y1 === 0 ? 'trùng trục Ox' : 'không có') : '(' + frac(-b * dx, dy) + '; 0)');
      out('oy', '(0; ' + frac(st.y1 * dx - dy * st.x1, dx) + ')');
      out('pt', 'y = ' + (dy === 0 ? '' : (dy === dx ? '' : dy === -dx ? '−' : frac(dy, dx)) + 'x') + (dy === 0 ? f(b) : (b === 0 ? '' : (b > 0 ? ' + ' : ' − ') + frac(Math.abs(st.y1 * dx - dy * st.x1), Math.abs(dx)))));
    }
    function draw(board, C) {
      var dx = st.x2 - st.x1, dy = st.y2 - st.y1;
      A = board.create('point', [st.x1, st.y1], { name: 'A', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      Bp = board.create('point', [st.x2, st.y2], { name: 'B', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      if (dx || dy) board.create('line', [A, Bp], { strokeColor: C.text, strokeWidth: 2, highlight: false });
      var corner = board.create('point', [function () { return Bp.X(); }, function () { return A.Y(); }], { name: '', visible: false });
      board.create('segment', [A, corner], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false });
      board.create('segment', [corner, Bp], { strokeColor: C.red, dash: 2, strokeWidth: 2, highlight: false });
      board.create('text', [function () { return (A.X() + Bp.X()) / 2 - 0.5; }, function () { return A.Y() - 0.8; }, function () { return 'Δx = ' + f(Bp.X() - A.X()); }], { color: C.green, fixed: true });
      board.create('text', [function () { return Bp.X() + 0.3; }, function () { return (A.Y() + Bp.Y()) / 2; }, function () { return 'Δy = ' + f(Bp.Y() - A.Y()); }], { color: C.red, fixed: true });
      function onDrag() {
        st.x1 = Math.round(A.X()); st.y1 = Math.round(A.Y()); st.x2 = Math.round(Bp.X()); st.y2 = Math.round(Bp.Y());
        iA[0].value = st.x1; iA[1].value = st.y1; iB[0].value = st.x2; iB[1].value = st.y2; refresh();
      }
      A.on('drag', onDrag); Bp.on('drag', onDrag);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
