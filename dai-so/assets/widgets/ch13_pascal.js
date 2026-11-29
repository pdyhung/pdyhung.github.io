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

  function C(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  GeoWidget.register('ch13_pascal', function (ui, el) {
    var st = { n: 4, a: 2, b: 1, x: 1 };
    var g = ui.group('Khai triển (ax + b)ⁿ');
    var i1 = mk(ui, st, 'n', 'n (0 đến 10)', 0, 10, 1, g, refresh), i2 = mk(ui, st, 'a', 'a', -5, 5, 1, g, refresh), i3 = mk(ui, st, 'b', 'b', -5, 5, 1, g, refresh);
    var sx = ui.slider({ label: 'Giá trị thử x', min: -3, max: 3, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = 4; st.a = 2; st.b = 1; st.x = 1; i1.value = 4; i2.value = 2; i3.value = 1; sx.set(1); refresh(); }, 'btn secondary');
    var out = ui.readout([['e', 'Biểu thức'], ['c', 'Hàng n của tam giác Pascal'], ['k', 'Khai triển'], ['s', 'Tổng các hệ số'], ['v', 'Thử tại x: vế trái'], ['w', 'Thử tại x: vế phải']]);
    var bx = box(ui);
    function refresh() {
      var n = Math.max(0, Math.min(10, Math.round(st.n))), a = st.a, b = st.b, x = st.x, co = [], i, k;
      for (k = 0; k <= n; k++) co.push(C(n, k));
      var cs = []; for (k = 0; k <= n; k++) cs.push(co[k] * Math.pow(a, n - k) * Math.pow(b, k));
      var pc = cs.slice().reverse().map(function (v, idx) { return v; });
      /* cs[k] là hệ số của x^(n-k); poly cần thấp -> cao */
      var low = []; for (i = 0; i <= n; i++) low.push(cs[n - i]);
      out('e', '(' + poly([b, a]) + ')' + sup(n));
      out('c', co.join(' ; '));
      out('k', poly(low));
      out('s', f(low.reduce(function (s0, v) { return s0 + v; }, 0)) + ' = (' + f(a + b) + ')' + sup(n));
      out('v', f(Math.pow(a * x + b, n))); out('w', f(ev(low, x)));
      var h = '<div style="text-align:center;line-height:1.7">';
      for (var r = 0; r <= 10; r++) { var cells = []; for (k = 0; k <= r; k++) cells.push(C(r, k)); h += '<div style="' + (r === n ? 'font-weight:700;background:rgba(255,160,0,.22);border-radius:6px;' : '') + '">' + cells.join('&nbsp;&nbsp;&nbsp;') + '</div>'; }
      bx.innerHTML = h + '</div>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
