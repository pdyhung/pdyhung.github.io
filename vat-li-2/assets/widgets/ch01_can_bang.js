/* ch01_can_bang.js — Hai vật tiếp xúc nhiệt: nhiệt độ tiến về cân bằng.
   T_cb = (C1 T1 + C2 T2)/(C1 + C2); T(t) tiến về T_cb theo hàm mũ với hằng số thời gian τ = 1/[G(1/C1 + 1/C2)]. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function nice(span) { var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  function hex(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); var A = hex(a), B = hex(b); return 'rgb(' + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(',') + ')'; }
  var O = { fixed: true, highlight: false };
  function o(x) { var r = { fixed: true, highlight: false }; for (var k in x) r[k] = x[k]; return r; }

  GeoWidget.register('ch01_can_bang', function (ui, el) {
    var D0 = { C1: 2, T1: 90, C2: 3, T2: 20, G: 20 };
    var st = { C1: D0.C1, T1: D0.T1, C2: D0.C2, T2: D0.T2, G: D0.G, t: 0, playing: false, last: 0, clock: 0 };
    var ref = {}, GX = 9.8, GWd = 10.6, GY = 1, GHt = 8.2;
    var dots = [];
    for (var b = 0; b < 2; b++) for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) dots.push({ b: b, x: (b ? 4.1 : 0.5) + 0.6 + c * 1.1, y: 2.7 + r * 1.5, ph: Math.random() * 6.3, ph2: Math.random() * 6.3, w: 0.8 + Math.random() * 0.6 });
    function Teq() { return (st.C1 * st.T1 + st.C2 * st.T2) / (st.C1 + st.C2); }
    function tau() { return 1 / (st.G * (1 / (st.C1 * 1000) + 1 / (st.C2 * 1000))); }
    function tmax() { return 5 * tau(); }
    function T1t(t) { return Teq() + (st.T1 - Teq()) * Math.exp(-t / tau()); }
    function T2t(t) { return Teq() + (st.T2 - Teq()) * Math.exp(-t / tau()); }
    function lo() { return Math.min(st.T1, st.T2) - 5; }
    function hi() { return Math.max(st.T1, st.T2) + 5; }
    function mx(t) { return GX + GWd * t / tmax(); }
    function my(T) { return GY + GHt * (T - lo()) / (hi() - lo()); }
    function amp(T) { return 0.06 + 0.3 * Math.max(0, Math.min(1, (T + 20) / 120)); }
    function ch() { st.t = Math.min(st.t, tmax()); refresh(); }
    var s1 = ui.slider({ label: 'Nhiệt dung vật 1, C₁', min: 0.5, max: 10, step: 0.1, value: st.C1, decimals: 1, unit: 'kJ/K', onInput: function (v) { st.C1 = v; ch(); } });
    var s2 = ui.slider({ label: 'Nhiệt độ đầu vật 1, t₁', min: -20, max: 100, step: 1, value: st.T1, decimals: 0, unit: '°C', onInput: function (v) { st.T1 = v; ch(); } });
    var s3 = ui.slider({ label: 'Nhiệt dung vật 2, C₂', min: 0.5, max: 10, step: 0.1, value: st.C2, decimals: 1, unit: 'kJ/K', onInput: function (v) { st.C2 = v; ch(); } });
    var s4 = ui.slider({ label: 'Nhiệt độ đầu vật 2, t₂', min: -20, max: 100, step: 1, value: st.T2, decimals: 0, unit: '°C', onInput: function (v) { st.T2 = v; ch(); } });
    var s5 = ui.slider({ label: 'Mức tiếp xúc G', min: 5, max: 100, step: 1, value: st.G, decimals: 0, unit: 'W/K', onInput: function (v) { st.G = v; ch(); } });
    var row = ui.row();
    ui.button(row, '▶ Cho tiếp xúc', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.t = 0; for (var k in D0) st[k] = D0[k]; s1.set(D0.C1); s2.set(D0.T1); s3.set(D0.C2); s4.set(D0.T2); s5.set(D0.G); refresh(); }, 'btn secondary');
    var out = ui.readout([['t', 'Thời điểm t'], ['T1', 'Nhiệt độ vật 1'], ['T2', 'Nhiệt độ vật 2'], ['eq', 'Nhiệt độ cân bằng t_cb'], ['Q', 'Nhiệt lượng đã truyền (đến t)'], ['Qt', 'Tổng nhiệt lượng truyền Q = C₁|t₁ − t_cb|'], ['tau', 'Thời gian đặc trưng τ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.3, 10.6, 21, -1.3], keepAspect: false, ratio: 0.5, maxH: 400, aria: 'Hai vật tiếp xúc và đồ thị nhiệt độ theo thời gian', hint: 'Bấm ▶ Cho tiếp xúc · Dao động của chấm (phóng đại) thể hiện động năng phân tử' });
    function refresh() {
      var t = st.t, a = T1t(t), b = T2t(t);
      out('t', f(t, 0) + ' s'); out('T1', f(a, 1) + ' °C'); out('T2', f(b, 1) + ' °C'); out('eq', f(Teq(), 2) + ' °C');
      out('Q', f(Math.abs(st.C1 * (st.T1 - a)), 1) + ' kJ'); out('Qt', f(Math.abs(st.C1 * (st.T1 - Teq())), 1) + ' kJ (từ vật ' + (st.T1 >= st.T2 ? '1 sang vật 2' : '2 sang vật 1') + ')');
      out('tau', f(tau(), 0) + ' s');
      if (ref.b1) { ref.b1.setAttribute({ fillColor: mix(ref.C.blue, ref.C.red, (a + 20) / 120) }); ref.b2.setAttribute({ fillColor: mix(ref.C.blue, ref.C.red, (b + 20) / 120) }); }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      ref.C = C;
      var pol = function (x0, x1) { return board.create('polygon', [[x0, 2], [x1, 2], [x1, 8], [x0, 8]], o({ fillColor: C.blue, fillOpacity: 0.35, borders: { strokeColor: C.text, strokeWidth: 2 }, vertices: { visible: false } })); };
      ref.b1 = pol(0.5, 4.1); ref.b2 = pol(4.1, 7.7);
      dots.forEach(function (d) {
        var T = function () { return d.b ? T2t(st.t) : T1t(st.t); };
        board.create('point', [function () { return d.x + amp(T()) * Math.sin(d.w * st.clock * (4 + 8 * amp(T())) + d.ph); }, function () { return d.y + amp(T()) * Math.sin(d.w * 1.3 * st.clock * (4 + 8 * amp(T())) + d.ph2); }], o({ name: '', size: 3, color: d.b ? C.blue : C.orange, showInfobox: false }));
      });
      board.create('text', [2.3, 8.55, function () { return 'Vật 1: ' + f(T1t(st.t), 1) + ' °C'; }], o({ fontSize: 13, anchorX: 'middle' }));
      board.create('text', [5.9, 8.55, function () { return 'Vật 2: ' + f(T2t(st.t), 1) + ' °C'; }], o({ fontSize: 13, anchorX: 'middle' }));
      board.create('text', [2.3, 1.4, function () { return 'C₁ = ' + f(st.C1, 1) + ' kJ/K'; }], o({ fontSize: 12, color: C.muted, anchorX: 'middle' }));
      board.create('text', [5.9, 1.4, function () { return 'C₂ = ' + f(st.C2, 1) + ' kJ/K'; }], o({ fontSize: 12, color: C.muted, anchorX: 'middle' }));
      var sg = function () { return T1t(st.t) >= T2t(st.t) ? 1 : -1; };
      board.create('arrow', [[function () { return 4.1 - 0.9 * sg(); }, 9.5], [function () { return 4.1 + 0.9 * sg(); }, 9.5]], o({ strokeColor: C.red, strokeWidth: 4, visible: function () { return Math.abs(T1t(st.t) - T2t(st.t)) > 0.3; } }));
      board.create('text', [4.1, 10.1, 'Q'], o({ fontSize: 14, color: C.red, anchorX: 'middle', visible: function () { return Math.abs(T1t(st.t) - T2t(st.t)) > 0.3; } }));
      var ax = o({ strokeColor: C.muted, strokeWidth: 1.5, lastArrow: true });
      board.create('segment', [[GX, GY], [GX + GWd + 0.3, GY]], ax);
      board.create('segment', [[GX, GY], [GX, GY + GHt + 0.8]], ax);
      board.create('curve', [function (s) { return mx(s * tmax()); }, function (s) { return my(T1t(s * tmax())); }, 0, 1], o({ strokeColor: C.orange, strokeWidth: 3 }));
      board.create('curve', [function (s) { return mx(s * tmax()); }, function (s) { return my(T2t(s * tmax())); }, 0, 1], o({ strokeColor: C.blue, strokeWidth: 3 }));
      board.create('segment', [[GX, function () { return my(Teq()); }], [GX + GWd, function () { return my(Teq()); }]], o({ strokeColor: C.green, strokeWidth: 1.5, dash: 2 }));
      board.create('segment', [[function () { return mx(st.t); }, GY], [function () { return mx(st.t); }, GY + GHt]], o({ strokeColor: C.muted, strokeWidth: 1, dash: 1 }));
      board.create('point', [function () { return mx(st.t); }, function () { return my(T1t(st.t)); }], o({ name: '', size: 4, color: C.orange }));
      board.create('point', [function () { return mx(st.t); }, function () { return my(T2t(st.t)); }], o({ name: '', size: 4, color: C.blue }));
      [[function () { return st.T1; }, C.orange], [function () { return st.T2; }, C.blue], [Teq, C.green]].forEach(function (q) {
        board.create('text', [GX - 0.15, function () { return my(q[0]()); }, function () { return f(q[0](), 1); }], o({ fontSize: 11, color: q[1], anchorX: 'right', anchorY: 'middle' }));
      });
      [0, 0.5, 1].forEach(function (k) {
        board.create('text', [GX + GWd * k, GY - 0.25, function () { return f(k * tmax(), 0); }], o({ fontSize: 11, color: C.muted, anchorX: 'middle', anchorY: 'top' }));
      });
      board.create('text', [GX + GWd + 0.3, GY + 0.45, 't (s)'], o({ fontSize: 12, color: C.muted, anchorX: 'right' }));
      board.create('text', [GX + 0.2, GY + GHt + 0.6, 'Nhiệt độ (°C)'], o({ fontSize: 12, color: C.muted }));
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        var dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0; st.last = now;
        st.clock += dt;
        if (st.playing) { st.t = Math.min(tmax(), st.t + dt * tmax() / 8); if (st.t >= tmax()) st.playing = false; refresh(); }
        else B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { C1: st.C1, T1: st.T1, C2: st.C2, T2: st.T2, Teq: Teq(), Q: st.C1 * (st.T1 - Teq()), t: st.t, tau: tau() }; };
  });
})();
