(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_doi_co_so', function (ui, el) {
    var D = { b: 2, M: 8, N: 32, k: 3, a: 10 }, st = { b: 2, M: 8, N: 32, k: 3, a: 10 }, I = {};
    var g = ui.group('Lô-ga-rit cơ số b của M, N');
    function mk(key, label, mn, mx, stp) { I[key] = ui.number({ label: label, value: st[key], min: mn, max: mx, step: stp, onChange: function (v) { st[key] = v; refresh(); } }, g); }
    mk('b', 'Cơ số b (b > 0, b ≠ 1)', 0.1, 100, 1); mk('M', 'M (M > 0)', 0.001, 100000, 1); mk('N', 'N (N > 0)', 0.001, 100000, 1); mk('k', 'Số mũ k', -5, 8, 1); mk('a', 'Cơ số mới a (đổi cơ số)', 0.1, 100, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; I[k].value = D[k]; }); refresh(); }, 'btn secondary');
    var out = ui.readout([['M', 'log_b M'], ['N', 'log_b N'], ['prod', 'Tích: log_b M + log_b N  |  log_b(M·N)'], ['quo', 'Thương: log_b M − log_b N  |  log_b(M/N)'], ['pow', 'Lũy thừa: k·log_b M  |  log_b(M^k)'], ['cob', 'Đổi cơ số: log_a M / log_a b  |  log_b M']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function lg(base, x) { return Math.log(x) / Math.log(base); }
    function refresh() {
      var b = st.b, M = st.M, N = st.N, k = st.k, a = st.a;
      if (!(b > 0 && Math.abs(b - 1) > 1e-9 && a > 0 && Math.abs(a - 1) > 1e-9 && M > 0 && N > 0)) { box.textContent = 'Cần b, a > 0 và khác 1; M, N > 0.'; return; }
      var lm = lg(b, M), ln = lg(b, N);
      out('M', f(lm, 5)); out('N', f(ln, 5));
      out('prod', f(lm + ln, 5) + '  |  ' + f(lg(b, M * N), 5)); out('quo', f(lm - ln, 5) + '  |  ' + f(lg(b, M / N), 5));
      out('pow', f(k * lm, 5) + '  |  ' + f(lg(b, Math.pow(M, k)), 5)); out('cob', f(lg(a, M) / lg(a, b), 5) + '  |  ' + f(lm, 5));
      var rows = [['log_b M', f(lm, 4)], ['log_b N', f(ln, 4)], ['log_b M + log_b N', f(lm + ln, 4)], ['log_b (M·N)', f(lg(b, M * N), 4)], ['log_b M − log_b N', f(lm - ln, 4)], ['log_b (M/N)', f(lg(b, M / N), 4)], ['k·log_b M', f(k * lm, 4)], ['log_b (M^k)', f(lg(b, Math.pow(M, k)), 4)], ['log_a M ÷ log_a b', f(lg(a, M) / lg(a, b), 4)]];
      box.innerHTML = '<table class="tbl"><thead><tr><th>Biểu thức</th><th>Giá trị</th></tr></thead><tbody>' + rows.map(function (q) { return '<tr><td>' + q[0] + '</td><td><b>' + q[1] + '</b></td></tr>'; }).join('') + '</tbody></table><p style="color:var(--muted);font-size:14px">Các cặp dòng liền nhau (3–4, 5–6, 7–8, 9 và dòng 1) luôn bằng nhau: đó là các tính chất của lô-ga-rit.</p>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
