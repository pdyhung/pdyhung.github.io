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

  function pdiv(P, D) {
    P = trim(P); D = trim(D); var dn = D.length - 1, r = P.slice(), steps = [];
    if (P.length - 1 < dn) return { q: [0], r: P, steps: [] };
    var qn = P.length - 1 - dn, q = [];
    for (var i = 0; i <= qn; i++) q.push(0);
    for (var k = qn; k >= 0; k--) {
      var cf = r[k + dn] / D[dn]; q[k] = cf;
      var prod = []; for (var j = 0; j <= dn; j++) { prod.push(cf * D[j]); r[k + j] -= cf * D[j]; }
      r[k + dn] = 0;
      var tz = [], pz = []; for (var u = 0; u < k; u++) { tz.push(0); pz.push(0); } tz.push(cf); prod.forEach(function (x) { pz.push(x); });
      steps.push({ t: poly(tz), prod: poly(pz), rem: poly(r.slice(0, k + dn)) });
    }
    return { q: q, r: trim(r.slice(0, Math.max(dn, 1))), steps: steps, dn: dn };
  }
  GeoWidget.register('ch13_chia', function (ui, el) {
    var st = { p4: 0, p3: 2, p2: -3, p1: 4, p0: -5, d2: 0, d1: 1, d0: -2, x: 3 };
    var g1 = ui.group('Số bị chia P(x)'), g2 = ui.group('Số chia D(x) = d₂x² + d₁x + d₀');
    var ins = [mk(ui, st, 'p4', 'hệ số x⁴', -20, 20, 1, g1, refresh), mk(ui, st, 'p3', 'hệ số x³', -20, 20, 1, g1, refresh), mk(ui, st, 'p2', 'hệ số x²', -20, 20, 1, g1, refresh), mk(ui, st, 'p1', 'hệ số x', -20, 20, 1, g1, refresh), mk(ui, st, 'p0', 'hằng số', -30, 30, 1, g1, refresh),
      mk(ui, st, 'd2', 'd₂', -6, 6, 1, g2, refresh), mk(ui, st, 'd1', 'd₁', -6, 6, 1, g2, refresh), mk(ui, st, 'd0', 'd₀', -12, 12, 1, g2, refresh)];
    var keys = ['p4', 'p3', 'p2', 'p1', 'p0', 'd2', 'd1', 'd0'], def = [0, 2, -3, 4, -5, 0, 1, -2];
    var sx = ui.slider({ label: 'Giá trị thử x', min: -5, max: 5, step: 1, value: st.x, decimals: 0, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { keys.forEach(function (k, i) { st[k] = def[i]; ins[i].value = def[i]; }); st.x = 3; sx.set(3); refresh(); }, 'btn secondary');
    var out = ui.readout([['p', 'P(x)'], ['d', 'D(x)'], ['q', 'Thương Q(x)'], ['r', 'Số dư R(x)'], ['c', 'Kiểm tra Q·D + R tại x'], ['s', 'P(x) tại x']]);
    var bx = box(ui);
    function refresh() {
      var P = trim([st.p0, st.p1, st.p2, st.p3, st.p4]), D = trim([st.d0, st.d1, st.d2]);
      out('p', poly(P)); out('d', poly(D));
      if (D.length === 1 && Math.abs(D[0]) < 1e-12) { out('q', 'không chia cho 0'); out('r', '–'); out('c', '–'); out('s', '–'); bx.innerHTML = ''; return; }
      var res = pdiv(P, D), x = st.x;
      out('q', poly(res.q)); out('r', poly(res.r));
      var chk = ev(res.q, x) * ev(D, x) + ev(res.r, x);
      out('c', f(ev(res.q, x)) + ' · ' + f(ev(D, x)) + ' + ' + f(ev(res.r, x)) + ' = ' + f(chk)); out('s', f(ev(P, x)));
      var h = '<p><b>Chia đặt tính</b> (từng bước):</p><ol>';
      res.steps.forEach(function (s) { h += '<li>Thêm vào thương ' + s.t + '; nhân với D(x) được ' + s.prod + '; trừ đi, còn lại <b>' + s.rem + '</b>.</li>'; });
      h += res.steps.length ? '</ol>' : '</ol><p>Bậc của số bị chia nhỏ hơn bậc số chia: thương bằng 0, số dư là P(x).</p>';
      if (D.length === 2 && res.steps.length) {
        var a = -D[0] / D[1], co = P.slice().reverse(), b = [co[0]], i;
        for (i = 1; i < co.length; i++) b.push(co[i] + a * b[i - 1]);
        h += '<p><b>Sơ đồ Horner</b> với x = ' + f(a) + ' (khi chia cho ' + poly(D) + ', thương nhân thêm ' + f(1 / D[1]) + ' nếu d₁ ≠ 1):</p>' +
          table(['Hệ số P'].concat(co.map(f)), [['Kết quả'].concat(b.map(f))]);
      }
      bx.innerHTML = h;
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
