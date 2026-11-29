(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var D2R = Math.PI / 180;
  function deg(x, y) { var a = Math.atan2(y, x) / D2R; if (a < 0) a += 360; return Math.abs(a - 360) < 1e-9 ? 0 : a; }
  function vtxt(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }
  function pt(board, fx, fy) { return board.create('point', [fx, fy], { visible: false, fixed: true, name: '' }); }
  function arrow(board, p, q, col, w, dash) { return board.create('segment', [p, q], { strokeColor: col, strokeWidth: w || 3, lastArrow: { type: 2, size: 6 }, highlight: false, fixed: true, dash: dash || 0 }); }
  function label(board, fx, fy, ft, col) { return board.create('text', [fx, fy, ft], { color: col, fixed: true, fontSize: 14 }); }

  GeoWidget.register('ch23_nhan_so', function (ui, el) {
    var D = { k: 2, vx: 2, vy: 1 };
    var st = { k: D.k, vx: D.vx, vy: D.vy };
    var g = ui.group('Vectơ v');
    var iv = [ui.number({ label: 'vx =', value: st.vx, min: -6, max: 6, step: 1, onChange: function (v) { st.vx = Math.round(v); sync(); } }, g),
              ui.number({ label: 'vy =', value: st.vy, min: -6, max: 6, step: 1, onChange: function (v) { st.vy = Math.round(v); sync(); } }, g)];
    var sk = ui.slider({ label: 'Hệ số k', min: -4, max: 4, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; refresh(); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = D.k; st.vx = D.vx; st.vy = D.vy; sk.set(st.k); sync(); }, 'btn secondary');
    var out = ui.readout([['kv', 'k·v = (k·vx; k·vy)'], ['lv', '|v|'], ['lkv', '|k·v|'], ['ratio', '|k|·|v|'], ['rel', 'Hướng của k·v so với v']]);
    var B = GeoWidget.board2d(ui, { bbox: [-14, 14, 14, -14], axis: true, grid: true, aria: 'Nhân vectơ với một số' });
    function sync() { iv[0].value = st.vx; iv[1].value = st.vy; B.build(draw); refresh(); }
    function refresh() {
      var lv = Math.hypot(st.vx, st.vy);
      out('kv', vtxt(st.k * st.vx, st.k * st.vy));
      out('lv', f(lv)); out('lkv', f(Math.hypot(st.k * st.vx, st.k * st.vy))); out('ratio', f(Math.abs(st.k) * lv));
      out('rel', lv === 0 || st.k === 0 ? 'vectơ-không' : st.k > 0 ? 'cùng hướng (k > 0)' : 'ngược hướng (k < 0)');
    }
    function draw(board, C) {
      var V = board.create('point', [st.vx, st.vy], { name: 'v', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 1, snapSizeY: 1 });
      var O = pt(board, 0, 0);
      var K = pt(board, function () { return st.k * V.X(); }, function () { return st.k * V.Y(); });
      board.create('line', [O, V], { strokeColor: C.muted, dash: 2, strokeWidth: 1, highlight: false, fixed: true, straightFirst: true, straightLast: true });
      arrow(board, O, K, C.orange, 4);
      arrow(board, O, V, C.blue, 3);
      label(board, function () { return K.X() + 0.3; }, function () { return K.Y() + 0.4; }, function () { return 'k·v'; }, C.orange);
      V.on('drag', function () { st.vx = Math.round(V.X()); st.vy = Math.round(V.Y()); iv[0].value = st.vx; iv[1].value = st.vy; refresh(); });
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
