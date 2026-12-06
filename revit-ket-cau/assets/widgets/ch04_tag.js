/* ch04_tag.js — Bài 2: Tag All sinh nhãn dầm "D1-1 (220×400)" từ tham số Mark và Type; tag sàn; cao độ sàn. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function box(ui) { var d = document.createElement('div'); d.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(d); return d; }

  var SX = [3.6, 4.2, 3.6, 3.6, 4.2], SY = [4.5, 3.0, 4.5, 3.0];
  GeoWidget.register('ch04_tag', function (ui, el) {
    var st = { nx: +(el.getAttribute('data-nx') || 4), ny: +(el.getAttribute('data-ny') || 3), b1: 220, h1: 400, b2: 220, h2: 300, t: 120, off: 0 };
    var g = ui.group('Lưới trục');
    ui.number({ label: 'Số trục theo X (2–6)', value: st.nx, min: 2, max: 6, step: 1, onChange: function (v) { st.nx = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Số trục theo Y (2–5)', value: st.ny, min: 2, max: 5, step: 1, onChange: function (v) { st.ny = Math.round(v); draw(); } }, g);
    var g2 = ui.group('Tiết diện dầm (Type) và sàn (mm)');
    [['b1', 'D1 rộng b (mm)'], ['h1', 'D1 cao h (mm)'], ['b2', 'D2 rộng b (mm)'], ['h2', 'D2 cao h (mm)'], ['t', 'Sàn dày t (mm)'], ['off', 'Height Offset From Level (mm)']].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[0] === 'off' ? -500 : 50, max: a[0] === 'off' ? 500 : 1200, step: 10, onChange: function (v) { st[a[0]] = v; draw(); } }, g2);
    });
    var out = ui.readout([['t1', 'Nhãn dầm mẫu (D1)'], ['t2', 'Nhãn dầm mẫu (D2)'], ['n', 'Số tag dầm D1 / D2'], ['all', 'Tổng tag: dầm + cột + sàn'], ['el', 'Cao độ mặt sàn (Spot Elevation)'], ['v', 'Thể tích bê tông dầm, phần dưới sàn (m³)']]);
    var root = box(ui);
    function f3(x) { return x.toFixed(3).replace('.', ','); }
    function lab(n, b, h) { return n + ' (' + b + '×' + h + ')'; }
    function draw() {
      var nx = Math.max(2, Math.min(6, st.nx)), ny = Math.max(2, Math.min(5, st.ny)), xs = [0], ys = [0], i, j;
      for (i = 0; i < nx - 1; i++) xs.push(xs[i] + SX[i]); for (j = 0; j < ny - 1; j++) ys.push(ys[j] + SY[j % SY.length]);
      var W = 560, m = 50, k = (W - 2 * m) / xs[nx - 1], H = Math.round(ys[ny - 1] * k + 2 * m);
      var X = function (x) { return m + x * k; }, Y = function (y) { return m + y * k; }, s = '', n1 = 0, n2 = 0, v = 0, c = 0.22 * k;
      for (i = 0; i < nx - 1; i++) for (j = 0; j < ny - 1; j++) {
        s += '<rect x="' + X(xs[i]) + '" y="' + Y(ys[j]) + '" width="' + (xs[i + 1] - xs[i]) * k + '" height="' + (ys[j + 1] - ys[j]) * k + '" style="fill:var(--surface);stroke:none"/>';
        if (i === 0 && j === 0) s += '<text x="' + X((xs[0] + xs[1]) / 2) + '" y="' + (Y((ys[0] + ys[1]) / 2) + 4) + '" text-anchor="middle" font-size="13" style="fill:var(--muted)">S1 (' + st.t + ')</text>';
      }
      for (j = 0; j < ny; j++) for (i = 0; i < nx - 1; i++) {
        n1++; v += st.b1 / 1000 * (st.h1 - st.t) / 1000 * (xs[i + 1] - xs[i] - 0.22);
        s += '<line x1="' + X(xs[i]) + '" y1="' + Y(ys[j]) + '" x2="' + X(xs[i + 1]) + '" y2="' + Y(ys[j]) + '" style="stroke:var(--muted)" stroke-width="2"/>';
        var cx = X((xs[i] + xs[i + 1]) / 2), cy = Y(ys[j]);
        s += '<rect x="' + (cx - 40) + '" y="' + (cy - 16) + '" width="80" height="26" rx="4" style="fill:var(--surface);stroke:#1c7ed6"/><text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--text)">D1-' + n1 + '</text><text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" font-size="10.5" style="fill:var(--text)">(' + st.b1 + '×' + st.h1 + ')</text>';
      }
      for (i = 0; i < nx; i++) for (j = 0; j < ny - 1; j++) {
        n2++; v += st.b2 / 1000 * (st.h2 - st.t) / 1000 * (ys[j + 1] - ys[j] - 0.22);
        s += '<line x1="' + X(xs[i]) + '" y1="' + Y(ys[j]) + '" x2="' + X(xs[i]) + '" y2="' + Y(ys[j + 1]) + '" style="stroke:var(--muted)" stroke-width="2"/>';
        var cx2 = X(xs[i]), cy2 = Y((ys[j] + ys[j + 1]) / 2);
        s += '<rect x="' + (cx2 - 40) + '" y="' + (cy2 - 13) + '" width="80" height="26" rx="4" style="fill:var(--surface);stroke:#e8590c"/><text x="' + cx2 + '" y="' + (cy2 - 1) + '" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--text)">D2-' + n2 + '</text><text x="' + cx2 + '" y="' + (cy2 + 10) + '" text-anchor="middle" font-size="10.5" style="fill:var(--text)">(' + st.b2 + '×' + st.h2 + ')</text>';
      }
      for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
        s += '<rect x="' + (X(xs[i]) - c / 2) + '" y="' + (Y(ys[j]) - c / 2) + '" width="' + c + '" height="' + c + '" style="fill:var(--text)"/>';
      }
      for (i = 0; i < nx; i++) s += '<text x="' + X(xs[i]) + '" y="16" text-anchor="middle" font-size="13" font-weight="700" style="fill:#1c7ed6">' + (i + 1) + '</text>';
      for (j = 0; j < ny; j++) s += '<text x="12" y="' + (Y(ys[j]) + 4) + '" text-anchor="middle" font-size="13" font-weight="700" style="fill:#1c7ed6">' + String.fromCharCode(65 + j) + '</text>';
      var el0 = 3.6 + st.off / 1000;
      s += '<text x="' + (W - 8) + '" y="' + (H - 8) + '" text-anchor="end" font-size="12" style="fill:var(--text)">▼ ' + (el0 >= 0 ? '+' : '−') + f3(Math.abs(el0)) + '</text>';
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:auto" role="img" aria-label="Mặt bằng dầm với tag Mark và kích thước">' + s + '</svg>';
      var cols = nx * ny, slabs = (nx - 1) * (ny - 1);
      out('t1', lab('D1-1', st.b1, st.h1)); out('t2', lab('D2-1', st.b2, st.h2));
      out('n', n1 + ' / ' + n2); out('all', (n1 + n2) + ' + ' + cols + ' + ' + slabs + ' = ' + (n1 + n2 + cols + slabs));
      out('el', (el0 >= 0 ? '+' : '−') + f3(Math.abs(el0)) + ' m (= +3,600 ' + (st.off < 0 ? '−' : '+') + ' ' + f3(Math.abs(st.off) / 1000) + ')'); out('v', fm(v, 3));
      st.res = { n1: n1, n2: n2, cols: cols, slabs: slabs, v: v, elev: el0 };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
