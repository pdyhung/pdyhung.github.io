/* ch06_cover.js — Bài 1: lớp bê tông bảo vệ, đường kính thép và khoảng hở thông thủy trên mặt cắt dầm / cột.
   data-type="dam" (mặc định) hoặc "cot". */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 1 : d)).toString().replace('-', '−').replace('.', ','); }
  function calc(t, st) {
    var core = function (w) { return w - 2 * (st.c + st.ds); };
    var gap = function (w, n, d) { return n > 1 ? (core(w) - n * d) / (n - 1) : null; };
    var nmax = function (w, d, smin) { return Math.max(0, Math.floor((core(w) + smin) / (d + smin))); };
    var o = { coverMain: st.c + st.ds };
    if (t === 'dam') {
      o.core = core(st.b); o.g1 = gap(st.b, st.n1, st.d1); o.g2 = gap(st.b, st.n2, st.d2);
      o.r1 = Math.max(st.d1, 25); o.r2 = Math.max(st.d2, 30);
      o.ok1 = o.g1 == null || o.g1 >= o.r1; o.ok2 = o.g2 == null || o.g2 >= o.r2;
      o.max1 = nmax(st.b, st.d1, o.r1); o.max2 = nmax(st.b, st.d2, o.r2);
      o.okc = o.coverMain >= Math.max(st.d1, st.d2);
      o.ok = o.ok1 && o.ok2 && o.okc;
    } else {
      o.coreB = core(st.b); o.coreH = core(st.h); o.g1 = gap(st.b, st.n1, st.d1); o.g2 = gap(st.h, st.n2, st.d1);
      o.r = Math.max(st.d1, 50);
      o.ok1 = o.g1 == null || o.g1 >= o.r; o.ok2 = o.g2 == null || o.g2 >= o.r;
      o.nTot = 2 * (st.n1 + st.n2) - 4; o.okc = o.coverMain >= st.d1; o.ok = o.ok1 && o.ok2 && o.okc;
    }
    return o;
  }
  GeoWidget.register('ch06_cover', function (ui, el) {
    var t = el.getAttribute('data-type') === 'cot' ? 'cot' : 'dam';
    var st = t === 'dam' ? { b: 220, h: 400, c: 25, ds: 8, d1: 20, d2: 16, n1: 3, n2: 2 } : { b: 220, h: 300, c: 30, ds: 8, d1: 16, n1: 2, n2: 3 };
    var g = ui.group(t === 'dam' ? 'Tiết diện dầm (nhập số)' : 'Tiết diện cột (nhập số)');
    var upd = function (k) { return function (v) { st[k] = v; draw(); }; };
    ui.number({ label: 'Bề rộng b (mm)', value: st.b, min: 150, max: 600, step: 10, onChange: upd('b') }, g);
    ui.number({ label: 'Chiều cao h (mm)', value: st.h, min: 150, max: 1000, step: 10, onChange: upd('h') }, g);
    ui.number({ label: 'Lớp bảo vệ c, tính đến mép đai (mm)', value: st.c, min: 10, max: 60, step: 5, onChange: upd('c') }, g);
    ui.number({ label: 'Đường kính đai (mm)', value: st.ds, min: 6, max: 12, step: 2, onChange: upd('ds') }, g);
    var g2 = ui.group('Thép dọc');
    if (t === 'dam') {
      ui.number({ label: 'Lớp dưới: số thanh', value: st.n1, min: 1, max: 8, step: 1, onChange: upd('n1') }, g2);
      ui.number({ label: 'Lớp dưới: Ø (mm)', value: st.d1, min: 10, max: 32, step: 2, onChange: upd('d1') }, g2);
      ui.number({ label: 'Lớp trên: số thanh', value: st.n2, min: 1, max: 8, step: 1, onChange: upd('n2') }, g2);
      ui.number({ label: 'Lớp trên: Ø (mm)', value: st.d2, min: 10, max: 32, step: 2, onChange: upd('d2') }, g2);
    } else {
      ui.number({ label: 'Số thanh trên cạnh b (cả góc)', value: st.n1, min: 2, max: 6, step: 1, onChange: upd('n1') }, g2);
      ui.number({ label: 'Số thanh trên cạnh h (cả góc)', value: st.n2, min: 2, max: 6, step: 1, onChange: upd('n2') }, g2);
      ui.number({ label: 'Đường kính Ø (mm)', value: st.d1, min: 12, max: 32, step: 2, onChange: upd('d1') }, g2);
    }
    var keys = t === 'dam' ? [['core', 'Bề rộng lõi trong đai'], ['cm', 'Lớp bảo vệ thép dọc (c + Ø đai)'], ['g1', 'Hở thông thủy lớp dưới'], ['g2', 'Hở thông thủy lớp trên'], ['mx', 'Số thanh tối đa một lớp (lớp dưới / trên)'], ['ok', 'Kết luận']]
      : [['core', 'Lõi trong đai (b × h)'], ['cm', 'Lớp bảo vệ thép dọc (c + Ø đai)'], ['g1', 'Hở thông thủy theo cạnh b'], ['g2', 'Hở thông thủy theo cạnh h'], ['nt', 'Tổng số thanh dọc'], ['ok', 'Kết luận']];
    var out = ui.readout(keys);
    var root = document.createElement('div'); root.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(root);
    function gtxt(g, r) { return g == null ? '— (1 thanh)' : fm(g, 1) + ' mm (cần ≥ ' + r + ') ' + (g >= r ? '✔' : '✘'); }
    function draw() {
      var o = calc(t, st), W = 460, H = 400, k = Math.min(250 / st.b, 270 / st.h), ox = 100, oy = 50, w = st.b * k, h = st.h * k, s = '', i, cx, cy;
      var okc = function (b) { return b ? '#2f9e44' : '#e03131'; };
      s += '<rect x="' + ox + '" y="' + oy + '" width="' + w + '" height="' + h + '" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>';
      var sw = Math.max(2, st.ds * k), q = (st.c + st.ds / 2) * k;
      s += '<rect x="' + (ox + q) + '" y="' + (oy + q) + '" width="' + (w - 2 * q) + '" height="' + (h - 2 * q) + '" rx="' + (3 * st.ds * k) + '" fill="none" stroke="#2f9e44" stroke-width="' + sw + '"/>';
      function bars(n, d, y, w0) { var a = (st.c + st.ds + d / 2), b2 = w0 - a; for (i = 0; i < n; i++) { cx = n > 1 ? a + i * (b2 - a) / (n - 1) : w0 / 2; s += '<circle cx="' + (ox + cx * k) + '" cy="' + (oy + y * k) + '" r="' + Math.max(2.5, d / 2 * k) + '" fill="#d9480f"/>'; } }
      var yb, yt;
      if (t === 'dam') {
        yb = st.h - st.c - st.ds - st.d1 / 2; yt = st.c + st.ds + st.d2 / 2;
        bars(st.n1, st.d1, yb, st.b); bars(st.n2, st.d2, yt, st.b);
        if (o.g1 != null) s += '<text x="' + (ox + w / 2) + '" y="' + (oy + yb * k - st.d1 * k / 2 - 6) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + okc(o.ok1) + '">hở ' + fm(o.g1, 1) + '</text>';
        if (o.g2 != null) s += '<text x="' + (ox + w / 2) + '" y="' + (oy + yt * k + st.d2 * k / 2 + 16) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + okc(o.ok2) + '">hở ' + fm(o.g2, 1) + '</text>';
      } else {
        yb = st.h - st.c - st.ds - st.d1 / 2; yt = st.c + st.ds + st.d1 / 2;
        bars(st.n1, st.d1, yb, st.b); bars(st.n1, st.d1, yt, st.b);
        var xl = st.c + st.ds + st.d1 / 2, xr = st.b - xl;
        for (i = 1; i < st.n2 - 1; i++) { cy = yt + i * (yb - yt) / (st.n2 - 1); [xl, xr].forEach(function (x) { s += '<circle cx="' + (ox + x * k) + '" cy="' + (oy + cy * k) + '" r="' + Math.max(2.5, st.d1 / 2 * k) + '" fill="#d9480f"/>'; }); }
        if (o.g1 != null) s += '<text x="' + (ox + w / 2) + '" y="' + (oy + yb * k - st.d1 * k / 2 - 6) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + okc(o.ok1) + '">hở ' + fm(o.g1, 1) + '</text>';
        if (o.g2 != null) s += '<text x="' + (ox + w - 8) + '" y="' + (oy + h / 2) + '" text-anchor="end" font-size="12" font-weight="700" fill="' + okc(o.ok2) + '" transform="rotate(-90 ' + (ox + w - 8) + ' ' + (oy + h / 2) + ')">hở ' + fm(o.g2, 1) + '</text>';
      }
      /* kích thước */
      s += '<line x1="' + ox + '" y1="' + (oy + h + 22) + '" x2="' + (ox + w) + '" y2="' + (oy + h + 22) + '" style="stroke:var(--muted)"/><text x="' + (ox + w / 2) + '" y="' + (oy + h + 40) + '" text-anchor="middle" font-size="13" style="fill:var(--text)">b = ' + st.b + '</text>';
      s += '<line x1="' + (ox - 22) + '" y1="' + oy + '" x2="' + (ox - 22) + '" y2="' + (oy + h) + '" style="stroke:var(--muted)"/><text x="' + (ox - 30) + '" y="' + (oy + h / 2) + '" text-anchor="middle" font-size="13" style="fill:var(--text)" transform="rotate(-90 ' + (ox - 30) + ' ' + (oy + h / 2) + ')">h = ' + st.h + '</text>';
      s += '<line x1="' + (ox + w + 14) + '" y1="' + oy + '" x2="' + (ox + w + 14) + '" y2="' + (oy + st.c * k) + '" stroke="#1c7ed6" stroke-width="3"/><text x="' + (ox + w + 22) + '" y="' + (oy + 14) + '" font-size="13" font-weight="700" fill="#1c7ed6">c = ' + st.c + '</text>';
      s += '<text x="' + (ox + w + 22) + '" y="' + (oy + 32) + '" font-size="12" style="fill:var(--muted)">đai Ø' + st.ds + '</text>';
      root.innerHTML = '<svg viewBox="0 0 ' + (W + 40) + ' ' + H + '" style="width:100%;max-width:560px;height:auto;display:block;margin:auto" role="img" aria-label="Mặt cắt ngang có lớp bảo vệ và khoảng hở thông thủy">' + s + '</svg>';
      if (t === 'dam') {
        out('core', fm(o.core, 0) + ' mm'); out('cm', fm(o.coverMain, 0) + ' mm ' + (o.okc ? '(≥ Ø thép ✔)' : '(< Ø thép ✘)'));
        out('g1', gtxt(o.g1, o.r1)); out('g2', gtxt(o.g2, o.r2)); out('mx', o.max1 + ' / ' + o.max2);
      } else {
        out('core', fm(o.coreB, 0) + ' × ' + fm(o.coreH, 0) + ' mm'); out('cm', fm(o.coverMain, 0) + ' mm ' + (o.okc ? '(≥ Ø thép ✔)' : '(< Ø thép ✘)'));
        out('g1', gtxt(o.g1, o.r)); out('g2', gtxt(o.g2, o.r)); out('nt', o.nTot + ' thanh Ø' + st.d1);
      }
      out('ok', o.ok ? 'Đạt các điều kiện kiểm tra' : 'Không đạt: giảm số thanh / Ø hoặc tăng tiết diện');
    }
    draw();
    el.__debug = function () { return { st: st, o: calc(t, st) }; };
  });
})();
