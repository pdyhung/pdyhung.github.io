/* ch08_ap_luc_gio.js - So sanh ap luc dat, nuoc va gio len tuong (TCVN 2737:1995) */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var W0 = { IA: 0.055, IB: 0.065, IIA: 0.083, IIB: 0.095, IIIA: 0.110, IIIB: 0.125, IVB: 0.155, VB: 0.185 };
  var ZG = { A: [250, 0.14], B: [300, 0.18], C: [400, 0.28] };
  GeoWidget.register('ch08_ap_luc_gio', function (ui, el) {
    var st = { h: 2.5, gam: 18, mode: 'k1', phi: 30, zone: 'IIA', ter: 'C', z: 9.9, c: 1.4 };
    var g1 = ui.group('Đất và nước');
    ui.number({ label: 'Chiều cao tường h (m)', value: st.h, min: 0.5, max: 8, step: 0.1, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'γ đất (kN/m³)', value: st.gam, min: 10, max: 22, step: 0.5, onChange: function (v) { st.gam = v; calc(); } }, g1);
    ui.select({ label: 'Hệ số áp lực đất', value: st.mode, options: [['k1', 'K = 1 (cách của khóa, thiên về an toàn)'], ['k0', 'K0 = 1 − sinφ (tường cứng, đứng yên)'], ['ka', 'Ka = tan²(45° − φ/2) (Rankine chủ động)']], onChange: function (v) { st.mode = v; calc(); } });
    ui.number({ label: 'Góc ma sát trong φ (độ)', value: st.phi, min: 0, max: 40, step: 1, onChange: function (v) { st.phi = v; calc(); } }, g1);
    var g2 = ui.group('Gió TCVN 2737:1995');
    ui.select({ label: 'Vùng áp lực gió', value: st.zone, options: Object.keys(W0).map(function (k) { return [k, 'Vùng ' + k + ' (W0 = ' + f(W0[k], 3) + ' T/m²)']; }), onChange: function (v) { st.zone = v; calc(); } });
    ui.select({ label: 'Dạng địa hình', value: st.ter, options: [['A', 'A: trống trải'], ['B', 'B: tương đối trống'], ['C', 'C: bị che chắn (đô thị)']], onChange: function (v) { st.ter = v; calc(); } });
    ui.number({ label: 'Cao độ z (m)', value: st.z, min: 1, max: 100, step: 0.1, onChange: function (v) { st.z = v; calc(); } }, g2);
    ui.number({ label: 'Hệ số khí động c (đón + hút)', value: st.c, min: 0.5, max: 2, step: 0.1, onChange: function (v) { st.c = v; calc(); } }, g2);
    ui.select({ label: 'Hiển thị', value: 'x', options: [['x', 'Cùng thang tỉ lệ'], ['y', 'Phóng to gió (x20)']], onChange: function (v) { st.zoom = v === 'y' ? 20 : 1; calc(); } });
    var out = ui.readout([['K', 'Hệ số K đang dùng'], ['pd', 'Áp lực đất ở chân'], ['pn', 'Áp lực nước ở chân'], ['k', 'k(z) theo địa hình'], ['wg', 'Gió W = W0·k·c'], ['r1', 'Đất / gió'], ['r2', 'Nước / gió'], ['Fd', 'Hợp lực đất'], ['Fn', 'Hợp lực nước'], ['Fg', 'Hợp lực gió (cao h)']]);
    st.zoom = 1;
    function calc() {
      var K = st.mode === 'k1' ? 1 : st.mode === 'k0' ? 1 - Math.sin(st.phi * Math.PI / 180) : Math.pow(Math.tan((45 - st.phi / 2) * Math.PI / 180), 2);
      var pd = K * st.gam * st.h, pn = 10 * st.h;
      var zg = ZG[st.ter], k = 1.844 * Math.pow(st.z / zg[0], zg[1]);
      var wg = W0[st.zone] * 10 * k * st.c;
      out('K', f(K, 3)); out('pd', f(pd, 2) + ' kN/m²'); out('pn', f(pn, 2) + ' kN/m²');
      out('k', f(k, 4)); out('wg', f(wg, 3) + ' kN/m² (' + f(wg / 10, 4) + ' T/m²)');
      out('r1', f(pd / wg, 1) + ' lần'); out('r2', f(pn / wg, 1) + ' lần');
      out('Fd', f(pd * st.h / 2, 2) + ' kN/m'); out('Fn', f(pn * st.h / 2, 2) + ' kN/m'); out('Fg', f(wg * st.h, 2) + ' kN/m');
      draw(pd, pn, wg);
      st.res = { K: K, pd: pd, pn: pn, k: k, wg: wg };
    }
    function draw(pd, pn, wg) {
      var Wd = 460, H = 300, y0 = 30, y1 = 250, base = [40, 180, 330], mx = Math.max(pd, pn, wg * st.zoom, 1), sx = 100 / mx;
      var s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:380px;font:12px sans-serif" role="img" aria-label="So sánh áp lực đất, nước và gió">';
      var items = [['Đất', pd, 0, '#b9770e'], ['Nước', pn, 0, '#2f6fdb'], ['Gió' + (st.zoom > 1 ? ' ×20' : ''), wg * st.zoom, 1, '#27ae60']];
      items.forEach(function (it, i) {
        var x = base[i], w = it[1] * sx;
        s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" stroke="var(--muted)" stroke-width="3"/>';
        var pts = it[2] ? (x + ',' + y0 + ' ' + (x + w) + ',' + y0 + ' ' + (x + w) + ',' + y1 + ' ' + x + ',' + y1) : (x + ',' + y0 + ' ' + (x + w) + ',' + y1 + ' ' + x + ',' + y1);
        s += '<polygon points="' + pts + '" fill="' + it[3] + '" opacity="0.4" stroke="' + it[3] + '"/>';
        s += '<text x="' + x + '" y="' + (y0 - 10) + '" fill="var(--text)">' + it[0] + '</text>';
        s += '<text x="' + x + '" y="' + (y1 + 20) + '" fill="var(--text)">' + f(it[1] / (i === 2 ? st.zoom : 1), 2) + ' kN/m²</text>';
      });
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
