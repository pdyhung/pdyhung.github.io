/* ch06_mat_cat_dam.js — Mặt cắt dầm chữ nhật: tính As (TCVN 5574:2018), chọn thép, kiểm tra ξ ≤ ξR, μ, khe hở */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  var RB = { B15: 8.5, B20: 11.5, B22: 13, B25: 14.5, B30: 17, B35: 19.5 };
  var RS = { CB240: 210, CB300: 260, CB400: 350 };
  GeoWidget.register('ch06_mat_cat_dam', function (ui, el) {
    var st = { b: 200, h: 400, a: 40, M: 65, g: 'B20', s: 'CB300', d: 16, n: 0, gap: 25, cv: 20, ds: 8 };
    var g1 = ui.group('Tiết diện và nội lực');
    [['b', 'b (mm)', 100, 600, 10], ['h', 'h (mm)', 200, 1000, 10], ['a', 'a (mm)', 20, 100, 5], ['M', 'M (kN·m)', 0, 1500, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g1);
    });
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(RB).map(function (k) { return [k, k + ' (Rb = ' + f(RB[k], 1) + ')']; }), onChange: function (v) { st.g = v; draw(); } });
    ui.select({ label: 'Thép dọc', value: st.s, options: Object.keys(RS).map(function (k) { return [k, k + ' (Rs = ' + RS[k] + ')']; }), onChange: function (v) { st.s = v; draw(); } });
    var g2 = ui.group('Bố trí');
    ui.select({ label: 'Đường kính φ', value: st.d, options: [[12, 'φ12'], [14, 'φ14'], [16, 'φ16'], [18, 'φ18'], [20, 'φ20'], [22, 'φ22'], [25, 'φ25']], onChange: function (v) { st.d = +v; draw(); } });
    ui.number({ label: 'Số thanh n (0 = tự chọn)', value: st.n, min: 0, max: 14, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g2);
    ui.number({ label: 'Khe hở tối thiểu (mm)', value: st.gap, min: 10, max: 50, step: 1, onChange: function (v) { st.gap = v; draw(); } }, g2);
    var out = ui.readout([['h0', 'h0 = h − a'], ['am', 'αm / αR'], ['xi', 'ξ / ξR'], ['As', 'As cần thiết'], ['bt', 'Bố trí'], ['mu', 'μ (As/b·h0) và giới hạn'], ['mn', 'Mn của thép bố trí'], ['fit', 'Số thanh tối đa/lớp'], ['st', 'Kết luận']]);
    function calc() {
      var Rb = RB[st.g], Rs = RS[st.s], h0 = st.h - st.a, xiR = 0.8 / (1 + Rs / 200000 / 0.0035), aR = xiR * (1 - xiR / 2);
      var am = st.M * 1e6 / (Rb * st.b * h0 * h0), ok = am <= 0.5, xi = ok ? 1 - Math.sqrt(1 - 2 * am) : 1;
      var As = ok ? Rb * st.b * xi * h0 / Rs : NaN, ab = Math.PI * st.d * st.d / 4;
      var n = st.n > 0 ? st.n : (isNaN(As) ? 0 : Math.max(2, Math.ceil(As / ab - 1e-9)));
      var nmax = Math.max(1, Math.floor((st.b - 2 * (st.cv + st.ds) + st.gap) / (st.d + st.gap)));
      var n1 = Math.min(n, nmax), n2 = n - n1, aeff = n2 > 0 ? st.a + n2 * (st.d + Math.max(st.gap, 25)) / n : st.a, h0e = st.h - aeff;
      var Abt = n * ab, x = Rs * Abt / (Rb * st.b), Mn = x / h0e <= xiR ? Rs * Abt * (h0e - x / 2) / 1e6 : aR * Rb * st.b * h0e * h0e / 1e6;
      return { Rb: Rb, Rs: Rs, h0: h0, xiR: xiR, aR: aR, am: am, xi: xi, As: As, n: n, n1: n1, n2: n2, nmax: nmax, Abt: Abt, Mn: Mn, mu: As / (st.b * h0) * 100, mubt: Abt / (st.b * h0) * 100, h0e: h0e, ab: ab };
    }
    function draw() {
      var c = calc(), sc = 0.55, ox = 40, oy = 20, w = st.b * sc, h = st.h * sc, s = '';
      s += '<rect x="' + ox + '" y="' + oy + '" width="' + w + '" height="' + h + '" fill="var(--surface,#eee)" fill-opacity="0.5" stroke="var(--text)" stroke-width="2"/>';
      var e = (st.cv) * sc;
      s += '<rect x="' + (ox + e) + '" y="' + (oy + e) + '" width="' + (w - 2 * e) + '" height="' + (h - 2 * e) + '" fill="none" stroke="var(--muted)" stroke-width="2" rx="4"/>';
      var r = st.d * sc / 2, inner = st.b - 2 * (st.cv + st.ds) - st.d;
      function layer(k, y) { for (var i = 0; i < k; i++) { var cx = k === 1 ? st.b / 2 : st.cv + st.ds + st.d / 2 + inner * i / (k - 1); s += '<circle cx="' + (ox + cx * sc) + '" cy="' + (oy + y * sc) + '" r="' + r + '" fill="var(--accent,#2f6fdb)" stroke="var(--text)"/>'; } }
      layer(c.n1, st.h - st.cv - st.ds - st.d / 2);
      if (c.n2 > 0) layer(Math.min(c.n2, c.nmax), st.h - st.cv - st.ds - st.d / 2 - st.d - Math.max(st.gap, 25));
      for (var t = 0; t < 2; t++) s += '<circle cx="' + (ox + (t ? st.b - st.cv - st.ds - st.d / 2 : st.cv + st.ds + st.d / 2) * sc) + '" cy="' + (oy + (st.cv + st.ds + st.d / 2) * sc) + '" r="' + (14 * sc / 2) + '" fill="var(--muted)"/>';
      s += '<text x="' + (ox + w + 14) + '" y="' + (oy + 16) + '" fill="var(--text)">b × h = ' + st.b + ' × ' + st.h + '</text>';
      s += '<text x="' + (ox + w + 14) + '" y="' + (oy + 34) + '" fill="var(--text)">Thép chịu kéo: ' + c.n + 'φ' + st.d + (c.n2 > 0 ? ' (2 lớp)' : '') + '</text>';
      s += '<text x="' + (ox + w + 14) + '" y="' + (oy + 52) + '" fill="var(--muted)">2 thanh trên là thép giá (góc)</text>';
      ui.stage.innerHTML = svg(Math.max(400, ox + w + 230), oy + h + 20, s);
      var xr = c.xi / c.xiR;
      out('h0', f(c.h0, 0) + ' mm' + (c.n2 > 0 ? ' (hiệu dụng ' + f(c.h0e, 0) + ')' : ''));
      out('am', f(c.am, 4) + ' / ' + f(c.aR, 4)); out('xi', isNaN(c.As) ? 'αm > 0,5: tăng tiết diện' : f(c.xi, 4) + ' / ' + f(c.xiR, 4));
      out('As', isNaN(c.As) ? 'không tính được' : f(c.As / 100, 2) + ' cm²');
      out('bt', c.n + 'φ' + st.d + ' = ' + f(c.Abt / 100, 2) + ' cm²');
      out('mu', f(c.mubt, 2) + ' %  (0,1 % ≤ μ ≤ 3 %)'); out('mn', f(c.Mn, 1) + ' kN·m'); out('fit', c.nmax + 'φ' + st.d + ' (khe hở ≥ ' + st.gap + ' mm)');
      var msg = [];
      if (isNaN(c.As)) msg.push('Tăng b, h hoặc cấp bê tông'); else {
        if (c.xi > c.xiR) msg.push('ξ > ξR: dễ phá hoại giòn, tăng tiết diện'); if (c.Abt < c.As) msg.push('thiếu thép'); if (c.mubt < 0.1) msg.push('μ < 0,1 %'); if (c.mubt > 3) msg.push('μ > 3 %'); if (c.n2 > 0) msg.push('không đủ chỗ 1 lớp, phải 2 lớp'); if (st.h > 700) msg.push('h > 700: thêm thép giữa thân dầm');
      }
      out('st', msg.length ? msg.join('; ') : 'Đạt');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
