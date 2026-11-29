(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (c) { return SUP[+c]; }).join(''); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function mono(a, i, v) { v = v || 'x'; var m = Math.abs(a); return i === 0 ? String(m) : (m === 1 ? '' : String(m)) + v + (i > 1 ? sup(i) : ''); }
  function poly(c, v) { var s = ''; for (var i = c.length - 1; i >= 0; i--) { var a = c[i]; if (!a) continue; var b = mono(a, i, v); s += s ? (a < 0 ? ' − ' : ' + ') + b : (a < 0 ? '−' : '') + b; } return s || '0'; }
  function ev(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
  function rect(board, x0, y0, x1, y1, col, label, C) {
    board.create('polygon', [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { vertices: { visible: false }, borders: { strokeColor: C.text, strokeWidth: 1.5 }, fillColor: col, fillOpacity: 0.4, highlight: false, fixed: true });
    if (label) board.create('text', [(x0 + x1) / 2, (y0 + y1) / 2, label], { anchorX: 'middle', anchorY: 'middle', fixed: true, fontSize: 14, strokeColor: C.text });
  }

  GeoWidget.register('ch12_nhom', function (ui, el) {
    var st = { a: 6, b: 11, c: 3 };
    var g = ui.group('Tam thức a·x² + b·x + c');
    var inp = {};
    ['a', 'b', 'c'].forEach(function (k) { inp[k] = ui.number({ label: k, value: st[k], min: -30, max: 30, step: 1, onChange: function (v) { st[k] = Math.round(v); refresh(); } }, g); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = { a: 6, b: 11, c: 3 }; inp.a.value = 6; inp.b.value = 11; inp.c.value = 3; refresh(); }, 'btn secondary');
    var out = ui.readout([['e', 'Tam thức'], ['gc', 'Nhân tử chung của hệ số'], ['ac', 'Tích a·c (sau khi rút gọn)'], ['mn', 'Cặp (m; n): m + n = b, m·n = a·c'], ['t', 'Tách hạng tử giữa'], ['n', 'Nhóm'], ['r', 'Kết quả'], ['chk', 'Khai triển lại']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function lin(p, q) { return poly([q, p]); }
    function refresh() {
      var a = st.a, b = st.b, c = st.c;
      if (!a || !c) { out('e', poly([c, b, a])); ['gc', 'ac', 'mn', 't', 'n', 'r', 'chk'].forEach(function (k) { out(k, '—'); }); box.innerHTML = '<p>Nhập a ≠ 0 và c ≠ 0 để dùng phương pháp tách hạng tử.</p>'; return; }
      var g = gcd(gcd(a, b), c); if (a < 0) g = -g;
      var A = a / g, Bb = b / g, Cc = c / g, ac = A * Cc, found = null, rows = [], d;
      for (d = 1; d <= Math.abs(ac); d++) if (ac % d === 0) { [d, -d].forEach(function (m) { var n = ac / m; rows.push([m, n, m + n]); if (!found && m + n === Bb) found = [m, n]; }); }
      var eq = function (x, y) { return x[0] === y[0] && x[1] === y[1]; };
      var res = null, mm, order, tries;
      if (found) {
        tries = [[found[0], found[1]], [found[1], found[0]]];
        tries.forEach(function (o) {
          if (res) return;
          var m = o[0], n = o[1], g1 = gcd(A, m), Ai = A / g1, Mi = m / g1;
          if (n * Mi === Cc * Ai) { var k = n / Ai; res = { m: m, n: n, g1: g1, A: Ai, M: Mi, k: k }; }
        });
      }
      out('e', poly([c, b, a]));
      out('gc', Math.abs(g) === 1 && g > 0 ? 'không có' : String(g));
      out('ac', A + ' × ' + Cc + ' = ' + ac + '  (b' + (g === 1 ? '' : ' rút gọn') + ' = ' + Bb + ')');
      if (!found) { out('mn', 'không có cặp số nguyên'); out('t', '—'); out('n', '—'); out('r', 'không phân tích được với số nguyên'); out('chk', '—'); }
      else {
        var m = res.m, n = res.n;
        out('mn', '(' + m + '; ' + n + ')');
        out('t', poly([0, 0, A]) + (m < 0 ? ' − ' : ' + ') + mono(m, 1) + (n < 0 ? ' − ' : ' + ') + mono(n, 1) + (Cc < 0 ? ' − ' : ' + ') + Math.abs(Cc));
        var f1 = (res.g1 === 1 ? '' : res.g1) + 'x', br = '(' + lin(res.A, res.M) + ')';
        out('n', f1 + br + (res.k < 0 ? ' − ' : ' + ') + (Math.abs(res.k) === 1 ? '' : Math.abs(res.k)) + br);
        var fin = '(' + lin(res.g1, res.k) + ')' + br;
        out('r', (Math.abs(g) === 1 && g > 0 ? '' : (g === -1 ? '−' : g)) + fin);
        var back = [res.k * res.M * g, (res.g1 * res.M + res.k * res.A) * g, res.g1 * res.A * g];
        out('chk', back[0] === c && back[1] === b && back[2] === a ? 'Khớp với tam thức ban đầu ✔' : 'Sai');
      }
      var h = '<table class="tbl"><thead><tr><th>m</th><th>n</th><th>m + n</th><th></th></tr></thead><tbody>';
      rows.sort(function (x, y) { return Math.abs(x[0]) - Math.abs(y[0]) || y[0] - x[0]; });
      rows.forEach(function (r) { h += '<tr' + (r[2] === Bb ? ' style="font-weight:700"' : '') + '><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + (r[2] === Bb ? '← chọn' : '') + '</td></tr>'; });
      box.innerHTML = '<p style="margin:0 0 .5em">Các cặp (m; n) có m·n = ' + ac + ' và tổng của chúng (cần bằng ' + Bb + '):</p>' + h + '</tbody></table>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
