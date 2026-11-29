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

  GeoWidget.register('ch13_chan_le', function (ui, el) {
    var st = { c4: 0, c3: 1, c2: 0, c1: -4, c0: 0, x: 1.5 };
    var g = ui.group('P(x) = c₄x⁴ + c₃x³ + c₂x² + c₁x + c₀');
    var keys = ['c4', 'c3', 'c2', 'c1', 'c0'], def = [0, 1, 0, -4, 0];
    var ins = keys.map(function (k, i) { return mk(ui, st, k, 'c' + '₄₃₂₁₀'[i], -9, 9, 1, g, rebuild); });
    var sx = ui.slider({ label: 'Giá trị x', min: -4, max: 4, step: 0.25, value: st.x, decimals: 2, onInput: function (v) { st.x = v; if (G) G.moveTo([v, ev(cf(), v)]); B.board && B.board.update(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { keys.forEach(function (k, i) { st[k] = def[i]; ins[i].value = def[i]; }); st.x = 1.5; sx.set(1.5); rebuild(); }, 'btn secondary');
    var out = ui.readout([['p', 'P(x)'], ['a', 'P(x)'], ['b', 'P(−x)'], ['k', 'P(x) + P(−x) ; P(x) − P(−x)'], ['t', 'Loại hàm'], ['e', 'Phần chẵn (các số hạng bậc chẵn)'], ['o', 'Phần lẻ (các số hạng bậc lẻ)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 10, 5, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị P(x) với hai điểm (x; P(x)) và (−x; P(−x))' });
    var G = null;
    function cf() { return [st.c0, st.c1, st.c2, st.c3, st.c4]; }
    function rebuild() { B.build(draw); }
    function refresh() {
      var c = cf(), x = st.x, ce = [c[0], 0, c[2], 0, c[4]], co = [0, c[1], 0, c[3], 0];
      var oddAll0 = !c[1] && !c[3], evenAll0 = !c[0] && !c[2] && !c[4];
      out('p', poly(c)); out('a', f(ev(c, x))); out('b', f(ev(c, -x)));
      out('k', f(ev(c, x) + ev(c, -x)) + ' ; ' + f(ev(c, x) - ev(c, -x)));
      out('t', oddAll0 && evenAll0 ? 'vừa chẵn vừa lẻ (P = 0)' : oddAll0 ? 'hàm CHẴN (P(−x) = P(x))' : evenAll0 ? 'hàm LẺ (P(−x) = −P(x))' : 'không chẵn, không lẻ');
      out('e', poly(ce)); out('o', poly(co));
    }
    function draw(board, C) {
      var c = cf(), ym = ymaxOf(c, -5, 5, 300);
      board.setBoundingBox([-5, ym, 5, -ym], false);
      var gr = board.create('functiongraph', [function (x) { return ev(cf(), x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      G = board.create('glider', [st.x, ev(c, st.x), gr], { name: '', size: 5, color: C.orange, label: { visible: false } });
      G.on('drag', function () { var v = Math.max(-4, Math.min(4, Math.round(G.X() * 4) / 4)); st.x = v; sx.set(v); G.moveTo([v, ev(cf(), v)]); refresh(); });
      board.create('point', [function () { return -st.x; }, function () { return ev(cf(), -st.x); }], { name: '', size: 5, fixed: true, color: C.green, label: { visible: false } });
      board.create('text', [-4.8, ym * 0.88, 'cam: (x; P(x))   xanh lá: (−x; P(−x))'], { fixed: true, fontSize: 12, strokeColor: C.muted });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
