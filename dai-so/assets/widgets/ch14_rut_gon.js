(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fac(n) { var o = {}, p = 2; while (n > 1 && p * p <= n) { while (n % p === 0) { o[p] = (o[p] || 0) + 1; n /= p; } p++; } if (n > 1) o[n] = (o[n] || 0) + 1; return o; }
  GeoWidget.register('ch14_rut_gon', function (ui, el) {
    var st = { n: 72, k: 2 };
    var g = ui.group('Số dưới dấu căn');
    var N = ui.number({ label: 'N =', value: st.n, min: 1, max: 100000, step: 1, onChange: function (v) { st.n = Math.max(1, Math.round(v)); refresh(); } }, g);
    ui.select({ label: 'Chỉ số căn k', value: '2', options: [['2', 'Căn bậc 2'], ['3', 'Căn bậc 3'], ['4', 'Căn bậc 4'], ['5', 'Căn bậc 5']], onChange: function (v) { st.k = +v; refresh(); } });
    var out = ui.readout([['f', 'Phân tích thừa số nguyên tố'], ['out', 'Phần đưa ra ngoài căn'], ['in', 'Phần còn trong căn'], ['res', 'Kết quả rút gọn'], ['chk', 'Kiểm tra bằng số']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums'; ui.stage.appendChild(box);
    function refresh() {
      var n = st.n, k = st.k, F = fac(n), ps = Object.keys(F), o = 1, r = 1;
      ps.forEach(function (p) { var e = F[p]; o *= Math.pow(+p, Math.floor(e / k)); r *= Math.pow(+p, e % k); });
      var rt = k === 2 ? '√' : k + '√';
      out('f', n === 1 ? '1' : ps.map(function (p) { return p + (F[p] > 1 ? '^' + F[p] : ''); }).join(' · '));
      out('out', f(o, 0)); out('in', f(r, 0));
      var s = (o === 1 ? '' : f(o, 0)) + (r === 1 ? (o === 1 ? '1' : '') : rt + '(' + f(r, 0) + ')');
      out('res', rt + '(' + f(n, 0) + ') = ' + s);
      out('chk', f(Math.pow(n, 1 / k), 5) + ' = ' + f(o * Math.pow(r, 1 / k), 5));
      box.innerHTML = '<p style="margin:0">Mỗi nhóm <b>' + k + '</b> thừa số giống nhau được đưa ra ngoài căn thành 1 thừa số.</p><table class="tbl" style="margin-top:8px"><thead><tr><th>Thừa số</th><th>Số mũ e</th><th>Ra ngoài: e div ' + k + '</th><th>Ở lại: e mod ' + k + '</th></tr></thead><tbody>' +
        ps.map(function (p) { return '<tr><td>' + p + '</td><td>' + F[p] + '</td><td>' + Math.floor(F[p] / k) + '</td><td>' + (F[p] % k) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
