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

  GeoWidget.register('ch13_phan_du', function (ui, el) {
    var st = { c3: 1, c2: -2, c1: -5, c0: 6, a: 2 };
    var g = ui.group('P(x) = c₃x³ + c₂x² + c₁x + c₀');
    var ins = [mk(ui, st, 'c3', 'c₃', -6, 6, 1, g, rebuild), mk(ui, st, 'c2', 'c₂', -10, 10, 1, g, rebuild), mk(ui, st, 'c1', 'c₁', -20, 20, 1, g, rebuild), mk(ui, st, 'c0', 'c₀', -30, 30, 1, g, rebuild)];
    var sa = ui.slider({ label: 'Số a (chia cho x − a)', min: -5, max: 5, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; if (A) A.moveTo([v, ev(cf(), v)]); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = { c3: 1, c2: -2, c1: -5, c0: 6, a: 2 }; var d = [1, -2, -5, 6]; ins.forEach(function (e, i) { e.value = d[i]; }); sa.set(2); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['p', 'P(x)'], ['v', 'P(a)'], ['h', 'Sơ đồ Horner'], ['q', 'Thương'], ['r', 'Số dư'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 30, 6, -30], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị P(x) và điểm (a; P(a))' });
    var A = null;
    function cf() { return [st.c0, st.c1, st.c2, st.c3]; }
    function rebuild() { B.build(draw); }
    function refresh() {
      var c = cf(), a = st.a, co = c.slice().reverse(), b = [co[0]], i;
      for (i = 1; i < 4; i++) b.push(co[i] + a * b[i - 1]);
      out('p', poly(c)); out('v', f(ev(c, a)));
      out('h', b.map(f).join(' ; '));
      out('q', poly([b[2], b[1], b[0]])); out('r', f(b[3]));
      out('k', b[3] === 0 ? 'x − ' + f(a) + ' là nhân tử của P(x)' : 'Số dư ' + f(b[3]) + ' = P(' + f(a) + '): x − ' + f(a) + ' không là nhân tử');
    }
    function draw(board, C) {
      var c = cf(), ym = ymaxOf(c, -6, 6, 400);
      board.setBoundingBox([-6, ym, 6, -ym], false);
      board.create('functiongraph', [function (x) { return ev(c, x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      A = board.create('glider', [st.a, ev(c, st.a), board.create('functiongraph', [function (x) { return ev(c, x); }], { visible: false })], { name: '', size: 5, color: C.orange, label: { visible: false } });
      A.on('drag', function () { var v = Math.max(-5, Math.min(5, Math.round(A.X()))); st.a = v; sa.set(v); A.moveTo([v, ev(c, v)]); refresh(); });
      board.create('text', [-5.8, ym * 0.9, function () { return 'P(' + f(st.a) + ') = ' + f(ev(c, st.a)); }], { fixed: true, fontSize: 14, strokeColor: C.orange });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
