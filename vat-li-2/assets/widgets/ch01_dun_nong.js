/* ch01_dun_nong.js — Đồ thị đun nóng: nước đá → nước → hơi nước. Q = mcΔT (đoạn dốc), Q = mL (đoạn nằm ngang).
   c_đá = 2100, c_nước = 4180, c_hơi = 2010 J/(kg·K); L_nc = 3,34·10⁵ J/kg; L_hh = 2,26·10⁶ J/kg. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function nice(span) { var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  function hex(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); var A = hex(a), B = hex(b); return 'rgb(' + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(',') + ')'; }
  var O = { fixed: true, highlight: false };
  function o(x) { var r = { fixed: true, highlight: false }; for (var k in x) r[k] = x[k]; return r; }

  var CI = 2100, CW = 4180, CS = 2010, LF = 3.34e5, LV = 2.26e6;
  var PH = ['Nước đá nóng lên', 'Nước đá nóng chảy ở 0 °C', 'Nước nóng lên', 'Nước sôi, hóa hơi ở 100 °C', 'Hơi nước nóng lên'];
  GeoWidget.register('ch01_dun_nong', function (ui, el) {
    var D0 = { m: 0.5, T0: -20, Tf: 120, P: 2000, s: 0 };
    var st = { m: D0.m, T0: D0.T0, Tf: D0.Tf, P: D0.P, s: 0, playing: false, last: 0 };
    function parts() { var m = st.m; return [m * CI * (0 - st.T0), m * LF, m * CW * 100, m * LV, m * CS * (st.Tf - 100)]; }
    function tot() { return parts().reduce(function (a, b) { return a + b; }, 0); }
    function pts() { var q = parts(), T = [st.T0, 0, 0, 100, 100, st.Tf], X = [0], c = 0; q.forEach(function (x) { c += x; X.push(c / 1000); }); return X.map(function (x, i) { return [x, T[i]]; }); }
    function state(Qj) {
      var q = parts(), c = 0, T = [st.T0, 0, 0, 100, 100, st.Tf];
      for (var i = 0; i < 5; i++) { if (Qj <= c + q[i] + 1e-9 || i === 4) { var u = q[i] > 0 ? Math.min(1, (Qj - c) / q[i]) : 1; return { T: T[i] + (T[i + 1] - T[i]) * u, ph: i }; } c += q[i]; }
    }
    function fit() { var Q = tot() / 1000; if (B && B.board) B.board.setBoundingBox([-0.13 * Q, st.Tf + 25, 1.05 * Q, st.T0 - 48], false); }
    function ch() { fit(); refresh(); }
    var s1 = ui.slider({ label: 'Khối lượng nước đá m', min: 0.1, max: 2, step: 0.05, value: st.m, decimals: 2, unit: 'kg', onInput: function (v) { st.m = v; ch(); } });
    var s2 = ui.slider({ label: 'Nhiệt độ đầu', min: -40, max: -1, step: 1, value: st.T0, decimals: 0, unit: '°C', onInput: function (v) { st.T0 = v; ch(); } });
    var s3 = ui.slider({ label: 'Nhiệt độ cuối (hơi)', min: 101, max: 150, step: 1, value: st.Tf, decimals: 0, unit: '°C', onInput: function (v) { st.Tf = v; ch(); } });
    var s4 = ui.slider({ label: 'Công suất bếp P', min: 200, max: 3000, step: 50, value: st.P, decimals: 0, unit: 'W', onInput: function (v) { st.P = v; refresh(); } });
    var s5 = ui.slider({ label: 'Tiến trình đun', min: 0, max: 1, step: 0.005, value: st.s, scale: 100, decimals: 1, unit: '%', onInput: function (v) { st.s = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Đun', function () { st.s = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; for (var k in D0) st[k] = D0[k]; s1.set(D0.m); s2.set(D0.T0); s3.set(D0.Tf); s4.set(D0.P); s5.set(0); ch(); }, 'btn secondary');
    var out = ui.readout([['q', 'Q từng giai đoạn (kJ): đá | nóng chảy | nước | hóa hơi | hơi'], ['Q', 'Tổng nhiệt lượng'], ['tt', 'Tổng thời gian đun (Q/P)'], ['now', 'Hiện tại: t; Q đã cấp'], ['T', 'Nhiệt độ'], ['ph', 'Giai đoạn']]);
    var B = GeoWidget.board2d(ui, { bbox: [-200, 145, 1600, -52], keepAspect: false, ratio: 0.6, maxH: 420, aria: 'Đồ thị nhiệt độ theo nhiệt lượng khi đun nước đá thành hơi', hint: 'Bấm ▶ Đun · Đoạn nằm ngang: chuyển thể, nhiệt độ không đổi' });
    function refresh() {
      var q = parts(), Qj = st.s * tot(), s = state(Qj), tt = tot() / st.P;
      out('q', q.map(function (x) { return f(x / 1000, 1); }).join(' | '));
      out('Q', f(tot() / 1000, 1) + ' kJ'); out('tt', f(tt, 0) + ' s ≈ ' + f(tt / 60, 1) + ' phút');
      out('now', f(Qj / st.P, 0) + ' s; ' + f(Qj / 1000, 1) + ' kJ'); out('T', f(s.T, 1) + ' °C'); out('ph', PH[s.ph]);
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var Qm = function () { return tot() / 1000; };
      var yb = function () { return st.T0 - 10; };
      var ax = o({ strokeColor: C.muted, strokeWidth: 1.5, lastArrow: true });
      board.create('segment', [[0, yb], [function () { return Qm() * 1.03; }, yb]], ax);
      board.create('segment', [[0, yb], [0, function () { return st.Tf + 20; }]], ax);
      for (var k = 1; k <= 12; k++) (function (k) {
        board.create('text', [function () { return k * nice(Qm()); }, function () { return yb() - 3; }, function () { return f(k * nice(Qm()), 0); }], o({ fontSize: 11, color: C.muted, anchorX: 'middle', anchorY: 'top', visible: function () { return k * nice(Qm()) < Qm() * 0.97; } }));
      })(k);
      [-40, -20, 0, 20, 40, 60, 80, 100, 120, 140].forEach(function (T) {
        board.create('text', [function () { return -0.012 * Qm(); }, T, String(T).replace('-', '−')], o({ fontSize: 11, color: C.muted, anchorX: 'right', anchorY: 'middle', visible: function () { return T >= st.T0 - 5 && T <= st.Tf + 10; } }));
        board.create('segment', [[0, T], [Qm, T]], o({ strokeColor: C.border, strokeWidth: 1, visible: function () { return T >= st.T0 && T <= st.Tf; } }));
      });
      board.create('text', [function () { return Qm() * 1.03; }, function () { return yb() + 6; }, 'Q (kJ)'], o({ fontSize: 12, color: C.muted, anchorX: 'right' }));
      board.create('text', [function () { return 0.01 * Qm(); }, function () { return st.Tf + 17; }, 't (°C)'], o({ fontSize: 12, color: C.muted }));
      for (var i = 0; i < 5; i++) (function (i) {
        board.create('segment', [[function () { return pts()[i][0]; }, function () { return pts()[i][1]; }], [function () { return pts()[i + 1][0]; }, function () { return pts()[i + 1][1]; }]], o({ strokeColor: i % 2 ? C.orange : C.blue, strokeWidth: 4 }));
      })(i);
      var mid = function (i) { return function () { return (pts()[i][0] + pts()[i + 1][0]) / 2; }; };
      board.create('text', [mid(1), 6, 'nóng chảy'], o({ fontSize: 12, color: C.orange, anchorX: 'middle', anchorY: 'bottom' }));
      board.create('text', [mid(3), 106, 'sôi, hóa hơi'], o({ fontSize: 12, color: C.orange, anchorX: 'middle', anchorY: 'bottom' }));
      board.create('text', [function () { return mid(2)() + 0.02 * Qm(); }, 45, 'nước'], o({ fontSize: 12, color: C.blue }));
      board.create('text', [function () { return pts()[0][0] + 0.015 * Qm(); }, function () { return st.T0; }, 'đá'], o({ fontSize: 12, color: C.blue, anchorY: 'top' }));
      board.create('text', [function () { return pts()[5][0]; }, function () { return st.Tf + 4; }, 'hơi'], o({ fontSize: 12, color: C.blue, anchorX: 'right', anchorY: 'bottom' }));
      board.create('point', [function () { return st.s * Qm(); }, function () { return state(st.s * tot()).T; }], o({ name: '', size: 6, color: C.red }));
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.s = Math.min(1, st.s + (now - st.last) / 9000); st.last = now;
        s5.set(st.s); if (st.s >= 1) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { m: st.m, T0: st.T0, Tf: st.Tf, P: st.P, parts: parts(), total: tot(), time: tot() / st.P }; };
  });
})();
