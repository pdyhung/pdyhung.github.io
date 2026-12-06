/* ch14_nhom_coc.js - He so nhom coc theo TCVN 10304:2014 (7.1.11): Qa,nhom = Qa,don . (g0(n)/g0(1)) . (gk(1)/gk(n)); tang 20% khi co gio */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  var g0 = function (n) { return n === 1 ? 1 : 1.15; };
  var gk = function (n) { return n <= 5 ? 1.75 : n <= 10 ? 1.65 : n <= 20 ? 1.55 : 1.4; };
  var fac = function (n) { return g0(n) / g0(1) * gk(1) / gk(n); };
  GeoWidget.register('ch14_nhom_coc', function (ui, el) {
    var st = { Q1: 2500, n: 4, N: 10500, wind: false, L: 30, price: 550000, m: 100 };
    var g1 = ui.group('Cọc và tải');
    ui.number({ label: 'SCT cho phép cọc đơn Qa,đơn (kN)', value: st.Q1, min: 50, max: 20000, step: 50, onChange: function (v) { st.Q1 = v; calc(); } }, g1);
    ui.number({ label: 'Số cọc trong móng n', value: st.n, min: 1, max: 60, step: 1, onChange: function (v) { st.n = Math.round(v); calc(); } }, g1);
    ui.number({ label: 'Tải chân cột N (kN)', value: st.N, min: 0, max: 100000, step: 100, onChange: function (v) { st.N = v; calc(); } }, g1);
    ui.checkbox('Tổ hợp có gió (+20% SCT; động đất không được tăng)', st.wind, function (v) { st.wind = v; calc(); }, g1);
    var g2 = ui.group('Hiệu quả kinh tế');
    ui.number({ label: 'Chiều dài cọc L (m)', value: st.L, min: 5, max: 80, step: 1, onChange: function (v) { st.L = v; calc(); } }, g2);
    ui.number({ label: 'Đơn giá ép cọc (đồng/m)', value: st.price, min: 100000, max: 3000000, step: 10000, onChange: function (v) { st.price = v; calc(); } }, g2);
    ui.number({ label: 'Số móng giống nhau', value: st.m, min: 1, max: 1000, step: 1, onChange: function (v) { st.m = Math.round(v); calc(); } }, g2);
    var out = ui.readout([['g0', 'γ0 (1 cọc: 1; nhiều cọc: 1,15)'], ['gk', 'γk theo số cọc (1–5: 1,75; 6–10: 1,65; 11–20: 1,55; ≥ 21: 1,40)'], ['fac', 'Hệ số nhóm = γ0·γk(1)/γk(n) / γ0(1)'], ['qa', 'Qa mỗi cọc trong nhóm (kN)'], ['tot', 'n·Qa (kN)'], ['kq', 'Kiểm tra N ≤ n·Qa'], ['n1', 'Số cọc tối thiểu nếu tính cọc đơn'], ['n2', 'Số cọc tối thiểu khi kể hiệu ứng nhóm'], ['sv', 'Tiết kiệm (triệu đồng)']]);
    function nmin(useGroup) {
      var k, q;
      for (k = 1; k <= 200; k++) { q = st.Q1 * (useGroup ? fac(k) : 1) * (st.wind ? 1.2 : 1); if (k * q >= st.N) return k; }
      return 200;
    }
    function calc() {
      var n = Math.max(1, st.n), fc = fac(n), qa = st.Q1 * fc * (st.wind ? 1.2 : 1), tot = n * qa, n1 = nmin(false), n2 = nmin(true);
      out('g0', f(g0(n), 2)); out('gk', f(gk(n), 2)); out('fac', f(fc, 3)); out('qa', f(qa, 1)); out('tot', f(tot, 0));
      out('kq', f(st.N, 0) + (st.N <= tot ? ' ≤ ' : ' > ') + f(tot, 0) + (st.N <= tot ? ' ✔ ĐẠT' : ' ✘ KHÔNG ĐẠT'));
      out('n1', n1 + ' cọc'); out('n2', n2 + ' cọc'); out('sv', f((n1 - n2) * st.L * st.price * st.m / 1e6, 0));
      draw(fc, qa);
      st.res = { fc: fc, qa: qa, tot: tot, n1: n1, n2: n2 };
    }
    function draw(fc, qa) {
      var Wd = 460, H = 200, mx = Math.max(st.Q1, qa, 1) * 1.1, s, X = function (v) { return 120 + v / mx * 320; };
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:260px;font:12px sans-serif" role="img" aria-label="So sánh sức chịu tải cọc đơn và cọc trong nhóm">';
      [['Cọc đơn', st.Q1, '#8f9bb3'], ['Cọc trong nhóm', qa, '#2e9b57']].forEach(function (r, i) {
        var y = 30 + i * 60;
        s += '<text x="8" y="' + (y + 20) + '" fill="var(--text)">' + r[0] + '</text><rect x="120" y="' + y + '" width="' + (X(r[1]) - 120) + '" height="30" fill="' + r[2] + '"/>';
        s += '<text x="' + (X(r[1]) + 4) + '" y="' + (y + 20) + '" fill="var(--text)">' + f(r[1], 0) + '</text>';
      });
      s += '<text x="8" y="' + (H - 12) + '" fill="var(--muted)">Hệ số nhóm = ' + f(fc, 3) + ' (kN mỗi cọc)</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
