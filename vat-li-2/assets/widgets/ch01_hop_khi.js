/* ch01_hop_khi.js — Hộp khí lí tưởng (thuyết động học phân tử).
   P = N k_B T / V ; <K> = 3/2 k_B T ; v_rms = sqrt(3 k_B T / m). Bên phải: phân bố tốc độ Maxwell f(v). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function nice(span) { var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  function hex(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); var A = hex(a), B = hex(b); return 'rgb(' + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(',') + ')'; }
  var O = { fixed: true, highlight: false };
  function o(x) { var r = { fixed: true, highlight: false }; for (var k in x) r[k] = x[k]; return r; }

  var KB = 1.38e-23, NA = 6.02e23, NP = 60, BH = 8, GX0 = 13.6, GW = 11.4, GH = 7;
  var GAS = { He: 4.00, Ne: 20.2, N2: 28.0, O2: 32.0, CO2: 44.0 };
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  GeoWidget.register('ch01_hop_khi', function (ui, el) {
    var D0 = { gas: 'N2', T: 300, N: 1, V: 4 };
    var st = { gas: D0.gas, T: D0.T, N: D0.N, V: D0.V, playing: true, last: 0, hits: [] };
    var PS = [];
    for (var i = 0; i < NP; i++) PS.push({ x: Math.random(), y: Math.random(), ux: gauss(), uy: gauss() });
    function mass() { return GAS[st.gas] / 1000 / NA; }
    function vrms() { return Math.sqrt(3 * KB * st.T / mass()); }
    function vp() { return Math.sqrt(2 * KB * st.T / mass()); }
    function vmax() { return Math.ceil(1.6 * Math.sqrt(3 * KB * 1000 / mass()) / 500) * 500; }
    function pres() { return st.N * 1e23 * KB * st.T / (st.V * 1e-3); }
    function nShown() { return Math.max(3, Math.min(NP, Math.round(12 * st.N))); }
    function W() { return 1.2 * st.V; }
    function fn(v) { var a = vp(), a0 = Math.sqrt(2 * KB * 100 / mass()); return a0 * v * v * Math.exp(1 - v * v / (a * a)) / (a * a * a); }
    function gx(v) { return GX0 + GW * v / vmax(); }
    var sel = ui.select({ label: 'Chất khí', value: st.gas, options: [['He', 'Heli He (4 g/mol)'], ['Ne', 'Neon Ne (20,2 g/mol)'], ['N2', 'Nitơ N₂ (28 g/mol)'], ['O2', 'Oxi O₂ (32 g/mol)'], ['CO2', 'CO₂ (44 g/mol)']], onChange: function (v) { st.gas = v; refresh(); } });
    var sT = ui.slider({ label: 'Nhiệt độ T', min: 100, max: 1000, step: 1, value: st.T, decimals: 0, unit: 'K', onInput: function (v) { st.T = v; refresh(); } });
    var sN = ui.slider({ label: 'Số phân tử N (×10²³)', min: 0.2, max: 5, step: 0.1, value: st.N, decimals: 1, unit: '', onInput: function (v) { st.N = v; refresh(); } });
    var sV = ui.slider({ label: 'Thể tích V', min: 1, max: 10, step: 0.1, value: st.V, decimals: 1, unit: 'L', onInput: function (v) { st.V = v; refresh(); } });
    var row = ui.row();
    var bp = ui.button(row, '⏸ Tạm dừng', function () { st.playing = !st.playing; bp.textContent = st.playing ? '⏸ Tạm dừng' : '▶ Chạy'; });
    ui.button(row, '↺ Đặt lại', function () { st.gas = D0.gas; sel.value = D0.gas; st.T = D0.T; st.N = D0.N; st.V = D0.V; sT.set(D0.T); sN.set(D0.N); sV.set(D0.V); refresh(); }, 'btn secondary');
    var out = ui.readout([['t', 'Nhiệt độ t = T − 273,15'], ['m', 'Khối lượng một phân tử m'], ['K', 'Động năng trung bình ⟨K⟩ = 3/2·k_B·T'], ['vr', 'Tốc độ căn quân phương v_rms'], ['vp', 'Tốc độ có xác suất lớn nhất v_p'], ['P', 'Áp suất P = N·k_B·T / V'], ['hit', 'Va chạm lên pít-tông (mô hình)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.8, 10.4, 25.8, -1.8], keepAspect: false, ratio: 0.5, maxH: 420, aria: 'Hộp khí với các phân tử chuyển động và đồ thị phân bố tốc độ Maxwell', hint: 'Chấm cam: phân tử nhanh · Đổi T, N, V, chất khí ở khung bên' });
    function refresh() {
      out('t', f(st.T - 273.15) + ' °C');
      out('m', f(mass() / 1e-26) + '·10⁻²⁶ kg');
      out('K', f(1.5 * KB * st.T / 1e-21) + '·10⁻²¹ J');
      out('vr', f(vrms(), 0) + ' m/s'); out('vp', f(vp(), 0) + ' m/s');
      out('P', f(pres() / 1000, 1) + ' kPa');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var w = function () { return W(); };
      var lw = o({ strokeColor: C.text, strokeWidth: 3 });
      board.create('segment', [[0, 0], [w, 0]], lw);
      board.create('segment', [[0, BH], [w, BH]], lw);
      board.create('segment', [[0, 0], [0, BH]], lw);
      board.create('segment', [[function () { return W() + 0.9; }, BH / 2], [w, BH / 2]], o({ strokeColor: C.muted, strokeWidth: 5 }));
      board.create('segment', [[w, -0.3], [w, BH + 0.3]], o({ strokeColor: C.orange, strokeWidth: 7 }));
      PS.forEach(function (p, i) {
        var col = Math.hypot(p.ux, p.uy) > 2 ? C.orange : C.blue;
        board.create('point', [function () { return p.x * W(); }, function () { return p.y * BH; }], o({ name: '', size: 2.5, strokeColor: col, fillColor: col, showInfobox: false, visible: function () { return i < nShown(); } }));
      });
      board.create('text', [0, 9.2, function () { return 'P = ' + f(pres() / 1000, 1) + ' kPa · T = ' + f(st.T, 0) + ' K'; }], o({ fontSize: 14 }));
      var ax = o({ strokeColor: C.muted, strokeWidth: 1.5, lastArrow: true });
      board.create('segment', [[GX0, 0], [GX0 + GW + 0.4, 0]], ax);
      board.create('segment', [[GX0, 0], [GX0, GH + 1.3]], ax);
      board.create('curve', [function (s) { return gx(s * vmax()); }, function (s) { return GH * fn(s * vmax()); }, 0, 1], o({ strokeColor: C.blue, strokeWidth: 3 }));
      board.create('segment', [[function () { return gx(vrms()); }, 0], [function () { return gx(vrms()); }, function () { return GH * fn(vrms()); }]], o({ strokeColor: C.orange, strokeWidth: 2, dash: 2 }));
      board.create('segment', [[function () { return gx(vp()); }, 0], [function () { return gx(vp()); }, function () { return GH * fn(vp()); }]], o({ strokeColor: C.purple, strokeWidth: 2, dash: 2 }));
      board.create('text', [function () { return gx(vrms()) + 0.15; }, function () { return GH * fn(vrms()) * 0.5; }, 'v_rms'], o({ fontSize: 12, color: C.orange }));
      board.create('text', [function () { return gx(vp()) + 0.15; }, function () { return GH * fn(vp()) + 0.35; }, 'v_p'], o({ fontSize: 12, color: C.purple }));
      for (var k = 0; k <= 4; k++) (function (k) {
        board.create('text', [function () { return gx(k * vmax() / 4); }, -0.35, function () { return f(k * vmax() / 4, 0); }], o({ fontSize: 11, color: C.muted, anchorX: 'middle', anchorY: 'top' }));
      })(k);
      board.create('text', [GX0 + GW + 0.4, 0.55, 'v (m/s)'], o({ fontSize: 12, color: C.muted, anchorX: 'right' }));
      board.create('text', [GX0 + 0.25, GH + 1.1, 'Phân bố tốc độ Maxwell f(v)'], o({ fontSize: 12, color: C.muted }));
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.05, (now - st.last) / 1000); st.last = now;
        var sd = Math.sqrt(KB * st.T / mass()) / 160, n = nShown();
        PS.forEach(function (p, i) {
          p.x += p.ux * sd * dt / W(); p.y += p.uy * sd * dt / BH;
          if (p.x > 1) { p.x = 2 - p.x; p.ux = -Math.abs(p.ux); if (i < n) st.hits.push(now); }
          if (p.x < 0) { p.x = -p.x; p.ux = Math.abs(p.ux); }
          if (p.y > 1) { p.y = 2 - p.y; p.uy = -Math.abs(p.uy); }
          if (p.y < 0) { p.y = -p.y; p.uy = Math.abs(p.uy); }
          p.x = Math.max(0, Math.min(1, p.x)); p.y = Math.max(0, Math.min(1, p.y));
        });
        while (st.hits.length && st.hits[0] < now - 2000) st.hits.shift();
        out('hit', f(st.hits.length / 2, 1) + ' lần/s (tăng khi N, T tăng hoặc V giảm)');
        B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { gas: st.gas, T: st.T, N: st.N, V: st.V, P_kPa: pres() / 1000, vrms: vrms(), K: 1.5 * KB * st.T }; };
  });
})();
