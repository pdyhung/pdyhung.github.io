(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻';
  function sup(n) { return String(n).split('').map(function (c) { return c === '-' ? '⁻' : SUP[+c]; }).join(''); }
  function pw(a, n) { return Math.pow(a, n); }
  function fr(v) { if (!isFinite(v)) return '—'; if (Math.abs(v) >= 1e9 || (v !== 0 && Math.abs(v) < 1e-6)) return v.toExponential(3); return f(v, 6).replace(/,?0+$/, function (m) { return m.indexOf(',') === 0 || /^0+$/.test(m) ? '' : m; }); }
  GeoWidget.register('ch14_so_mu', function (ui, el) {
    var st = { a: 2, m: 5, n: 3 };
    var g = ui.group('Cơ số và số mũ nguyên');
    function ap() { st.a = A.value === '' ? 2 : +A.value; st.m = Math.round(M.value); st.n = Math.round(N.value); refresh(); }
    var A = ui.number({ label: 'Cơ số a =', value: st.a, min: -9, max: 9, step: 1, onChange: function (v) { st.a = v === 0 ? 2 : v; refresh(); } }, g);
    var M = ui.number({ label: 'm =', value: st.m, min: -6, max: 8, step: 1, onChange: function (v) { st.m = Math.round(v); refresh(); } }, g);
    var N = ui.number({ label: 'n =', value: st.n, min: -6, max: 8, step: 1, onChange: function (v) { st.n = Math.round(v); refresh(); } }, g);
    var out = ui.readout([['am', 'aᵐ'], ['an', 'aⁿ'], ['t', 'aᵐ · aⁿ'], ['t2', 'a^(m+n)'], ['q', 'aᵐ : aⁿ'], ['q2', 'a^(m−n)'], ['p', '(aᵐ)ⁿ'], ['p2', 'a^(m·n)'], ['ok', 'Kiểm tra']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums'; ui.stage.appendChild(box);
    function refresh() {
      var a = st.a, m = st.m, n = st.n;
      var am = pw(a, m), an = pw(a, n);
      out('am', fr(am)); out('an', fr(an)); out('t', fr(am * an)); out('t2', fr(pw(a, m + n)));
      out('q', fr(am / an)); out('q2', fr(pw(a, m - n))); out('p', fr(pw(am, n))); out('p2', fr(pw(a, m * n)));
      var ok = Math.abs(am * an - pw(a, m + n)) <= 1e-9 * Math.abs(am * an) && Math.abs(am / an - pw(a, m - n)) <= 1e-9 * Math.abs(am / an);
      out('ok', ok ? 'Các tính chất đều đúng' : 'Sai số làm tròn của số rất lớn/nhỏ');
      var s = function (k) { return '(' + a + ')' + sup(k); };
      box.innerHTML = '<table class="tbl"><thead><tr><th>Tính chất</th><th>Với số đã chọn</th></tr></thead><tbody>' +
        '<tr><td>aᵐ · aⁿ = a^(m+n)</td><td>' + s(m) + ' · ' + s(n) + ' = ' + s(m + n) + '</td></tr>' +
        '<tr><td>aᵐ : aⁿ = a^(m−n)</td><td>' + s(m) + ' : ' + s(n) + ' = ' + s(m - n) + '</td></tr>' +
        '<tr><td>(aᵐ)ⁿ = a^(mn)</td><td>(' + s(m) + ')' + sup(n) + ' = ' + s(m * n) + '</td></tr></tbody></table>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
