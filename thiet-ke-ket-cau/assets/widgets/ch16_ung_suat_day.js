/* ch16_ung_suat_day.js - Mong be: ung suat day mong (sigma_tb, sigma_max, sigma_min), R, chieu day tinh lun Hc, Hs */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch16_ung_suat_day', function (ui, el) {
    var st = { N: 136260, b: 18.65, a: 42.35, h: 0.35, gb: 25, Ma: 0, Mb: 0, R: 255.9 };
    var g1 = ui.group('Móng bè tương đương và tải');
    ui.number({ label: 'Lực dọc tiêu chuẩn N (kN)', value: st.N, min: 0, max: 500000, step: 100, onChange: function (v) { st.N = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng b (m)', value: st.b, min: 5, max: 60, step: 0.05, onChange: function (v) { st.b = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dài a (m)', value: st.a, min: 5, max: 120, step: 0.05, onChange: function (v) { st.a = v; calc(); } }, g1);
    ui.number({ label: 'Bề dày tính trọng lượng bè h (m)', value: st.h, min: 0.2, max: 3, step: 0.05, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Moment theo phương dài Ma (kN·m)', value: st.Ma, min: 0, max: 1000000, step: 500, onChange: function (v) { st.Ma = v; calc(); } }, g1);
    ui.number({ label: 'Moment theo phương ngắn Mb (kN·m)', value: st.Mb, min: 0, max: 1000000, step: 500, onChange: function (v) { st.Mb = v; calc(); } }, g1);
    var g2 = ui.group('Cường độ đất nền');
    ui.number({ label: 'R tiêu chuẩn của đất nền (kPa)', value: st.R, min: 50, max: 1000, step: 1, onChange: function (v) { st.R = v; calc(); } }, g2);
    var out = ui.readout([['F', 'Diện tích đáy F = a·b (m²)'], ['W', 'Wa = b·a²/6 ; Wb = a·b²/6 (m³)'], ['G', 'Trọng lượng bè G = F·h·25 (kN)'], ['Nt', 'Tổng tải đáy móng N + G (kN) ; (tấn)'], ['tb', 'σtb = (N + G)/F (kPa)'], ['mx', 'σmax = σtb + Ma/Wa + Mb/Wb (kPa)'], ['mn', 'σmin = σtb − Ma/Wa − Mb/Wb (kPa)'], ['k', 'Kiểm tra'], ['H', 'Hc = 6 + 0,1b (nền cát) ; Hs = 9 + 0,15b (nền sét) (m)']]);
    function calc() {
      var F = st.a * st.b, Wa = st.b * st.a * st.a / 6, Wb = st.a * st.b * st.b / 6, G = F * st.h * st.gb, Nt = st.N + G;
      var tb = Nt / F, mx = tb + st.Ma / Wa + st.Mb / Wb, mn = tb - st.Ma / Wa - st.Mb / Wb;
      var c1 = tb <= st.R, c2 = mx <= 1.2 * st.R, c3 = mn > 0;
      out('F', f(F, 1)); out('W', f(Wa, 0) + ' ; ' + f(Wb, 0)); out('G', f(G, 0));
      out('Nt', f(Nt, 0) + ' kN ; ' + f(Nt / 10, 0) + ' T');
      out('tb', f(tb, 2)); out('mx', f(mx, 2)); out('mn', f(mn, 2));
      out('k', 'σtb ≤ R: ' + (c1 ? '✔' : '✘') + ' | σmax ≤ 1,2R (' + f(1.2 * st.R, 1) + '): ' + (c2 ? '✔' : '✘') + ' | σmin > 0: ' + (c3 ? '✔' : '✘ (bè bị nhấc một phía)'));
      out('H', f(6 + 0.1 * st.b, 3) + ' ; ' + f(9 + 0.15 * st.b, 2));
      draw(tb, mx, mn);
      st.res = { F: F, Wa: Wa, Wb: Wb, G: G, Nt: Nt, tb: tb, mx: mx, mn: mn, ok: c1 && c2 && c3 };
    }
    function draw(tb, mx, mn) {
      var Wd = 460, H = 240, s, top = Math.max(mx, st.R * 1.2, 1) * 1.1, Y = function (v) { return 200 - v / top * 150; };
      var x0 = 40, x1 = 420, ok = st.res ? true : true;
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:280px;font:12px sans-serif" role="img" aria-label="Biểu đồ ứng suất đáy móng">';
      s += '<rect x="' + x0 + '" y="200" width="' + (x1 - x0) + '" height="14" fill="var(--surface)" stroke="var(--text)"/>';
      s += '<text x="' + (x0 + 4) + '" y="212" fill="var(--text)" font-size="11">bè (chiều dài a)</text>';
      var yl = Y(Math.max(mn, 0)), yr = Y(mx);
      s += '<polygon points="' + x0 + ',200 ' + x0 + ',' + yl + ' ' + x1 + ',' + yr + ' ' + x1 + ',200" fill="#2f6fdb" opacity="0.35" stroke="#2f6fdb"/>';
      s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + Y(st.R) + '" y2="' + Y(st.R) + '" stroke="#2e9b57" stroke-dasharray="6 3" stroke-width="2"/>';
      s += '<text x="' + (x0 + 4) + '" y="' + (Y(st.R) - 4) + '" fill="#2e9b57">R = ' + f(st.R, 1) + '</text>';
      s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + Y(1.2 * st.R) + '" y2="' + Y(1.2 * st.R) + '" stroke="#e8872b" stroke-dasharray="3 3"/>';
      s += '<text x="' + (x1 - 4) + '" y="' + (Y(1.2 * st.R) - 4) + '" text-anchor="end" fill="#e8872b">1,2R = ' + f(1.2 * st.R, 1) + '</text>';
      s += '<text x="' + (x0 + 4) + '" y="' + (yl - 4 < 20 ? 20 : yl - 4) + '" fill="var(--text)">σmin = ' + f(mn, 1) + '</text>';
      s += '<text x="' + (x1 - 4) + '" y="' + (yr + 14 > 195 ? 195 : yr + 14) + '" text-anchor="end" fill="var(--text)">σmax = ' + f(mx, 1) + ' kPa</text>';
      s += '<text x="8" y="' + (H - 4) + '" fill="var(--muted)">Xanh: biểu đồ ứng suất dưới đáy bè; đường xanh lá: R; cam: 1,2R</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
