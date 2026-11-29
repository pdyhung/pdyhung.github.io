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

  GeoWidget.register('ch13_do_thi', function (ui, el) {
    var st = { a: 1, r1: -2, r2: 1, r3: 3, m1: 1, m2: 2, m3: 1 };
    var g = ui.group('P(x) = a(x − r₁)^m₁ (x − r₂)^m₂ (x − r₃)^m₃');
    var ia = mk(ui, st, 'a', 'a (khác 0)', -5, 5, 1, g, rebuild);
    var inr = [mk(ui, st, 'r1', 'r₁', -5, 5, 0.5, g, rebuild), mk(ui, st, 'r2', 'r₂', -5, 5, 0.5, g, rebuild), mk(ui, st, 'r3', 'r₃', -5, 5, 0.5, g, rebuild)];
    var mm = [1, 2, 3].map(function (i) { return ui.select({ label: 'Bội m' + i + ' (0 = bỏ nhân tử)', value: String(st['m' + i]), options: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']], onChange: function (v) { st['m' + i] = +v; rebuild(); } }); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = { a: 1, r1: -2, r2: 1, r3: 3, m1: 1, m2: 2, m3: 1 }; ia.value = 1; inr[0].value = -2; inr[1].value = 1; inr[2].value = 3; var s = el.querySelectorAll('select'); s[0].value = '1'; s[1].value = '2'; s[2].value = '1'; rebuild(); }, 'btn secondary');
    var out = ui.readout([['p', 'P(x)'], ['d', 'Bậc'], ['lc', 'Hệ số cao nhất'], ['e1', 'Khi x → −∞'], ['e2', 'Khi x → +∞'], ['s', 'Dấu trên các khoảng'], ['y', 'Cắt trục tung tại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 20, 6, -20], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị đa thức dạng tích các nhân tử' });
    var pts = [];
    function fac() { var l = []; [1, 2, 3].forEach(function (i) { if (st['m' + i] > 0) l.push([st['r' + i], st['m' + i]]); }); return l; }
    function P(x) { var v = st.a; fac().forEach(function (q) { v *= Math.pow(x - q[0], q[1]); }); return v; }
    function rebuild() { B.build(draw); }
    function refresh() {
      var fs = fac(), n = fs.reduce(function (s, q) { return s + q[1]; }, 0), a = st.a;
      var txt = (a === 1 ? '' : a === -1 ? '−' : f(a)) + fs.map(function (q) { return '(x' + (q[0] < 0 ? ' + ' : ' − ') + f(Math.abs(q[0])) + ')' + (q[1] > 1 ? sup(q[1]) : ''); }).join('');
      out('p', txt || f(a)); out('d', String(n)); out('lc', f(a));
      var right = a > 0 ? 'P → +∞' : 'P → −∞', left = (n % 2 === 0) === (a > 0) ? 'P → +∞' : 'P → −∞';
      if (n === 0) { left = right = 'P = ' + f(a); }
      out('e1', left); out('e2', right);
      var rs = fs.map(function (q) { return q; }).sort(function (u, v) { return u[0] - v[0]; }), sgn = [], cur = a * (n % 2 === 0 ? 1 : -1), desc = [];
      var edges = [-Infinity].concat(rs.map(function (q) { return q[0]; })).concat([Infinity]);
      for (var i = 0; i < edges.length - 1; i++) {
        desc.push((i === 0 ? '(−∞' : '(' + f(edges[i])) + '; ' + (i === edges.length - 2 ? '+∞)' : f(edges[i + 1]) + ')') + (cur > 0 ? ' : dương' : cur < 0 ? ' : âm' : ''));
        if (i < rs.length && rs[i][1] % 2 === 1) cur = -cur;
      }
      out('s', desc.join(' | ')); out('y', f(P(0)));
    }
    function draw(board, C) {
      var fs = fac(), lo = -6, hi = 6, m = 1, i;
      for (i = 0; i <= 200; i++) { var v = Math.abs(P(lo + (hi - lo) * i / 200)); if (v > m) m = v; }
      var ym = Math.min(Math.max(m * 1.1, 4), 300);
      board.setBoundingBox([-6, ym, 6, -ym], false);
      board.create('functiongraph', [P], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      [1, 2, 3].forEach(function (k) {
        if (st['m' + k] <= 0) return;
        var p = board.create('point', [st['r' + k], 0], { name: '', size: 6, color: C.orange, label: { visible: false } });
        p.on('drag', function () { var r = Math.max(-5, Math.min(5, Math.round(p.X() * 2) / 2)); st['r' + k] = r; inr[k - 1].value = r; p.moveTo([r, 0]); board.update(); refresh(); });
      });
      board.create('text', [-5.8, ym * 0.88, 'Kéo điểm cam để đổi nghiệm'], { fixed: true, fontSize: 12, strokeColor: C.muted });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
