/* ch04_va_cham.js — Va chạm 1 chiều giữa hai xe trên đệm khí, hệ số hồi phục e (e = 1 đàn hồi, e = 0 mềm).
   v₁' = ((m₁ − e m₂)v₁ + (1+e) m₂ v₂)/(m₁+m₂),  v₂' = ((m₂ − e m₁)v₂ + (1+e) m₁ v₁)/(m₁+m₂). Va chạm xảy ra lúc t = 1,5 s. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var TMAX = 3, TC = 1.5;
  GeoWidget.register('ch04_va_cham', function (ui, el) {
    var D0 = { m1: 2, v1: 5, m2: 3, v2: -1, e: 1 };
    var st = { m1: D0.m1, v1: D0.v1, m2: D0.m2, v2: D0.v2, e: D0.e, t: 0, playing: false, last: 0 };
    var g = ui.group('Hai xe (chiều dương sang phải)');
    var inp = {};
    [['m1', 'Khối lượng xe 1: m₁ (kg)', 0.5, 20], ['v1', 'Vận tốc xe 1: v₁ (m/s)', -8, 8], ['m2', 'Khối lượng xe 2: m₂ (kg)', 0.5, 20], ['v2', 'Vận tốc xe 2: v₂ (m/s)', -8, 8]].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: k[2], max: k[3], onChange: function (v) { st[k[0]] = v; fit(); refresh(); } }, g);
    });
    var se = ui.slider({ label: 'Hệ số hồi phục e (1 = đàn hồi, 0 = dính nhau)', min: 0, max: 1, step: 0.05, value: st.e, decimals: 2, unit: '', onInput: function (v) { st.e = v; fit(); refresh(); } });
    var stt = ui.slider({ label: 'Thời điểm t (va chạm lúc t = 1,5 s)', min: 0, max: TMAX, step: 0.01, value: 0, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; ['m1', 'v1', 'm2', 'v2'].forEach(function (k) { st[k] = D0[k]; inp[k].value = D0[k]; }); st.e = D0.e; se.set(D0.e); st.t = 0; stt.set(0); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['pb', 'Động lượng trước = sau: p'], ['Kb', 'Động năng trước va chạm'], ['u1', "Vận tốc xe 1 sau: v₁'"], ['u2', "Vận tốc xe 2 sau: v₂'"], ['pa', "Động lượng sau: m₁v₁' + m₂v₂'"], ['Ka', 'Động năng sau va chạm'],
      ['dK', 'Động năng mất đi'], ['pc', 'Phần trăm động năng mất'], ['vcm', 'Vận tốc khối tâm (không đổi)'], ['kind', 'Loại va chạm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-20, 6, 20, -3], keepAspect: false, ratio: 0.45, maxH: 340, aria: 'Hai xe trên đệm khí va chạm, mũi tên là vận tốc', hint: 'Đổi m, v, e rồi bấm ▶ · Cuộn để phóng to' });
    function wd(m) { return Math.min(7, 2 + 0.5 * m); }
    function hit() { return st.v1 > st.v2; }
    function after() {
      var M = st.m1 + st.m2;
      if (!hit()) return { u1: st.v1, u2: st.v2 };
      return { u1: ((st.m1 - st.e * st.m2) * st.v1 + (1 + st.e) * st.m2 * st.v2) / M, u2: ((st.m2 - st.e * st.m1) * st.v2 + (1 + st.e) * st.m1 * st.v1) / M };
    }
    function pos(t) {
      var w1 = wd(st.m1), w2 = wd(st.m2), a = after(), c1, c2;
      if (!hit()) { c1 = -4 - w1 / 2 + st.v1 * t; c2 = 4 + w2 / 2 + st.v2 * t; }
      else if (t < TC) { c1 = -w1 / 2 + st.v1 * (t - TC); c2 = w2 / 2 + st.v2 * (t - TC); }
      else { c1 = -w1 / 2 + a.u1 * (t - TC); c2 = w2 / 2 + a.u2 * (t - TC); }
      return { c1: c1, c2: c2, w1: w1, w2: w2 };
    }
    function vel(i) { var a = after(); var before = !hit() || st.t < TC; return i === 1 ? (before ? st.v1 : a.u1) : (before ? st.v2 : a.u2); }
    function fit() {
      if (!B || !B.board) return;
      var L = 14;
      for (var i = 0; i <= 60; i++) { var p = pos(TMAX * i / 60); L = Math.max(L, Math.abs(p.c1) + p.w1, Math.abs(p.c2) + p.w2); }
      L = L * 1.08;
      B.board.setBoundingBox([-L, 6, L, -3], false);
    }
    function refresh() {
      var M = st.m1 + st.m2, a = after(), p = st.m1 * st.v1 + st.m2 * st.v2, pa = st.m1 * a.u1 + st.m2 * a.u2;
      var Kb = st.m1 * st.v1 * st.v1 / 2 + st.m2 * st.v2 * st.v2 / 2, Ka = st.m1 * a.u1 * a.u1 / 2 + st.m2 * a.u2 * a.u2 / 2;
      out('pb', f(p) + ' kg·m/s'); out('Kb', f(Kb) + ' J'); out('u1', f(a.u1) + ' m/s'); out('u2', f(a.u2) + ' m/s'); out('pa', f(pa) + ' kg·m/s'); out('Ka', f(Ka) + ' J');
      out('dK', f(Kb - Ka) + ' J'); out('pc', Kb === 0 ? '—' : f((Kb - Ka) / Kb * 100) + ' %'); out('vcm', f(p / M) + ' m/s');
      out('kind', !hit() ? 'không va chạm (xe 1 không đuổi kịp xe 2)' : st.e >= 0.999 ? 'đàn hồi (K bảo toàn)' : st.e <= 0.001 ? 'mềm (hai xe dính nhau, mất K nhiều nhất)' : 'không đàn hồi');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var Y = 1.6, H = 0.9;
      board.create('segment', [[-1000, Y - H / 2], [1000, Y - H / 2]], { strokeColor: C.border, strokeWidth: 2, fixed: true, highlight: false });
      function bp(cf, wf, col) {
        return board.create('polygon', [
          [function () { return cf() - wf() / 2; }, Y - H / 2], [function () { return cf() + wf() / 2; }, Y - H / 2],
          [function () { return cf() + wf() / 2; }, Y + H / 2], [function () { return cf() - wf() / 2; }, Y + H / 2]],
          { fillColor: col, fillOpacity: 0.85, borders: { strokeColor: col }, vertices: { visible: false }, fixed: true, highlight: false });
      }
      bp(function () { return pos(st.t).c1; }, function () { return wd(st.m1); }, C.blue);
      bp(function () { return pos(st.t).c2; }, function () { return wd(st.m2); }, C.orange);
      var kk = function () { var b = board.getBoundingBox(); return (b[2] - b[0]) * 0.014; };
      board.create('arrow', [[function () { return pos(st.t).c1; }, Y + 1.0], [function () { return pos(st.t).c1 + vel(1) * kk(); }, Y + 1.0]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('arrow', [[function () { return pos(st.t).c2; }, Y + 1.9], [function () { return pos(st.t).c2 + vel(2) * kk(); }, Y + 1.9]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      var bb = function () { return board.getBoundingBox(); };
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.02; }, 5.3, function () { return 'xe 1 (xanh dương): v = ' + f(vel(1)) + ' m/s   ·   xe 2 (cam): v = ' + f(vel(2)) + ' m/s'; }], { fontSize: 13, fixed: true, color: C.text });
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.02; }, -2.0, function () { return 't = ' + f(st.t) + ' s' + (hit() ? (st.t >= TC ? ' (sau va chạm)' : ' (trước va chạm)') : ''); }], { fontSize: 13, fixed: true, color: C.muted });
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
    el.__debug = function () { var a = after(); return { m1: st.m1, v1: st.v1, m2: st.m2, v2: st.v2, e: st.e, u1: a.u1, u2: a.u2, t: st.t }; };
  });
})();
