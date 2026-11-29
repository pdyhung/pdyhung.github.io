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

  function divs(n) { n = Math.abs(n); var d = []; for (var i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; }
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return Math.abs(a); }
  GeoWidget.register('ch13_horner', function (ui, el) {
    var st = { c4: 0, c3: 2, c2: -3, c1: -3, c0: 2, a: 2 };
    var g = ui.group('P(x) = c₄x⁴ + c₃x³ + c₂x² + c₁x + c₀');
    var keys = ['c4', 'c3', 'c2', 'c1', 'c0'], def = [0, 2, -3, -3, 2];
    var ins = keys.map(function (k, i) { return mk(ui, st, k, 'c' + '₄₃₂₁₀'[i], -20, 20, 1, g, refresh); });
    var ia = mk(ui, st, 'a', 'a (chia cho x − a)', -10, 10, 0.5, g, refresh);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { keys.forEach(function (k, i) { st[k] = def[i]; ins[i].value = def[i]; }); st.a = 2; ia.value = 2; refresh(); }, 'btn secondary');
    var out = ui.readout([['p', 'P(x)'], ['v', 'P(a) tính trực tiếp'], ['r', 'Số dư (ô cuối của Horner)'], ['q', 'Thương Q(x)'], ['k', 'Kết luận'], ['c', 'Ứng viên nghiệm hữu tỉ p/q'], ['n', 'Nghiệm hữu tỉ thật sự']]);
    var bx = box(ui);
    function refresh() {
      var c = trim([st.c0, st.c1, st.c2, st.c3, st.c4].map(Math.round)), n = c.length - 1, a = st.a;
      out('p', poly(c));
      if (n < 1) { ['v', 'r', 'q', 'k', 'c', 'n'].forEach(function (k) { out(k, '–'); }); bx.innerHTML = ''; return; }
      var co = c.slice().reverse(), b = [co[0]], mu = [''], i;
      for (i = 1; i <= n; i++) { mu.push(f(b[i - 1] * a)); b.push(co[i] + a * b[i - 1]); }
      out('v', f(ev(c, a))); out('r', f(b[n]));
      out('q', poly(b.slice(0, n).reverse()));
      out('k', Math.abs(b[n]) < 1e-9 ? 'a = ' + f(a) + ' là nghiệm; (x − ' + f(a) + ') là nhân tử' : 'a không là nghiệm; P(x) = (x − a)·Q(x) + ' + f(b[n]));
      var z = 0; while (z < n && c[z] === 0) z++;
      var cand = [], found = [];
      if (z < n) {
        var c0 = c[z], cn = c[n], seen = {};
        divs(c0).forEach(function (p) { divs(cn).forEach(function (q) { if (gcd(p, q) === 1) [1, -1].forEach(function (s) { var key = s * p + '/' + q; if (!seen[key]) { seen[key] = 1; cand.push([s * p, q]); } }); }); });
        cand.sort(function (u, v) { return u[0] / u[1] - v[0] / v[1]; });
        cand.forEach(function (pq) { var s = 0, p = pq[0], q = pq[1]; for (var j = 0; j <= n; j++) s += c[j] * Math.pow(p, j) * Math.pow(q, n - j); if (s === 0) found.push(pq); });
      }
      if (z > 0) found.unshift([0, 1]);
      var txt = function (pq) { return pq[1] === 1 ? String(pq[0]) : pq[0] + '/' + pq[1]; };
      out('c', z < n ? (cand.length > 24 ? cand.slice(0, 24).map(txt).join('; ') + '; …' : cand.map(txt).join('; ')) : '–');
      out('n', found.length ? found.map(txt).join('; ') : 'không có (trong các ứng viên)');
      bx.innerHTML = '<p>Sơ đồ Horner với a = ' + f(a) + '</p>' + table(['Hệ số P'].concat(co.map(f)), [['Nhân a'].concat(mu.map(function (m) { return m || '–'; })), ['Kết quả'].concat(b.map(f))]);
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
