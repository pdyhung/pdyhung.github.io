/* ch09_single_part.js — Bản vẽ single part của bản mã/bản đế: kích thước phôi, vị trí lỗ, khối lượng, kích thước trên giấy. SVG thuần. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function f(x, d) { return String(+(+x).toFixed(d == null ? 0 : d)).replace('-', '−').replace('.', ','); }
  var PRESET = {
    bd300: { n: 'Bản đế H300 (PL-180X360X16)', W: 180, Lg: 360, t: 16, nx: 2, ny: 2, ex: 40, px: 100, ey: 100, py: 160, dh: 26, qty: 6 },
    bd350: { n: 'Bản đế H350 (PL-255X410X16)', W: 255, Lg: 410, t: 16, nx: 2, ny: 2, ex: 50, px: 155, ey: 100, py: 210, dh: 26, qty: 3 },
    ep144: { n: 'Bản mã 144 (PL-140X260X10)', W: 140, Lg: 260, t: 10, nx: 2, ny: 3, ex: 40, px: 60, ey: 65, py: 60, dh: 22, qty: 18 }
  };
  /* Khối lượng một tấm (kg): trừ lỗ khoan */
  function mass(p) { return (p.W * p.Lg - p.nx * p.ny * Math.PI / 4 * p.dh * p.dh) * p.t * 7850e-9; }
  function check(p) {
    var w = [], d = p.dh - 2;
    var rx = p.W - p.ex - (p.nx - 1) * p.px, ry = p.Lg - p.ey - (p.ny - 1) * p.py;
    if (rx < 0 || p.ex < 0 || ry < 0 || p.ey < 0) w.push('lỗ nằm ngoài tấm');
    else {
      if (Math.min(p.ex, rx) < 1.5 * d || Math.min(p.ey, ry) < 1.5 * d) w.push('mép lỗ < 1,5d');
      if ((p.nx > 1 && p.px < 3 * d) || (p.ny > 1 && p.py < 3 * d)) w.push('bước lỗ < 3d');
    }
    return { msg: w.join('; '), rx: rx, ry: ry };
  }
  window.CH09_SP = { mass: mass, check: check, PRESET: PRESET };
  GeoWidget.register('ch09_single_part', function (ui, el) {
    var st = Object.assign({ s: 10, cut: 0 }, PRESET[el.getAttribute('data-preset') || 'ep144']);
    var ins = {};
    var sel = ui.select({ label: 'Mẫu bản mã (BT-01)', value: el.getAttribute('data-preset') || 'ep144', options: Object.keys(PRESET).map(function (k) { return [k, PRESET[k].n]; }), onChange: function (v) { Object.assign(st, PRESET[v]); Object.keys(ins).forEach(function (k) { ins[k].value = st[k]; }); draw(); } });
    var g = ui.group('Kích thước tấm và lỗ (mm)');
    function N(k, label, min, max, step) { ins[k] = ui.number({ label: label, value: st[k], min: min, max: max, step: step, onChange: function (v) { st[k] = v; draw(); } }, g); }
    N('W', 'Rộng W', 20, 800, 5); N('Lg', 'Dài L', 20, 1200, 5); N('t', 'Dày t', 4, 50, 1);
    N('nx', 'Số lỗ theo chiều rộng', 1, 6, 1); N('ny', 'Số lỗ theo chiều dài', 1, 8, 1);
    N('ex', 'Mép trái đến lỗ đầu', 0, 400, 5); N('px', 'Bước lỗ ngang', 0, 400, 5); N('ey', 'Mép trên đến lỗ đầu', 0, 400, 5); N('py', 'Bước lỗ dọc', 0, 400, 5);
    N('dh', 'Đường kính lỗ', 10, 40, 1); N('qty', 'Số lượng tấm trong mô hình', 1, 200, 1); N('cut', 'Dư cắt mỗi cạnh (xưởng quy định)', 0, 20, 1);
    ui.select({ label: 'Tỷ lệ bản vẽ 1:n', value: String(st.s), options: [5, 10, 15, 20].map(function (n) { return [String(n), '1:' + n]; }), onChange: function (v) { st.s = +v; draw(); } });
    var out = ui.readout([['ph', 'Phôi (PL-t × W × L)'], ['pc', 'Phôi để cắt (có dư cắt)'], ['dm', 'Diện tích tấm / diện tích sơn 2 mặt'], ['kg', 'Khối lượng 1 tấm (trừ lỗ)'], ['kq', 'Khối lượng cả loại'], ['bm', 'Bolt mark'], ['gp', 'Kích thước trên giấy'], ['ck', 'Kiểm tra lỗ']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:8px;min-width:0';
    ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function el2(p, t, a, s) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (s != null) e.textContent = s; p.appendChild(e); return e; }
    function draw() {
      var c = check(st), k = Math.min(240 / st.W, 300 / st.Lg), ox = 70, oy = 36, w = st.W * k, h = st.Lg * k, gc = '#2f9e44', tc = 'var(--text)', mc = 'var(--muted)';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 400 ' + (h + 90)); svg.setAttribute('style', 'width:100%;height:auto;display:block;max-height:460px');
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Bản vẽ single part của bản mã');
      el2(svg, 'rect', { x: ox, y: oy, width: w, height: h, fill: 'rgba(130,80,223,.18)', stroke: tc, 'stroke-width': 1.4 });
      for (var i = 0; i < st.nx; i++) for (var j = 0; j < st.ny; j++) {
        var cx = ox + (st.ex + i * st.px) * k, cy = oy + (st.ey + j * st.py) * k;
        el2(svg, 'circle', { cx: cx, cy: cy, r: Math.max(st.dh * k / 2, 2), fill: 'none', stroke: tc, 'stroke-width': 1.1 });
        el2(svg, 'line', { x1: cx - 4, y1: cy, x2: cx + 4, y2: cy, stroke: mc, 'stroke-width': 0.6 }); el2(svg, 'line', { x1: cx, y1: cy - 4, x2: cx, y2: cy + 4, stroke: mc, 'stroke-width': 0.6 });
      }
      function dimH(x1, x2, y, s) { el2(svg, 'line', { x1: x1, y1: y, x2: x2, y2: y, stroke: gc }); el2(svg, 'line', { x1: x1, y1: y - 4, x2: x1, y2: y + 4, stroke: gc }); el2(svg, 'line', { x1: x2, y1: y - 4, x2: x2, y2: y + 4, stroke: gc }); el2(svg, 'text', { x: (x1 + x2) / 2, y: y - 3, 'font-size': 9, fill: gc, 'text-anchor': 'middle' }, s); }
      function dimV(y1, y2, x, s) { el2(svg, 'line', { x1: x, y1: y1, x2: x, y2: y2, stroke: gc }); el2(svg, 'line', { x1: x - 4, y1: y1, x2: x + 4, y2: y1, stroke: gc }); el2(svg, 'line', { x1: x - 4, y1: y2, x2: x + 4, y2: y2, stroke: gc }); el2(svg, 'text', { x: x - 3, y: (y1 + y2) / 2 + 3, 'font-size': 9, fill: gc, 'text-anchor': 'end' }, s); }
      var xs = [0]; for (i = 0; i < st.nx; i++) xs.push(st.ex + i * st.px); xs.push(st.W);
      var ys = [0]; for (j = 0; j < st.ny; j++) ys.push(st.ey + j * st.py); ys.push(st.Lg);
      for (i = 1; i < xs.length; i++) if (xs[i] > xs[i - 1] && xs[i] <= st.W) dimH(ox + xs[i - 1] * k, ox + xs[i] * k, oy - 8 - (i % 2) * 0, f(xs[i] - xs[i - 1]));
      dimH(ox, ox + w, oy + h + 16, f(st.W));
      for (j = 1; j < ys.length; j++) if (ys[j] > ys[j - 1] && ys[j] <= st.Lg) dimV(oy + ys[j - 1] * k, oy + ys[j] * k, ox - 8, f(ys[j] - ys[j - 1]));
      dimV(oy, oy + h, ox - 40, f(st.Lg));
      el2(svg, 'text', { x: ox + w + 14, y: oy + 14, 'font-size': 12, fill: '#2f9e44', 'font-weight': 700 }, st.nx * st.ny + 'D' + st.dh);
      el2(svg, 'text', { x: ox + w + 14, y: oy + 30, 'font-size': 10, fill: tc }, 'PL' + st.t + 'X' + st.W + 'X' + st.Lg);
      if (c.msg) el2(svg, 'text', { x: 10, y: h + 78, 'font-size': 11, fill: '#e03131' }, '✘ ' + c.msg);
      box.innerHTML = ''; box.appendChild(svg);
      var m = mass(st), A = st.W * st.Lg / 1e6;
      out('ph', 'PL' + st.t + ' × ' + st.W + ' × ' + st.Lg);
      out('pc', 'PL' + st.t + ' × ' + (st.W + 2 * st.cut) + ' × ' + (st.Lg + 2 * st.cut) + (st.cut ? ' (dư ' + st.cut + ' mm/cạnh)' : ' (không dư)'));
      out('dm', f(A, 4) + ' m² / ' + f(2 * A, 4) + ' m²');
      out('kg', f(m, 2) + ' kg');
      out('kq', f(m * st.qty, 1) + ' kg (' + st.qty + ' tấm)');
      out('bm', st.nx * st.ny + 'D' + st.dh + (st.ex === c.rx ? '' : ''));
      out('gp', f(st.W / st.s, 1) + ' × ' + f(st.Lg / st.s, 1) + ' mm; lỗ Ø' + f(st.dh / st.s, 1) + ' mm');
      out('ck', c.msg ? '✘ ' + c.msg : '✔ mép lỗ ≥ 1,5d, bước ≥ 3d; mép còn lại ' + f(c.rx) + ' (ngang), ' + f(c.ry) + ' (dọc)');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
