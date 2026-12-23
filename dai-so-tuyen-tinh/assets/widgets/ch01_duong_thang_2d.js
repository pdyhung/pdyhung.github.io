/* ch01_duong_thang_2d.js — Đường thẳng x(t) = p + t·v trong mặt phẳng: kéo P, kéo ngọn của v, đổi t. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }

  GeoWidget.register('ch01_duong_thang_2d', function (ui, el) {
    var st = { p: [-1, 2], v: [2, 1], t: 1.5, play: false }, last = 0, inp = [];
    var gp = ui.group('Điểm P (vectơ p)'), gv = ui.group('Vectơ chỉ phương v');
    function num(key, i, parent) {
      inp.push([key, i, ui.number({ label: 'Thành phần ' + (i + 1), value: st[key][i], min: -8, max: 8, step: 0.1, onChange: function (x) { st[key][i] = x; B.build(draw); } }, parent)]);
    }
    num('p', 0, gp); num('p', 1, gp); num('v', 0, gv); num('v', 1, gv);
    var s = ui.slider({ label: 'Tham số t', min: -4, max: 4, step: 0.05, value: st.t, decimals: 2, onInput: function (x) { st.t = x; st.play = false; if (B) B.board.update(); refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Cho t chạy từ −4 đến 4', function () { st.t = -4; st.play = true; last = 0; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { Object.assign(st, { p: [-1, 2], v: [2, 1], t: 1.5, play: false }); s.set(1.5); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['x', 'Điểm X(t) = p + t·v'], ['eq', 'Phương trình thường'], ['pos', 'Vị trí của X']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6.5, 8, -5.5], axis: true, grid: true, aria: 'Đường thẳng tham số p + t·v' });
    var P = LA.panel(ui);

    function X() { return [st.p[0] + st.t * st.v[0], st.p[1] + st.t * st.v[1]]; }
    function refresh() {
      inp.forEach(function (q) { if (document.activeElement !== q[2]) { q[2].value = st[q[0]][q[1]]; q[2].classList.remove('invalid'); } });
      var v = st.v, p = st.p, x = X();
      out('x', pair(x));
      if (!v[0] && !v[1]) { out('eq', 'không phải đường thẳng (v = 0)'); out('pos', 'luôn trùng P'); }
      else {
        var m = v[1] / v[0], k = p[1] - m * p[0], ks = +k.toFixed(2);
        out('eq', !v[0] ? 'x = ' + f(p[0]) : !v[1] ? 'y = ' + f(p[1]) : 'y = ' + (f(m) === '1' ? '' : f(m) === '−1' ? '−' : f(m)) + 'x' + (ks ? (ks > 0 ? ' + ' : ' − ') + f(Math.abs(k)) : ''));
        out('pos', st.t === 0 ? 'trùng P' : st.t === 1 ? 'trùng Q = P + v' : st.t < 0 ? 'phía ngược hướng v' : st.t < 1 ? 'giữa P và Q' : 'phía cùng hướng v, quá Q');
      }
      P('$$\\vec x(t) = ' + LA.texV(p, 2) + (st.t < 0 ? ' - ' : ' + ') + LA.texN(Math.abs(st.t), 2) + LA.texV(v, 2) + ' = ' + LA.texV(x, 2) + '$$');
    }
    function draw(board, C) {
      function hid(fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
      function tip() { return [st.p[0] + st.v[0], st.p[1] + st.v[1]]; }
      var O = hid(function () { return [0, 0]; }), nz = function () { return !!(st.v[0] || st.v[1]); };
      var A = board.create('point', st.p.slice(), { name: 'P', size: 5, color: C.blue, label: { offset: [-16, 14] } });
      var Q = board.create('point', tip(), { name: 'Q', size: 5, color: C.orange, label: { offset: [-16, 14] } });
      board.create('line', [A, hid(function () { return nz() ? tip() : [st.p[0] + 1e-6, st.p[1]]; })], { strokeColor: C.green, highlightStrokeColor: C.green, strokeWidth: 3, strokeOpacity: 0.6, fixed: true, visible: nz });
      LA.arrow(board, O, A, C.blue);
      LA.arrow(board, A, Q, C.orange, { strokeWidth: 5 });
      var M = board.create('point', [function () { return X()[0]; }, function () { return X()[1]; }], { name: 'X', size: 6, color: C.purple, fixed: true, label: { offset: [10, -16] } });
      LA.arrow(board, O, M, C.purple, { dash: 2, strokeWidth: 2 });
      A.on('drag', function () { st.p = [r1(A.X()), r1(A.Y())]; A.setPosition(JXG.COORDS_BY_USER, st.p); Q.setPosition(JXG.COORDS_BY_USER, tip()); board.update(); refresh(); });
      Q.on('drag', function () { st.v = [r1(Q.X() - st.p[0]), r1(Q.Y() - st.p[1])]; Q.setPosition(JXG.COORDS_BY_USER, tip()); board.update(); refresh(); });
      refresh();
    }
    ui.loop(function (now) {
      if (!st.play) { last = 0; return; }
      if (last) st.t = Math.min(4, st.t + (now - last) / 1000);
      last = now; if (st.t >= 4) st.play = false;
      s.set(st.t); if (B && B.board) B.board.update(); refresh();
    });
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
