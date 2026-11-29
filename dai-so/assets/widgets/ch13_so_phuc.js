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

  GeoWidget.register('ch13_so_phuc', function (ui, el) {
    var st = { a: 1, b: -2, c: 5 };
    var g = ui.group('ax² + bx + c = 0');
    var ia = mk(ui, st, 'a', 'a', -9, 9, 1, g, rebuild), ib = mk(ui, st, 'b', 'b', -20, 20, 1, g, rebuild), ic = mk(ui, st, 'c', 'c', -30, 30, 1, g, rebuild);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 1; st.b = -2; st.c = 5; ia.value = 1; ib.value = -2; ic.value = 5; rebuild(); }, 'btn secondary');
    var out = ui.readout([['p', 'Phương trình'], ['d', 'Δ = b² − 4ac'], ['n', 'Số nghiệm thực / phức'], ['z1', 'Nghiệm z₁'], ['z2', 'Nghiệm z₂'], ['s', 'Tổng z₁ + z₂ (= −b/a)'], ['t', 'Tích z₁·z₂ (= c/a)'], ['f', 'Phân tích']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -6], axis: true, grid: true, aria: 'Mặt phẳng phức: các nghiệm của phương trình bậc hai' });
    var sol = null;
    function solve() {
      var a = st.a, b = st.b, c = st.c; if (!a) return null;
      var D = b * b - 4 * a * c, re = -b / (2 * a);
      if (D >= 0) { var s = Math.sqrt(D) / (2 * a); return { D: D, z: [[re + s, 0], [re - s, 0]] }; }
      var im = Math.sqrt(-D) / (2 * Math.abs(a)); return { D: D, z: [[re, im], [re, -im]] };
    }
    function refresh() {
      sol = solve(); out('p', poly([st.c, st.b, st.a]) + ' = 0');
      if (!sol) { ['d', 'n', 'z1', 'z2', 's', 't', 'f'].forEach(function (k) { out(k, '–'); }); return; }
      var z = sol.z; out('d', f(sol.D));
      out('n', sol.D >= 0 ? '2 nghiệm thực (kể cả bội)' : '0 nghiệm thực; 2 nghiệm phức liên hợp');
      out('z1', cfmt(z[0][0], z[0][1])); out('z2', cfmt(z[1][0], z[1][1]));
      out('s', f(z[0][0] + z[1][0]) + ' = ' + f(-st.b / st.a));
      out('t', f(z[0][0] * z[1][0] - z[0][1] * z[1][1]) + ' = ' + f(st.c / st.a));
      out('f', (st.a === 1 ? '' : f(st.a)) + '(x − (' + cfmt(z[0][0], z[0][1]) + '))(x − (' + cfmt(z[1][0], z[1][1]) + '))');
    }
    function rebuild() { B.build(draw); }
    function draw(board, C) {
      refresh();
      var R = 6; if (sol) R = Math.max(4, Math.ceil(Math.max(Math.abs(sol.z[0][0]), Math.abs(sol.z[1][0]), Math.abs(sol.z[0][1])) * 1.4));
      board.setBoundingBox([-R, R, R, -R], true);
      board.create('text', [R * 0.55, R * 0.92, 'trục ảo (i)'], { fixed: true, strokeColor: C.muted, fontSize: 12 });
      board.create('text', [R * 0.55, -R * 0.15, 'trục thực'], { fixed: true, strokeColor: C.muted, fontSize: 12 });
      if (!sol) return;
      sol.z.forEach(function (w, i) {
        board.create('point', [w[0], w[1]], { name: '', size: 5, fixed: true, color: i ? C.green : C.orange, label: { visible: false } });
        board.create('text', [w[0] + R * 0.04, w[1] + R * 0.05, 'z' + (i + 1) + ' = ' + cfmt(w[0], w[1])], { fixed: true, fontSize: 13, strokeColor: C.text });
      });
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
