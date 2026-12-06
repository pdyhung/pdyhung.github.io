/* ch04_dong_luong.js — Động lượng của vật và của hệ hai vật (1 chiều): p = mv, p hệ = tổng = M·v_cm, K = p²/2m.
   Ô nhập m₁, v₁, m₂, v₂; nút ▶ cho hai vật chạy trên hai làn song song cùng khối tâm. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var TMAX = 2, X1 = -4, X2 = 4;
  GeoWidget.register('ch04_dong_luong', function (ui, el) {
    var D0 = { m1: 2, v1: 4, m2: 3, v2: -1 };
    var st = { m1: D0.m1, v1: D0.v1, m2: D0.m2, v2: D0.v2, t: 0, playing: false, last: 0 };
    var g = ui.group('Hai vật (chiều dương sang phải)');
    var inp = {};
    [['m1', 'Khối lượng m₁ (kg)', 0.5, 20], ['v1', 'Vận tốc v₁ (m/s)', -6, 6], ['m2', 'Khối lượng m₂ (kg)', 0.5, 20], ['v2', 'Vận tốc v₂ (m/s)', -6, 6]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], onChange: function (v) { st[k[0]] = v; refresh(); } }, g);
    });
    var stt = ui.slider({ label: 'Thời điểm t', min: 0, max: TMAX, step: 0.01, value: 0, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; ['m1', 'v1', 'm2', 'v2'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); st.t = 0; stt.set(0); refresh(); }, 'btn secondary');
    var out = ui.readout([['p1', 'Động lượng vật 1: p₁ = m₁v₁'], ['p2', 'Động lượng vật 2: p₂ = m₂v₂'], ['p', 'Động lượng hệ: p = p₁ + p₂'], ['M', 'Khối lượng hệ: M = m₁ + m₂'],
      ['vcm', 'Vận tốc khối tâm: v_cm = p / M'], ['K1', 'Động năng K₁ = ½m₁v₁²'], ['K2', 'Động năng K₂ = ½m₂v₂²'], ['K', 'Động năng hệ: K = K₁ + K₂'], ['chk', 'Kiểm tra K₁ = p₁²/(2m₁)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-17, 8.4, 17, -2.4], keepAspect: false, ratio: 0.5, maxH: 360, aria: 'Hai vật trên hai làn kèm mũi tên động lượng và khối tâm', hint: 'Đổi m, v rồi bấm ▶ · Cuộn để phóng to' });
    function wd(m) { return Math.min(7, 2 + 0.4 * m); }
    function x1() { return X1 + st.v1 * st.t; }
    function x2() { return X2 + st.v2 * st.t; }
    function xc() { return (st.m1 * x1() + st.m2 * x2()) / (st.m1 + st.m2); }
    function refresh() {
      var p1 = st.m1 * st.v1, p2 = st.m2 * st.v2, p = p1 + p2, M = st.m1 + st.m2;
      out('p1', f(p1) + ' kg·m/s'); out('p2', f(p2) + ' kg·m/s'); out('p', f(p) + ' kg·m/s'); out('M', f(M) + ' kg');
      out('vcm', f(p / M) + ' m/s'); out('K1', f(st.m1 * st.v1 * st.v1 / 2) + ' J'); out('K2', f(st.m2 * st.v2 * st.v2 / 2) + ' J');
      out('K', f(st.m1 * st.v1 * st.v1 / 2 + st.m2 * st.v2 * st.v2 / 2) + ' J'); out('chk', f(p1 * p1 / (2 * st.m1)) + ' J');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var L1 = 6.2, L2 = 3.4, L3 = 0.4;
      var k = function () { var m = Math.max(1, Math.abs(st.m1 * st.v1), Math.abs(st.m2 * st.v2), Math.abs(st.m1 * st.v1 + st.m2 * st.v2)); return Math.min(0.35, 8 / m); };
      [L1, L2, L3].forEach(function (y) { board.create('segment', [[-16.5, y - 0.6], [16.5, y - 0.6]], { strokeColor: C.border, strokeWidth: 1, fixed: true, highlight: false }); });
      
      function bp(cxf, yc, wf, hh, col) {
        return board.create('polygon', [
          [function () { return cxf() - wf() / 2; }, yc - hh / 2], [function () { return cxf() + wf() / 2; }, yc - hh / 2],
          [function () { return cxf() + wf() / 2; }, yc + hh / 2], [function () { return cxf() - wf() / 2; }, yc + hh / 2]],
          { fillColor: col, fillOpacity: 0.85, borders: { strokeColor: col }, vertices: { visible: false }, fixed: true, highlight: false });
      }
      bp(x1, L1, function () { return wd(st.m1); }, 1.0, C.blue);
      bp(x2, L2, function () { return wd(st.m2); }, 1.0, C.orange);
      board.create('point', [xc, L3], { name: '', size: 6, color: C.purple, fixed: true });
      board.create('segment', [[function () { return Math.min(xc(), (X1 * st.m1 + X2 * st.m2) / (st.m1 + st.m2)); }, L3], [function () { return Math.max(xc(), (X1 * st.m1 + X2 * st.m2) / (st.m1 + st.m2)); }, L3]], { strokeColor: C.purple, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      function pa(xf, y, pf, col) {
        board.create('arrow', [[xf, y], [function () { return xf() + pf() * k(); }, y]], { strokeColor: col, strokeWidth: 4, fixed: true, highlight: false });
      }
      pa(x1, L1 + 0.95, function () { return st.m1 * st.v1; }, C.green);
      pa(x2, L2 + 0.95, function () { return st.m2 * st.v2; }, C.green);
      pa(xc, L3 + 0.95, function () { return st.m1 * st.v1 + st.m2 * st.v2; }, C.red);
      var tx = function (y, s, col) { board.create('text', [-16.5, y, s], { color: col, fontSize: 13, fixed: true }); };
      tx(L1 + 1.5, function () { return 'vật 1: p₁ = ' + f(st.m1 * st.v1) + ' kg·m/s'; }, C.blue);
      tx(L2 + 1.5, function () { return 'vật 2: p₂ = ' + f(st.m2 * st.v2) + ' kg·m/s'; }, C.orange);
      tx(L3 + 1.5, function () { return 'khối tâm: p = ' + f(st.m1 * st.v1 + st.m2 * st.v2) + ' kg·m/s (mũi tên đỏ)'; }, C.purple);
      board.create('text', [11.5, -1.5, function () { return 't = ' + f(st.t) + ' s'; }], { fontSize: 13, fixed: true });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(TMAX, st.t + (now - st.last) / 1000); st.last = now;
        stt.set(st.t);
        if (st.t >= TMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var p = st.m1 * st.v1 + st.m2 * st.v2; return { m1: st.m1, v1: st.v1, m2: st.m2, v2: st.v2, p: p, vcm: p / (st.m1 + st.m2), t: st.t }; };
  });
})();
