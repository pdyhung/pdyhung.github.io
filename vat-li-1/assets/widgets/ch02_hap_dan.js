/* ch02_hap_dan.js — Lực hấp dẫn F = G m1 m2 / r²; trường hấp dẫn g = G M / (R + h)²; trọng lượng trên các hành tinh. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  function fitBox(B, x0, x1, ym) {
    if (!B || !B.board) return;
    var A = B.board.canvasWidth / B.board.canvasHeight, w = x1 - x0, h = w / A;
    B.board.setBoundingBox([x0, ym + h / 2, x1, ym - h / 2], true);
  }
  function arr(board, p, q, col, w, dash, vis) {
    return board.create('arrow', [p, q], { strokeColor: col, strokeWidth: w || 3, fixed: true, highlight: false, dash: dash || 0, visible: vis === undefined ? true : vis });
  }
  function txt(board, x, y, s, col, fs) {
    return board.create('text', [x, y, s], { color: col, fontSize: fs || 13, fixed: true, highlight: false });
  }

  var GC = 6.67e-11;
  var PL = { earth: ['Trái Đất', 5.97e24, 6.371e6], moon: ['Mặt Trăng', 7.35e22, 1.737e6], mars: ['Sao Hỏa', 6.42e23, 3.39e6], venus: ['Sao Kim', 4.87e24, 6.052e6], jup: ['Sao Mộc', 1.898e27, 6.99e7] };
  function sci(x) {
    if (x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (+m.toFixed(2) >= 10) { m /= 10; e++; }
    var sup = String(e).replace(/-/g, '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; });
    return GeoWidget.fmt(m, 2) + '·10' + sup;
  }
  GeoWidget.register('ch02_hap_dan', function (ui, el) {
    var D0 = { m1: 60, m2: 80, r: 2, pl: 'earth', mv: 70, h: 0 };
    var st = { m1: D0.m1, m2: D0.m2, r: D0.r, pl: D0.pl, mv: D0.mv, h: D0.h };
    function Fg() { return GC * st.m1 * st.m2 / (st.r * st.r); }
    function gh() { var p = PL[st.pl]; return GC * p[1] / Math.pow(p[2] + st.h * 1000, 2); }
    var g1 = ui.group('Hai vật hút nhau');
    var s1 = ui.slider({ label: 'Khối lượng m₁', min: 1, max: 200, step: 1, value: st.m1, decimals: 0, unit: 'kg', onInput: function (v) { st.m1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Khối lượng m₂', min: 1, max: 200, step: 1, value: st.m2, decimals: 0, unit: 'kg', onInput: function (v) { st.m2 = v; refresh(); } });
    var sr = ui.slider({ label: 'Khoảng cách tâm r', min: 1, max: 10, step: 0.1, value: st.r, decimals: 1, unit: 'm', onInput: function (v) { st.r = v; fit(); refresh(); } });
    var sel = ui.select({ label: 'Thiên thể (trọng lượng và g)', value: st.pl, options: [['earth', 'Trái Đất'], ['moon', 'Mặt Trăng'], ['mars', 'Sao Hỏa'], ['venus', 'Sao Kim'], ['jup', 'Sao Mộc']], onChange: function (v) { st.pl = v; refresh(); } });
    var smv = ui.slider({ label: 'Khối lượng người / vật m', min: 1, max: 100, step: 1, value: st.mv, decimals: 0, unit: 'kg', onInput: function (v) { st.mv = v; refresh(); } });
    var sh = ui.slider({ label: 'Độ cao h so với bề mặt', min: 0, max: 40000, step: 100, value: st.h, decimals: 0, unit: 'km', onInput: function (v) { st.h = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.m1 = D0.m1; st.m2 = D0.m2; st.r = D0.r; st.pl = D0.pl; st.mv = D0.mv; st.h = D0.h; s1.set(D0.m1); s2.set(D0.m2); sr.set(D0.r); sel.value = D0.pl; smv.set(D0.mv); sh.set(D0.h); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực hút F giữa m₁ và m₂'], ['F2', 'F nếu r tăng gấp đôi'], ['g', 'Gia tốc rơi tự do g'], ['W', 'Trọng lượng W = m·g'], ['gE', 'Tỉ số g / g Trái Đất (9,8)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 7, 13, -2], axis: false, grid: false, aria: 'Hai quả cầu hút nhau bằng cặp lực bằng nhau, ngược chiều', hint: 'Đổi m₁, m₂, r: hai lực hút luôn bằng nhau về độ lớn · Mũi tên không vẽ theo tỉ lệ' });
    function fit() { fitBox(B, -1, Math.max(6, st.r + 3), 2.5); }
    function rad(m) { return 0.18 + 0.05 * Math.cbrt(m); }
    function al() { return Math.min(1.0, 0.45 * st.r); }
    function refresh() {
      out('F', sci(Fg()) + ' N'); out('F2', sci(Fg() / 4) + ' N (giảm 4 lần)');
      out('g', f(gh()) + ' m/s²'); out('W', f(st.mv * gh()) + ' N'); out('gE', f(gh() / 9.8));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var x1 = 1, x2 = function () { return 1 + st.r; };
      board.create('segment', [[x1, 2.5], [x2, 2.5]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      txt(board, function () { return 1 + st.r / 2 - 0.4; }, 3.3, function () { return 'r = ' + f(st.r) + ' m'; }, C.muted, 13);
      board.create('circle', [[x1, 2.5], function () { return rad(st.m1); }], { strokeColor: C.blue, strokeWidth: 2, fillColor: C.fillBlue, fixed: true, highlight: false });
      board.create('circle', [[x2, 2.5], function () { return rad(st.m2); }], { strokeColor: C.orange, strokeWidth: 2, fillColor: C.fillOrange, fixed: true, highlight: false });
      txt(board, x1 - 0.15, 1.7, 'm₁', C.blue, 14); txt(board, function () { return x2() - 0.15; }, 1.7, 'm₂', C.orange, 14);
      arr(board, [x1, 2.5], [function () { return x1 + al(); }, 2.5], C.blue, 5);
      arr(board, [x2, 2.5], [function () { return x2() - al(); }, 2.5], C.orange, 5);
      txt(board, function () { var b = board.getBoundingBox(); return b[0] + 0.3; }, 4.6, 'F₁₂ = F₂₁ (cặp lực – phản lực)', C.text, 13);
      fit(); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(fit).observe(ui.stage); }
    refresh();
    el.__debug = function () { return { F: Fg(), g: gh(), W: st.mv * gh(), pl: st.pl }; };
  });
})();
