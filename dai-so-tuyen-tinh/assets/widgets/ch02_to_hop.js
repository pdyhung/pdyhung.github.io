/* ch02_to_hop.js — Tổ hợp tuyến tính c₁a + c₂b và bài toán "đến đích x". */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }
  function crs(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function hidden(board, fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
  function label(board, fn, s, color, dx, dy) { return board.create('text', [function () { return fn()[0] + dx; }, function () { return fn()[1] + dy; }, s], { color: color, fixed: true, anchorX: 'middle', cssStyle: 'white-space:nowrap' }); }

  GeoWidget.register('ch02_to_hop', function (ui, el) {
    var st = { a: [3, 1], b: [1, 2], x: [5, 5], c1: 1, c2: 1 };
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
    vecInputs('Vectơ a (xanh dương)', 'a'); vecInputs('Vectơ b (cam)', 'b'); vecInputs('Đích x (tím)', 'x');
    var s1 = ui.slider({ label: 'Hệ số c₁', min: -5, max: 5, step: 0.05, value: 1, decimals: 2, onInput: function (v) { st.c1 = v; refresh(true); } });
    var s2 = ui.slider({ label: 'Hệ số c₂', min: -5, max: 5, step: 0.05, value: 1, decimals: 2, onInput: function (v) { st.c2 = v; refresh(true); } });
    var row = ui.row();
    ui.button(row, 'Tìm c₁, c₂ để tới đích', function () {
      var d = crs(st.a, st.b);
      if (Math.abs(d) < 1e-9) { note = 'a và b cùng phương: không giải được duy nhất'; refresh(true, true); return; }
      st.c1 = crs(st.x, st.b) / d; st.c2 = crs(st.a, st.x) / d; s1.set(st.c1); s2.set(st.c2); refresh(true);
    }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.a = [3, 1]; st.b = [1, 2]; st.x = [5, 5]; st.c1 = st.c2 = 1; s1.set(1); s2.set(1); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['r', 'c₁a + c₂b'], ['d', 'Khoảng cách tới đích'], ['s', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 8, 10, -5], axis: true, grid: true, aria: 'Tổ hợp tuyến tính của hai vectơ a và b' });
    var P = LA.panel(ui), note = '';

    function res() { return [st.c1 * st.a[0] + st.c2 * st.b[0], st.c1 * st.a[1] + st.c2 * st.b[1]]; }
    function refresh(upd, keep) {
      if (!keep) note = '';
      syncInputs();
      var r = res(), d = Math.hypot(r[0] - st.x[0], r[1] - st.x[1]);
      out('r', pair(r)); out('d', f(d));
      out('s', note || (d < 0.005 ? 'Đã tới đích!' : Math.abs(crs(st.a, st.b)) < 1e-9 ? 'a, b cùng phương: chỉ đi được trên một đường' : 'Chưa tới đích'));
      P('$$' + LA.texN(st.c1, 2) + LA.texV(st.a, 2) + ' + (' + LA.texN(st.c2, 2) + ')' + LA.texV(st.b, 2) + ' = ' + LA.texV(r, 2) + '$$');
      if (upd && B && B.board) B.board.update();
    }
    function draw(board, C) {
      var O = hidden(board, function () { return [0, 0]; });
      var p1 = function () { return [st.c1 * st.a[0], st.c1 * st.a[1]]; };
      var A = handle(board, 'a', C.blue), Bb = handle(board, 'b', C.orange), X = handle(board, 'x', C.purple);
      LA.arrow(board, O, A, C.blue, { dash: 2, strokeWidth: 2 }); LA.arrow(board, O, Bb, C.orange, { dash: 2, strokeWidth: 2 });
      var P1 = hidden(board, p1), Rr = hidden(board, res);
      LA.arrow(board, O, P1, C.blue, { strokeWidth: 4 }); LA.arrow(board, P1, Rr, C.orange, { strokeWidth: 4 });
      LA.arrow(board, O, Rr, C.green, { strokeWidth: 3 });
      label(board, function () { return st.a; }, 'a', C.blue, 0.35, -0.35); label(board, function () { return st.b; }, 'b', C.orange, -0.35, 0.35);
      label(board, function () { return st.x; }, 'đích x', C.purple, 0.2, 0.55); label(board, res, 'tổ hợp', C.green, 0.9, -0.45);
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
