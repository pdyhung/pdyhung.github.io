/* ch02_phu_thuoc.js — Hai hoặc ba vectơ trong R²: phụ thuộc hay độc lập (qua diện tích hình bình hành và hệ thức phụ thuộc). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }
  function crs(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function hidden(board, fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
  function label(board, fn, s, color, dx, dy) { return board.create('text', [function () { return fn()[0] + dx; }, function () { return fn()[1] + dy; }, s], { color: color, fixed: true, anchorX: 'middle', cssStyle: 'white-space:nowrap' }); }

  GeoWidget.register('ch02_phu_thuoc', function (ui, el) {
    var st = { a: [3, 1], b: [1, 2], c: [2, -1], three: false };
    var inputs = [];
    function vecInputs(title, key) {
      var g = ui.group(title);
      [0, 1].forEach(function (i) { inputs.push([key, i, ui.number({ label: i ? 'y' : 'x', value: st[key][i], min: -8, max: 8, step: 0.1, onChange: function (v) { st[key][i] = v; B.build(draw); } }, g)]); });
    }
    function syncInputs() { inputs.forEach(function (q) { if (document.activeElement !== q[2]) { q[2].value = st[q[0]][q[1]]; q[2].classList.remove('invalid'); } }); }
    function handle(board, key, color) {
      var p = board.create('point', st[key].slice(), { name: '', size: 5, color: color, withLabel: false });
      p.on('drag', function () { st[key] = [r1(p.X()), r1(p.Y())]; p.setPosition(JXG.COORDS_BY_USER, st[key]); board.update(); refresh(); });
      return p;
    }
    var cb = ui.checkbox('Thêm vectơ thứ ba w (xanh lá)', false, function (v) { st.three = v; B.build(draw); });
    vecInputs('Vectơ u (xanh dương)', 'a'); vecInputs('Vectơ v (cam)', 'b'); vecInputs('Vectơ w (xanh lá)', 'c');
    var row = ui.row();
    ui.button(row, 'Đặt v cùng phương u', function () { st.b = [r1(-0.5 * st.a[0]), r1(-0.5 * st.a[1])]; B.build(draw); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.a = [3, 1]; st.b = [1, 2]; st.c = [2, -1]; st.three = false; cb.checked = false; B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['s', 'Diện tích hình bình hành u, v'], ['k', 'Kết luận'], ['h', 'Hệ thức']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], axis: true, grid: true, aria: 'Kiểm tra phụ thuộc tuyến tính bằng hình' });
    var P = LA.panel(ui);
    var zero = function (v) { return Math.abs(v[0]) < 1e-9 && Math.abs(v[1]) < 1e-9; };

    function relation() {
      var u = st.a, v = st.b, w = st.c, d = crs(u, v), N = function (x) { return LA.texN(x, 2); };
      var names = st.three ? [u, v, w] : [u, v];
      var z = -1; names.forEach(function (q, i) { if (z < 0 && zero(q)) z = i; });
      if (z >= 0) return { dep: true, tex: '1\\cdot\\vec ' + 'uvw'[z] + ' = \\vec 0' };
      if (Math.abs(d) < 1e-9) {
        var i = u[0] !== 0 ? 0 : 1, k = v[i] / u[i];
        return { dep: true, tex: '\\vec v = ' + N(k) + '\\,\\vec u' };
      }
      if (!st.three) return { dep: false, tex: 'c_1\\vec u + c_2\\vec v = \\vec 0 \\Rightarrow c_1 = c_2 = 0' };
      var c1 = crs(w, v) / d, c2 = crs(u, w) / d;
      return { dep: true, tex: '\\vec w = (' + N(c1) + ')\\,\\vec u + (' + N(c2) + ')\\,\\vec v' };
    }
    function refresh() {
      syncInputs();
      inputs.forEach(function (q) { if (q[0] === 'c') q[2].closest('fieldset').style.display = st.three ? '' : 'none'; });
      var area = Math.abs(crs(st.a, st.b)), q = relation();
      out('s', f(area)); out('k', q.dep ? 'Phụ thuộc tuyến tính' : 'Độc lập tuyến tính');
      out('h', q.dep ? (st.three && area > 1e-9 ? 'w viết được theo u, v' : 'có hệ thức với hệ số khác 0') : 'chỉ có hệ số bằng 0');
      P('$$' + q.tex + '$$');
    }
    function draw(board, C) {
      var O = hidden(board, function () { return [0, 0]; });
      var A = handle(board, 'a', C.blue), Bb = handle(board, 'b', C.orange);
      var S = hidden(board, function () { return [st.a[0] + st.b[0], st.a[1] + st.b[1]]; });
      board.create('polygon', [O, A, S, Bb], { fillColor: C.fillPurple, borders: { strokeColor: C.muted, strokeWidth: 1, dash: 2 }, vertices: { visible: false }, highlight: false, fixed: true, withLabel: false });
      LA.arrow(board, O, A, C.blue); LA.arrow(board, O, Bb, C.orange);
      label(board, function () { return st.a; }, 'u', C.blue, 0.35, -0.3); label(board, function () { return st.b; }, 'v', C.orange, -0.3, 0.45);
      if (st.three) { var W = handle(board, 'c', C.green); LA.arrow(board, O, W, C.green); label(board, function () { return st.c; }, 'w', C.green, 0.35, -0.4); }
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
