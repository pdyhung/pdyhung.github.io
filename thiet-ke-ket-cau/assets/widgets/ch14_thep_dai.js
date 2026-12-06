/* ch14_thep_dai.js - Thep dai coc: As tinh toan, As,min = mu_min, bo tri phi@a, kiem tra */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch14_thep_dai', function (ui, el) {
    var st = { M: 100, b: 1250, h: 800, a: 120, Rb: 11.5, Rs: 260, mu: 0.1, d: 16, s: 200 };
    var g1 = ui.group('Mặt cắt dải đài (tại mép cột)');
    ui.number({ label: 'Moment M (kN·m)', value: st.M, min: 0, max: 5000, step: 5, onChange: function (v) { st.M = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng dải b (mm)', value: st.b, min: 500, max: 5000, step: 50, onChange: function (v) { st.b = v; calc(); } }, g1);
    ui.number({ label: 'Chiều cao đài h (mm)', value: st.h, min: 400, max: 2000, step: 50, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'a (mm)', value: st.a, min: 50, max: 200, step: 5, onChange: function (v) { st.a = v; calc(); } }, g1);
    var g2 = ui.group('Vật liệu và bố trí');
    ui.select({ label: 'Bê tông / thép', value: 'b20', options: [['b20', 'B20 (Rb = 11,5), CB300-T (Rs = 260)'], ['b25', 'B25 (Rb = 14,5), CB300-T (Rs = 260)'], ['b30', 'B30 (Rb = 17), CB400-V (Rs = 350)']], onChange: function (v) { var m = { b20: [11.5, 260], b25: [14.5, 260], b30: [17, 350] }[v]; st.Rb = m[0]; st.Rs = m[1]; calc(); } });
    ui.number({ label: 'μmin (%)', value: st.mu, min: 0.05, max: 0.3, step: 0.01, onChange: function (v) { st.mu = v; calc(); } }, g2);
    ui.select({ label: 'Đường kính Φ', value: '16', options: [10, 12, 14, 16, 18, 20, 22, 25].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.d = +v; calc(); } });
    ui.number({ label: 'Bước thép a (mm)', value: st.s, min: 50, max: 300, step: 10, onChange: function (v) { st.s = v; calc(); } }, g2);
    var out = ui.readout([['h0', 'h0 (mm)'], ['am', 'αm = M/(Rb·b·h0²)'], ['xi', 'ξ (giới hạn ξR)'], ['as', 'As tính toán (mm²)'], ['mn', 'As,min = μmin·b·h0 / μmin·b·h (mm²)'], ['bo', 'Bố trí: số thanh × diện tích (mm²)'], ['kq', 'Kết luận']]);
    function calc() {
      var h0 = st.h - st.a, am = st.M * 1e6 / (st.Rb * st.b * h0 * h0), xiR = 0.8 / (1 + st.Rs / 200000 / 0.0035), xi, ok = am < 0.5, As = 0;
      if (ok) { xi = 1 - Math.sqrt(1 - 2 * am); As = st.Rb * st.b * h0 * xi / st.Rs; }
      var m1 = st.mu / 100 * st.b * h0, m2 = st.mu / 100 * st.b * st.h, n = Math.floor(st.b / st.s), Ab = n * Math.PI * st.d * st.d / 4, need = Math.max(As, m1);
      out('h0', f(h0)); out('am', f(am, 4)); out('xi', ok ? f(xi, 3) + ' (ξR = ' + f(xiR, 3) + (xi > xiR ? ' ✘ vượt: tăng h)' : ' ✔)') : 'không giải được: tăng h');
      out('as', f(As, 0) + ' = ' + f(As / 100, 2) + ' cm²'); out('mn', f(m1) + ' / ' + f(m2));
      out('bo', 'Φ' + st.d + 'a' + st.s + ': ' + n + ' × ' + f(Math.PI * st.d * st.d / 4, 1) + ' = ' + f(Ab));
      out('kq', !ok ? 'Mặt cắt quá nhỏ' : Ab >= need ? 'ĐẠT: ' + f(Ab) + ' ≥ ' + f(need) + ' (' + (As >= m1 ? 'theo tính toán' : 'theo thép tối thiểu') + '); μ = ' + f(Ab / (st.b * h0) * 100, 3) + '%' : 'KHÔNG ĐẠT: cần ≥ ' + f(need) + ' mm²');
      draw(Ab, As, m1);
      st.res = { h0: h0, am: am, As: As, m1: m1, m2: m2, n: n, Ab: Ab };
    }
    function draw(Ab, As, m1) {
      var Wd = 460, H = 220, mx = Math.max(Ab, As, m1) * 1.15 || 1, s, X = function (v) { return 120 + v / mx * 320; };
      var rows = [['As tính toán', As, '#2f6fdb'], ['As,min', m1, '#e8872b'], ['As bố trí', Ab, Ab >= Math.max(As, m1) ? '#2e9b57' : '#c0392b']];
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:260px;font:12px sans-serif" role="img" aria-label="So sánh diện tích thép">';
      rows.forEach(function (r, i) { var y = 30 + i * 55; s += '<text x="8" y="' + (y + 18) + '" fill="var(--text)">' + r[0] + '</text><rect x="120" y="' + y + '" width="' + Math.max(1, X(r[1]) - 120) + '" height="28" fill="' + r[2] + '" opacity="0.85"/><text x="' + (X(r[1]) + 4) + '" y="' + (y + 19) + '" fill="var(--text)">' + f(r[1]) + '</text>'; });
      s += '<text x="8" y="' + (H - 6) + '" fill="var(--muted)">Đơn vị mm²; thép bố trí phải ≥ lớn hơn của hai cột trên</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
