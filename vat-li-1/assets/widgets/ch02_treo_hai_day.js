/* ch02_treo_hai_day.js — Vật treo bằng hai dây: T1 cosα = T2 cosβ, T1 sinα + T2 sinβ = mg. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  function fitBox(B, x0, x1, ym) {
    if (!B || !B.board) return;
    var A = B.board.canvasWidth / B.board.canvasHeight, w = x1 - x0, h = w / A;
    B.board.setBoundingBox([x0, ym + h / 2, x1, ym - h / 2], true);
  }
  function hp(board, x, y) { return board.create('point', [x, y], { visible: false, name: '', fixed: true, withLabel: false }); }
  function arr(board, p, q, col, w, dash, vis) {
    return board.create('arrow', [p, q], { strokeColor: col, strokeWidth: w || 3, fixed: true, highlight: false, dash: dash || 0, visible: vis === undefined ? true : vis });
  }
  function txt(board, x, y, s, col, fs) {
    return board.create('text', [x, y, s], { color: col, fontSize: fs || 13, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_treo_hai_day', function (ui, el) {
    var D0 = { m: 4, a: 30, b: 60 };
    var st = { m: D0.m, a: D0.a, b: D0.b }, LEN = 4;
    function Wt() { return st.m * G; }
    function T1() { return Wt() * Math.cos(st.b * RAD) / Math.sin((st.a + st.b) * RAD); }
    function T2() { return Wt() * Math.cos(st.a * RAD) / Math.sin((st.a + st.b) * RAD); }
    var sm = ui.slider({ label: 'Khối lượng vật m', min: 1, max: 20, step: 0.5, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var sa = ui.slider({ label: 'Góc α của dây 1 với phương ngang', min: 15, max: 75, step: 1, value: st.a, decimals: 0, unit: '°', onInput: function (v) { st.a = v; refresh(); } });
    var sb = ui.slider({ label: 'Góc β của dây 2 với phương ngang', min: 15, max: 75, step: 1, value: st.b, decimals: 0, unit: '°', onInput: function (v) { st.b = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.m = D0.m; st.a = D0.a; st.b = D0.b; sm.set(D0.m); sa.set(D0.a); sb.set(D0.b); refresh(); }, 'btn secondary');
    var out = ui.readout([['W', 'Trọng lượng P = mg'], ['T1', 'Lực căng T₁ (dây trái)'], ['T2', 'Lực căng T₂ (dây phải)'], ['sx', 'ΣFx = T₂cosβ − T₁cosα'], ['sy', 'ΣFy = T₁sinα + T₂sinβ − mg']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -4], axis: false, grid: false, aria: 'Vật treo bằng hai dây nghiêng với các lực căng và trọng lực', hint: 'Đổi m, α, β: hợp lực luôn bằng 0 ở trạng thái cân bằng' });
    function fit() { fitBox(B, -6, 6, 1.2); }
    function k() { return 1.8 / Wt(); }
    function refresh() {
      out('W', f(Wt()) + ' N'); out('T1', f(T1()) + ' N'); out('T2', f(T2()) + ' N');
      var sx = T2() * Math.cos(st.b * RAD) - T1() * Math.cos(st.a * RAD), sy = T1() * Math.sin(st.a * RAD) + T2() * Math.sin(st.b * RAD) - Wt();
      out('sx', f(Math.abs(sx) < 1e-9 ? 0 : sx) + ' N'); out('sy', f(Math.abs(sy) < 1e-9 ? 0 : sy) + ' N');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var Ax = function () { return -LEN * Math.cos(st.a * RAD); }, Ay = function () { return LEN * Math.sin(st.a * RAD); };
      var Bx = function () { return LEN * Math.cos(st.b * RAD); }, By = function () { return LEN * Math.sin(st.b * RAD); };
      board.create('segment', [[Ax, Ay], [0, 0]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[Bx, By], [0, 0]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      board.create('segment', [[0, 0], [0, -0.7]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
      board.create('polygon', [[-0.6, -0.7], [0.6, -0.7], [0.6, -1.9], [-0.6, -1.9]], { fillColor: C.fillBlue, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      txt(board, 0.75, -1.4, function () { return f(st.m) + ' kg'; }, C.text, 12);
      board.create('point', [Ax, Ay], { name: '', face: 'square', size: 5, color: C.muted, fixed: true });
      board.create('point', [Bx, By], { name: '', face: 'square', size: 5, color: C.muted, fixed: true });
      board.create('arc', [hp(board, 0, 0), hp(board, 1.3, 0), hp(board, function () { return 1.3 * Math.cos(st.b * RAD); }, function () { return 1.3 * Math.sin(st.b * RAD); })], { strokeColor: C.muted, strokeWidth: 1.2, fixed: true, highlight: false });
      board.create('arc', [hp(board, 0, 0), hp(board, function () { return -1.3 * Math.cos(st.a * RAD); }, function () { return 1.3 * Math.sin(st.a * RAD); }), hp(board, -1.3, 0)], { strokeColor: C.muted, strokeWidth: 1.2, fixed: true, highlight: false });
      txt(board, function () { return -2.0; }, 0.15, 'α', C.muted, 14); txt(board, 1.6, 0.15, 'β', C.muted, 14);
      arr(board, [0, 0], [function () { return -k() * T1() * Math.cos(st.a * RAD); }, function () { return k() * T1() * Math.sin(st.a * RAD); }], C.orange, 4);
      arr(board, [0, 0], [function () { return k() * T2() * Math.cos(st.b * RAD); }, function () { return k() * T2() * Math.sin(st.b * RAD); }], C.green, 4);
      arr(board, [0, 0], [0, function () { return -k() * Wt(); }], C.red, 4);
      txt(board, function () { return -k() * T1() * Math.cos(st.a * RAD) - 0.3; }, function () { return k() * T1() * Math.sin(st.a * RAD) + 0.3; }, 'T₁', C.orange, 14);
      txt(board, function () { return k() * T2() * Math.cos(st.b * RAD) + 0.1; }, function () { return k() * T2() * Math.sin(st.b * RAD) + 0.3; }, 'T₂', C.green, 14);
      txt(board, 0.2, function () { return -k() * Wt() - 0.1; }, 'P = mg', C.red, 13);
      fit(); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(fit).observe(ui.stage); }
    refresh();
    el.__debug = function () { return { m: st.m, a: st.a, b: st.b, T1: T1(), T2: T2() }; };
  });
})();
