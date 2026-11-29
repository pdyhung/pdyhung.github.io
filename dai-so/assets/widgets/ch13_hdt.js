(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (c) { return SUP[+c]; }).join(''); }
  function rn(x) { return Math.abs(x) < 1e-9 ? 0 : Math.round(x * 1e9) / 1e9; }
  function mono(a, i, v) { v = v || 'x'; var m = Math.abs(a); return i === 0 ? f(m) : (Math.abs(m - 1) < 1e-12 ? '' : f(m)) + v + (i > 1 ? sup(i) : ''); }
  function poly(c, v) { var s = ''; for (var i = c.length - 1; i >= 0; i--) { var a = rn(c[i]); if (!a) continue; var b = mono(a, i, v); s += s ? (a < 0 ? ' − ' : ' + ') + b : (a < 0 ? '−' : '') + b; } return s || '0'; }
  function ev(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
  function trim(c) { c = c.slice(); while (c.length > 1 && Math.abs(c[c.length - 1]) < 1e-12) c.pop(); return c; }
  function mk(ui, st, key, label, min, max, step, g, cb) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = +v; cb(); } }, g); }
  function box(ui) { var b = document.createElement('div'); b.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums'; ui.stage.appendChild(b); return b; }
  function table(head, rows, hl) { var h = '<table class="tbl"><thead><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>'; rows.forEach(function (r, i) { h += '<tr' + (hl && hl(i) ? ' style="font-weight:700;background:rgba(255,160,0,.18)"' : '') + '>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }); return h + '</tbody></table>'; }
  function roots(c) {
    c = trim(c); var n = c.length - 1; if (n < 1) return [];
    var lead = c[n], m = c.map(function (x) { return x / lead; }), z = [];
    for (var k = 0; k < n; k++) { var ang = 0.9 * k + 0.4, rad = Math.pow(1.3, k) * 0.9; z.push([rad * Math.cos(ang), rad * Math.sin(ang)]); }
    function pv(w) { var re = 1, im = 0; for (var i = n - 1; i >= 0; i--) { var r2 = re * w[0] - im * w[1] + m[i], i2 = re * w[1] + im * w[0]; re = r2; im = i2; } return [re, im]; }
    for (var it = 0; it < 800; it++) {
      for (var j = 0; j < n; j++) {
        var p = pv(z[j]), dr = 1, di = 0;
        for (var k2 = 0; k2 < n; k2++) { if (k2 === j) continue; var a = z[j][0] - z[k2][0], b = z[j][1] - z[k2][1]; var nr = dr * a - di * b, ni = dr * b + di * a; dr = nr; di = ni; }
        var den = dr * dr + di * di; if (den < 1e-300) continue;
        z[j] = [z[j][0] - (p[0] * dr + p[1] * di) / den, z[j][1] - (p[1] * dr - p[0] * di) / den];
      }
    }
    var out = [];
    z.forEach(function (w) {
      var re = Math.abs(w[0]) < 1e-6 ? 0 : w[0], im = Math.abs(w[1]) < 1e-3 ? 0 : w[1], hit = null;
      out.forEach(function (o) { if (Math.abs(o.re - re) < 2e-3 && Math.abs(o.im - im) < 2e-3) hit = o; });
      if (hit) { hit.m++; } else out.push({ re: re, im: im, m: 1 });
    });
    out.sort(function (a, b) { return a.re - b.re || a.im - b.im; });
    return out;
  }
  function cfmt(re, im) { if (!im) return f(re); var s = (re ? f(re) + (im < 0 ? ' − ' : ' + ') : (im < 0 ? '−' : '')); var m = Math.abs(im); return s + (Math.abs(m - 1) < 1e-9 ? '' : f(m)) + 'i'; }
  function ymaxOf(c, lo, hi, cap) { var m = 1; for (var i = 0; i <= 200; i++) { var v = Math.abs(ev(c, lo + (hi - lo) * i / 200)); if (v > m) m = v; } return Math.min(Math.max(m * 1.1, 3), cap || 1e6); }

  var ID = [
    ['x³ + y³ = (x + y)(x² − xy + y²)', function (x, y) { return x * x * x + y * y * y; }, function (x, y) { return (x + y) * (x * x - x * y + y * y); }],
    ['x³ − y³ = (x − y)(x² + xy + y²)', function (x, y) { return x * x * x - y * y * y; }, function (x, y) { return (x - y) * (x * x + x * y + y * y); }],
    ['x⁴ − y⁴ = (x² + y²)(x + y)(x − y)', function (x, y) { return Math.pow(x, 4) - Math.pow(y, 4); }, function (x, y) { return (x * x + y * y) * (x + y) * (x - y); }],
    ['(x² + y²)² = (x² − y²)² + (2xy)²', function (x, y) { return Math.pow(x * x + y * y, 2); }, function (x, y) { return Math.pow(x * x - y * y, 2) + Math.pow(2 * x * y, 2); }],
    ['(x + y)³ = x³ + y³ (SAI)', function (x, y) { return Math.pow(x + y, 3); }, function (x, y) { return x * x * x + y * y * y; }],
    ['(x + y)² = x² + y² (SAI)', function (x, y) { return Math.pow(x + y, 2); }, function (x, y) { return x * x + y * y; }],
    ['(x² + 1)² − (x² − 1)² = 4x²', function (x, y) { return Math.pow(x * x + 1, 2) - Math.pow(x * x - 1, 2); }, function (x, y) { return 4 * x * x; }]
  ];
  GeoWidget.register('ch13_hdt', function (ui, el) {
    var st = { id: 0, x: 3, y: 2 };
    ui.select({ label: 'Đẳng thức cần kiểm tra', value: '0', options: ID.map(function (d, i) { return [String(i), d[0]]; }), onChange: function (v) { st.id = +v; refresh(); } });
    var g = ui.group('Hai giá trị thử (x; y)');
    var i1 = mk(ui, st, 'x', 'x', -9, 9, 1, g, refresh), i2 = mk(ui, st, 'y', 'y', -9, 9, 1, g, refresh);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.id = 0; st.x = 3; st.y = 2; i1.value = 3; i2.value = 2; el.querySelector('select').value = '0'; refresh(); }, 'btn secondary');
    var out = ui.readout([['l', 'Vế trái'], ['r', 'Vế phải'], ['q', 'Kết quả tại (x; y)'], ['t', 'Thử trên 7 cặp số']]);
    var bx = box(ui);
    function refresh() {
      var d = ID[st.id], x = st.x, y = st.y, L = d[1](x, y), Rr = d[2](x, y);
      out('l', f(L)); out('r', f(Rr)); out('q', Math.abs(L - Rr) < 1e-9 ? 'Bằng nhau ✔' : 'Khác nhau ✘');
      var pts = [[x, y], [0, 1], [1, 1], [2, -1], [-3, 2], [4, 5], [-2, -2]], good = 0, rows = [];
      pts.forEach(function (p) { var l = d[1](p[0], p[1]), r = d[2](p[0], p[1]), ok = Math.abs(l - r) < 1e-9; if (ok) good++; rows.push(['(' + f(p[0]) + '; ' + f(p[1]) + ')', f(l), f(r), ok ? '✔' : '✘']); });
      out('t', good + '/7 cặp thỏa' + (good === 7 ? ' (gợi ý: có thể là đồng nhất thức)' : ' → không phải đồng nhất thức'));
      bx.innerHTML = table(['(x; y)', 'Vế trái', 'Vế phải', 'Bằng?'], rows);
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
