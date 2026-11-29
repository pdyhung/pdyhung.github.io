(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var PI = Math.PI;
  var TG = [
    { x1: 0.5, y1: 4, x2: 3.5, y2: -2 },
    { x1: 1, y1: 3, x2: 2.5, y2: -1 },
    { x1: -1, y1: 2, x2: 2, y2: -4 }
  ];
  GeoWidget.register('ch18_xay_ham', function (ui, el) {
    var st = { x1: 0.5, y1: 3, x2: 3.5, y2: -1, t: 0 };
    var inp = {};
    var grp = ui.group('Tọa độ hai điểm kéo được (cực đại M, cực tiểu kế tiếp N)');
    function mk(key, label) {
      inp[key] = ui.number({ label: label, value: st[key], min: -6, max: 6, step: 0.5, onChange: function (v) { st[key] = v; fix(); sync(); redraw(); } }, grp);
    }
    mk('x1', 'x của M'); mk('y1', 'y của M'); mk('x2', 'x của N'); mk('y2', 'y của N');
    var row = ui.row();
    ui.button(row, 'Đề mới', function () { st.t = (st.t + 1) % TG.length; refresh(); }, 'btn secondary');
    ui.button(row, 'Ẩn / hiện đường mẫu', function () { st.show = !st.show; redraw(); }, 'chip');
    var out = ui.readout([['A', 'Biên độ A = (y_M − y_N)/2'], ['D', 'Đường trung bình D = (y_M + y_N)/2'], ['T', 'Chu kỳ = 2(x_N − x_M)'], ['Bv', 'B = 2π / chu kỳ'], ['C', 'Dịch ngang C = x_M − chu kỳ/4'], ['eq', 'Công thức y = A sin(B(x − C)) + D'], ['cmp', 'So với đường mẫu (nét đứt cam)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 6, 9, -6], axis: true, grid: true, keepAspect: false, aria: 'Dựng hàm sin từ điểm cực đại và cực tiểu' });
    var M = null, N = null;
    function fix() { if (st.x2 <= st.x1 + 0.2) st.x2 = st.x1 + 0.5; if (st.y2 >= st.y1 - 0.2) st.y2 = st.y1 - 0.5; }
    function par(o) { var A = (o.y1 - o.y2) / 2, T = 2 * (o.x2 - o.x1), b = 2 * PI / T; return { A: A, D: (o.y1 + o.y2) / 2, T: T, B: b, C: o.x1 - T / 4 }; }
    function fn(p) { return function (x) { return p.A * Math.sin(p.B * (x - p.C)) + p.D; }; }
    function sync() { ['x1', 'y1', 'x2', 'y2'].forEach(function (k) { if (document.activeElement !== inp[k]) inp[k].value = f(st[k], 2).replace(',', '.').replace('−', '-'); }); }
    function refresh() {
      var p = par(st), tg = par(TG[st.t]);
      out('A', f(p.A)); out('D', f(p.D)); out('T', f(p.T, 3)); out('Bv', f(p.B, 3)); out('C', f(p.C, 3));
      out('eq', 'y = ' + f(p.A) + ' sin(' + f(p.B, 3) + '(x ' + (p.C >= 0 ? '− ' : '+ ') + f(Math.abs(p.C), 2) + ')) ' + (p.D >= 0 ? '+ ' : '− ') + f(Math.abs(p.D)));
      var e = 0; for (var x = 0; x <= 9; x += 0.25) e = Math.max(e, Math.abs(fn(p)(x) - fn(tg)(x)));
      out('cmp', e < 0.05 ? 'Trùng khít: đúng rồi!' : 'Lệch tối đa ' + f(e, 2) + ' đơn vị');
      if (B && B.board) B.board.update();
    }
    function redraw() { B.build(draw); }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return fn(par(TG[st.t]))(x); }], { strokeColor: C.orange, strokeWidth: 3, dash: 2, highlight: false, visible: function () { return st.show; } });
      board.create('functiongraph', [function (x) { return fn(par(st))(x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, function () { return par(st).D; }], [1, function () { return par(st).D; }]], { strokeColor: C.green, dash: 2, strokeWidth: 1.5, highlight: false });
      M = board.create('point', [st.x1, st.y1], { name: 'M', size: 6, color: C.red, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      N = board.create('point', [st.x2, st.y2], { name: 'N', size: 6, color: C.purple, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      [M, N].forEach(function (Pt) { Pt.on('drag', function () { st.x1 = M.X(); st.y1 = M.Y(); st.x2 = N.X(); st.y2 = N.Y(); fix(); sync(); refresh(); }); });
      board.create('text', [-2.8, 5.3, 'Đề: kéo M (cực đại) và N (cực tiểu kế tiếp) cho đường xanh trùng đường cam.'], { color: C.muted, fixed: true, fontSize: 12 });
      refresh();
    }
    st.show = true;
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return st; };
  });
})();
