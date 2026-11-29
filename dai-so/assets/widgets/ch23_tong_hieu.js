(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var D2R = Math.PI / 180;
  function deg(x, y) { var a = Math.atan2(y, x) / D2R; if (a < 0) a += 360; return Math.abs(a - 360) < 1e-9 ? 0 : a; }
  function vtxt(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }
  function pt(board, fx, fy) { return board.create('point', [fx, fy], { visible: false, fixed: true, name: '' }); }
  function arrow(board, p, q, col, w, dash) { return board.create('segment', [p, q], { strokeColor: col, strokeWidth: w || 3, lastArrow: { type: 2, size: 6 }, highlight: false, fixed: true, dash: dash || 0 }); }
  function label(board, fx, fy, ft, col) { return board.create('text', [fx, fy, ft], { color: col, fixed: true, fontSize: 14 }); }

  GeoWidget.register('ch23_tong_hieu', function (ui, el) {
    var D = { ux: 3, uy: 1, vx: 1, vy: 3, a: 1, b: 1, mode: 'tam' };
    var st = { ux: D.ux, uy: D.uy, vx: D.vx, vy: D.vy, a: D.a, b: D.b, mode: D.mode };
    var g1 = ui.group('Vectơ u');
    var iu = [ui.number({ label: 'ux =', value: st.ux, min: -9, max: 9, step: 1, onChange: function (v) { st.ux = Math.round(v); sync(); } }, g1),
              ui.number({ label: 'uy =', value: st.uy, min: -9, max: 9, step: 1, onChange: function (v) { st.uy = Math.round(v); sync(); } }, g1)];
    var g2 = ui.group('Vectơ v');
    var iv = [ui.number({ label: 'vx =', value: st.vx, min: -9, max: 9, step: 1, onChange: function (v) { st.vx = Math.round(v); sync(); } }, g2),
              ui.number({ label: 'vy =', value: st.vy, min: -9, max: 9, step: 1, onChange: function (v) { st.vy = Math.round(v); sync(); } }, g2)];
    var g3 = ui.group('Hệ số cho a·u + b·v');
    var ia = ui.number({ label: 'a =', value: st.a, min: -5, max: 5, step: 1, onChange: function (v) { st.a = v; refresh(); sync(); } }, g3);
    var ib = ui.number({ label: 'b =', value: st.b, min: -5, max: 5, step: 1, onChange: function (v) { st.b = v; refresh(); sync(); } }, g3);
    ui.select({ label: 'Hiển thị', value: st.mode, options: [['tam', 'Tổng u + v (quy tắc tam giác)'], ['hbh', 'Tổng u + v (hình bình hành)'], ['hieu', 'Hiệu u − v'], ['tohop', 'Tổ hợp a·u + b·v']], onChange: function (v) { st.mode = v; sync(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; ia.value = st.a; ib.value = st.b; sync(); }, 'btn secondary');
    var out = ui.readout([['sum', 'u + v'], ['dif', 'u − v'], ['comb', 'a·u + b·v'], ['ls', '|u + v|'], ['ld', '|u − v|'], ['lu', '|u| và |v|']]);
    var B = GeoWidget.board2d(ui, { bbox: [-12, 12, 12, -12], axis: true, grid: true, aria: 'Cộng và trừ hai vectơ' });
    var U = null, V = null;
    function sync() { iu[0].value = st.ux; iu[1].value = st.uy; iv[0].value = st.vx; iv[1].value = st.vy; B.build(draw); refresh(); }
    function refresh() {
      var sx = st.ux + st.vx, sy = st.uy + st.vy, dx = st.ux - st.vx, dy = st.uy - st.vy;
      out('sum', vtxt(sx, sy)); out('dif', vtxt(dx, dy));
      out('comb', vtxt(st.a * st.ux + st.b * st.vx, st.a * st.uy + st.b * st.vy));
      out('ls', f(Math.hypot(sx, sy))); out('ld', f(Math.hypot(dx, dy)));
      out('lu', f(Math.hypot(st.ux, st.uy)) + ' và ' + f(Math.hypot(st.vx, st.vy)) + (Math.hypot(sx, sy) <= Math.hypot(st.ux, st.uy) + Math.hypot(st.vx, st.vy) + 1e-9 ? ' (|u+v| ≤ |u|+|v|)' : ''));
    }
    function draw(board, C) {
      U = board.create('point', [st.ux, st.uy], { name: 'u', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      V = board.create('point', [st.vx, st.vy], { name: 'v', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      var O = pt(board, 0, 0);
      var S = pt(board, function () { return U.X() + V.X(); }, function () { return U.Y() + V.Y(); });
      if (st.mode === 'tam') {
        arrow(board, O, U, C.blue, 3);
        arrow(board, U, S, C.orange, 3);
        arrow(board, O, S, C.green, 4);
        label(board, function () { return S.X() + 0.3; }, function () { return S.Y() + 0.3; }, function () { return 'u + v'; }, C.green);
      } else if (st.mode === 'hbh') {
        arrow(board, O, U, C.blue, 3);
        arrow(board, O, V, C.orange, 3);
        board.create('segment', [U, S], { strokeColor: C.orange, dash: 2, strokeWidth: 2, highlight: false, fixed: true });
        board.create('segment', [V, S], { strokeColor: C.blue, dash: 2, strokeWidth: 2, highlight: false, fixed: true });
        arrow(board, O, S, C.green, 4);
        label(board, function () { return S.X() + 0.3; }, function () { return S.Y() + 0.3; }, function () { return 'u + v'; }, C.green);
      } else if (st.mode === 'hieu') {
        arrow(board, O, U, C.blue, 3);
        arrow(board, O, V, C.orange, 3);
        arrow(board, V, U, C.red, 4);
        label(board, function () { return (U.X() + V.X()) / 2 + 0.3; }, function () { return (U.Y() + V.Y()) / 2 + 0.3; }, function () { return 'u − v'; }, C.red);
      } else {
        var P = pt(board, function () { return st.a * U.X(); }, function () { return st.a * U.Y(); });
        var Q = pt(board, function () { return st.a * U.X() + st.b * V.X(); }, function () { return st.a * U.Y() + st.b * V.Y(); });
        arrow(board, O, U, C.blue, 2, 2);
        arrow(board, O, V, C.orange, 2, 2);
        arrow(board, O, P, C.blue, 3);
        arrow(board, P, Q, C.orange, 3);
        arrow(board, O, Q, C.green, 4);
        label(board, function () { return Q.X() + 0.3; }, function () { return Q.Y() + 0.3; }, function () { return 'a·u + b·v'; }, C.green);
      }
      function onDrag() {
        st.ux = Math.round(U.X()); st.uy = Math.round(U.Y()); st.vx = Math.round(V.X()); st.vy = Math.round(V.Y());
        iu[0].value = st.ux; iu[1].value = st.uy; iv[0].value = st.vx; iv[1].value = st.vy; refresh();
      }
      U.on('drag', onDrag); V.on('drag', onDrag);
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
