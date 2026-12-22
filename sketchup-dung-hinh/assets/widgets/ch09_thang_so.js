/* ch09_thang_so.js — Tính nhẩm thang hai vế: mặt bằng, mặt đứng, số bậc, cao bậc và mặt bậc. */
(function () {
  'use strict';
  function svg(w, h, body, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="display:block;max-width:' + w + 'px;margin:auto" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function tx(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + Math.round((o.s || 16) * (window.innerWidth < 600 ? 1.35 : 1)) + '" font-weight="' + (o.w || 400) + '" fill="' + (o.c || 'var(--text)') + '">' + t + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function pg(p, fill, st, w, d) { return '<polygon points="' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="' + fill + '" stroke="' + (st || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function f(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function screen(ui) { var b = document.createElement('div'); b.style.width = '100%'; ui.stage.appendChild(b); ui.stage.style.minHeight = '0'; return b; }
  GeoWidget.register('ch09_thang_so', function (ui, el) {
    var st = { n: 7, H: 3100, L: 2800, D: 900, Wt: 2000, Wv: 900, toi: true };
    var box = screen(ui);
    var g = ui.group('Số liệu (mm)');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = key === 'n' ? Math.round(v) : v; draw(); } }, g); }
    num('Bậc mỗi vế', 'n', 4, 12, 1); num('Cao tầng', 'H', 2400, 4500, 50); num('Dài tổng', 'L', 2000, 5000, 50);
    num('Sâu chiếu nghỉ', 'D', 700, 1500, 50); num('Rộng tổng', 'Wt', 1600, 3000, 50); num('Rộng mỗi vế', 'Wv', 600, 1400, 50);
    ui.checkbox('Đếm cả bậc chiếu tới (bước lên sàn trên)', true, function (v) { st.toi = v; draw(); });
    var out = ui.readout([['N', 'Số bậc (số cổ bậc)'], ['h', 'Cao bậc'], ['b', 'Mặt bậc'], ['khe', 'Khe giữa hai vế'], ['nx', 'Nhận xét']]);
    function draw() {
      var N = 2 * st.n + 2 + (st.toi ? 1 : 0), h = st.H / N, b = (st.L - st.D) / st.n, khe = st.Wt - 2 * st.Wv;
      var nar = window.innerWidth < 600, dy = nar ? 270 : 0;
      var s = '', sx = 250 / Math.max(st.L, 2000), ox = 40, oy = 30, bw = Math.max(b, 0) * sx;
      var fl = (st.L - st.D) * sx, W = st.Wt * sx, wv = st.Wv * sx;
      s += tx(ox + st.L * sx / 2, 18, 'Mặt bằng', { w: 700 });
      for (var i = 0; i < st.n; i++) {
        var x = ox + i * bw;
        s += pg([[x, oy + W - wv], [x + bw, oy + W - wv], [x + bw, oy + W], [x, oy + W]], 'rgba(70,120,230,.15)') + tx(x + bw / 2, oy + W - wv / 2 + 5, i + 1, { s: 12 });
        var x2 = ox + fl - (i + 1) * bw;
        s += pg([[x2, oy], [x2 + bw, oy], [x2 + bw, oy + wv], [x2, oy + wv]], 'rgba(47,158,68,.15)') + tx(x2 + bw / 2, oy + wv / 2 + 5, st.n + 3 + i, { s: 12 });
      }
      var xr = ox + st.L * sx;
      s += pg([[ox + fl, oy + W / 2], [xr, oy + W / 2], [xr, oy + W], [ox + fl, oy + W]], 'rgba(240,140,0,.25)') + tx(ox + (fl + st.L * sx) / 2, oy + W * 0.75 + 5, st.n + 1, { s: 14, w: 700 });
      s += pg([[ox + fl, oy], [xr, oy], [xr, oy + W / 2], [ox + fl, oy + W / 2]], 'rgba(240,140,0,.25)') + tx(ox + (fl + st.L * sx) / 2, oy + W * 0.25 + 5, st.n + 2, { s: 14, w: 700 });
      if (st.toi) s += tx(ox - 18, oy + wv / 2 + 5, N, { s: 14, w: 700, c: '#d9480f' });
      s += tx(ox + st.L * sx / 2, oy + W + 20, f(st.L, 0) + ' × ' + f(st.Wt, 0), { c: 'var(--muted)', s: 14 });
      // mặt đứng trải phẳng
      var X0 = nar ? 40 : 340, base = 320 + dy, ky = 260 / st.H, kx = 270 / (2 * st.n + 3);
      s += tx(X0 + 135, 18 + dy, 'Cao độ từng bậc (trải phẳng)', { w: 700 });
      var pts = [[X0, base]], z = 0;
      for (var k = 1; k <= N; k++) { z = k * h; pts.push([X0 + (k - 1) * kx, base - z * ky], [X0 + k * kx, base - z * ky]); }
      pts.push([X0 + N * kx, base]);
      s += pg(pts, 'rgba(70,120,230,.15)');
      var yt = base - N * h * ky;
      s += ln(X0, base - st.H * ky, X0 + 280, base - st.H * ky, '#d9480f', 1.5, '6 5') + tx(X0, base - st.H * ky - 6, 'sàn trên ' + f(st.H, 0), { a: 'start', s: 13, c: '#d9480f' });
      s += tx(X0 + st.n * kx, base - (st.n + 1.5) * h * ky, 'chiếu nghỉ', { s: 13, a: 'end' });
      box.innerHTML = svg(nar ? 360 : 640, 340 + dy, s, 'Mặt bằng và cao độ thang hai vế');
      out('N', st.n + ' + ' + st.n + ' + 2' + (st.toi ? ' + 1' : '') + ' = ' + N);
      out('h', f(h, 1) + ' mm'); out('b', b > 0 ? f(b, 1) + ' mm' : '—'); out('khe', f(khe, 0) + ' mm');
      var w = 2 * h + b, nx = [];
      if (!st.toi) nx.push('LỖI đếm: thiếu bậc chiếu tới, mỗi bậc bị cao thêm.');
      if (khe < 0) nx.push('Hai vế chồng lên nhau: giảm rộng vế.');
      if (h > 190) nx.push('Bậc cao, leo mệt.');
      if (b < 250) nx.push('Mặt bậc hẹp.');
      nx.push('2h + b = ' + f(w, 0) + ' (quy tắc thường dùng 600–640).');
      out('nx', nx.join(' '));
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
