/* ch04_kich_thuoc.js — Bài 4: chuỗi kích thước (Dimension), ký hiệu đầu mút, cỡ chữ theo tỉ lệ, cao độ tầng. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function box(ui) { var d = document.createElement('div'); d.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(d); return d; }

  GeoWidget.register('ch04_kich_thuoc', function (ui, el) {
    var st = { a: 3600, b: 4200, c: 3600, tick: 'diag', txt: 2.5, sc: 100, ext: 2, gap: 8, h1: 3600, h2: 3300 };
    var g = ui.group('Nhịp theo trục 1–2–3–4 (mm)');
    [['a', 'Nhịp 1–2'], ['b', 'Nhịp 2–3'], ['c', 'Nhịp 3–4']].forEach(function (p) { ui.number({ label: p[1], value: st[p[0]], min: 1000, max: 9000, step: 100, onChange: function (v) { st[p[0]] = v; draw(); } }, g); });
    var g2 = ui.group('Kiểu Dimension (Type Properties)');
    ui.select({ label: 'Tick Mark', value: st.tick, options: [['diag', 'Diagonal 3 mm'], ['arrow', 'Arrow Filled'], ['dot', 'Dot']], onChange: function (v) { st.tick = v; draw(); } });
    ui.number({ label: 'Cỡ chữ trên giấy (mm)', value: st.txt, min: 1.5, max: 5, step: 0.5, onChange: function (v) { st.txt = v; draw(); } }, g2);
    ui.number({ label: 'Tỉ lệ 1 : n', value: st.sc, min: 20, max: 500, step: 10, onChange: function (v) { st.sc = v; draw(); } }, g2);
    ui.number({ label: 'Khoảng cách giữa 2 lớp dim trên giấy (mm)', value: st.gap, min: 4, max: 20, step: 1, onChange: function (v) { st.gap = v; draw(); } }, g2);
    var g3 = ui.group('Cao độ (Level)');
    ui.number({ label: 'Cao tầng 1 (mm)', value: st.h1, min: 2000, max: 6000, step: 100, onChange: function (v) { st.h1 = v; draw(); } }, g3);
    ui.number({ label: 'Cao tầng 2 (mm)', value: st.h2, min: 2000, max: 6000, step: 100, onChange: function (v) { st.h2 = v; draw(); } }, g3);
    var out = ui.readout([['sum', 'Kích thước tổng (dim lớp ngoài)'], ['chk', 'Kiểm tra: tổng các nhịp'], ['txt', 'Chiều cao chữ ngoài mô hình (mm)'], ['gap', 'Hai lớp dim cách nhau ngoài mô hình (mm)'], ['lv', 'Cao độ Level 2 / Level 3 (m)']]);
    var root = box(ui);
    function tick(x, y) {
      if (st.tick === 'dot') return '<circle cx="' + x + '" cy="' + y + '" r="3.2" style="fill:var(--text)"/>';
      if (st.tick === 'arrow') return '<path d="M' + (x - 7) + ' ' + (y - 3) + ' L' + x + ' ' + y + ' L' + (x - 7) + ' ' + (y + 3) + 'Z M' + (x + 7) + ' ' + (y - 3) + ' L' + x + ' ' + y + ' L' + (x + 7) + ' ' + (y + 3) + 'Z" style="fill:var(--text)"/>';
      return '<line x1="' + (x - 5) + '" y1="' + (y + 5) + '" x2="' + (x + 5) + '" y2="' + (y - 5) + '" style="stroke:var(--text)" stroke-width="2"/>';
    }
    function draw() {
      var sp = [st.a, st.b, st.c], tot = st.a + st.b + st.c, W = 560, m = 40, k = (W - 2 * m) / tot, xs = [0, st.a, st.a + st.b, tot], s = '', i;
      var yg = 150, y1 = 70, y2 = 38;
      for (i = 0; i < 4; i++) {
        var x = m + xs[i] * k;
        s += '<line x1="' + x + '" y1="' + (y2 - 12) + '" x2="' + x + '" y2="' + (yg + 40) + '" style="stroke:#1c7ed6" stroke-width="1.2" stroke-dasharray="10 3 2 3"/>';
        s += '<circle cx="' + x + '" cy="' + (yg + 52) + '" r="12" style="fill:var(--surface);stroke:#1c7ed6" stroke-width="1.5"/><text x="' + x + '" y="' + (yg + 57) + '" text-anchor="middle" font-size="14" font-weight="700" style="fill:#1c7ed6">' + (i + 1) + '</text>';
        s += '<rect x="' + (x - 7) + '" y="' + (yg - 7) + '" width="14" height="14" style="fill:var(--text)"/>';
      }
      for (i = 0; i < 3; i++) s += '<line x1="' + (m + xs[i] * k) + '" y1="' + yg + '" x2="' + (m + xs[i + 1] * k) + '" y2="' + yg + '" style="stroke:var(--muted)" stroke-width="3"/>';
      /* lớp 1: từng nhịp */
      s += '<line x1="' + m + '" y1="' + y1 + '" x2="' + (m + tot * k) + '" y2="' + y1 + '" style="stroke:var(--text)"/>';
      for (i = 0; i < 3; i++) s += '<text x="' + (m + (xs[i] + sp[i] / 2) * k) + '" y="' + (y1 - 6) + '" text-anchor="middle" font-size="13" style="fill:var(--text)">' + sp[i] + '</text>';
      /* lớp 2: tổng */
      s += '<line x1="' + m + '" y1="' + y2 + '" x2="' + (m + tot * k) + '" y2="' + y2 + '" style="stroke:var(--text)"/><text x="' + (m + tot * k / 2) + '" y="' + (y2 - 6) + '" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--text)">' + tot + '</text>';
      for (i = 0; i < 4; i++) { var xx = m + xs[i] * k; s += tick(xx, y1) + tick(xx, y2) + '<line x1="' + xx + '" y1="' + (yg - 10) + '" x2="' + xx + '" y2="' + (y2 - 7) + '" style="stroke:var(--text)" stroke-width="0.8"/>'; }
      /* cao độ */
      var L2 = st.h1, L3 = st.h1 + st.h2, lv = function (z) { return '+' + (z / 1000).toFixed(3).replace('.', ','); };
      s += '<g transform="translate(' + (W - 130) + ',' + (yg + 108) + ')"><path d="M0 0 H100" style="stroke:#8250df" stroke-width="1.5"/><path d="M0 0 L8 -14 H92 V0" style="fill:none;stroke:#8250df" stroke-width="1.5"/><text x="50" y="-18" text-anchor="middle" font-size="13" style="fill:var(--text)">Level 2 ' + lv(L2) + '</text></g>';
      s += '<g transform="translate(' + (W - 130) + ',' + (yg + 138) + ')"><path d="M0 0 H100" style="stroke:#8250df" stroke-width="1.5"/><text x="50" y="-6" text-anchor="middle" font-size="13" style="fill:var(--text)">Level 3 ' + lv(L3) + '</text></g>';
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + (yg + 150) + '" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:auto" role="img" aria-label="Chuỗi kích thước giữa các trục">' + s + '</svg>';
      out('sum', tot + ' mm = ' + fm(tot / 1000, 2) + ' m'); out('chk', st.a + ' + ' + st.b + ' + ' + st.c + ' = ' + tot);
      out('txt', fm(st.txt * st.sc, 0)); out('gap', fm(st.gap * st.sc, 0)); out('lv', lv(L2) + ' / ' + lv(L3));
      st.res = { tot: tot, txt: st.txt * st.sc, gap: st.gap * st.sc, L2: L2, L3: L3 };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
