/* ch04_bao_toan.js — Bảo toàn động lượng khi một vật tách thành hai mảnh (súng giật, nổ, người nhảy khỏi thuyền), 1 chiều.
   Trước: khối M = m₁ + m₂ chuyển động với V. Ô nhập m₁, m₂, V, v₁' → v₂' = (MV − m₁v₁')/m₂. Nút ▶ phát: tách lúc t = 1 s. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var TMAX = 3, TS = 1;
  GeoWidget.register('ch04_bao_toan', function (ui, el) {
    var D0 = { m1: 3, m2: 5, V: 0, u1: 10 };
    var st = { m1: D0.m1, m2: D0.m2, V: D0.V, u1: D0.u1, t: 0, playing: false, last: 0 };
    var g = ui.group('Hệ tách thành hai mảnh (chiều dương sang phải)');
    var inp = {};
    [['m1', 'Khối lượng mảnh 1: m₁ (kg)', 0.1, 50], ['m2', 'Khối lượng mảnh 2: m₂ (kg)', 0.1, 50], ['V', 'Vận tốc cả khối trước khi tách V (m/s)', -6, 6], ['u1', "Vận tốc mảnh 1 sau khi tách v₁' (m/s)", -20, 20]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], onChange: function (v) { st[k[0]] = v; fit(); refresh(); } }, g);
    });
    var stt = ui.slider({ label: 'Thời điểm t (tách lúc t = 1 s)', min: 0, max: TMAX, step: 0.01, value: 0, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; ['m1', 'm2', 'V', 'u1'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); st.t = 0; stt.set(0); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['pb', 'Động lượng trước: p = (m₁ + m₂)V'], ['u2', "Vận tốc mảnh 2 sau khi tách: v₂'"], ['pa', "Động lượng sau: m₁v₁' + m₂v₂'"], ['vb', 'Vận tốc khối tâm trước'], ['va', 'Vận tốc khối tâm sau'],
      ['Kb', 'Động năng trước'], ['Ka', 'Động năng sau'], ['dK', 'Động năng tăng thêm (năng lượng giải phóng)'], ['rat', "Tỉ số v₁'/v₂'"]]);
    var B = GeoWidget.board2d(ui, { bbox: [-14, 6.2, 14, -2.6], keepAspect: false, ratio: 0.45, maxH: 340, aria: 'Một khối tách thành hai mảnh, khối tâm chuyển động đều', hint: 'Đổi m, V, v₁ rồi bấm ▶ · Cuộn để phóng to' });
    function wd(m) { return Math.min(6, 1.5 + 0.4 * m); }
    function U2() { return ((st.m1 + st.m2) * st.V - st.m1 * st.u1) / st.m2; }
    function pos(t) {
      var w1 = wd(st.m1), w2 = wd(st.m2), W = w1 + w2, M = st.m1 + st.m2, c1, c2;
      if (t < TS) { c1 = st.V * (t - TS) - W / 2 + w1 / 2; c2 = st.V * (t - TS) + W / 2 - w2 / 2; }
      else { c1 = -W / 2 + w1 / 2 + st.u1 * (t - TS); c2 = W / 2 - w2 / 2 + U2() * (t - TS); }
      return { c1: c1, c2: c2, cm: (st.m1 * c1 + st.m2 * c2) / M, w1: w1, w2: w2 };
    }
    function fit() {
      if (!B || !B.board) return;
      var L = 12;
      for (var i = 0; i <= 60; i++) { var p = pos(TMAX * i / 60); L = Math.max(L, Math.abs(p.c1) + p.w1, Math.abs(p.c2) + p.w2, Math.abs(p.cm)); }
      L = L * 1.1;
      B.board.setBoundingBox([-L, 6.2, L, -2.6], false);
    }
    function refresh() {
      var M = st.m1 + st.m2, u2 = U2(), pb = M * st.V, pa = st.m1 * st.u1 + st.m2 * u2;
      var Kb = M * st.V * st.V / 2, Ka = st.m1 * st.u1 * st.u1 / 2 + st.m2 * u2 * u2 / 2;
      out('pb', f(pb) + ' kg·m/s'); out('u2', f(u2) + ' m/s'); out('pa', f(pa) + ' kg·m/s'); out('vb', f(pb / M) + ' m/s'); out('va', f(pa / M) + ' m/s');
      out('Kb', f(Kb) + ' J'); out('Ka', f(Ka) + ' J'); out('dK', f(Ka - Kb) + ' J'); out('rat', u2 === 0 ? '—' : f(st.u1 / u2));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var Y = 1.6, H = 0.9;
      board.create('segment', [[-1000, Y - H / 2], [1000, Y - H / 2]], { strokeColor: C.border, strokeWidth: 1, fixed: true, highlight: false });
      function bp(cf, wf, col) {
        return board.create('polygon', [
          [function () { return cf() - wf() / 2; }, Y - H / 2], [function () { return cf() + wf() / 2; }, Y - H / 2],
          [function () { return cf() + wf() / 2; }, Y + H / 2], [function () { return cf() - wf() / 2; }, Y + H / 2]],
          { fillColor: col, fillOpacity: 0.85, borders: { strokeColor: col }, vertices: { visible: false }, fixed: true, highlight: false });
      }
      bp(function () { return pos(st.t).c1; }, function () { return wd(st.m1); }, C.blue);
      bp(function () { return pos(st.t).c2; }, function () { return wd(st.m2); }, C.orange);
      board.create('point', [function () { return pos(st.t).cm; }, 0.1], { name: '', size: 6, color: C.purple, fixed: true });
      board.create('segment', [[function () { return pos(0).cm; }, 0.1], [function () { return pos(TMAX).cm; }, 0.1]], { strokeColor: C.purple, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      function vel(i) { return function () { var a = st.t < TS ? st.V : (i === 1 ? st.u1 : U2()); return a; }; }
      var kk = function () { var b = board.getBoundingBox(); return (b[2] - b[0]) * 0.012; };
      board.create('arrow', [[function () { return pos(st.t).c1; }, Y + 1.0], [function () { return pos(st.t).c1 + vel(1)() * kk(); }, Y + 1.0]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('arrow', [[function () { return pos(st.t).c2; }, Y + 1.8], [function () { return pos(st.t).c2 + vel(2)() * kk(); }, Y + 1.8]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      var bb = function () { return board.getBoundingBox(); };
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.02; }, 5.5, function () { return 'mảnh 1 (xanh dương): v = ' + f(vel(1)()) + ' m/s   ·   mảnh 2 (cam): v = ' + f(vel(2)()) + ' m/s'; }], { fontSize: 13, fixed: true, color: C.text });
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.02; }, -1.6, function () { return 'chấm tím: khối tâm, luôn chạy đều với ' + f(st.V) + ' m/s   ·   t = ' + f(st.t) + ' s' + (st.t >= TS ? ' (đã tách)' : ''); }], { fontSize: 13, fixed: true, color: C.purple });
      fit(); refresh();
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
    el.__debug = function () { var M = st.m1 + st.m2; return { m1: st.m1, m2: st.m2, V: st.V, u1: st.u1, u2: U2(), pb: M * st.V, pa: st.m1 * st.u1 + st.m2 * U2(), t: st.t }; };
  });
})();
