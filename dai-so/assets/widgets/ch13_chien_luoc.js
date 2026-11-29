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

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function isSq(n) { if (n < 0) return false; var r = Math.round(Math.sqrt(n)); return r * r === n; }
  function lin(p, q) { return '(' + (p === 1 ? '' : p === -1 ? '−' : p) + 'x' + (q < 0 ? ' − ' : ' + ') + Math.abs(q) + ')'; }
  GeoWidget.register('ch13_chien_luoc', function (ui, el) {
    var st = { a: 6, b: 5, c: -4 };
    var g = ui.group('Tam thức ax² + bx + c');
    var ia = mk(ui, st, 'a', 'a', -30, 30, 1, g, refresh), ib = mk(ui, st, 'b', 'b', -30, 30, 1, g, refresh), ic = mk(ui, st, 'c', 'c', -60, 60, 1, g, refresh);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 6; st.b = 5; st.c = -4; ia.value = 6; ib.value = 5; ic.value = -4; refresh(); }, 'btn secondary');
    var out = ui.readout([['p', 'Đa thức'], ['g', 'Nhân tử chung'], ['d', 'Δ = b² − 4ac'], ['ac', 'a·c và b (sau khi rút gọn)'], ['k', 'Dạng nhận ra'], ['r', 'Kết quả']]);
    var bx = box(ui);
    function refresh() {
      var a = Math.round(st.a), b = Math.round(st.b), c = Math.round(st.c);
      if (a === 0) { out('p', 'a = 0: không phải tam thức bậc hai'); out('g', '–'); out('d', '–'); out('ac', '–'); out('k', '–'); out('r', '–'); bx.innerHTML = ''; return; }
      var g0 = gcd(gcd(a, b), c) * (a < 0 ? -1 : 1);
      var A = a / g0, B = b / g0, Cc = c / g0, D = B * B - 4 * A * Cc, ac = A * Cc;
      out('p', poly([c, b, a]));
      out('g', g0 === 1 ? 'không có' : f(g0));
      out('d', f(D));
      out('ac', f(ac) + ' và ' + f(B));
      var kind, res, pre = g0 === 1 ? '' : f(g0);
      if (Cc === 0) { kind = 'có thừa số x chung'; res = pre + 'x(' + (A === 1 ? '' : A) + 'x' + (B < 0 ? ' − ' : ' + ') + Math.abs(B) + ')'; }
      else if (B === 0 && A > 0 && Cc < 0 && isSq(A) && isSq(-Cc)) { kind = 'hiệu hai bình phương'; var p = Math.sqrt(A), q = Math.sqrt(-Cc); res = pre + lin(p, -q) + lin(p, q); }
      else if (D === 0 && isSq(A)) { kind = 'bình phương của một nhị thức'; var p2 = Math.sqrt(A), q2 = B / (2 * p2); res = pre + lin(p2, q2) + '²'; }
      else if (D >= 0 && isSq(D)) {
        kind = 'phân tích được: tìm m, n với m + n = b, m·n = ac';
        var s = Math.sqrt(D), x1n = -B + s, x2n = -B - s, d2 = 2 * A, g1 = gcd(x1n, d2) || 1, g2 = gcd(x2n, d2) || 1;
        var p1 = x1n / g1, q1 = d2 / g1, p3 = x2n / g2, q3 = d2 / g2;
        if (q1 < 0) { q1 = -q1; p1 = -p1; } if (q3 < 0) { q3 = -q3; p3 = -p3; }
        var k = A / (q1 * q3); var pk = (g0 * k);
        res = (pk === 1 ? '' : pk === -1 ? '−' : f(pk)) + lin(q1, -p1) + lin(q3, -p3);
      } else { kind = D < 0 ? 'Δ < 0: không phân tích được trên tập số thực' : 'Δ không chính phương: không phân tích được trên số nguyên'; res = D < 0 ? 'bất khả quy trên ℝ' : 'nghiệm vô tỉ, bất khả quy trên ℤ'; }
      out('k', kind); out('r', res);
      var pairs = [], m;
      if (ac !== 0) for (m = -Math.abs(ac); m <= Math.abs(ac); m++) { if (m !== 0 && ac % m === 0) pairs.push([m, ac / m]); }
      pairs = pairs.filter(function (pr) { return pr[0] <= pr[1]; }).slice(0, 14);
      bx.innerHTML = ac === 0 ? '<p>Vì a·c = 0 nên có một nhân tử là x (hoặc hệ số a bằng 0).</p>' :
        '<p>Các cặp (m; n) có tích m·n = ' + f(ac) + ' và tổng tương ứng (tìm tổng bằng ' + f(B) + '):</p>' + table(['m', 'n', 'm + n', 'Có bằng b?'], pairs.map(function (pr) { return [f(pr[0]), f(pr[1]), f(pr[0] + pr[1]), pr[0] + pr[1] === B ? '✔' : '']; }), function (i) { return pairs[i][0] + pairs[i][1] === B; });
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
