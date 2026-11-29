(function () {
  'use strict';
  var DIG = '0123456789ABCDEF';
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (c) { return SUP[+c]; }).join(''); }
  GeoWidget.register('ch01_co_so', function (ui, el) {
    var st = { n: 13, b: 2 };
    var sn = ui.slider({ label: 'Số thập phân N', min: 0, max: 255, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = v; refresh(); } });
    ui.select({ label: 'Cơ số', value: String(st.b), options: [['2', 'Cơ số 2 (nhị phân)'], ['8', 'Cơ số 8'], ['16', 'Cơ số 16 (thập lục phân)'], ['5', 'Cơ số 5']], onChange: function (v) { st.b = +v; refresh(); } });
    var out = ui.readout([['rep', 'Biểu diễn'], ['exp', 'Khai triển'], ['bin', 'Nhị phân'], ['hex', 'Thập lục phân']]);
    var box = document.createElement('div'); box.className = 'co-so-box'; box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function steps(n, b) {
      var rows = [], q = n;
      if (q === 0) rows.push([0, 0, 0]);
      while (q > 0) { rows.push([q, Math.floor(q / b), q % b]); q = Math.floor(q / b); }
      return rows;
    }
    function refresh() {
      var rep = st.n.toString(st.b).toUpperCase(), L = rep.length;
      out('rep', rep + ' (cơ số ' + st.b + ')');
      out('exp', rep.split('').map(function (d, i) { return DIG.indexOf(d) + '·' + st.b + sup(L - 1 - i); }).join(' + ') + ' = ' + st.n);
      out('bin', st.n.toString(2)); out('hex', st.n.toString(16).toUpperCase());
      var S = steps(st.n, st.b);
      var h = '<table class="tbl"><thead><tr><th>Số bị chia</th><th>: ' + st.b + ' = thương</th><th>Dư</th></tr></thead><tbody>' +
        S.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td><b>' + DIG[r[2]] + '</b></td></tr>'; }).join('') +
        '</tbody></table><p style="margin:.5em 0 0">Đọc các số dư <b>từ dưới lên</b>: ' + rep + '</p>';
      h += '<table class="tbl" style="margin-top:8px"><tr>' + rep.split('').map(function (d, i) { return '<th>' + st.b + '<sup>' + (L - 1 - i) + '</sup></th>'; }).join('') + '</tr><tr>' +
        rep.split('').map(function (d) { return '<td style="text-align:center"><b>' + d + '</b></td>'; }).join('') + '</tr></table>';
      box.innerHTML = h;
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
