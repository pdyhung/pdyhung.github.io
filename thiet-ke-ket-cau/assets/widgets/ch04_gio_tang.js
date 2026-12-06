/* ch04_gio_tang.js - Gio tinh theo tang TCVN 2737:1995: k(z), Wj = W0 k c, Fj = Wj*B*dz */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var TER = { A: [250, 0.14], B: [300, 0.18], C: [400, 0.28] };
  var ZONE = { I: 0.065, IA: 0.055, II: 0.095, IIA: 0.083, III: 0.125, IIIA: 0.11, IV: 0.155, V: 0.185 };
  var FL = [['TM', 14.4, 5.2, 4.6], ['MBM', 12.3, 13.3, 12], ['ST', 9.5, 13.3, 12], ['HB', 8.7, 9.3, 6], ['T3', 5.7, 13.3, 12], ['T2', 2.8, 13.3, 12]];
  GeoWidget.register('ch04_gio_tang', function (ui, el) {
    var st = { z: 'IIA', t: 'C', c: 1.4, dir: 'y' };
    ui.select({ label: 'Vùng áp lực gió', value: st.z, options: Object.keys(ZONE).map(function (k) { return [k, 'Vùng ' + k + ' (W0 = ' + f(ZONE[k] * 10, 3) + ' kN/m²)']; }), onChange: function (v) { st.z = v; draw(); } });
    ui.select({ label: 'Địa hình', value: st.t, options: [['A', 'A - trống trải'], ['B', 'B - tương đối trống trải'], ['C', 'C - bị che chắn (đô thị)']], onChange: function (v) { st.t = v; draw(); } });
    ui.select({ label: 'Phương gió', value: st.dir, options: [['x', 'Gió theo X (dùng By)'], ['y', 'Gió theo Y (dùng Bx)']], onChange: function (v) { st.dir = v; draw(); } });
    var g = ui.group('Hệ số khí động');
    ui.number({ label: 'c = 0,8 + 0,6', value: st.c, min: 0.5, max: 2.5, step: 0.1, onChange: function (v) { st.c = v; draw(); } }, g);
    var out = ui.readout([['w0', 'W0'], ['sum', 'Tổng lực gió'], ['top', 'Tầng đỉnh: k, Wj'], ['base', 'Lực cắt chân (T1 lên)']]);
    function calc() {
      var w0 = ZONE[st.z], rows = [], prev = 0, tot = 0, sorted = FL.slice().sort(function (a, b) { return a[1] - b[1]; });
      sorted.forEach(function (r) {
        var k = 1.844 * Math.pow(r[1] / TER[st.t][0], TER[st.t][1]);
        var wj = w0 * k * st.c, B = st.dir === 'y' ? r[2] : r[3], dz = r[1] - prev, F = wj * B * dz;
        prev = r[1]; tot += F; rows.push({ n: r[0], z: r[1], k: k, wj: wj, B: B, dz: dz, F: F });
      });
      return { w0: w0, rows: rows.reverse(), tot: tot };
    }
    function draw() {
      var c = calc(), h = '<div style="padding:8px;color:var(--text);overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><tr>';
      ['Tầng', 'z (m)', 'k(z)', 'Wj (T/m²)', 'B (m)', 'Δz (m)', 'F (T)', 'F (kN)'].forEach(function (t) { h += '<th style="border-bottom:1px solid var(--border);text-align:right;padding:3px">' + t + '</th>'; });
      h += '</tr>';
      c.rows.forEach(function (r) {
        h += '<tr>' + [r.n, f(r.z, 1), f(r.k, 4), f(r.wj, 4), f(r.B, 1), f(r.dz, 1), f(r.F, 3), f(r.F * 10, 1)].map(function (t) { return '<td style="text-align:right;padding:3px;border-bottom:1px solid var(--border)">' + t + '</td>'; }).join('') + '</tr>';
      });
      h += '</table><p style="color:var(--muted);font-size:12px">Công thức: k = 1,844·(z/zg)^(2α) với địa hình ' + st.t + ' (zg = ' + TER[st.t][0] + ' m, 2α = ' + f(TER[st.t][1], 2) + '); Wj = W0·k·c; F = Wj·B·Δz; 1 T ≈ 10 kN.</p></div>';
      ui.stage.innerHTML = h;
      out('w0', f(c.w0, 3) + ' T/m² = ' + f(c.w0 * 10, 2) + ' kN/m²'); out('sum', f(c.tot, 2) + ' T = ' + f(c.tot * 10, 1) + ' kN');
      out('top', f(c.rows[0].k, 4) + '; ' + f(c.rows[0].wj, 4) + ' T/m²'); out('base', f(c.tot, 2) + ' T');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
